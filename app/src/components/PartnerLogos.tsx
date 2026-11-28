import { useLanguage } from '@/i18n/LanguageContext'

export const AUTHORIZED_PARTNERS: { src: string; alt: string }[] = [
  { src: '/images/partners/thermax.png', alt: 'Thermax' },
  { src: '/images/partners/aero-optimus.png', alt: 'Aero Optimus' },
  { src: '/images/partners/scogen.png', alt: 'Scogen' },
  { src: '/images/partners/zondex.png', alt: 'Zondex Engineering' },
]

export default function PartnerLogos({ compact = false }: { compact?: boolean }) {
  const { locale } = useLanguage()
  return (
    <section className={`border-b border-hairline bg-white ${compact ? 'py-6' : 'py-9 sm:py-11'}`}>
      <div className="container-mx">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
          <div className="lg:w-72 shrink-0">
            {/* Brand palette is blue/white/grey only — no red accent exists in
                Good Luck's logo or collateral, so decorative red is not used. */}
            <p className="text-eyebrow uppercase text-primary">
              {locale === 'th' ? 'ตัวแทนจำหน่ายอย่างเป็นทางการในไทย' : 'Authorized Dealer in Thailand'}
            </p>
            <h2 className="mt-2 text-heading-lg text-inverse-ink">
              {locale === 'th' ? 'ตัวแทนโซลูชันอุตสาหกรรมระดับโลก' : 'Representing world-class industrial solutions'}
            </h2>
          </div>
          <div className="grid flex-1 grid-cols-2 items-center gap-4 sm:grid-cols-4">
            {AUTHORIZED_PARTNERS.map((partner) => (
              <div key={partner.src} className="grid h-20 place-items-center rounded-lg border border-[#e3e8ee] bg-white px-4 shadow-[0_1px_3px_rgba(13,37,61,.06)] transition-shadow hover:shadow-[0_4px_14px_rgba(13,37,61,.10)]">
                <img src={partner.src} alt={partner.alt} loading="eager" className="max-h-12 max-w-full object-contain" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}