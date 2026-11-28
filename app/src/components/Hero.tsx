import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '@/i18n/LanguageContext'

/**
 * Hero — Vercel-style stacked: eyebrow → display-lg → body-lg → CTA row.
 * No video, no mesh-SVG, no giant padding. Radial accent from the top only.
 */
export default function Hero() {
  const { t } = useLanguage()
  return (
    <section className="mesh-hero">
      <div className="container-mx relative pt-16 pb-20 sm:pt-24 sm:pb-28 lg:pt-32 lg:pb-32">
        <p className="eyebrow mb-4">{t('brand.pillars')}</p>
        <h1 className="text-display-md sm:text-display-lg lg:text-display-xl text-ink max-w-4xl text-balance">
          {t('brand.hero.title')}
        </h1>
        <p className="mt-6 max-w-2xl text-body-lg text-ink-muted">
          {t('brand.hero.subtitle')}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/quote" className="btn-primary">
            {t('nav.quote')}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/solutions" className="btn-secondary">
            {t('common.viewAll')} · {t('nav.solutions')}
          </Link>
        </div>
      </div>

      {/* Trust strip — single hairline-divided row */}
      <div className="mesh-dark-band">
        <div className="container-mx grid grid-cols-2 divide-x divide-hairline sm:grid-cols-5">
          <Stat value="15+" label={t('home.trust.years')} />
          <Stat value="22+" label={t('home.trust.customers')} />
          <Stat value="1" label={t('home.trust.lab')} hideBelow="sm" />
          <Stat value="10+" label={t('home.trust.verticals')} hideBelow="sm" />
          <Stat value="NSF" label={t('home.trust.certified')} hideBelow="sm" />
        </div>
      </div>
    </section>
  )
}

function Stat({
  value,
  label,
  hideBelow = 'never',
}: {
  value: string
  label: string
  hideBelow?: 'sm' | 'md' | 'never'
}) {
  const cls = [
    'flex flex-col gap-1 py-6 sm:py-8 px-4 sm:px-6 text-center',
    hideBelow === 'sm' ? 'hidden sm:flex' : '',
  ].join(' ')
  return (
    <div className={cls}>
      <div className="tnum text-display-md sm:text-display-lg text-ink">{value}</div>
      <div className="text-caption text-ink-subtle">{label}</div>
    </div>
  )
}