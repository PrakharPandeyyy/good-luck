import { useEffect, useRef, useState } from 'react'
import type { ReferenceResults } from '@/data/services'
import { useLanguage } from '@/i18n/LanguageContext'
import { l } from '@/i18n/bilingual'

interface Props {
  results: ReferenceResults
  className?: string
}

const DRIVE_LABEL: Record<string, { en: string; th: string }> = {
  gearbox: { en: 'Gearbox conversion', th: 'แปลงจากระบบเกียร์' },
  belt:    { en: 'Belt-drive conversion', th: 'แปลงจากระบบสายพาน' },
  direct:  { en: 'Direct-drive conversion', th: 'แปลงจากระบบขับตรง' },
}

/**
 * Measured energy savings, as a bar chart.
 *
 * These figures are the most persuasive material the business has and they
 * were buried in a bullet list. A bar makes magnitude legible at a glance and
 * lets a reader compare sites without doing arithmetic.
 *
 * Two correctness rules are enforced structurally rather than left to whoever
 * edits the copy:
 *   1. The partner attribution renders unconditionally alongside the bars.
 *      These are AeroOptimus Innovations' installations in India, not Good
 *      Luck's, and the page must never imply otherwise.
 *   2. Bars are drawn with CSS transitions from a visible baseline. Earlier
 *      scroll-reveals on this site left content permanently at opacity 0 when
 *      IntersectionObserver did not fire; here the figures are readable even
 *      if nothing animates at all.
 */
export default function ResultsChart({ results, className = '' }: Props) {
  const { locale } = useLanguage()
  const ref = useRef<HTMLDivElement | null>(null)
  // Grown by default: if the observer never fires, bars are still at full
  // length and the numbers still read correctly.
  const [grown, setGrown] = useState(true)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < window.innerHeight) return

    setGrown(false)
    let settled = false
    const show = () => { if (!settled) { settled = true; setGrown(true) } }
    const io = new IntersectionObserver(
      (es) => { if (es.some((e) => e.isIntersecting)) show() },
      { rootMargin: '0px 0px -60px 0px' },
    )
    io.observe(el)
    // Short, because the degraded state here is "empty bars", which misreads
    // as zero savings. IntersectionObserver is unreliable in some embedded
    // contexts, so this fires fast enough that nobody sees a blank chart.
    const failsafe = window.setTimeout(show, 700)
    return () => { io.disconnect(); window.clearTimeout(failsafe) }
  }, [])

  const cases = [...results.cases].sort((a, b) => b.savingsPct - a.savingsPct)
  const max = Math.max(...cases.map((c) => c.savingsPct), 80)

  return (
    <figure ref={ref} className={className}>
      <ol className="space-y-3">
        {cases.map((c, i) => (
          <li key={c.customer} className="grid grid-cols-[1fr] gap-1 sm:grid-cols-[minmax(0,14rem)_1fr] sm:items-center sm:gap-4">
            <div className="min-w-0">
              <p className="truncate text-body-sm font-medium text-ink">{c.customer}</p>
              <p className="text-micro uppercase tracking-wider text-ink-subtle">
                {l(DRIVE_LABEL[c.drive] ?? { en: c.drive, th: c.drive }, locale)}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div
                className="h-7 flex-1 overflow-hidden rounded-sm bg-surface-2"
                role="img"
                aria-label={`${c.customer}: ${c.savingsPct}% power saving`}
              >
                <div
                  className="h-full rounded-sm bg-primary-bright"
                  style={{
                    width: grown ? `${(c.savingsPct / max) * 100}%` : '0%',
                    transition: `width .7s cubic-bezier(.22,.61,.36,1) ${Math.min(i, 10) * 60}ms`,
                  }}
                />
              </div>
              <span className="w-16 shrink-0 text-right font-mono text-body-sm font-medium tabular-nums text-ink">
                {c.savingsPct}%
              </span>
            </div>
          </li>
        ))}
      </ol>

      {/* Attribution is part of the component, not of the copy around it. */}
      <figcaption className="mt-6 border-t border-hairline pt-4 text-caption leading-relaxed text-ink-muted">
        {l(results.note, locale)}
      </figcaption>
    </figure>
  )
}
