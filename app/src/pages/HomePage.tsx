import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight, CheckCircle2, FlaskConical, Microscope, Gauge, Headphones, Settings2,
  Leaf, Bot, Layers, ShieldCheck, ChevronRight, Beaker, Disc3,
  Waves, Filter, CircleDot, Fan,
} from 'lucide-react'
import SEO from '@/components/SEO'
import Img from '@/components/Img'
import HeroVideo from '@/components/HeroVideo'
import MarqueeStrip from '@/components/MarqueeStrip'
import { AUTHORIZED_PARTNERS } from '@/components/PartnerLogos'
import AnimatedCounter from '@/components/AnimatedCounter'
import { useLanguage } from '@/i18n/LanguageContext'
import { ALL_CATEGORIES, solutions, CATEGORY_LABELS, type Solution } from '@/data/services'
import { customers, verticals as ALL_VERTICALS } from '@/data/customers'
import { treatmentPrograms, labCapabilities } from '@/data/industrialChemicals'
import { l } from '@/i18n/bilingual'

const SOLUTION_CATEGORIES: Solution['category'][] = ALL_CATEGORIES

const TRUST_STATS = [
  { value: '15+', label: { en: 'Years operating',          th: 'ปีที่ดำเนินงาน' } },
  { value: '22+', label: { en: 'Named Thai customers',    th: 'ลูกค้าองค์กรในไทย' } },
  { value: '5',   label: { en: 'Chemical programs',       th: 'โปรแกรมสารเคมี' } },
  { value: '26',  label: { en: 'Service lines',          th: 'สายบริการ' } },
  { value: 'NSF', label: { en: 'Acceptable product lines', th: 'ผลิตภัณฑ์ที่สอดคล้องข้อกำหนด NSF' } },
]

const WHY_US = [
  { Icon: Layers,        title: { en: 'Single-source capability',      th: 'ศูนย์บริการครบวงจร' }, body: { en: 'Chemicals, equipment, plants, separation systems and technical services from one accountable team.', th: 'สารเคมี อุปกรณ์ โรงงาน ระบบแยก และบริการทางเทคนิค จากทีมเดียว' } },
  { Icon: FlaskConical,  title: { en: 'In-house analytical lab',       th: 'ห้องปฏิบัติการภายใน' }, body: { en: 'Water analysis, ion chromatography, microbiological research, membrane autopsy, deposit and resin analysis in Bangkok.', th: 'วิเคราะห์น้ำ โครมาโทกราฟีไอออนิกส์ วิจัยจุลินทรีย์ ชันสูตรเมมเบรน วิเคราะห์คราบและเรซิน ในกรุงเทพฯ' } },
  { Icon: Gauge,         title: { en: 'Programs built from data',      th: 'โปรแกรมจากข้อมูลจริง' }, body: { en: 'Raw-water survey, recovery target, operating conditions and environmental limits shape every recommendation.', th: 'การสำรวจน้ำดิบ เป้าการนำกลับมาใช้ สภาพการทำงาน และข้อจำกัดด้านสิ่งแวดล้อม' } },
  { Icon: Headphones,    title: { en: 'Responsive technical support', th: 'ซัพพอร์ตทางเทคนิค' }, body: { en: 'On-site quality control, start-up support, maintenance and permanent assistance after commissioning.', th: 'ควบคุมคุณภาพหน้างาน เปิดเครื่อง บำรุงรักษา และสนใจต่อเนื่องหลังส่งมอบ' } },
  { Icon: Settings2,     title: { en: 'Operational continuity',      th: 'ความต่อเนื่องในการเดินเครื่อง' }, body: { en: 'Robotic sludge systems and retrievable equipment reduce shutdown time and confined-space exposure.', th: 'ระบบหุ่นยนต์กำจัดตะกอนและอุปกรณ์แบบดึงขึ้นได้ลดเวลาหยุดเครื่องและความเสี่ยงในพื้นที่จำกัด' } },
  { Icon: Leaf,          title: { en: 'Water and energy efficiency',  th: 'น้ำและพลังงานอย่างมีประสิทธิภาพ' }, body: { en: 'Solutions designed to reduce consumption, enable reuse and protect equipment across its useful life.', th: 'ออกแบบเพื่อลดการใช้น้ำ ใช้ซ้ำได้ และปกป้องอุปกรณ์ตลอดอายุการใช้งาน' } },
] as const

export default function HomePage() {
  const { t, locale } = useLanguage()
  const publicCustomers = customers.filter((customer) => customer.public).slice(0, 12)
  const programGroups = [
    { key: 'boiler', label: 'Boiler water', slug: 'boiler-water-treatment-chemical' },
    { key: 'cooling', label: 'Cooling water', slug: 'cooling-water-treatment-chemical' },
    { key: 'ro', label: 'RO / membrane', slug: 'ro-membrane-treatment-chemical' },
    { key: 'wastewater', label: 'Raw & wastewater', slug: 'waste-water-treatment-chemical' },
  ] as const

  return (
    <>
      <SEO path="/" />

      {/* Hero — looping video backdrop (desktop) with rotating copy */}
      <HeroVideo />

      {/* Animated trust strip */}
      <section className="border-b border-hairline bg-canvas">
        <div className="container-mx grid grid-cols-2 divide-x divide-hairline py-8 sm:grid-cols-3 lg:grid-cols-5">
          {TRUST_STATS.map((stat) => (
            <div key={stat.label.en} className="px-3 py-4 text-center lg:px-6">
              <AnimatedCounter
                value={stat.value}
                className="tnum block text-display-md font-semibold tracking-tight text-ink lg:text-display-lg"
              />
              <span className="mt-1 block text-caption uppercase tracking-wider text-ink-subtle">
                {stat.label[locale]}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Authorized Dealer in Thailand — single animated trust strip with the 4 real partner brands */}
      <MarqueeStrip
        items={AUTHORIZED_PARTNERS}
        speed={36}
        label={{ en: 'Representing world-class industrial solutions', th: 'ตัวแทนโซลูชันอุตสาหกรรมระดับโลก' }}
      />

      {/* Six solution categories with hero photos */}
      <section className="bg-canvas section-y">
        <div className="container-mx">
          <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow mb-3">{locale === 'th' ? 'ผลิตภัณฑ์และโซลูชัน' : 'Products & Solutions'}</p>
              <h2 className="text-display-md text-balance text-ink sm:text-display-lg lg:text-display-xl">
                {locale === 'th' ? 'เจ็ดหมวดที่ครอบคลุมวงจรน้ำและพลังงานอุตสาหกรรม' : 'Seven categories spanning the industrial water and energy cycle.'}
              </h2>
            </div>
            <Link to="/solutions" className="btn-secondary self-start">
              {t('common.viewAll')} {t('nav.solutions')}
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SOLUTION_CATEGORIES.map((category, index) => {
              const products = solutions.filter((solution) => solution.category === category)
              const sample = products[0]
              const heroImage = sample?.hero ?? `/media/industry-${category}.jpg`
              const Icon = ICONS[index] ?? Beaker
              return (
                <motion.article
                  key={category}
                  initial={{ opacity: 1, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: index * 0.04 }}
                  whileHover={{ y: -4 }}
                  className="group card-feature flex h-full flex-col overflow-hidden p-0 shadow-level-1 hover:shadow-level-2"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Img
                      src={heroImage}
                      fallbackSrc="/images/services/serv-1.jpg"
                      alt={l(CATEGORY_LABELS[category], locale)}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-canvas/85 via-canvas/30 to-transparent" />
                    {/* Solid, not glass: a 70%-opaque blurred pill sat on top of
                        photography of unpredictable brightness, so legibility
                        varied per image. A flat white chip is always readable. */}
                    <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-md bg-surface-1 px-3 py-1.5 text-caption font-medium text-ink shadow-level-1">
                      <Icon className="h-3.5 w-3.5 text-primary" />
                      {l(CATEGORY_LABELS[category], locale)}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <ul className="space-y-1.5">
                      {products.slice(0, 4).map((product) => (
                        <li key={product.slug}>
                          <Link
                            to={`/solutions/${category}/${product.slug}`}
                            className="flex items-center justify-between gap-3 text-body-sm text-ink-muted hover:text-primary"
                          >
                            <span>{l(product.title, locale)}</span>
                            <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-50" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <Link
                      to={`/solutions/${category}`}
                      className="mt-6 inline-flex items-center gap-1 text-body-sm font-medium text-primary"
                    >
                      {t('common.viewAll')} <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Chemical programs — rendered as a real table */}
      <section className="bg-canvas-soft section-y">
        <div className="container-mx">
          <div className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end">
            <div>
              <p className="eyebrow mb-3">{locale === 'th' ? 'โปรแกรมสารเคมี' : 'Chemical programs'}</p>
              <h2 className="text-display-md text-balance text-ink sm:text-display-lg">
                {locale === 'th' ? 'โปรแกรมจัดกลุ่มตามระบบ' : 'Programs grouped by operating system.'}
              </h2>
            </div>
            <p className="text-body-lg text-ink-muted">
              {locale === 'th'
                ? 'ข้อมูลจากเอกสารการตลาดของกู๊ดลัค แสดงผลบนเว็บไซต์โดยตรง'
                : 'Information drawn from Good Luck’s water-treatment marketing documents, displayed directly on the website.'}
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-hairline bg-canvas shadow-level-2">
            <table className="w-full text-left chem-table">
              <thead>
                <tr className="bg-surface-2">
                  <th className="px-6 py-4 text-eyebrow uppercase tracking-widest text-ink-subtle">Program</th>
                  <th className="px-6 py-4 text-eyebrow uppercase tracking-widest text-ink-subtle">Products and treatments</th>
                  <th className="px-6 py-4 text-eyebrow uppercase tracking-widest text-ink-subtle">Explore</th>
                </tr>
              </thead>
              <tbody>
                {programGroups.map((group) => {
                  const programs = treatmentPrograms.filter((program) => program.category === group.key)
                  return (
                    <tr key={group.key} className="border-t border-hairline transition-colors hover:bg-surface-1/60">
                      <td className="px-6 py-5 align-top text-body font-semibold text-ink" data-label="Program">
                        {group.label}
                      </td>
                      <td className="px-6 py-5 align-top" data-label="Products">
                        <div className="flex flex-wrap gap-2">
                          {programs.map((program) => (
                            <span key={program.id} className="pill-tag-soft">{l(program.name, locale)}</span>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-5 align-top" data-label="Explore">
                        <Link to={`/solutions/chemicals/${group.slug}`} className="inline-flex items-center gap-1 text-body-sm font-medium text-primary">
                          View program <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Why Choose Us — animated hover cards */}
      <section className="bg-canvas section-y">
        <div className="container-mx">
          <div className="mb-12 max-w-2xl">
            <p className="eyebrow mb-3">{locale === 'th' ? 'ทำไมเลือกกู๊ดลัค' : 'Why choose Good Luck'}</p>
            <h2 className="text-display-md text-balance text-ink sm:text-display-lg lg:text-display-xl">
              {locale === 'th' ? 'ความเชี่ยวชาญทางเทคนิค ก่อน ระหว่าง และหลังงานขาย' : 'Technical depth before, during and after the sale.'}
            </h2>
          </div>

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_US.map(({ Icon, body }, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 1, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                whileHover={{ y: -4 }}
                className="card-feature flex h-full flex-col shadow-level-1 hover:shadow-level-2"
              >
                <span className="icon-tile-10"><Icon className="h-5 w-5" /></span>
                <h3 className="mt-5 text-heading-md text-ink">{(WHY_US[index]!.title as Record<'en' | 'th', string>)[locale]}</h3>
                <p className="mt-2 text-body text-ink-muted">{(body as Record<'en' | 'th', string>)[locale]}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* Robotic sludge flagship — editorial split with photo + capability cards */}
      <section className="relative overflow-hidden bg-brand-dark section-y">
        <div className="container-mx relative grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-3 text-primary-on-dark">{locale === 'th' ? 'เรื่องราว' : 'Flagship specialty'}</p>
            <h2 className="text-display-md text-balance text-white sm:text-display-lg">
              {locale === 'th'
                ? 'หุ่นยนต์กำจัดตะกอน — โดยไม่ต้องปิดโรงงาน'
                : 'Robotic sludge removal — without shutting down your facility.'}
            </h2>
            <p className="mt-6 text-body-lg text-white/80">
              {locale === 'th'
                ? 'หุ่นยนต์ไฮดรอลิกทำงานใต้น้ำหรือในบรรยากาศที่ไวไฟ ในโครงสร้างปิดที่ซับซ้อน — ลดความเสี่ยงของผู้ปฏิบัติงานและระยะเวลาหยุดเครื่อง'
                : 'Hydraulically controlled robotic machines work submerged or in flammable atmospheres inside complex closed structures — reducing operator exposure and eliminating shutdown cost.'}
            </p>
            <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                { en: 'No facility shutdown', th: 'ไม่ต้องหยุดโรงงาน' },
                { en: 'Submerged / hazardous-area rated', th: 'ใช้งานใต้น้ำ/พื้นที่อันตราย' },
                { en: 'Dry cake for easier disposal', th: 'ตะกอนแห้งกำจัดง่าย' },
                { en: 'Water recycled in the loop', th: 'น้ำหมุนเวียนกลับเข้าระบบ' },
              ].map((item) => (
                <li key={item.en} className="flex items-start gap-2 text-body text-white/85">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-primary-on-dark" />
                  {locale === 'th' ? item.th : item.en}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/solutions/sludge" className="btn-primary">
                {locale === 'th' ? 'สำรวจบริการ' : 'Explore the service'}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/data-center" className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/5 px-4 py-2 text-button font-medium text-white hover:bg-white/10 transition-colors">
                {locale === 'th' ? 'ดูภาพหน้างาน' : 'See field photos'}
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 self-center">
            {[
              { name: { en: 'Refineries',      th: 'โรงกลั่น' },         desc: { en: 'Oily basins & separators', th: 'บ่อน้ำมันและตัวแยก' } },
              { name: { en: 'Petrochemical',  th: 'ปิโตรเคมี' },       desc: { en: 'Closed-structure sludge',   th: 'ตะกอนในโครงสร้างปิด' } },
              { name: { en: 'Power plants',   th: 'โรงไฟฟ้า' },       desc: { en: 'Cooling-tower basins',       th: 'บ่อหอทำน้ำเย็น' } },
              { name: { en: 'ETP / STP',      th: 'ระบบบำบัดน้ำเสีย' }, desc: { en: 'Tank sludge without drain',  th: 'ตะกอนถังโดยไม่ต้องระบาย' } },
            ].map((useCase) => (
              <div key={useCase.name.en} className="card-pricing-featured rounded-2xl">
                <p className="text-micro uppercase tracking-widest text-primary-on-dark">{useCase.name[locale]}</p>
                <p className="mt-3 text-body-sm font-medium text-white">{useCase.desc[locale]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lab capability */}
      <section className="bg-canvas-soft section-y">
        <div className="container-mx grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="eyebrow mb-3">{t('home.trust.lab')}</p>
            <h2 className="text-display-md text-balance text-ink sm:text-display-lg">
              {locale === 'th' ? 'ห้องปฏิบัติการกรุงเทพฯ — โปรแกรมขับเคลื่อนด้วยข้อมูล' : 'Bangkok lab — your program runs on data.'}
            </h2>
            <p className="mt-5 text-body-lg text-ink-muted">
              {locale === 'th'
                ? 'ห้องปฏิบัติการภายในให้บริการวิเคราะห์น้ำ โครมาโทกราฟีไอออนิกส์ วิจัยจุลินทรีย์ ผ่าดูเมมเบรน วิเคราะห์คราบ และควบคุมคุณภาพหน้างาน'
                : 'In-house lab delivers water analysis, ion chromatography, microbiological research, membrane autopsy, deposit determination, and on-site QC.'}
            </p>
            <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                { Icon: Microscope, label: { en: 'Membrane autopsy',          th: 'การผ่าดูเมมเบรน' } },
                { Icon: Beaker,     label: { en: 'Resin health analysis',     th: 'วิเคราะห์สุขภาพเรซิน' } },
                { Icon: FlaskConical, label: { en: 'Anion / cation quantification', th: 'วัดแอนไอออน/แคทไอออน' } },
                { Icon: ShieldCheck, label: { en: 'On-site quality control',  th: 'ควบคุมคุณภาพหน้างาน' } },
              ].map(({ Icon, label }) => (
                <li key={label.en} className="card-feature flex items-center gap-3">
                  <span className="icon-tile-10"><Icon className="h-5 w-5" /></span>
                  <span className="text-body-sm text-ink">{locale === 'th' ? label.th : label.en}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Illustrative, NOT live telemetry. These figures are a representative
              example of the parameters we report back, not readings from a real
              sample — labelled as such so the panel cannot be misread as a live
              feed. Swap for real lab output if/when it is wired up. */}
          <div className="card-pricing overflow-hidden p-0">
            <div className="border-b border-hairline p-5">
              <p className="text-eyebrow uppercase tracking-widest text-ink-subtle">
                {locale === 'th' ? 'ห้องปฏิบัติการกรุงเทพฯ · ตัวอย่างรายงาน' : 'Bangkok lab · example report'}
              </p>
              <p className="mt-1 text-body-sm font-medium text-ink">
                {locale === 'th' ? 'พารามิเตอร์ที่เรารายงานให้คุณ' : 'Parameters we report back to you'}
              </p>
            </div>
            <div className="p-5">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[
                  { k: 'Feed TDS',  v: '480 ppm' },
                  { k: 'Cond. pH',  v: '8.7' },
                  { k: 'Iron',      v: '0.06 ppm' },
                  { k: 'Hardness',  v: '62 ppm' },
                  { k: 'ORP',       v: '+245 mV' },
                  { k: 'Free Cl₂',  v: '0.4 ppm' },
                ].map((m) => (
                  <div key={m.k} className="rounded-md bg-surface-2 p-3">
                    <div className="text-caption text-ink-subtle">{m.k}</div>
                    <div className="tnum text-heading-md text-ink">{m.v}</div>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-micro text-ink-subtle">
                {locale === 'th'
                  ? 'ตัวเลขข้างต้นเป็นตัวอย่างประกอบ ไม่ใช่ผลวิเคราะห์จริง'
                  : 'Example values shown for illustration — not a live sample reading.'}
              </p>
              <div className="mt-5 overflow-hidden rounded-md border border-hairline">
                <table className="w-full">
                  <tbody>
                    {labCapabilities.slice(0, 5).map((capability, index) => (
                      <tr key={index} className="border-t border-hairline first:border-t-0">
                        <td className="px-3 py-2 text-body-sm text-ink-muted">{l(capability, locale)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries and named customers — image grid */}
      <section className="bg-canvas section-y">
        <div className="container-mx">
          <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow mb-3">{t('nav.industries')}</p>
              <h2 className="text-display-md text-balance text-ink sm:text-display-lg lg:text-display-xl">
                {locale === 'th' ? 'ประสบการณ์ตรงในอุตสาหกรรมของคุณ' : 'Direct vertical experience in your industry.'}
              </h2>
            </div>
            <Link to="/industries" className="btn-secondary self-start">
              {locale === 'th' ? 'ดูอุตสาหกรรมทั้งหมด' : 'Browse industries'}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {ALL_VERTICALS.map((vertical, index) => (
              <li
                key={index}
                className="rounded-md border border-hairline bg-surface-1 px-3 py-2.5 text-body-sm text-ink transition-colors hover:border-hairline-strong"
              >
                {/* Eleven industries previously each carried an identical
                    Droplets icon. Repeating one glyph across a list adds no
                    information and reads as filler; the words are the content. */}
                {l(vertical, locale)}
              </li>
            ))}
          </ul>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {publicCustomers.slice(0, 9).map((customer, index) => (
              <motion.article
                key={customer.name}
                initial={{ opacity: 1, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                className="card-feature flex flex-col gap-2 p-5"
              >
                {/* No icon. Every one of these cards previously carried the
                    same Sparkles glyph, which conveyed nothing and is a
                    hallmark of generated layouts. The space now holds what we
                    actually supply this customer — real, specific, scannable. */}
                <p className="text-body font-semibold leading-snug text-ink">{customer.name}</p>
                <p className="text-caption text-ink-subtle">{l(customer.vertical, locale)}</p>
                {customer.products.length > 0 && (
                  <ul className="mt-1 flex flex-wrap gap-1.5">
                    {customer.products.slice(0, 4).map((p, i) => (
                      <li key={i} className="pill-tag-soft">{l(p, locale)}</li>
                    ))}
                  </ul>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mesh-hero">
        <div className="container-mx section-y text-center">
          <h2 className="mx-auto max-w-3xl text-display-md text-balance text-ink sm:text-display-lg lg:text-display-xl">
            {locale === 'th' ? 'พร้อมออกแบบโปรแกรมน้ำของคุณ?' : 'Ready to engineer your water program?'}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-body-lg text-ink-muted">
            {locale === 'th'
              ? 'บอกแหล่งน้ำและความท้าทาย เราตอบกลับภายใน 1 วันทำการ'
              : 'Tell us about your facility and water challenge — we reply within one business day.'}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/quote" className="btn-primary">
              {t('nav.quote')}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contact" className="btn-secondary">
              {t('nav.contact')}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

const ICONS = [Beaker, Waves, Filter, CircleDot, Disc3, Bot, Fan] as const