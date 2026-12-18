import React, { useState } from 'react'
import clsx from 'clsx'
import Link from '@docusaurus/Link'
import useBaseUrl from '@docusaurus/useBaseUrl'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import { NavGreen, NavWhite } from '@site/src/components/Nav/Nav'
import ButtonWithText from '@site/src/components/ButtonWithText/ButtonWithText'
import ImageWithText, { ImageLightbox } from '@site/src/components/ImageWithText/ImageWithText'
import content from './content'
import styles from './styles.module.css'

const BLOCKLY_URL = 'https://blockly.sensebox.de'
const TUTORIALS_URL = 'https://blockly.sensebox.de/tutorial'
const GITHUB_URL = 'https://github.com/sensebox/React-Ardublockly'
const BOARD_PARAM = '?board=blockly'
const BLOCKS_DOCS = '/docs/editors/blockly/blocks/'
const DOCS_START = `${BLOCKS_DOCS}logik${BOARD_PARAM}`

// Toolbox categories of the senseBox MCU-S2 in toolbox order, with their
// colour (hue from helpers/colour.js in the Blockly repo) and their page in
// the docs. Categories without a page are shown faded.
const CATEGORIES = [
  { key: 'sensors', hue: 120, doc: 'sensoren' },
  { key: 'led', hue: 120, doc: 'led' },
  { key: 'display', hue: 120, doc: 'display' },
  { key: 'web', hue: 120, doc: 'web/wifi' },
  { key: 'lora', hue: 120, doc: 'lora' },
  { key: 'sd', hue: 120, doc: 'sd' },
  { key: 'text', hue: 160, doc: 'text' },
  { key: 'logic', hue: 210, doc: 'logik' },
  { key: 'loops', hue: 10, doc: 'schleifen' },
  { key: 'time', hue: 140, doc: 'zeit' },
  { key: 'math', hue: 230, doc: 'mathematik' },
  { key: 'variables', hue: 330, doc: 'variablen' },
  { key: 'functions', hue: 290, doc: 'eigene-funktionen' },
  { key: 'serial', hue: 230, doc: 'seriell' },
  { key: 'io', hue: 60, doc: 'eingang-ausgang' },
  { key: 'motors', hue: 190, doc: 'motoren' },
  { key: 'webserver', hue: 40, doc: 'web/webserver' },
  { key: 'audio', hue: 250, doc: 'audio' },
]

// Blockly block colour: saturation 0.45, value 0.65
const hsvToHex = (h, s = 0.45, v = 0.65) => {
  const f = n => {
    const k = (n + h / 60) % 6
    return v - v * s * Math.max(0, Math.min(k, 4 - k, 1))
  }
  return (
    '#' +
    [f(5), f(3), f(1)]
      .map(x => Math.round(x * 255).toString(16).padStart(2, '0'))
      .join('')
  )
}

// Classes as on the board overview pages
const h3 = 'text-xl font-bold mb-4 text-black dark:text-gray-100'
const h4 = 'text-lg font-bold m-0 text-black dark:text-gray-100'
const text = 'text-gray-700 dark:text-gray-200'

function Categories({ t }) {
  return (
    <div>
      <h3 className={h3}>{t.title}</h3>
      <p className={clsx(text, 'mb-0')}>{t.intro}</p>
      <div className={styles.chips}>
        {CATEGORIES.map(({ key, hue, doc }) => {
          const style = { background: hsvToHex(hue) }
          return doc ? (
            <Link
              key={key}
              to={`${BLOCKS_DOCS}${doc}${BOARD_PARAM}`}
              className={clsx(styles.chip, styles.chipLink)}
              style={style}
            >
              {t.names[key]}
            </Link>
          ) : (
            <span key={key} className={clsx(styles.chip, styles.chipMuted)} style={style}>
              {t.names[key]}
            </span>
          )
        })}
      </div>
      <p className={clsx(text, 'mb-0 mt-4 text-sm')}>{t.note}</p>
    </div>
  )
}

// All feature screenshots share one 16:10 frame, cropped from the top.
// Some need their own crop (see styles.module.css).
const FEATURE_FRAME = {
  'code-example-image.webp': styles.frameTop,
  'sharing-example-image.webp': styles.frameTop,
  'machine-learing-example-image.webp': styles.frameZoom,
}

// Features that can be tried out directly in Blockly (routes from
// src/components/Route/Routes.jsx in the Blockly repo)
const FEATURE_LINK = {
  'code-editor-example-image.webp': `${BLOCKLY_URL}/codeeditor`,
  'gallery-example-image.webp': `${BLOCKLY_URL}/gallery`,
  'machine-learing-example-image.webp': `${BLOCKLY_URL}/teachable`,
  'tutorial-example-image.webp': TUTORIALS_URL,
}

function Features({ t, img }) {
  const [zoomed, setZoomed] = useState(null)
  return (
    <div>
      <h3 className={h3}>{t.title}</h3>
      <div className={styles.features}>
        {t.items.map(feature => {
          const link = FEATURE_LINK[feature.img]
          return (
            <article
              key={feature.title}
              className={clsx(
                styles.feature,
                'overflow-hidden rounded-xl border border-solid border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800',
              )}
            >
              <button
                type="button"
                className={clsx(styles.frame, FEATURE_FRAME[feature.img])}
                onClick={() => setZoomed(feature)}
              >
                <img src={img + feature.img} alt={feature.alt} loading="lazy" />
              </button>
              <div className="flex flex-1 flex-col p-4">
                <h4 className={clsx(h4, 'text-base')}>{feature.title}</h4>
                <p className={clsx(text, 'mb-0 mt-1 text-sm')}>{feature.text}</p>
                {link && feature.linkLabel && (
                  <div className="mt-auto pt-4">
                    <a
                      className="inline-block rounded-xl bg-gradient-to-r from-green to-green px-4 py-2 text-sm font-medium !text-white !no-underline shadow-md transition-all duration-300 hover:from-green-2 hover:to-green-2 dark:from-emerald-700 dark:to-emerald-600 dark:hover:from-emerald-800 dark:hover:to-emerald-700"
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {feature.linkLabel}
                    </a>
                  </div>
                )}
              </div>
            </article>
          )
        })}
      </div>
      {zoomed && (
        <ImageLightbox
          src={img + zoomed.img}
          alt={zoomed.alt}
          title={zoomed.title}
          onClose={() => setZoomed(null)}
        />
      )}
    </div>
  )
}

function CallToAction({ t }) {
  const button =
    'inline-flex min-h-[44px] items-center rounded-xl px-6 font-medium !no-underline shadow-lg transition-all duration-300'
  return (
    <div
      className={clsx(
        styles.close,
        'rounded-xl bg-gradient-to-r from-green-3 to-green p-6 text-white shadow-lg dark:from-emerald-800 dark:to-emerald-700',
      )}
    >
      <div>
        <h3 className="m-0 text-xl font-bold text-white">{t.title}</h3>
        <p className="mb-0 mt-2 text-white/90">{t.text}</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <a
          className={clsx(button, 'bg-white !text-green-3 hover:bg-gray-100')}
          href={BLOCKLY_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t.openBlockly}
        </a>
        <a
          className={clsx(button, 'border-2 border-solid border-white/70 !text-white hover:bg-white/10')}
          href={TUTORIALS_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t.tutorials}
        </a>
      </div>
    </div>
  )
}

export default function BlocklyOverview() {
  const { i18n } = useDocusaurusContext()
  const t = content[i18n.currentLocale] || content.de
  const img = useBaseUrl('/img/blockly/')
  const startHref = useBaseUrl(DOCS_START)

  const externalLinks = {
    [t.links.blockly]: BLOCKLY_URL,
    [t.links.tutorials]: TUTORIALS_URL,
    [t.links.github]: GITHUB_URL,
  }
  const tabs = [
    { label: t.tabs.categories, render: () => <Categories t={t.categories} /> },
    { label: t.tabs.features, render: () => <Features t={t.features} img={img} /> },
  ]
  const [activeTab, setActiveTab] = useState(tabs[0].label)

  return (
    <div className={styles.root}>
      <div className="mb-8 flex flex-col items-start justify-between md:flex-row">
        <div className="flex-1">
          <h1 className="text-4xl font-bold text-black dark:text-gray-100">{t.header.title}</h1>
          <p className="mb-8 text-lg text-black dark:text-gray-100">{t.header.lead}</p>
          <ButtonWithText href={startHref} title={t.header.start} />
        </div>
        <div className="ml-0 mt-4 md:ml-9 md:mt-0">
          <ImageWithText
            src={`${img}blockly-overview-example-image.webp`}
            alt={t.header.imageAlt}
            title={t.header.imageTitle}
          />
        </div>
      </div>

      <div className="my-8 flex-col space-y-8">
        <NavGreen
          topTabs={Object.keys(externalLinks)}
          activeTab={null}
          onTabChange={tab => window.open(externalLinks[tab], '_blank', 'noopener')}
        />

        <NavWhite bottomTabs={tabs.map(tab => tab.label)} activeTab={activeTab} onTabChange={setActiveTab} />

        <div className="rounded-xl border border-solid border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-200">
          {tabs.map(tab => (
            <div key={tab.label} className={activeTab === tab.label ? '' : 'hidden'}>
              {tab.render()}
            </div>
          ))}
        </div>

        <CallToAction t={t.close} />
      </div>
    </div>
  )
}
