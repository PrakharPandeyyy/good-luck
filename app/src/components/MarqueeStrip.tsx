import { useLanguage } from '@/i18n/LanguageContext'

interface MarqueeStripProps {
  items: { src: string; alt: string }[]
  speed?: number
  label?: { en: string; th: string }
}

/**
 * Pure-CSS marquee that auto-scrolls partner logos. We render the list twice
 * so the loop is seamless, and pause on hover for accessibility.
 */
export default function MarqueeStrip({ items, speed = 30, label }: MarqueeStripProps) {
  const { locale } = useLanguage()
  const list = [...items, ...items]

  return (
    <section className="border-y border-hairline bg-white py-12">
      <div className="container-mx">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            {label && <p className="eyebrow text-primary-deep">{locale === 'th' ? 'พันธมิตร' : 'Partners'}</p>}
            <h2 className="mt-1 text-display-md text-inverse-ink">
              {label
                ? label[locale]
                : locale === 'th'
                  ? 'เครือข่ายที่ไว้วางใจ'
                  : 'A network built on engineering trust'}
            </h2>
          </div>
          <p className="text-body-sm text-ink-muted max-w-md">
            {locale === 'th'
              ? 'ตัวแทนจำหน่ายอย่างเป็นทางการในประเทศไทย สำหรับโซลูชันบำบัดน้ำ พัดลมประหยัดพลังงาน และวาล์วอุตสาหกรรมระดับโลก'
              : 'Authorized Thailand dealer for world-class water-treatment, energy-saving fan, and industrial-valve brands.'}
          </p>
        </div>
      </div>
      <div
        className="group relative overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
        }}
      >
        <div
          className="flex w-max gap-12 py-2 marquee-track"
          style={{ animationDuration: `${speed}s` }}
        >
          {list.map((item, i) => (
            <div
              key={`${item.src}-${i}`}
              className="grid h-16 w-44 shrink-0 place-items-center rounded-md border border-[#e3e8ee] bg-white px-3 shadow-[0_1px_3px_rgba(13,37,61,.06)] transition hover:shadow-level-2"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="max-h-9 max-w-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-track {
          animation: marquee linear infinite;
        }
        .marquee-track:hover { animation-play-state: paused; }
      `}</style>
    </section>
  )
}