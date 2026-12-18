// Shared by <BlocklyFrame> and scripts/render-blockly.mjs: both must compute
// the same file name for the pre-rendered image of an example.

// TODO: switch back to https://blockly.sensebox.de once the embed feature
// (sensebox/React-Ardublockly#945) is released there
export const BLOCKLY_ORIGIN =
  'https://deploy-preview-945--blockly-react.netlify.app'

/** Folder of the pre-rendered SVGs, below static/ */
export const IMAGE_DIR = '/img/blockly/generated'

/**
 * @param {?string} lang language tag (de, en, en-US, …)
 * @return {string} "de" or "en"
 */
export const normalizeLang = lang =>
  lang && lang.toLowerCase().startsWith('en') ? 'en' : 'de'

// cyrb53: small, fast, synchronous string hash (53 bit)
const cyrb53 = (str, seed = 0) => {
  let h1 = 0xdeadbeef ^ seed
  let h2 = 0x41c6ce57 ^ seed
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i)
    h1 = Math.imul(h1 ^ ch, 2654435761)
    h2 = Math.imul(h2 ^ ch, 1597334677)
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507)
  h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909)
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507)
  h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909)
  return 4294967296 * (2097151 & h2) + (h1 >>> 0)
}

/**
 * File name (without .svg) of the pre-rendered image of an example.
 * @param {{xml: string, lang: string, board?: string}} example
 * @return {string}
 */
export const blocklyKey = ({ xml, lang, board }) =>
  cyrb53(`${normalizeLang(lang)}|${board || ''}|${xml.trim()}`)
    .toString(16)
    .padStart(14, '0')

const toBase64Url = bytes => {
  let binary = ''
  bytes.forEach(byte => {
    binary += String.fromCharCode(byte)
  })
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

/**
 * Link that opens the XML in Blockly in a new workspace tab, see
 * React-Ardublockly src/helpers/xmlLink.js (/open#xml=<deflate-raw, base64url>).
 * Runs in the browser (CompressionStream).
 * @param {string} xml Blockly XML
 * @return {Promise<string>}
 */
export const createOpenLink = async xml => {
  const stream = new Blob([new TextEncoder().encode(xml)])
    .stream()
    .pipeThrough(new CompressionStream('deflate-raw'))
  const compressed = new Uint8Array(await new Response(stream).arrayBuffer())
  return `${BLOCKLY_ORIGIN}/open#xml=${toBase64Url(compressed)}`
}
