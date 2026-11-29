import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, AlertTriangle, ArrowLeft, ImageIcon } from 'lucide-react'
import SEO from '@/components/SEO'
import Img from '@/components/Img'
import ProcessFlow from '@/components/ProcessFlow'
import ModelTable from '@/components/ModelTable'
import ResultsChart from '@/components/ResultsChart'
import { useLanguage } from '@/i18n/LanguageContext'
import {
  ALL_CATEGORIES, getSolutionBySlug, getSolutionsByCategory, CATEGORY_LABELS, type Solution,
} from '@/data/services'
import { l } from '@/i18n/bilingual'
import NotFoundPage from './NotFoundPage'

const validCategories: Solution['category'][] = ALL_CATEGORIES

const CATEGORY_FALLBACK: Record<Solution['category'], string[]> = {
  chemicals: ['/media/lab-glassware.jpg', '/media/lab-microscope.jpg', '/media/lab-tech.jpg'],
  plants:    ['/media/industry-pipes.jpg', '/media/industry-steam.jpg', '/media/industrial-robotics.jpg'],
  filtration:['/media/industry-cooling.jpg', '/media/industry-pipes.jpg', '/media/industry-steam.jpg'],
  diffusers: ['/media/industry-steam.jpg', '/media/industrial-robotics.jpg', '/media/industry-pipes.jpg'],
  separation:['/media/industry-refinery.jpg', '/media/industrial-robotics.jpg', '/media/industry-cooling.jpg'],
  sludge:    ['/media/industrial-robotics.jpg', '/media/industry-refinery.jpg', '/media/industry-steam.jpg'],
  fans:      ['/media/industry-cooling.jpg', '/media/industry-steam.jpg', '/media/industry-pipes.jpg'],
}

export default function ServiceDetailPage() {
  const { category, slug } = useParams<{ category: string; slug: string }>()
  const { t, locale } = useLanguage()
  const [activeImage, setActiveImage] = useState<string | null>(null)

  if (!category || !slug || !validCategories.includes(category as Solution['category'])) {
    return <NotFoundPanel />
  }

  const cat = category as Solution['category']
  const solution = getSolutionBySlug(slug)
  if (!solution || solution.category !== cat) {
    return <NotFoundPanel />
  }

  const titleText = l(solution.title, locale)
  const taglineText = l(solution.tagline, locale)
  const descriptionText = l(solution.description, locale)

  const related = getSolutionsByCategory(cat)
    .filter((s) => s.slug !== slug)
    .slice(0, 4)

  // Only this solution's own photography counts. Generic category imagery is a
  // last resort: it is stock that does not depict the product, so a real
  // process diagram is always preferred over it.
  const ownImages = Array.from(new Set(
    [...(solution.gallery ?? []), solution.hero].filter((image): image is string => Boolean(image))
  ))
  const hasProcess = Boolean(solution.process?.length)
  // Lead with the diagram when we have no honest photograph of this product.
  const leadWithDiagram = ownImages.length === 0 && hasProcess
  const images = ownImages.length > 0
    ? ownImages
    : (hasProcess ? [] : CATEGORY_FALLBACK[cat])

  const mainImage = activeImage ?? images[0] ?? null

  return (
    <>
      <SEO
        title={titleText}
        description={taglineText}
        path={`/solutions/${cat}/${slug}`}
      />

      {/* Breadcrumbs */}
      <div className="border-b border-hairline bg-canvas-soft">
        <div className="container-mx flex items-center gap-2 py-3 text-ink-subtle">
          <Link to="/solutions" className="text-caption hover:text-primary">Solutions</Link>
          <span className="text-caption">/</span>
          <Link to={`/solutions/${cat}`} className="text-caption hover:text-primary">
            {l(CATEGORY_LABELS[cat], locale)}
          </Link>
          <span className="text-caption">/</span>
          <span className="text-caption text-ink">{titleText}</span>
        </div>
      </div>

      {/* Page hero */}
      <section className="bg-canvas">
        <div className="container-mx grid grid-cols-1 gap-10 py-12 lg:grid-cols-[1.2fr_1fr] lg:py-16">
          {/* Gallery — or the process diagram, when we have no real photo */}
          <div>
            {leadWithDiagram ? (
              <ProcessFlow
                stages={solution.process!}
                caption={{ en: 'Treatment train', th: 'ลำดับกระบวนการบำบัด' }}
              />
            ) : (
              <div className="overflow-hidden rounded-2xl border border-hairline bg-canvas-soft shadow-level-2">
                {mainImage ? (
                  <Img
                    src={mainImage}
                    alt={titleText}
                    priority="high"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover"
                  />
                ) : (
                  <div className="grid aspect-[16/10] place-items-center bg-canvas-soft">
                    <div className="text-center text-ink-subtle">
                      <ImageIcon className="mx-auto h-10 w-10" />
                      <p className="mt-2 text-body-sm">Image coming soon</p>
                    </div>
                  </div>
                )}
              </div>
            )}
            {images.length > 1 && (
              <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-5">
                {images.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    type="button"
                    onClick={() => setActiveImage(image)}
                    className={[
                      'overflow-hidden rounded-md border bg-canvas transition-all',
                      image === mainImage
                        ? 'border-primary ring-2 ring-primary/30'
                        : 'border-hairline hover:border-hairline-strong',
                    ].join(' ')}
                    aria-label={`Show image ${index + 1}`}
                  >
                    <Img src={image} alt="" loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Hero info */}
          <div>
            <p className="eyebrow mb-3">{l(CATEGORY_LABELS[cat], locale)}</p>
            <h1 className="text-display-md text-balance text-ink sm:text-display-lg lg:text-display-xl">
              {titleText}
            </h1>
            <p className="mt-5 text-body-lg text-ink-muted">{taglineText}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/quote" className="btn-primary">
                {t('nav.quote')}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="btn-secondary">{t('nav.contact')}</Link>
            </div>
            {solution.contentGaps && solution.contentGaps.length > 0 && (
              <div className="mt-6 rounded-md border border-warning/40 bg-warning/10 p-4 text-caption text-warning">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                  <p>
                    {locale === 'th'
                      ? 'หน้านี้อยู่ระหว่างการปรับปรุง — บางส่วนอาจยังคงใช้ข้อความจากเว็บไซต์เวอร์ชันก่อน'
                      : 'This page is being polished — some sections still use legacy copy.'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="bg-canvas-soft section-y">
        <div className="container-mx grid grid-cols-1 gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="eyebrow mb-3">{locale === 'th' ? 'ภาพรวม' : 'Overview'}</p>
            <h2 className="text-display-md text-ink sm:text-display-lg">
              {locale === 'th' ? 'รายละเอียด' : 'How this works'}
            </h2>
            <p className="mt-4 text-body-lg text-ink-muted">{descriptionText}</p>

            {/* Skip when the diagram is already serving as the page hero. */}
            {!leadWithDiagram && solution.process && solution.process.length > 0 && (
              <ProcessFlow
                className="mt-10"
                stages={solution.process}
                caption={{ en: 'Treatment train', th: 'ลำดับกระบวนการบำบัด' }}
              />
            )}

            <h3 className="mt-12 text-heading-lg text-ink">
              {locale === 'th' ? 'ประโยชน์' : 'Benefits'}
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {solution.benefits.map((benefit, i) => (
                <li key={i} className="card-feature flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span className="text-body text-ink">{l(benefit, locale)}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Sidebar CTA + applications */}
          <aside className="space-y-4 lg:sticky lg:top-24 self-start">
            <div className="card-pricing-featured rounded-2xl">
              {/* was text-primary-on-dark (#7FB0EA), a light blue meant for the
                  navy band, sitting on a #EDF3FA card — barely legible. And the
                  eyebrow repeated the heading verbatim. */}
              <p className="text-micro uppercase tracking-widest text-primary">
                {locale === 'th' ? 'ขั้นตอนถัดไป' : 'Next step'}
              </p>
              <h3 className="mt-2 text-display-md text-ink text-balance">
                {t('quote.title')}
              </h3>
              <p className="mt-3 text-body text-ink-muted">{t('quote.subtitle')}</p>
              <Link to="/quote" className="btn-primary mt-6">
                {t('common.learnMore')}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="card-pricing rounded-2xl">
              <p className="eyebrow mb-3">
                {locale === 'th' ? 'การใช้งาน' : 'Applications'}
              </p>
              <ul className="flex flex-wrap gap-2">
                {solution.applications.map((application, i) => (
                  <li key={i} className="pill-tag-soft">{l(application, locale)}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Measured partner results, where they exist */}
      {solution.referenceResults && solution.referenceResults.cases.length > 0 && (
        <section className="bg-canvas section-y">
          <div className="container-mx">
            <div className="mb-8 max-w-2xl">
              <p className="eyebrow mb-3">{locale === 'th' ? 'ผลที่วัดได้' : 'Measured results'}</p>
              <h2 className="text-display-md text-ink sm:text-display-lg">
                {locale === 'th' ? 'ประหยัดพลังงานที่วัดได้จริง' : 'Measured energy savings'}
              </h2>
            </div>
            <ResultsChart results={solution.referenceResults} className="max-w-4xl" />
          </div>
        </section>
      )}

      {/* Model range — only where a real range exists */}
      {solution.models && solution.models.length > 0 && (
        <section className="bg-canvas-soft section-y">
          <div className="container-mx">
            <div className="mb-8 max-w-2xl">
              <p className="eyebrow mb-3">{locale === 'th' ? 'ช่วงรุ่น' : 'Model range'}</p>
              <h2 className="text-display-md text-ink sm:text-display-lg">
                {locale === 'th' ? 'เลือกรุ่นตามภาระงาน' : 'Select by duty'}
              </h2>
            </div>
            <ModelTable series={solution.models} />
          </div>
        </section>
      )}

      {/* Technical specifications — always rendered */}
      <section className="bg-canvas section-y">
        <div className="container-mx">
          <div className="mb-8 max-w-2xl">
            <p className="eyebrow mb-3">{locale === 'th' ? 'ข้อมูลจำเพาะ' : 'Specifications'}</p>
            <h2 className="text-display-md text-ink sm:text-display-lg">
              {locale === 'th' ? 'ข้อมูลผลิตภัณฑ์' : 'Product information'}
            </h2>
          </div>

          <div className="overflow-hidden rounded-2xl border border-hairline bg-canvas shadow-level-2">
            {/* --self-labelled: this table's own first column IS the field name,
                so the mobile card view must not prepend generic "Field"/"Value". */}
            <table className="w-full text-left chem-table chem-table--self-labelled">
              <tbody>
                {(solution.specs && solution.specs.length > 0
                  ? solution.specs.map((row) => ({ label: l(row.label, locale), value: row.value }))
                  : [
                      { label: locale === 'th' ? 'หมวดหมู่' : 'Category', value: l(CATEGORY_LABELS[cat], locale) },
                      { label: locale === 'th' ? 'การใช้งาน' : 'Applications', value: solution.applications.map((item) => l(item, locale)).join(', ') },
                      { label: locale === 'th' ? 'ประโยชน์หลัก' : 'Primary benefits', value: solution.benefits.map((item) => l(item, locale)).join(', ') },
                      { label: locale === 'th' ? 'สถานะข้อมูล' : 'Data status', value: solution.contentGaps?.length ? (locale === 'th' ? 'ยืนยันสเปกโดยละเอียดกับฝ่ายวิศวกรรม' : 'Confirm detailed specification with engineering') : (locale === 'th' ? 'กำหนดค่าตามการใช้งาน' : 'Application-specific configuration') },
                    ]
                ).map((row, i) => (
                  <motion.tr
                    key={`${row.label}-${i}`}
                    initial={{ opacity: 1, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    className={i % 2 === 0 ? 'bg-canvas' : 'bg-canvas-soft'}
                  >
                    <td className="px-6 pt-4 pb-1 align-top text-caption uppercase tracking-wider text-ink-subtle md:w-1/3 md:py-4">{row.label}</td>
                    <td className="px-6 pb-4 pt-0 text-body text-ink md:py-4">{row.value}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-caption text-ink-subtle">
            {locale === 'th'
              ? 'ขนาด วัสดุ และพารามิเตอร์การทำงานขั้นสุดท้ายจะได้รับการยืนยันตามการวิเคราะห์น้ำและสภาพหน้างาน'
              : 'Final sizing, material selection and operating parameters are confirmed against feed-water analysis and site conditions.'}
          </p>
        </div>
      </section>

      {/* Related products */}
      {related.length > 0 && (
        <section className="bg-canvas-soft section-y">
          <div className="container-mx">
            <div className="mb-8 flex items-end justify-between gap-6">
              <h2 className="text-display-md text-ink">
                {locale === 'th' ? 'ที่เกี่ยวข้อง' : 'Related in '}
                {!locale || locale === 'en' ? l(CATEGORY_LABELS[cat], 'en') : null}
                {locale === 'th' ? 'ใน' + l(CATEGORY_LABELS[cat], 'th') : ''}
              </h2>
              <Link to={`/solutions/${cat}`} className="btn-secondary self-start">
                {locale === 'th' ? 'ดูทั้งหมด' : 'View all'}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r, i) => (
                <motion.div
                  key={r.slug}
                  initial={{ opacity: 1, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.35, delay: i * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="shadow-level-1 hover:shadow-level-2 rounded-lg"
                >
                  <Link
                    to={`/solutions/${cat}/${r.slug}`}
                    className="card-feature group flex h-full flex-col overflow-hidden p-0"
                  >
                    <div className="aspect-[16/10] overflow-hidden">
                      <Img
                        src={r.hero ?? `/media/industry-${cat}.jpg`}
                        fallbackSrc="/images/services/serv-1.jpg"
                        alt={l(r.title, locale)}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="text-heading-md text-ink">{l(r.title, locale)}</h3>
                      <p className="mt-1 line-clamp-2 text-body-sm text-ink-muted">{l(r.tagline, locale)}</p>
                      <span className="mt-auto pt-4 inline-flex items-center gap-1 text-caption text-primary">
                        {locale === 'th' ? 'ดูเพิ่มเติม' : 'Learn more'} <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Bottom CTA */}
      <section className="bg-brand-dark relative overflow-hidden">
        <div className="container-mx relative section-y text-center">
          <h2 className="mx-auto max-w-2xl text-display-md text-balance text-white sm:text-display-lg">
            {locale === 'th' ? 'พร้อมเริ่มโครงการของคุณ?' : 'Ready to discuss this product?'}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-body-lg text-white/80">
            {locale === 'th'
              ? 'บอกข้อกำหนดของคุณ เราจะส่งข้อเสนอภายใน 1 วันทำการ'
              : 'Tell us your requirements — we respond within one business day.'}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/quote" className="btn-primary">
              {t('nav.quote')}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/5 px-4 py-2 text-button font-medium text-white hover:bg-white/10 transition-colors">
              {t('nav.contact')}
            </Link>
          </div>
        </div>
      </section>

      {/* Back link */}
      <div className="bg-canvas-soft border-t border-hairline">
        <div className="container-mx py-6">
          <Link to={`/solutions/${cat}`} className="inline-flex items-center gap-2 text-body-sm text-ink-muted hover:text-primary">
            <ArrowLeft className="h-4 w-4" />
            {locale === 'th' ? 'กลับไปยัง' : 'Back to '}
            {l(CATEGORY_LABELS[cat], locale)}
          </Link>
        </div>
      </div>
    </>
  )
}

function NotFoundPanel() {
  return <NotFoundPage />
}