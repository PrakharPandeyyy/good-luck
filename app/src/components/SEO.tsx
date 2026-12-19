import { useEffect } from 'react'
import { useLanguage } from '@/i18n/LanguageContext'
import { site } from '@/data/site'

interface SEOProps {
  title?: string
  description?: string
  path?: string
}

const DEFAULT_DESC =
  'Water-treatment chemicals, treatment plants, industrial chemicals, filtration, ' +
  'aeration, separation equipment, laboratory support and robotic sludge-removal ' +
  'services from Bangkok, Thailand.'

/** Create-or-update a <meta>/<link> in <head>, keyed by attribute. */
function setTag(
  tag: 'meta' | 'link',
  keyAttr: 'name' | 'property' | 'rel',
  keyValue: string,
  valueAttr: 'content' | 'href',
  value: string,
) {
  let el = document.head.querySelector<HTMLElement>(`${tag}[${keyAttr}="${keyValue}"]`)
  if (!el) {
    el = document.createElement(tag)
    el.setAttribute(keyAttr, keyValue)
    document.head.appendChild(el)
  }
  el.setAttribute(valueAttr, value)
}

/**
 * Per-page document metadata.
 *
 * Previously react-helmet-async. That worked in dev but silently did nothing
 * in the production build on a direct page load: every route served the
 * fallback title from index.html and emitted no canonical at all, so all 34
 * product pages would have competed in search results under one identical
 * title. The library is effectively unmaintained and interacts badly with
 * route-level React.lazy inside Suspense, which is how every page here loads.
 *
 * Writing to document.head directly is a few lines, has no dependency, and is
 * verifiable. Note the inherent limit of any client-side approach: crawlers
 * that execute JavaScript (Google) see these tags, but most social-preview
 * scrapers do not. Pre-rendering each route to static HTML at build time is
 * what fixes that, and is the reason the build emits real HTML per route.
 */
export default function SEO({ title, description, path = '' }: SEOProps) {
  const { locale } = useLanguage()

  const fullTitle = title
    ? `${title} · ${site.shortName}`
    : `${site.name} — Chemicals, plants, equipment and industrial services.`
  const desc = description ?? DEFAULT_DESC
  const url = `${site.url}${path}`

  useEffect(() => {
    document.title = fullTitle
    document.documentElement.lang = locale

    setTag('meta', 'name', 'description', 'content', desc)
    setTag('link', 'rel', 'canonical', 'href', url)

    setTag('meta', 'property', 'og:title', 'content', fullTitle)
    setTag('meta', 'property', 'og:description', 'content', desc)
    setTag('meta', 'property', 'og:url', 'content', url)
    setTag('meta', 'property', 'og:type', 'content', 'website')
    setTag('meta', 'property', 'og:locale', 'content', locale === 'th' ? 'th_TH' : 'en_TH')
    setTag('meta', 'property', 'og:locale:alternate', 'content', locale === 'th' ? 'en_TH' : 'th_TH')

    setTag('meta', 'name', 'twitter:card', 'content', 'summary_large_image')
    setTag('meta', 'name', 'twitter:title', 'content', fullTitle)
    setTag('meta', 'name', 'twitter:description', 'content', desc)
  }, [fullTitle, desc, url, locale])

  return null
}
