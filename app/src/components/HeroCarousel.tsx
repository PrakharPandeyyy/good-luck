import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight, Play } from 'lucide-react'
import Img from '@/components/Img'
import { useLanguage } from '@/i18n/LanguageContext'

interface HeroSlide {
  src: string
  alt: string
  eyebrow: { en: string; th: string }
  title: { en: string; th: string }
  body: { en: string; th: string }
  cta: { label: { en: string; th: string }; to: string }
  stat?: { value: string; label: { en: string; th: string } }
}

const SLIDES: HeroSlide[] = [
  {
    src: '/media/hero-1.jpg',
    alt: 'Industrial water-treatment plant exterior',
    eyebrow: { en: 'Since 2009 · Bangkok, Thailand', th: 'ตั้งแต่ปี 2009 · กรุงเทพฯ' },
    title: {
      en: 'Total water management — chemicals, plants, equipment, service.',
      th: 'การจัดการน้ำครบวงจร — สารเคมี โรงงาน อุปกรณ์ บริการ',
    },
    body: {
      en: 'Good Luck formulates water-treatment chemicals, builds full-scale RO / ETP / ZLD plants, supplies industrial chemicals, and operates our own robotic sludge-removal systems — under one Bangkok roof.',
      th: 'กู๊ดลัคออกแบบสารเคมีบำบัดน้ำ สร้างโรงงาน RO/ETP/ZLD จัดหาสารเคมีอุตสาหกรรม และดำเนินงานหุ่นยนต์กำจัดตะกอนที่พัฒนาเอง',
    },
    cta: { label: { en: 'Request a Quote', th: 'ขอใบเสนอราคา' }, to: '/quote' },
    stat: { value: '22+', label: { en: 'Thai enterprise customers', th: 'ลูกค้าองค์กรในไทย' } },
  },
  {
    src: '/media/hero-2.jpg',
    alt: 'Water treatment facility aeration tanks',
    eyebrow: { en: 'Boiler · Cooling · RO · Sludge', th: 'หม้อไอน้ำ · หอทำน้ำเย็น · RO · ตะกอน' },
    title: {
      en: 'From feed-water analysis to robotic sludge — one engineering team.',
      th: 'ตั้งแต่วิเคราะห์น้ำป้อนจนถึงหุ่นยนต์กำจัดตะกอน — ทีมวิศวกรรมเดียว',
    },
    body: {
      en: 'Boiler, cooling, RO / membrane, raw and waste-water chemical programs. Each is engineered from raw-water surveys and supported from our Bangkok analytical lab.',
      th: 'โปรแกรมสารเคมีหม้อไอน้ำ หอทำน้ำเย็น RO/เมมเบรน น้ำดิบและน้ำเสีย ออกแบบจากการสำรวจน้ำดิบและสนับสนุนโดยห้องปฏิบัติการวิเคราะห์ในกรุงเทพฯ',
    },
    cta: { label: { en: 'Explore Programs', th: 'สำรวจโปรแกรม' }, to: '/solutions/chemicals' },
    stat: { value: '5', label: { en: 'Chemical programs', th: 'โปรแกรมสารเคมี' } },
  },
  {
    src: '/media/hero-3.jpg',
    alt: 'Industrial piping and water treatment equipment',
    eyebrow: { en: 'Plants · Equipment · Service', th: 'โรงงาน · อุปกรณ์ · บริการ' },
    title: {
      en: 'Engineered plants. Robotic sludge. Lifetime support.',
      th: 'โรงงานที่ออกแบบโดยวิศวกร หุ่นยนต์กำจัดตะกอน สนับสนุนตลอดอายุการใช้งาน',
    },
    body: {
      en: 'RO plants, ETP / STP / ZLD, filtration and aeration equipment — plus our own robotic sludge systems — designed, built, and supported by the same Bangkok team.',
      th: 'โรงงาน RO ETP/STP/ZLD อุปกรณ์กรองและเติมอากาศ รวมถึงระบบหุ่นยนต์กำจัดตะกอนที่พัฒนาเอง — ออกแบบ สร้าง และสนับสนุนโดยทีมเดียวในกรุงเทพฯ',
    },
    cta: { label: { en: 'Browse Solutions', th: 'ดูโซลูชัน' }, to: '/solutions' },
    stat: { value: '15+', label: { en: 'Years operating', th: 'ปีที่ดำเนินงาน' } },
  },
]

const ROTATION_MS = 7000

export default function HeroCarousel() {
  const { locale, t: _t } = useLanguage()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const id = window.setInterval(() => setActive((i) => (i + 1) % SLIDES.length), ROTATION_MS)
    return () => window.clearInterval(id)
  }, [paused])

  const goTo = (i: number) => {
    setActive(((i % SLIDES.length) + SLIDES.length) % SLIDES.length)
  }

  return (
    <section
      className="relative isolate w-full overflow-hidden bg-canvas"
      aria-label="Hero"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slides */}
      <div className="relative h-[520px] sm:h-[560px] lg:h-[640px] xl:h-[720px]">
        {SLIDES.map((slide, i) => {
          const isActive = i === active
          return (
            <div
              key={slide.src}
              className="absolute inset-0 transition-opacity duration-700 ease-out"
              style={{ opacity: isActive ? 1 : 0, pointerEvents: isActive ? 'auto' : 'none' }}
              aria-hidden={!isActive}
            >
              <Img
                src={slide.src}
                alt={slide.alt}
                // First slide is the LCP element — load it eagerly at high
                // priority; the rest can wait until they rotate in.
                loading={i === 0 ? 'eager' : 'lazy'}
                priority={i === 0 ? 'high' : 'low'}
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
              {/* Deep cyan tint to read brand + light readable overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-dark via-brand-dark/85 to-primary-deep/55 mix-blend-multiply" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-canvas/40 to-canvas/85" />
            </div>
          )
        })}

        {/* Glassmorphism content card */}
        <div className="container-mx relative flex h-full items-center">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="max-w-3xl"
          >
            <div className="rounded-2xl border border-white/10 bg-brand-dark/45 p-6 sm:p-8 lg:p-10 backdrop-blur-md shadow-level-3">
              <p className="eyebrow text-primary-on-dark">{SLIDES[active].eyebrow[locale]}</p>
              <h1 className="mt-3 text-display-md sm:text-display-lg lg:text-display-xl text-white text-balance">
                {SLIDES[active].title[locale]}
              </h1>
              <p className="mt-5 max-w-2xl text-body-lg text-white/85">
                {SLIDES[active].body[locale]}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link to={SLIDES[active].cta.to} className="btn-primary">
                  {SLIDES[active].cta.label[locale]}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/solutions" className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/5 px-4 py-2 text-button font-medium text-white hover:bg-white/10 transition-colors">
                  {locale === 'th' ? 'ดูทั้งหมด' : 'Explore all solutions'}
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Carousel controls */}
      <div className="container-mx relative flex items-center justify-between gap-4 py-4">
        <div className="flex items-center gap-2">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show slide ${i + 1}`}
              aria-current={i === active}
              className={[
                'h-2 rounded-full transition-all',
                i === active ? 'w-10 bg-primary' : 'w-2 bg-ink-muted/50 hover:bg-ink-muted',
              ].join(' ')}
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            aria-label="Previous slide"
            className="grid h-10 w-10 place-items-center rounded-md border border-hairline-strong bg-surface-1 text-ink hover:bg-surface-2 hover:text-primary transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            aria-label="Next slide"
            className="grid h-10 w-10 place-items-center rounded-md border border-hairline-strong bg-surface-1 text-ink hover:bg-surface-2 hover:text-primary transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume slideshow' : 'Pause slideshow'}
            className="grid h-10 w-10 place-items-center rounded-md border border-hairline-strong bg-surface-1 text-ink hover:bg-surface-2 hover:text-primary transition-colors"
          >
            <Play className={`h-4 w-4 ${paused ? '' : 'opacity-50'}`} />
          </button>
        </div>
      </div>
    </section>
  )
}