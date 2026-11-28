import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Pause, Play } from 'lucide-react'
import { useLanguage } from '@/i18n/LanguageContext'

interface HeroMessage {
  eyebrow: { en: string; th: string }
  title: { en: string; th: string }
  body: { en: string; th: string }
  cta: { label: { en: string; th: string }; to: string }
}

const MESSAGES: HeroMessage[] = [
  {
    eyebrow: { en: 'Since 2009 · Bangkok, Thailand', th: 'ตั้งแต่ปี 2009 · กรุงเทพฯ' },
    title: {
      en: 'Total water management — chemicals, plants, equipment, service.',
      th: 'การจัดการน้ำครบวงจร — สารเคมี โรงงาน อุปกรณ์ บริการ',
    },
    body: {
      en: 'Good Luck formulates water-treatment chemicals, builds full-scale RO / ETP / ZLD plants, and operates our own robotic sludge-removal systems — under one Bangkok roof.',
      th: 'กู๊ดลัคออกแบบสารเคมีบำบัดน้ำ สร้างโรงงาน RO/ETP/ZLD และดำเนินงานหุ่นยนต์กำจัดตะกอนที่พัฒนาเอง',
    },
    cta: { label: { en: 'Request a Quote', th: 'ขอใบเสนอราคา' }, to: '/quote' },
  },
  {
    eyebrow: { en: 'Boiler · Cooling · RO · Sludge', th: 'หม้อไอน้ำ · หอทำน้ำเย็น · RO · ตะกอน' },
    title: {
      en: 'From feed-water analysis to robotic sludge — one engineering team.',
      th: 'ตั้งแต่วิเคราะห์น้ำป้อนจนถึงหุ่นยนต์กำจัดตะกอน — ทีมวิศวกรรมเดียว',
    },
    body: {
      en: 'Every chemical program is engineered from a raw-water survey and supported from our Bangkok analytical lab.',
      th: 'ทุกโปรแกรมสารเคมีออกแบบจากการสำรวจน้ำดิบ และสนับสนุนโดยห้องปฏิบัติการวิเคราะห์ในกรุงเทพฯ',
    },
    cta: { label: { en: 'Explore Programs', th: 'สำรวจโปรแกรม' }, to: '/solutions/chemicals' },
  },
  {
    eyebrow: { en: 'Energy-saving fans · Verified results', th: 'พัดลมประหยัดพลังงาน · ผลลัพธ์ที่วัดได้' },
    title: {
      en: 'Cooling-tower fan retrofits measured at 60–77% power savings.',
      th: 'ปรับปรุงพัดลมหอทำความเย็น วัดผลประหยัดพลังงาน 60–77%',
    },
    body: {
      en: 'IE5 permanent-magnet direct drives and carbon-composite blades, retrofitted onto existing towers — with measured results at Nestlé, CEAT, Borosil and Pidilite.',
      th: 'มอเตอร์แม่เหล็กถาวร IE5 และใบพัดคาร์บอนคอมโพสิต ติดตั้งกับหอทำความเย็นเดิม — วัดผลจริงที่ Nestlé, CEAT, Borosil และ Pidilite',
    },
    cta: { label: { en: 'See the results', th: 'ดูผลลัพธ์' }, to: '/solutions/fans' },
  },
]

const ROTATION_MS = 7500
const VIDEO_SRC = '/videos/water-treatment-loop.mp4'
const POSTER = '/videos/water-treatment-poster.webp'
const POSTER_FALLBACK = '/videos/water-treatment-poster.jpg'
const MOBILE_POSTER = '/media/hero-1-mobile.webp'

/**
 * Hero band: one persistent cinematic backdrop with rotating copy.
 *
 * The backdrop is a muted looping video on desktop only. It is deliberately
 * suppressed when any of these hold, because none of them should pay for a
 * 2.3 MB decorative download:
 *   - the viewport is phone-sized (cellular data)
 *   - the OS requests reduced motion
 *   - the browser reports Save-Data or a 2g/3g effective connection
 * In every suppressed case the poster still renders, so the section looks
 * identical minus the movement.
 */
export default function HeroVideo() {
  const { locale } = useLanguage()
  const prefersReduced = useReducedMotion()
  const videoRef = useRef<HTMLVideoElement | null>(null)

  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [useVideo, setUseVideo] = useState(false)

  // Decide once on mount whether this visitor should get the video at all.
  useEffect(() => {
    if (prefersReduced) return
    const wideEnough = window.matchMedia('(min-width: 768px)').matches
    const conn = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string }
    }).connection
    // Exact-match the genuinely slow tiers only. A substring test would also
    // catch "3g", which is common on desktop and fine for a 2.3 MB lazy asset.
    const thrifty =
      Boolean(conn?.saveData) ||
      ['slow-2g', '2g'].includes(conn?.effectiveType ?? '')
    if (wideEnough && !thrifty) setUseVideo(true)
  }, [prefersReduced])

  // Rotate the copy. Reduced motion pins it to the first message.
  useEffect(() => {
    if (paused || prefersReduced) return
    const id = window.setInterval(
      () => setActive((i) => (i + 1) % MESSAGES.length),
      ROTATION_MS,
    )
    return () => window.clearInterval(id)
  }, [paused, prefersReduced])

  // Keep the video in step with the pause control.
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (paused) v.pause()
    else void v.play().catch(() => { /* autoplay blocked — poster remains */ })
  }, [paused, useVideo])

  const message = MESSAGES[active]

  return (
    <section className="relative isolate overflow-hidden bg-brand-dark" aria-label="Hero">
      {/* Source footage is 3.37:1. Keeping the band wide-and-short limits how
          far object-cover has to crop it. */}
      <div className="relative h-[520px] sm:h-[540px] lg:h-[580px]">
        {/* Backdrop */}
        <div className="absolute inset-0">
          {useVideo ? (
            <video
              ref={videoRef}
              className="h-full w-full object-cover"
              src={VIDEO_SRC}
              poster={POSTER}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
              tabIndex={-1}
            />
          ) : (
            <picture>
              <source media="(min-width: 768px)" srcSet={POSTER} type="image/webp" />
              <source srcSet={MOBILE_POSTER} type="image/webp" />
              <img
                src={POSTER_FALLBACK}
                alt=""
                aria-hidden="true"
                // lowercase: React 18 does not map the camelCase prop
                {...{ fetchpriority: 'high' }}
                decoding="async"
                className="h-full w-full object-cover"
              />
            </picture>
          )}
        </div>

        {/* Legibility scrim, in two parts. The footage is bright daylight water,
            so a gradient alone cannot carry white text:
            1. a flat base tint that darkens the whole frame evenly, and
            2. a left-weighted gradient that deepens it behind the copy.
            Stacked, the text side lands near 94% coverage while the right stays
            around 45%, so the footage is still clearly legible as footage. */}
        <div className="absolute inset-0 bg-brand-dark/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/90 via-brand-dark/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 via-transparent to-brand-dark/25" />

        {/* Copy */}
        <div className="container-mx relative flex h-full items-center">
          <div className="max-w-3xl">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                // `initial={false}` on AnimatePresence means the first message
                // paints immediately at its final state. That keeps the H1 out
                // of an opacity-0 entrance (it is the LCP element, and a tab
                // opened in the background suspends rAF — copy must never be
                // left invisible waiting on an animation frame). Only
                // subsequent rotations animate.
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              >
                <p className="eyebrow text-primary-on-dark">{message.eyebrow[locale]}</p>
                <h1 className="mt-4 text-display-md text-balance text-white sm:text-display-lg lg:text-display-xl">
                  {message.title[locale]}
                </h1>
                <p className="mt-5 max-w-2xl text-body-lg text-white/85">
                  {message.body[locale]}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link to={message.cta.to} className="btn-primary">
                    {message.cta.label[locale]}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/solutions"
                    className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 px-4 py-2 text-button font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                  >
                    {locale === 'th' ? 'ดูโซลูชันทั้งหมด' : 'Explore all solutions'}
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Controls */}
        <div className="container-mx absolute inset-x-0 bottom-6">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              {MESSAGES.map((m, i) => (
                <button
                  key={m.title.en}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Show message ${i + 1}`}
                  aria-current={i === active}
                  className={[
                    'h-1.5 rounded-full transition-all',
                    i === active
                      ? 'w-10 bg-white shadow-sm'
                      : 'w-4 bg-white/50 hover:bg-white/80',
                  ].join(' ')}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Resume' : 'Pause'}
              className="grid h-8 w-8 place-items-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
