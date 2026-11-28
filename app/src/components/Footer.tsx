import { Link } from 'react-router-dom'
import { Facebook, ArrowUp } from 'lucide-react'
import { useLanguage } from '@/i18n/LanguageContext'
import { site } from '@/data/site'
import { ALL_CATEGORIES, CATEGORY_LABELS } from '@/data/services'
import { l } from '@/i18n/bilingual'

const SOLUTION_CATS = ALL_CATEGORIES

export default function Footer() {
  const { t, locale } = useLanguage()

  return (
    <footer className="footer-dark">
      <div className="px-6 md:px-8 xl:px-10">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 xl:grid-cols-5">
          {/* Brand */}
          <div className="col-span-2 xl:col-span-1">
            <Link to="/" className="mb-4 flex items-center gap-3">
              <img src="/images/brand/good-luck-logo.png?v=4" alt="Good Luck Wide Infinity Co., Ltd." className="h-12 w-auto sm:h-14" />
              <div className="flex flex-col leading-tight">
                <span className="text-body font-semibold tracking-tight text-inverse-canvas">
                  Providing Creative Solution
                </span>
                <span className="text-micro uppercase tracking-[0.2em] text-primary">
                  Water · People · Future
                </span>
              </div>
            </Link>
            <p className="text-body-sm text-ink-subtle max-w-xs">{t('footer.about')}</p>
          </div>

          {/* Solutions */}
          <div>
            <h4>{t('nav.solutions')}</h4>
            <ul className="flex flex-col gap-2">
              {SOLUTION_CATS.map((c) => (
                <li key={c}>
                  <Link
                    to={`/solutions/${c}`}
                    className="text-body-sm text-ink-muted hover:text-ink"
                  >
                    {l(CATEGORY_LABELS[c], locale)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4>{t('nav.industries')}</h4>
            <ul className="flex flex-col gap-2">
              <li><Link to="/industries" className="text-body-sm text-ink-muted hover:text-ink">{locale === 'th' ? 'ดูทั้งหมด' : 'View all'}</Link></li>
            </ul>
          </div>

          {/* Industrial chemicals */}
          <div>
            <h4>{t('nav.industrial')}</h4>
            <ul className="flex flex-col gap-2">
              <li><Link to="/products/industrial-chemicals" className="text-body-sm text-ink-muted hover:text-ink">{locale === 'th' ? 'แคตตาล็อกสินค้า' : 'Product catalog'}</Link></li>
              <li><Link to="/services" className="text-body-sm text-ink-muted hover:text-ink">{t('nav.services')}</Link></li>
              <li><Link to="/technical-information" className="text-body-sm text-ink-muted hover:text-ink">{locale === 'th' ? 'ข้อมูลทางเทคนิค' : 'Technical information'}</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4>{t('footer.links.contact')}</h4>
            <address className="not-italic flex flex-col gap-2 text-body-sm text-ink-muted">
              {site.contact.addressLines.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
              <span className="block">
                <a href={site.contact.phones[0].href} className="hover:text-ink">
                  {site.contact.phones[0].label}
                </a>
              </span>
              <span className="block">
                <a href={`mailto:${site.contact.emails.sales}`} className="hover:text-ink">
                  {site.contact.emails.sales}
                </a>
              </span>
            </address>
            <div className="mt-4 flex items-center gap-2">
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noreferrer"
                className="btn-icon-circular"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-hairline pt-6 text-caption text-ink-subtle sm:flex-row sm:items-center">
          <span>{t('footer.legal')}</span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="btn-ghost"
            aria-label={t('common.backToTop')}
          >
            <ArrowUp className="h-3 w-3" />
            {t('common.backToTop')}
          </button>
        </div>
      </div>
    </footer>
  )
}