import { motion, useReducedMotion } from 'framer-motion'
import type { Bilingual } from '@/data/services'
import { useLanguage } from '@/i18n/LanguageContext'
import { l } from '@/i18n/bilingual'

export interface ProcessStage {
  label: Bilingual
  /** Optional one-line clarification of what happens at this stage. */
  detail?: Bilingual
}

interface Props {
  stages: ProcessStage[]
  /** Short caption describing what the train is, shown above the flow. */
  caption?: Bilingual
  className?: string
}

/**
 * Data-driven process train.
 *
 * Replaces the bought-in clip-art flow diagrams that previously served as
 * product heroes (one of which carried a third party's watermark). Drawn from
 * tokens rather than pixels, so it is crisp at any size, themeable, readable
 * by screen readers, and a few hundred bytes instead of a few hundred KB.
 *
 * Deliberately typographic — numbered stages and rules, no decorative icons.
 * An engineering drawing reads as more credible than an icon grid, and icon
 * grids are precisely what made the rest of the site feel generated.
 */
export default function ProcessFlow({ stages, caption, className = '' }: Props) {
  const { locale } = useLanguage()
  const reduce = useReducedMotion()

  if (stages.length === 0) return null

  return (
    <figure className={`rounded-2xl border border-hairline bg-canvas p-6 sm:p-8 ${className}`}>
      {caption && (
        <figcaption className="mb-6 text-caption uppercase tracking-wider text-ink-subtle">
          {l(caption, locale)}
        </figcaption>
      )}

      {/* Capped at three columns: in the hero slot the figure is only ~55% of
          the page width, and four columns wrapped every label onto 3-4 lines. */}
      <ol className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
        {stages.map((stage, i) => (
          <motion.li
            key={`${stage.label.en}-${i}`}
            // opacity starts at 1: IntersectionObserver is not reliable in all
            // embedded/throttled contexts, and a stage that never reveals is
            // worse than one that never animates.
            initial={reduce ? false : { opacity: 1, y: 10 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.3, delay: Math.min(i, 8) * 0.05 }}
            className="relative flex gap-3"
          >
            {/* Stage index. Circular rather than square, and tinted with the
                logo's own bright blue: this is a water company, and a softer
                mark reads as flow rather than as a parts list. */}
            <span
              aria-hidden="true"
              className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary-bright/12 font-mono text-caption font-medium tabular-nums text-primary ring-1 ring-primary-bright/30"
            >
              {i + 1}
            </span>

            <div className="min-w-0">
              <p className="text-body-sm font-medium leading-snug text-ink">
                {l(stage.label, locale)}
              </p>
              {stage.detail && (
                <p className="mt-1 text-caption leading-snug text-ink-muted">
                  {l(stage.detail, locale)}
                </p>
              )}
            </div>

            {/* Connector to the next stage: a short gradient that fades out in
                the direction of travel, so the eye reads movement through the
                train rather than a static divider rule. */}
            {i < stages.length - 1 && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 top-4 hidden h-px w-5 bg-gradient-to-r from-primary-bright/60 to-transparent sm:block"
              />
            )}
          </motion.li>
        ))}
      </ol>
    </figure>
  )
}
