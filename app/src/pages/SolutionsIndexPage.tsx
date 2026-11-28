import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SEO from '@/components/SEO'
import { useLanguage } from '@/i18n/LanguageContext'
import { ALL_CATEGORIES, solutions, CATEGORY_LABELS } from '@/data/services'
import { l } from '@/i18n/bilingual'

const CATS = ALL_CATEGORIES

export default function SolutionsIndexPage() {
  const { t, locale } = useLanguage()
  return (
    <>
      <SEO title={t('nav.solutions')} path="/solutions" />

      <section className="page-hero">
        <div className="container-mx">
          <p className="eyebrow mb-3">{t('nav.solutions')}</p>
          <h1 className="text-display-md sm:text-display-lg lg:text-display-xl text-ink max-w-4xl text-balance">
            {t('home.solutions.title')}
          </h1>
          <p className="mt-6 max-w-3xl text-body-lg text-ink-muted">
            {t('home.solutions.subtitle')}
          </p>
        </div>
      </section>

      <section className="section-y">
        <div className="container-mx space-y-12">
          {CATS.map((cat) => {
            const items = solutions.filter((s) => s.category === cat)
            return (
              <div key={cat}>
                <div className="flex items-end justify-between mb-6">
                  <div>
                    <p className="eyebrow mb-2">{t('nav.solutions')}</p>
                    <h2 className="text-display-md text-ink">{CATEGORY_LABELS[cat][locale]}</h2>
                  </div>
                  <Link
                    to={`/solutions/${cat}`}
                    className="hidden sm:inline-flex items-center gap-1 text-body-sm font-medium"
                  >
                    {t('common.viewAll')}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {items.slice(0, 6).map((s, i) => (
                    <motion.div
                      key={s.slug}
                      initial={{ opacity: 1, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{ duration: 0.35, delay: i * 0.04 }}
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
              </div>
            )
          })}
        </div>
      </section>
    </>
  )
}