#!/usr/bin/env node
/**
 * Renders the blocks of all <BlocklyFrame> examples as SVGs into
 * static/img/blockly/generated/<key>.svg, so the pages show images instead
 * of embedding the whole Blockly app as an iframe.
 *
 *   yarn blockly:render              render new examples, delete unused SVGs
 *   yarn blockly:render --force      render all examples again (after a Blockly release)
 *   yarn blockly:render --skip-build reuse the last collect build
 *
 * 1. Builds the site with BLOCKLY_COLLECT=1 into .blockly-collect/. Then
 *    <BlocklyFrame> writes its XML, language, board and key into the HTML.
 * 2. Opens /embedded/docs of senseBox Blockly in headless Chromium, sends
 *    each XML and saves the SVG the page renders.
 *
 * Needs Chromium for Playwright once: npx playwright install chromium
 */
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import {
  BLOCKLY_ORIGIN,
  IMAGE_DIR,
  blocklyKey,
} from '../src/components/BlocklyFrame/blocklyKey.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const COLLECT_DIR = path.join(ROOT, '.blockly-collect')
const OUT_DIR = path.join(ROOT, 'static', IMAGE_DIR)
const CONCURRENCY = 4
const TIMEOUT = 20000

const args = process.argv.slice(2)
const force = args.includes('--force')
const skipBuild = args.includes('--skip-build')
const origin = process.env.BLOCKLY_ORIGIN || BLOCKLY_ORIGIN

// --- 1. Collect the examples -------------------------------------------------

if (!skipBuild) {
  console.log('Building the site to collect the examples …')
  execFileSync('npx', ['docusaurus', 'build', '--out-dir', COLLECT_DIR], {
    cwd: ROOT,
    stdio: 'inherit',
    env: { ...process.env, BLOCKLY_COLLECT: '1' },
  })
}

const htmlFiles = dir =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const file = path.join(dir, entry.name)
    if (entry.isDirectory()) return htmlFiles(file)
    return entry.name.endsWith('.html') ? [file] : []
  })

const unescapeHtml = value =>
  value
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')

const attribute = (tag, name) => {
  const match = tag.match(new RegExp(`${name}="([^"]*)"`))
  return match ? unescapeHtml(match[1]) : null
}

const examples = new Map()
for (const file of htmlFiles(COLLECT_DIR)) {
  const html = fs.readFileSync(file, 'utf8')
  for (const [tag] of html.matchAll(
    /<div[^>]*data-blockly-key="[^"]*"[^>]*>/g,
  )) {
    const example = {
      key: attribute(tag, 'data-blockly-key'),
      lang: attribute(tag, 'data-blockly-lang'),
      board: attribute(tag, 'data-blockly-board') || '',
      xml: attribute(tag, 'data-blockly-xml'),
      page: path.relative(COLLECT_DIR, file),
    }
    if (blocklyKey(example) !== example.key) {
      throw new Error(`Key mismatch for an example in ${example.page}`)
    }
    if (!examples.has(example.key)) examples.set(example.key, example)
  }
}
if (examples.size === 0) {
  throw new Error(
    'No examples found. Was the site built with BLOCKLY_COLLECT=1?',
  )
}

fs.mkdirSync(OUT_DIR, { recursive: true })
const outFile = key => path.join(OUT_DIR, `${key}.svg`)
const todo = [...examples.values()]
  .filter(example => force || !fs.existsSync(outFile(example.key)))
  // Examples with the same language and board can share a page load
  .sort((a, b) => `${a.lang}|${a.board}`.localeCompare(`${b.lang}|${b.board}`))

const total = todo.length
console.log(`${examples.size} examples, ${total} to render with ${origin}`)

// --- 2. Render ---------------------------------------------------------------

const failed = []
let done = 0

const worker = async browser => {
  const page = await browser.newPage()
  // Outside an iframe /embedded/docs posts its messages to its own window
  await page.addInitScript(() => {
    window.addEventListener('message', event => {
      if (event.data?.source !== 'sensebox-blockly') return
      if (event.data.type === 'ready') window.__blocklyReady = true
      if (event.data.type === 'error')
        window.__blocklyError = event.data.message
    })
  })
  let loaded = null

  while (todo.length > 0) {
    const example = todo.shift()
    const group = `${example.lang}|${example.board}`
    try {
      if (loaded !== group) {
        loaded = null
        const url = new URL('/embedded/docs', origin)
        url.searchParams.set('lang', example.lang)
        if (example.board) url.searchParams.set('board', example.board)
        await page.goto(url.toString())
        await page.waitForFunction(() => window.__blocklyReady, null, {
          timeout: TIMEOUT,
        })
        loaded = group
      }

      const svg = await page.evaluate(
        async ({ xml, timeout }) => {
          const selector = '[data-testid="docs-embed"] svg'
          // Mark the SVG of the previous example, to wait for a new one
          document.querySelector(selector)?.setAttribute('data-stale', '')
          window.__blocklyError = null
          window.postMessage({ type: 'load-xml', xml }, '*')
          const start = Date.now()
          while (Date.now() - start < timeout) {
            if (window.__blocklyError) throw new Error(window.__blocklyError)
            const element = document.querySelector(
              `${selector}:not([data-stale])`,
            )
            // XMLSerializer, so the file is valid XML (e.g. no &nbsp;)
            if (element) return new XMLSerializer().serializeToString(element)
            await new Promise(resolve => setTimeout(resolve, 50))
          }
          throw new Error('Timeout: no SVG rendered')
        },
        { xml: example.xml, timeout: TIMEOUT },
      )
      fs.writeFileSync(outFile(example.key), svg + '\n')
    } catch (error) {
      loaded = null // reload the page for the next example
      failed.push({ example, error })
    }
    done += 1
    process.stdout.write(`\rRendering ${done}/${total}`)
  }
  await page.close()
}

if (todo.length > 0) {
  const browser = await chromium.launch()
  try {
    await Promise.all(
      Array.from({ length: Math.min(CONCURRENCY, todo.length) }, () =>
        worker(browser),
      ),
    )
  } finally {
    await browser.close()
  }
  process.stdout.write('\n')
}

// --- 3. Delete SVGs no example uses any more ----------------------------------

let deleted = 0
for (const name of fs.readdirSync(OUT_DIR)) {
  if (name.endsWith('.svg') && !examples.has(name.slice(0, -4))) {
    fs.unlinkSync(path.join(OUT_DIR, name))
    deleted += 1
  }
}

console.log(
  `Rendered ${total - failed.length}, failed ${failed.length}, ` +
    `deleted ${deleted} unused SVGs.`,
)
for (const { example, error } of failed) {
  console.error(`✗ ${example.key} (${example.page}): ${error.message}`)
}
process.exitCode = failed.length > 0 ? 1 : 0
