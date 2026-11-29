import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, ArrowRight, LayoutGrid, Table2, FlaskConical } from 'lucide-react'
import SEO from '@/components/SEO'
import { useLanguage } from '@/i18n/LanguageContext'
import { INDUSTRIAL_CATEGORY_LABELS, type IndustrialChemicalCategory } from '@/data/industrialChemicals'
import { catalogProducts } from '@/data/industrialCatalog'
import { l } from '@/i18n/bilingual'

type FilterState = 'all' | IndustrialChemicalCategory[]
const ALL: FilterState = 'all'

export default function IndustrialChemicalsPage() {
  const { t, locale } = useLanguage()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<FilterState>(ALL)
  const [view, setView] = useState<'cards' | 'table'>('cards')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return catalogProducts.filter((c) => {
      // Search across everything a buyer might actually type: either language
      // of the name, the grade or principal ("Nouryon", "Flake"), and the
      // country of origin.
      const matchesQ =
        q.length === 0 ||
        c.name.en.toLowerCase().includes(q) ||
        c.name.th.toLowerCase().includes(q) ||
        (c.grade ?? '').toLowerCase().includes(q) ||
        (c.origin?.en ?? '').toLowerCase().includes(q)
      const matchesCat = category === ALL || category.includes(c.category)
      return matchesQ && matchesCat
    })
  }, [query, category, locale])

  const toggleCat = (c: IndustrialChemicalCategory) => {
    setCategory((prev) => {
      if (prev === ALL) return [c]
      const current = prev as IndustrialChemicalCategory[]
      const exists = current.includes(c)
      const nextList: IndustrialChemicalCategory[] = exists
        ? current.filter((x) => x !== c)
        : [...current, c]
      return nextList.length === 0 ? ALL : nextList
    })
  }

  const categories = Object.keys(INDUSTRIAL_CATEGORY_LABELS) as IndustrialChemicalCategory[]

  return (
    <>
      <SEO
        title={t('nav.industrial')}
        description="Industrial chemicals catalog — acids, alkalis, salts, fluorides, specialty chemicals."
        path="/products/industrial-chemicals"
      />

      <section className="page-hero">
        <div className="container-mx">
          <p className="eyebrow mb-3">{t('nav.industrial')}</p>
          <h1 className="text-display-md text-balance text-ink sm:text-display-lg lg:text-display-xl">
            {locale === 'th' ? 'แคตตาล็อกสารเคมีอุตสาหกรรม' : 'Industrial chemicals catalog'}
          </h1>
          <p className="mt-6 max-w-3xl text-body-lg text-ink-muted">
            {locale === 'th'
              ? '119 รายการ ครอบคลุมกรด ด่าง เกลือ ฟลูออไรด์ ออกไซด์ และเกรดพิเศษ นำเข้าจาก 17 ประเทศ บรรจุตามมาตรฐานอุตสาหกรรม'
              : '119 products across acids, alkalis, salts, fluorides, oxides and specialty grades — sourced from 17 countries and packed to industrial standards.'}
          </p>
        </div>
      </section>

      <section className="section-y">
        <div className="container-mx">
          {/* Toolbar */}
          <div className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="relative max-w-lg">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle" />
              <input
                className="text-input pl-9"
                placeholder={locale === 'th' ? 'ค้นหาชื่อ เกรด หรือแหล่งผลิต' : 'Search by name, grade, or origin'}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label={locale === 'th' ? 'ค้นหาสารเคมีอุตสาหกรรม' : 'Search industrial chemicals'}
              />
            </div>
            <div className="flex items-center gap-2">
              <div className="card-feature flex p-0 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setView('cards')}
                  className={[
                    'inline-flex items-center gap-1 px-3 py-2 text-caption transition-colors',
                    view === 'cards' ? 'bg-primary text-inverse-canvas' : 'text-ink-muted hover:bg-surface-2',
                  ].join(' ')}
                  aria-pressed={view === 'cards'}
                >
                  <LayoutGrid className="h-4 w-4" />
                  {locale === 'th' ? 'การ์ด' : 'Cards'}
                </button>
                <button
                  type="button"
                  onClick={() => setView('table')}
                  className={[
                    'inline-flex items-center gap-1 px-3 py-2 text-caption transition-colors',
                    view === 'table' ? 'bg-primary text-inverse-canvas' : 'text-ink-muted hover:bg-surface-2',
                  ].join(' ')}
                  aria-pressed={view === 'table'}
                >
                  <Table2 className="h-4 w-4" />
                  {locale === 'th' ? 'ตาราง' : 'Table'}
                </button>
              </div>
              <Link to="/quote" className="btn-secondary">
                <FlaskConical className="h-4 w-4" />
                {locale === 'th' ? 'ขอตัวอย่าง' : 'Request sample'}
              </Link>
            </div>
          </div>

          {/* Filter chips */}
          <div className="mb-6 flex flex-wrap gap-2">
            <FilterChip
              active={category === ALL}
              onClick={() => setCategory(ALL)}
              label={locale === 'th' ? 'ทั้งหมด' : 'All'}
            />
            {categories.map((c) => (
              <FilterChip
                key={c}
                active={category !== ALL && (category as IndustrialChemicalCategory[]).includes(c)}
                onClick={() => toggleCat(c)}
                label={l(INDUSTRIAL_CATEGORY_LABELS[c], locale)}
              />
            ))}
          </div>

          <p className="tnum text-caption text-ink-subtle mb-4">
            {locale === 'th' ? 'พบ ' : ''}{filtered.length}{locale === 'th' ? ' จาก ' : ' of '}{catalogProducts.length}{locale === 'th' ? ' ผลิตภัณฑ์' : ' products'}
          </p>

          {view === 'cards' ? (
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((c, i) => (
                <motion.li
                  key={c.id}
                  initial={{ opacity: 1, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.35, delay: (i % 9) * 0.03 }}
                  whileHover={{ y: -4 }}
                  className="card-feature flex h-full flex-col shadow-level-1 hover:shadow-level-2"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="text-heading-md text-ink">{l(c.name, locale)}</h3>
                      <p className="mt-1 text-caption text-ink-subtle">
                        {l(INDUSTRIAL_CATEGORY_LABELS[c.category], locale)}
                        {c.packing ? ` \u00b7 ${c.packing}` : ''}
                        {c.container ? ` ${c.container.toLowerCase()}` : ''}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-micro text-ink-subtle">#{c.n}</span>
                  </div>

                  <dl className="mt-4 space-y-1.5">
                    {c.grade && (
                      <div className="flex gap-2">
                        <dt className="w-16 shrink-0 text-caption uppercase tracking-wider text-ink-subtle">
                          {locale === 'th' ? 'เกรด' : 'Grade'}
                        </dt>
                        <dd className="text-body-sm text-ink">{c.grade}</dd>
                      </div>
                    )}
                    {c.origin && (
                      <div className="flex gap-2">
                        <dt className="w-16 shrink-0 text-caption uppercase tracking-wider text-ink-subtle">
                          {locale === 'th' ? 'แหล่ง' : 'Origin'}
                        </dt>
                        <dd className="text-body-sm text-ink">{l(c.origin, locale)}</dd>
                      </div>
                    )}
                  </dl>

                  <Link
                    to="/quote"
                    className="mt-auto pt-6 inline-flex items-center gap-1 text-body-sm font-medium text-primary"
                  >
                    {t('common.learnMore')}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.li>
              ))}
              {filtered.length === 0 && (
                <li className="col-span-full rounded-2xl border border-dashed border-hairline bg-canvas-soft p-12 text-center">
                  <p className="text-body text-ink-muted">
                    {locale === 'th' ? 'ไม่พบผลิตภัณฑ์ ลองเปลี่ยนตัวกรอง' : 'No products match. Try clearing filters.'}
                  </p>
                </li>
              )}
            </ul>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-hairline bg-canvas shadow-level-2">
              <table className="w-full text-left chem-table">
                <thead>
                  <tr>
                    <th className="table-cell-header">#</th>
                    <th className="table-cell-header">Product</th>
                    <th className="table-cell-header">Category</th>
                    <th className="table-cell-header">Grade</th>
                    <th className="table-cell-header">Origin</th>
                    <th className="table-cell-header">Packing</th>
                  </tr>
                </thead>
                <tbody className="tnum">
                  {filtered.map((c) => (
                    <tr key={c.id} className="table-row">
                      <td className="table-cell-body font-mono text-ink-subtle" data-label="#">{c.n}</td>
                      <td className="table-cell-body font-medium text-ink" data-label="Product">
                        {l(c.name, locale)}
                      </td>
                      <td className="table-cell-body" data-label="Category">
                        {l(INDUSTRIAL_CATEGORY_LABELS[c.category], locale)}
                      </td>
                      <td className="table-cell-body" data-label="Grade">{c.grade ?? '\u2014'}</td>
                      <td className="table-cell-body" data-label="Origin">{c.origin ? l(c.origin, locale) : '\u2014'}</td>
                      <td className="table-cell-body" data-label="Packing">
                        {[c.packing, c.container].filter(Boolean).join(' \u00b7 ') || '\u2014'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <p className="mt-6 text-caption text-ink-subtle">
            {locale === 'th'
              ? 'หมวดหมู่จัดไว้เพื่อการค้นหา แคตตาล็อกต้นฉบับเรียงตามตัวอักษร สเปกและราคาที่แน่นอนยืนยันเมื่อสอบถาม'
              : 'Categories are assigned for navigation; the source catalogue lists products alphabetically. Exact specification and pricing are confirmed on enquiry.'}
          </p>

          {/* Inline 'request the full catalog' call to action */}
          <div className="mt-12 flex flex-col items-center gap-3 rounded-2xl border border-hairline bg-canvas-soft p-8 text-center sm:flex-row sm:justify-between sm:text-left">
            <div>
              <p className="text-heading-md text-ink">
                {locale === 'th' ? 'ต้องการรายการสเปกแบบเต็ม?' : 'Need the complete specification sheet?'}
              </p>
              <p className="mt-1 text-body-sm text-ink-muted">
                {locale === 'th'
                  ? 'ส่งข้อความถึงทีมของเราและเราจะจัดส่งแคตตาล็อกฉบับเต็มให้'
                  : 'Send our team a message and we will share the full specification sheet.'}
              </p>
            </div>
            <Link to="/contact" className="btn-primary self-start sm:self-auto">
              {locale === 'th' ? 'ติดต่อฝ่ายขาย' : 'Contact sales'}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

function FilterChip({
  active, onClick, label,
}: {
  active: boolean
  onClick: () => void
  label: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        'rounded-pill px-3 py-1.5 text-caption transition-colors',
        active
          ? 'bg-primary text-inverse-canvas'
          : 'border border-hairline-strong text-ink-muted hover:border-primary hover:text-primary',
      ].join(' ')}
      aria-pressed={active}
    >
      {label}
    </button>
  )
}