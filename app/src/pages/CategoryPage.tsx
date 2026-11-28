import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SEO from '@/components/SEO'
import { useLanguage } from '@/i18n/LanguageContext'
import {
  ALL_CATEGORIES, CATEGORY_LABELS, getSolutionsByCategory, type Solution,
} from '@/data/services'
import { l } from '@/i18n/bilingual'
import NotFoundPage from './NotFoundPage'

const validCategories: Solution['category'][] = ALL_CATEGORIES

export default function CategoryPage() {
  const { category } = useParams<{ category: string }>()
  const { t, locale } = useLanguage()

  if (!category || !validCategories.includes(category as Solution['category'])) {
    return <NotFoundPage />
  }

  const cat = category as Solution['category']
  const items = getSolutionsByCategory(cat)

  return (
    <>
      <SEO title={CATEGORY_LABELS[cat][locale]} path={`/solutions/${cat}`} />

      <section className="page-hero">
        <div className="container-mx">
          <p className="eyebrow mb-3">{t('nav.solutions')}</p>
          <h1 className="text-display-md sm:text-display-lg lg:text-display-xl text-ink max-w-4xl text-balance">
            {CATEGORY_LABELS[cat][locale]}
          </h1>
          <p className="mt-4 text-body text-ink-subtle">
            {items.length} {locale === 'th' ? 'รายการ' : 'solutions'} · {t('home.solutions.subtitle')}
          </p>
        </div>
      </section>

      <section className="section-y">
        <div className="container-mx">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((s, i) => (
              <motion.div
                key={s.slug}
                initial={{ opacity: 1, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: (i % 9) * 0.04 }}
                whileHover={{ y: -4 }}
                className="shadow-level-1 hover:shadow-level-2 rounded-lg"
              >
                <Link
                  to={`/solutions/${cat}/${s.slug}`}
                  className="card-feature group flex h-full flex-col"
                >
                  <h3 className="text-heading-md text-ink">{l(s.title, locale)}</h3>
                  <p className="mt-2 text-body text-ink-muted">{l(s.tagline, locale)}</p>
                  <span className="mt-auto pt-6 inline-flex items-center gap-1 text-body-sm font-medium text-primary">
                    {t('common.learnMore')}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="mt-16">
            <p className="eyebrow mb-3">{t('nav.solutions')}</p>
            <h2 className="text-display-md text-ink">{locale === 'th' ? 'หมวดหมู่อื่น' : 'Other categories'}</h2>
            <div className="mt-6 flex flex-wrap gap-2">
              {validCategories
                .filter((c) => c !== cat)
                .map((c) => (
                  <Link
                    key={c}
                    to={`/solutions/${c}`}
                    className="rounded-md border border-hairline-strong px-3 py-2 text-caption text-ink-muted hover:border-primary hover:text-primary transition-colors"
                  >
                    {CATEGORY_LABELS[c][locale]}
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}