import { Helmet } from 'react-helmet-async'
import { useLanguage } from '@/i18n/LanguageContext'
import { site } from '@/data/site'

interface SEOProps {
  title?: string
  description?: string
  path?: string
}

export default function SEO({ title, description, path = '' }: SEOProps) {
  const { locale } = useLanguage()
  const fullTitle = title
    ? `${title} · ${site.shortName}`
    : `${site.name} — Chemicals, plants, equipment and industrial services.`
  const desc =
    description ??
    'Water-treatment chemicals, treatment plants, industrial chemicals, filtration, aeration, separation equipment, laboratory support and robotic sludge-removal services from Bangkok, Thailand.'
  const url = `${site.url}${path}`
  return (
    <Helmet htmlAttributes={{ lang: locale }}>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content={locale === 'th' ? 'th_TH' : 'en_TH'} />
      <meta property="og:locale:alternate" content={locale === 'th' ? 'en_TH' : 'th_TH'} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
    </Helmet>
  )
}