import { motion } from 'framer-motion'
import { CheckCircle2, TrendingUp, Award, Headphones, Rocket } from 'lucide-react'
import SEO from '@/components/SEO'
import { useLanguage } from '@/i18n/LanguageContext'

const PILLAR_ICONS = [TrendingUp, Award, Headphones, Rocket] as const

const GLANCE_ITEMS = [
  { en: 'Single-source provider — chemicals + plants + services', th: 'ผู้ให้บริการครบวงจร — สารเคมี โรงงาน และบริการ' },
  { en: 'In-house Bangkok lab — on-site QC + technical advice', th: 'ห้องปฏิบัติการในกรุงเทพฯ — ควบคุมคุณภาพหน้างานและให้คำปรึกษาทางเทคนิค' },
  { en: 'NSF- and Organic-acceptable product lines for regulated customers', th: 'กลุ่มผลิตภัณฑ์ที่สอดคล้องกับข้อกำหนด NSF และ Organic สำหรับลูกค้าที่อยู่ภายใต้ระเบียบดังกล่าว' },
  { en: 'Custom solutions from raw-water surveys', th: 'โซลูชันเฉพาะจากการสำรวจน้ำดิบ' },
  { en: '15+ years of expert troubleshooting', th: 'ประสบการณ์แก้ปัญหากว่า 15 ปี' },
  { en: 'Long-term partnership model', th: 'รูปแบบความร่วมมือระยะยาว' },
] as const

export default function AboutPage() {
  const { t, locale } = useLanguage()

  const pillars = [
    t('about.pillars.1'),
    t('about.pillars.2'),
    t('about.pillars.3'),
    t('about.pillars.4'),
  ]

  return (
    <>
      <SEO title={t('about.title')} path="/about" />

      <section className="page-hero">
        <div className="container-mx">
          <p className="eyebrow mb-3">{t('nav.about')}</p>
          <h1 className="text-display-md sm:text-display-lg lg:text-display-xl text-ink max-w-4xl text-balance">
            {t('about.title')}
          </h1>
          <p className="mt-6 max-w-3xl text-body-lg text-ink-muted">{t('about.lede')}</p>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="section-y">
        <div className="container-mx grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="card-feature flex flex-col">
            <h2 className="text-display-md text-ink">{t('about.mission.title')}</h2>
            <p className="mt-4 text-body text-ink-muted">{t('about.mission.body')}</p>
          </div>
          <div className="card-pricing-featured flex flex-col">
            <h2 className="text-display-md text-ink">{t('about.vision.title')}</h2>
            <p className="mt-4 text-body text-ink-muted">{t('about.vision.body')}</p>
          </div>
        </div>
      </section>

      {/* Four pillars */}
      <section className="mesh-dark-band section-y">
        <div className="container-mx">
          <p className="eyebrow mb-3">{t('about.pillars.title')}</p>
          <h2 className="text-display-md sm:text-display-lg text-ink max-w-3xl text-balance">
            {t('about.pillars.title')}
          </h2>
          <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p, i) => {
              const Icon = PILLAR_ICONS[i] ?? Award
              return (
                <motion.li
                  key={p}
                  initial={{ opacity: 1, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="card-feature flex flex-col shadow-level-1 hover:shadow-level-2"
                >
                  <span className="icon-tile-10"><Icon className="h-5 w-5" /></span>
                  <span className="mt-4 text-heading-sm text-ink">{p}</span>
                </motion.li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* At a glance */}
      <section className="section-y">
        <div className="container-mx grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div>
            <p className="eyebrow mb-3">{locale === 'th' ? 'ภาพรวม' : 'At a glance'}</p>
            <h2 className="text-display-md text-ink">Bangkok · 2009 → 2026</h2>
            <p className="mt-4 text-body text-ink-muted">
              {locale === 'th'
                ? 'บริษัทจัดการน้ำในกรุงเทพฯ ให้บริการลูกค้าองค์กรไทยในหลากหลายอุตสาหกรรม ทั้งสิ่งทอ พลังงาน กระดาษ ปาล์มน้ำมัน การเพาะเลี้ยงสัตว์น้ำ วัสดุก่อสร้าง และสารเคมีพิเศษ'
                : 'A Bangkok-based water-management company serving Thai enterprise customers across textiles, energy, paper, palm oil, aquaculture, construction materials, and specialty chemicals.'}
            </p>
          </div>
          <ul className="lg:col-span-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {GLANCE_ITEMS.map((it, i) => (
              <motion.li
                key={it.en}
                initial={{ opacity: 1, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                whileHover={{ y: -4 }}
                className="card-feature flex items-start gap-3 shadow-level-1 hover:shadow-level-2"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span className="text-body text-ink">{locale === 'th' ? it.th : it.en}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* Tagline */}
      <section className="mesh-hero section-y text-center">
        <div className="container-mx max-w-2xl">
          <p className="eyebrow mb-4">{locale === 'th' ? 'สโลแกน' : 'Tagline'}</p>
          <p className="text-display-lg sm:text-display-xl text-ink text-balance font-light">
            {locale === 'th'
              ? '"ผู้เชี่ยวชาญตัวจริง ผลลัพธ์จริง เดินหน้าตลอด… น้ำ · ผู้คน · อนาคต"'
              : '"Real experts, real results. Always moving forward… Water. People. Future."'}
          </p>
        </div>
      </section>
    </>
  )
}