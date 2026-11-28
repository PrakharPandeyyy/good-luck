import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { NavLink, Link, useLocation } from 'react-router-dom'
import {
  Menu, X, ChevronDown, ArrowRight, Facebook, Instagram, Twitter, Linkedin, Youtube,
  Globe, Mail, Phone, Sparkles,
} from 'lucide-react'
import { useLanguage } from '@/i18n/LanguageContext'
import { ALL_CATEGORIES, CATEGORY_LABELS, getSolutionsByCategory, type Solution } from '@/data/services'
import { l } from '@/i18n/bilingual'
import { site } from '@/data/site'

const PRODUCT_CATEGORIES: Solution['category'][] = ALL_CATEGORIES

const SOCIALS = [
  { Icon: Facebook,  label: 'Facebook',  href: site.social.facebook },
  { Icon: Instagram, label: 'Instagram', href: '#' },
  { Icon: Twitter,   label: 'X / Twitter', href: '#' },
  { Icon: Linkedin,  label: 'LinkedIn',  href: '#' },
  { Icon: Youtube,   label: 'YouTube',   href: '#' },
] as const

interface NavItem {
  to: string
  key: string
  hasMega?: boolean
}

const NAV_ITEMS: readonly NavItem[] = [
  { to: '/solutions',  key: 'nav.solutions',  hasMega: true },
  { to: '/industries', key: 'nav.industries' },
  { to: '/services',   key: 'nav.services' },
  { to: '/about',      key: 'nav.about' },
  { to: '/contact',    key: 'nav.contact' },
]

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

export default function Header() {
  const { locale, setLocale, t } = useLanguage()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const productsButtonRef = useRef<HTMLButtonElement | null>(null)
  const closeTimer = useRef<number | null>(null)
  const location = useLocation()

  useEffect(() => {
    setDrawerOpen(false)
    setProductsOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const openProducts = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
    setProductsOpen(true)
  }
  const scheduleCloseProducts = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setProductsOpen(false), 140)
  }
  const toggleLocale = () => setLocale(locale === 'en' ? 'th' : 'en')

  return (
    <header
      className={[
        'sticky top-0 z-50 w-full border-b bg-canvas transition-shadow duration-300',
        scrolled ? 'border-hairline shadow-level-2' : 'border-transparent',
      ].join(' ')}
    >
      {/* Utility row */}
      <div className="hidden md:block border-b border-hairline bg-surface-1">
        <div className="flex h-10 items-center justify-between gap-6 px-6 text-caption text-ink-muted md:px-8 xl:px-10">
          <div className="flex items-center gap-6">
            <a href={`mailto:${site.contact.emails.sales}`} className="inline-flex items-center gap-2 transition-colors hover:text-primary">
              <Mail className="h-3.5 w-3.5" />
              <span>{site.contact.emails.sales}</span>
            </a>
            <a href={site.contact.phones[0].href} className="inline-flex items-center gap-2 transition-colors hover:text-primary">
              <Phone className="h-3.5 w-3.5" />
              <span>{site.contact.phones[0].label}</span>
            </a>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-micro uppercase tracking-[0.18em] text-ink-subtle">Connect</span>
            <div className="flex items-center gap-1">
              {SOCIALS.map(({ Icon, label, href }) => {
                const external = href !== '#'
                return (
                  <a
                    key={label}
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noreferrer' : undefined}
                    aria-label={label}
                    title={href === '#' ? `${label} — link coming soon` : label}
                    className="grid h-8 w-8 place-items-center rounded-md text-ink-muted transition-colors hover:bg-surface-3 hover:text-primary"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Primary nav row — full-bleed */}
      <div>
        <div className="flex h-[68px] items-center gap-6 px-6 md:px-8 xl:px-10 lg:gap-10">
          {/* Brand — logo + tagline */}
          <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="Good Luck Wide Infinity Co., Ltd. home">
            <img
              src="/images/brand/good-luck-navbar.png?v=5"
              alt="Good Luck Wide Infinity Co., Ltd. — Providing Creative Solutions"
              className="h-9 w-auto sm:h-10"
            />
            <span className="hidden text-micro uppercase tracking-[0.2em] text-primary sm:inline-block">
              Water · People · Future
            </span>
          </Link>

          {/* Spacer */}
          <div className="hidden lg:block lg:flex-1" aria-hidden="true" />

          {/* Nav */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            <div
              onMouseEnter={openProducts}
              onMouseLeave={scheduleCloseProducts}
              className="relative"
            >
              <button
                type="button"
                ref={productsButtonRef}
                onClick={() => setProductsOpen((value) => !value)}
                aria-expanded={productsOpen}
                aria-haspopup="true"
                className={[
                  'inline-flex items-center gap-1.5 rounded-md px-4 py-2 text-body font-medium transition-colors',
                  productsOpen
                    ? 'bg-primary-subdued text-primary'
                    : 'text-ink hover:bg-surface-2 hover:text-primary',
                ].join(' ')}
              >
                <Sparkles className="h-3.5 w-3.5 opacity-80" />
                {locale === 'th' ? 'ผลิตภัณฑ์' : 'Products'}
                <ChevronDown className={`h-4 w-4 transition-transform ${productsOpen ? 'rotate-180' : ''}`} />
              </button>
            </div>
            {NAV_ITEMS.filter((item) => !item.hasMega).map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className="rounded-md px-4 py-2 text-body font-medium text-ink transition-colors hover:bg-surface-2 hover:text-primary"
              >
                {t(item.key)}
              </NavLink>
            ))}
          </nav>

          {/* Right cluster */}
          <div className="ml-auto hidden items-center gap-3 lg:flex">
            <button
              type="button"
              onClick={toggleLocale}
              className="inline-flex items-center gap-2 rounded-md border border-hairline-strong bg-surface-1 px-2.5 py-2 text-caption font-semibold uppercase tracking-wider text-ink transition-colors hover:bg-surface-2 hover:text-primary"
              aria-label="Toggle language"
            >
              <Globe className="h-4 w-4" />
              <span>{locale === 'en' ? 'TH' : 'EN'}</span>
            </button>
            <Link to="/quote" className="btn-primary">
              {t('nav.quote')}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile trigger */}
          <button
            type="button"
            onClick={() => setDrawerOpen((value) => !value)}
            className="ml-auto inline-grid h-11 w-11 place-items-center rounded-md border border-hairline bg-surface-1 text-ink hover:bg-surface-2 lg:hidden"
            aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={drawerOpen}
          >
            {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Products mega menu — portal, fixed-positioned, viewport-aware */}
      {productsOpen && typeof document !== 'undefined' && createPortal(
        <ProductsMegaMenu
          locale={locale}
          anchor={productsButtonRef.current}
          onMouseEnter={openProducts}
          onMouseLeave={scheduleCloseProducts}
        />,
        document.body
      )}

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="lg:hidden border-t border-hairline bg-surface-1 max-h-[calc(100vh-68px)] overflow-y-auto">
          <div className="px-6 py-6 md:px-8 xl:px-10">
            <p className="eyebrow mb-3">{locale === 'th' ? 'ผลิตภัณฑ์และโซลูชัน' : 'Products & Solutions'}</p>
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              {PRODUCT_CATEGORIES.map((category) => (
                <Link key={category} to={`/solutions/${category}`} className="rounded-md px-3 py-2 text-body-sm text-ink hover:bg-surface-2">
                  {l(CATEGORY_LABELS[category], locale)}
                </Link>
              ))}
              <Link to="/products/industrial-chemicals" className="rounded-md px-3 py-2 text-body-sm text-ink hover:bg-surface-2">
                {t('nav.industrial')}
              </Link>
            </div>
            <div className="mt-6 flex flex-col gap-1 border-t border-hairline pt-4">
              <Link to="/industries" className="rounded-md px-3 py-2 text-body text-ink hover:bg-surface-2">{t('nav.industries')}</Link>
              <Link to="/services" className="rounded-md px-3 py-2 text-body text-ink hover:bg-surface-2">{t('nav.services')}</Link>
              <Link to="/about" className="rounded-md px-3 py-2 text-body text-ink hover:bg-surface-2">{t('nav.about')}</Link>
              <Link to="/contact" className="rounded-md px-3 py-2 text-body text-ink hover:bg-surface-2">{t('nav.contact')}</Link>
              <Link to="/quote" className="mt-4 btn-primary self-start">
                {t('nav.quote')}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-6 flex items-center gap-2 border-t border-hairline pt-4">
              {SOCIALS.map(({ Icon, label, href }) => {
                const external = href !== '#'
                return (
                  <a key={label} href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined} className="grid h-9 w-9 place-items-center rounded-md border border-hairline bg-surface-2 text-ink-muted hover:text-primary" aria-label={label}>
                    <Icon className="h-4 w-4" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

interface MegaMenuProps {
  locale: 'en' | 'th'
  anchor: HTMLElement | null
  onMouseEnter: () => void
  onMouseLeave: () => void
}

function ProductsMegaMenu({ locale, anchor, onMouseEnter, onMouseLeave }: MegaMenuProps) {
  const panelRef = useRef<HTMLDivElement | null>(null)
  const [pos, setPos] = useState<{ top: number; left: number; width: number } | null>(null)

  useIsoLayoutEffect(() => {
    if (!anchor) return
    const update = () => {
      const rect = anchor.getBoundingClientRect()
      const margin = 16
      let width = 1100
      const vw = window.innerWidth
      if (vw < 1180) width = Math.max(720, vw - margin * 2)
      else if (vw < 1440) width = 980
      else if (vw < 1680) width = 1080

      let left = rect.left + rect.width / 2 - width / 2
      left = Math.max(margin, Math.min(left, vw - width - margin))
      const top = rect.bottom + 6
      setPos({ top, left, width })
    }
    update()
    window.addEventListener('resize', update)
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      window.removeEventListener('resize', update)
      window.removeEventListener('scroll', update)
    }
  }, [anchor])

  useEffect(() => {
    if (!pos) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPos(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [pos])

  if (!pos) return null

  return (
    <div
      ref={panelRef}
      role="menu"
      aria-label="Products and solutions"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{ position: 'fixed', top: pos.top, left: pos.left, width: pos.width, zIndex: 60 }}
      className="animate-mesh-fade-in"
    >
      <div className="overflow-hidden rounded-2xl border border-hairline-strong bg-surface-1 shadow-level-3">
        <div className="grid grid-cols-[1.2fr_1.2fr_1fr]">
          <div className="p-6 border-r border-hairline">
            <p className="eyebrow mb-4">Water treatment</p>
            <div className="space-y-5">
              {PRODUCT_CATEGORIES.slice(0, 3).map((category) => (
                <MegaCategory key={category} category={category} locale={locale} />
              ))}
            </div>
          </div>
          <div className="p-6 border-r border-hairline">
            <p className="eyebrow mb-4">Equipment & specialty</p>
            <div className="space-y-5">
              {PRODUCT_CATEGORIES.slice(3).map((category) => (
                <MegaCategory key={category} category={category} locale={locale} />
              ))}
            </div>
          </div>
          <div className="bg-surface-2/60 p-6">
            <p className="eyebrow mb-4">Industrial chemicals</p>
            <Link to="/products/industrial-chemicals" className="group block rounded-lg border border-hairline bg-surface-1 p-4 hover:border-primary">
              <h3 className="text-heading-md text-ink">Industrial chemical catalog</h3>
              <p className="mt-1 text-caption text-ink-muted">Acids, alkalis, salts, fluorides, coagulants, flocculants and specialty grades.</p>
              <span className="mt-4 inline-flex items-center gap-1 text-caption text-primary">
                Open product catalog <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
            <div className="mt-4 border-t border-hairline pt-4">
              <p className="text-micro uppercase tracking-wider text-ink-subtle">Technical support</p>
              <Link to="/services" className="mt-2 inline-flex items-center gap-1 text-body-sm text-ink hover:text-primary">
                Lab, commissioning &amp; maintenance <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-[1.2fr_1.2fr_1fr] border-t border-hairline bg-canvas/60">
          <div className="p-4 px-6 text-eyebrow uppercase tracking-widest text-ink-subtle">22+ customers · 10+ industries</div>
          <div className="p-4 px-6 text-eyebrow uppercase tracking-widest text-ink-subtle">Since 2009 · Bangkok</div>
          <Link to="/quote" className="p-4 px-6 text-body-sm font-medium text-primary hover:underline">
            Request a quote →
          </Link>
        </div>
      </div>
    </div>
  )
}

function MegaCategory({ category, locale }: { category: Solution['category']; locale: 'en' | 'th' }) {
  const popular = getSolutionsByCategory(category).slice(0, 3)
  return (
    <div>
      <Link to={`/solutions/${category}`} className="flex items-center justify-between text-body-sm font-semibold text-ink hover:text-primary">
        {l(CATEGORY_LABELS[category], locale)}
        <ArrowRight className="h-3.5 w-3.5" />
      </Link>
      <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1">
        {popular.map((product) => (
          <Link key={product.slug} to={`/solutions/${category}/${product.slug}`} className="text-caption text-ink-muted hover:text-primary">
            {l(product.title, locale)}
          </Link>
        ))}
      </div>
    </div>
  )
}