import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight, Layers, Shirt, Fish, FlaskConical, Newspaper, Factory,
  CircleDot, Zap, Leaf, Building2, TreePine,
} from 'lucide-react'
import SEO from '@/components/SEO'
import { useLanguage } from '@/i18n/LanguageContext'
import { customers, verticals } from '@/data/customers'
import { l } from '@/i18n/bilingual'

const VERTICAL_ICONS: [RegExp, typeof Layers][] = [
  [/textile|dye/i, Shirt],
  [/aquacultur|fish/i, Fish],
  [/specialty chem/i, FlaskConical],
  [/print|pulp/i, Newspaper],
  [/rubber/i, CircleDot],
  [/paper/i, Newspaper],
  [/power|energy/i, Zap],
  [/palm/i, Leaf],
  [/construction/i, Building2],
  [/wood/i, TreePine],
  [/industrial/i, Factory],
]

function iconForVertical(label: string) {
  return VERTICAL_ICONS.find(([re]) => re.test(label))?.[1] ?? Layers
}

export default function IndustriesPage() {
  const { locale, t: t } = useLanguage()
  const grouped = verticals.map((v) => ({
    vertical: v,
    items: customers.filter((c) => l(c.vertical, locale) === l(v, locale) && c.public),
  }))

  return (
    <>
      <SEO
        title={locale === 'th' ? 'อุตสาหกรรมที่ให้บริการ' : 'Industries we serve'}
        description="Textile, paper, power, palm oil, rubber, aquaculture, construction materials, specialty chemicals."
        path="/industries"
      />

      <section className="page-hero">
        <div className="container-mx">
          <p className="eyebrow mb-3">{t('nav.industries')}</p>
          <h1 className="text-display-md sm:text-display-lg lg:text-display-xl text-ink max-w-4xl text-balance">
            {locale === 'th'
              ? 'ประสบการณ์ตรงในอุตสาหกรรมของคุณ'
              : 'Direct vertical experience in your industry.'}
          </h1>
          <p className="mt-6 max-w-3xl text-body-lg text-ink-muted">
            {locale === 'th'
              ? 'ลูกค้าของเราตั้งแต่โรงงานสิ่งทอไปจนถึงโรงไฟฟ้า โรงงานน้ำมันปาล์ม ไปจนถึงผู้ผลิตกระดาษ เรามีประสบการณ์ภาคสนามตรงในสภาพแวดล้อมของคุณ'
              : 'From textile mills to refineries, palm-oil processors to paper mills — we have field experience in your environment.'}
          </p>
        </div>
      </section>

      <section className="section-y">
        <div className="container-mx space-y-12">
          {grouped.map(({ vertical, items }, i) => {
            const Icon = iconForVertical(vertical.en)
            return (
            <motion.div
              key={i}
              initial={{ opacity: 1, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="icon-tile-10"><Icon className="h-5 w-5" /></span>
                <h2 className="text-display-md text-ink">{l(vertical, locale)}</h2>
              </div>
              <p className="text-body text-ink-muted mb-6">
                {locale === 'th'
                  ? `การใช้งานทั่วไปใน${l(vertical, locale)}: การบำบัดน้ำเสีย การนำน้ำกลับมาใช้ใหม่ โปรแกรมสารเคมีสำหรับหม้อน้ำและหอทำน้ำเย็น`
                  : `Common applications in ${l(vertical, locale)}: wastewater treatment, water reuse, boiler / cooling-tower chemistry programs, and process-side filtration.`}
              </p>
              {items.length > 0 ? (
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((c, j) => (
                    <motion.li
                      key={c.name}
                      initial={{ opacity: 1, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{ duration: 0.3, delay: j * 0.03 }}
                      whileHover={{ y: -3 }}
                      className="card-feature flex items-center justify-between shadow-level-1 hover:shadow-level-2"
                    >
                      <span className="text-body-sm font-medium text-ink">{c.name}</span>
                      <span className="pill-tag-soft">{l(c.vertical, locale)}</span>
                    </motion.li>
                  ))}
                </ul>
              ) : (
                <p className="text-caption text-ink-subtle">
                  {locale === 'th' ? 'รายชื่อลูกค้าในอุตสาหกรรมนี้มีให้ตามคำขอ' : 'Customer references in this vertical available on request.'}
                </p>
              )}
            </motion.div>
            )
          })}

          <div className="card-pricing-featured mt-12">
            <p className="text-micro uppercase text-ink-subtle mb-2">{t('common.viewAll')}</p>
            <h3 className="text-display-md text-ink text-balance">
              {locale === 'th' ? 'ไม่เห็นอุตสาหกรรมของคุณ?' : "Don't see your industry?"}
            </h3>
            <p className="mt-4 text-body text-ink-muted">
              {locale === 'th'
                ? 'เราทำงานในหลายอุตสาหกรรมที่ไม่ได้อยู่ในรายการนี้ พูดคุยกับเราเกี่ยวกับความท้าทายเฉพาะของคุณ'
                : 'We serve verticals not listed here. Talk to us about your specific challenge.'}
            </p>
            <Link to="/quote" className="btn-primary mt-6">
              {t('nav.quote')}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}