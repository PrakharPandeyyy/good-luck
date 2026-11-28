import type { Locale } from '@/data/services'

/** A field with English + Thai strings */
export interface Bilingual { en: string; th: string }

/**
 * Pick the active locale string from a Bilingual field.
 * Falls back to English if the Thai string is empty.
 */
export function l(b: Bilingual | undefined, locale: Locale): string {
  if (!b) return ''
  return (locale === 'th' && b.th ? b.th : b.en) ?? ''
}

/** Same, for arrays of Bilingual. */
export function la<T extends Bilingual>(items: readonly T[] | undefined, locale: Locale): T[] {
  if (!items) return []
  return items
    .map((it) => ({ ...it, _: l(it, locale) } as T & { _: string }))
    .filter((it) => it._.length > 0) as T[]
}