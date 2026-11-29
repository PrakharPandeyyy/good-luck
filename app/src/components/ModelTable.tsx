import { useState } from 'react'
import type { Bilingual } from '@/data/services'
import { useLanguage } from '@/i18n/LanguageContext'
import { l } from '@/i18n/bilingual'

export interface ModelSeries {
  name: Bilingual
  /** Shared values that apply to every model in the series. */
  constants?: { label: Bilingual; value: string }[]
  columns: Bilingual[]
  rows: string[][]
}

interface Props {
  series: ModelSeries[]
  caption?: Bilingual
}

/**
 * Model-selection table.
 *
 * An industrial buyer shortlists by model number, bowl size and duty — not by
 * adjectives. This renders the real range so a visitor can arrive at
 * "ST-460W, 18 inch, 15-20 m3/h" and quote it. Values are transcribed from the
 * company's own legacy product page.
 *
 * Series are tabbed rather than stacked: four tables of nine rows is a wall,
 * and buyers know which duty they are shopping for.
 */
export default function ModelTable({ series, caption }: Props) {
  const { locale } = useLanguage()
  const [active, setActive] = useState(0)

  if (series.length === 0) return null
  const s = series[Math.min(active, series.length - 1)]

  return (
    <section>
      {caption && (
        <p className="eyebrow mb-3">{l(caption, locale)}</p>
      )}

      {series.length > 1 && (
        <div role="tablist" aria-label={l(caption ?? { en: 'Model series', th: 'ซีรีส์รุ่น' }, locale)}
             className="mb-5 flex flex-wrap gap-2">
          {series.map((x, i) => (
            <button
              key={x.name.en}
              role="tab"
              aria-selected={i === active}
              type="button"
              onClick={() => setActive(i)}
              className={[
                'rounded-md border px-3 py-1.5 text-caption font-medium transition-colors',
                i === active
                  ? 'border-primary bg-primary text-inverse-canvas'
                  : 'border-hairline-strong text-ink-muted hover:border-primary hover:text-primary',
              ].join(' ')}
            >
              {l(x.name, locale)}
            </button>
          ))}
        </div>
      )}

      <div className="overflow-x-auto rounded-2xl border border-hairline bg-canvas">
        <table className="w-full text-left chem-table">
          <thead>
            <tr>
              {s.columns.map((c) => (
                <th key={c.en} className="table-cell-header whitespace-nowrap">{l(c, locale)}</th>
              ))}
            </tr>
          </thead>
          <tbody className="tnum">
            {s.rows.map((row, i) => (
              <tr key={row[0] ?? i} className="table-row">
                {row.map((cell, j) => (
                  <td
                    key={j}
                    // Model designations and numerals set in Plex Mono: these
                    // are identifiers a buyer transcribes into an enquiry, and
                    // a mono makes them unambiguous and scannable down a column.
                    className={`table-cell-body whitespace-nowrap ${j === 0 ? 'font-mono font-medium text-ink' : 'font-mono'}`}
                    data-label={l(s.columns[j] ?? { en: '', th: '' }, locale)}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {s.constants && s.constants.length > 0 && (
        <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
          {s.constants.map((c) => (
            <div key={c.label.en} className="flex items-baseline gap-2">
              <dt className="text-caption uppercase tracking-wider text-ink-subtle">{l(c.label, locale)}</dt>
              <dd className="text-body-sm text-ink">{c.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  )
}
