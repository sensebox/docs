import React, { useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import useBaseUrl from '@docusaurus/useBaseUrl'
import {
  BLOCKLY_ORIGIN,
  IMAGE_DIR,
  blocklyKey,
  createOpenLink,
  normalizeLang,
} from './blocklyKey'

const SOURCE = 'sensebox-blockly'

const OPEN_LABEL = {
  de: 'In Blockly öffnen',
  en: 'Open in Blockly',
}

/**
 * Live senseBox Blockly in an iframe. Only used as fallback when no
 * pre-rendered image exists (yet), e.g. for a new example in `yarn start`.
 * The iframe tells the page when it is ready, then the page sends the XML.
 */
const BlocklyIframe = ({
  xml,
  lang,
  board,
  openInBlockly,
  src,
  height,
  width,
  title,
}) => {
  const iframeRef = useRef(null)
  // Counts the "ready" messages, so the XML is sent again after a reload
  const [readyCount, setReadyCount] = useState(0)
  const origin = new URL(src).origin

  const url = new URL('/embedded/docs', src)
  url.searchParams.set('lang', lang)
  if (board) url.searchParams.set('board', board)
  if (openInBlockly) url.searchParams.set('openButton', 'true')

  useEffect(() => {
    const onMessage = event => {
      if (event.origin !== origin) return
      if (event.source !== iframeRef.current?.contentWindow) return
      if (event.data?.source !== SOURCE) return
      if (event.data.type === 'ready') setReadyCount(count => count + 1)
      if (event.data.type === 'error') {
        console.error('senseBox Blockly:', event.data.message)
      }
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [origin])

  useEffect(() => {
    if (readyCount === 0 || !xml) return
    iframeRef.current?.contentWindow?.postMessage(
      { type: 'load-xml', xml },
      origin,
    )
  }, [readyCount, xml, origin])

  return (
    <iframe
      ref={iframeRef}
      src={url.toString()}
      width={width}
      height={height}
      title={title}
      loading="lazy"
      allow="serial; usb"
      style={{ border: 'none', display: 'block' }}
    />
  )
}

/**
 * Shows blocks of senseBox Blockly on a Docusaurus page.
 *
 * <BlocklyFrame xml={exampleXml} lang="en" openInBlockly />
 *
 * Shows a pre-rendered SVG from static/img/blockly/generated/ (created with
 * `yarn blockly:render`). If the image is missing, live Blockly is embedded
 * as an iframe instead. With `openInBlockly` a button below the blocks opens
 * the example in Blockly (new browser tab, new workspace tab).
 * Without `lang` the current Docusaurus locale is used.
 */
const BlocklyFrame = ({
  xml,
  lang,
  board,
  openInBlockly = false,
  src = BLOCKLY_ORIGIN,
  height = 600,
  width = '100%',
  title = 'senseBox Blockly',
}) => {
  const { i18n, siteConfig } = useDocusaurusContext()
  const language = normalizeLang(lang || i18n?.currentLocale)
  const key = blocklyKey({ xml, lang: language, board })
  const imageSrc = useBaseUrl(`${IMAGE_DIR}/${key}.svg`)
  const imgRef = useRef(null)
  const [missing, setMissing] = useState(false)
  const [openLink, setOpenLink] = useState(null)

  // The image may have failed before React was hydrated (onError missed)
  useEffect(() => {
    const img = imgRef.current
    if (img?.complete && img.naturalWidth === 0) setMissing(true)
  }, [imageSrc])

  useEffect(() => {
    let cancelled = false
    setOpenLink(null)
    if (openInBlockly && xml) {
      createOpenLink(xml)
        .then(link => !cancelled && setOpenLink(link))
        .catch(e => console.warn('Could not create the open link:', e))
    }
    return () => {
      cancelled = true
    }
  }, [openInBlockly, xml])

  // Only for scripts/render-blockly.mjs, which collects the examples from
  // the HTML of a build with BLOCKLY_COLLECT=1
  const collectAttributes = siteConfig.customFields?.blocklyCollect
    ? {
        'data-blockly-key': key,
        'data-blockly-lang': language,
        'data-blockly-board': board || '',
        'data-blockly-xml': xml,
      }
    : {}

  if (missing) {
    return (
      <div {...collectAttributes}>
        <BlocklyIframe
          xml={xml}
          lang={language}
          board={board}
          openInBlockly={openInBlockly}
          src={src}
          height={height}
          width={width}
          title={title}
        />
      </div>
    )
  }

  return (
    <div {...collectAttributes} style={{ margin: '0.5rem 0 1rem' }}>
      <img
        ref={imgRef}
        src={imageSrc}
        alt={title}
        loading="lazy"
        onError={() => setMissing(true)}
        style={{ display: 'block', maxWidth: '100%', height: 'auto' }}
      />
      {openInBlockly && (
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <a
            className="button button--primary button--sm"
            href={openLink || undefined}
            aria-disabled={!openLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            {OPEN_LABEL[language]}
          </a>
        </div>
      )}
    </div>
  )
}

BlocklyFrame.propTypes = {
  /** Blockly XML of the example (as exported from Blockly) */
  xml: PropTypes.string.isRequired,
  /** Language of the blocks: "de" or "en". Default: Docusaurus locale */
  lang: PropTypes.string,
  /** Board if the XML has no board attribute: MCU-S2, MCU-EYE, MCU, MCU:MINI */
  board: PropTypes.string,
  /** Show an "Open in Blockly" button below the blocks */
  openInBlockly: PropTypes.bool,
  /** Blockly instance of the iframe fallback, e.g. a staging URL */
  src: PropTypes.string,
  /** Height of the iframe fallback; the image keeps its natural size */
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  title: PropTypes.string,
}

export default BlocklyFrame
