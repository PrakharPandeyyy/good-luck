import { Link } from 'react-router-dom'
import SEO from '@/components/SEO'

const TOP_ROUTES = [
  { to: '/',                  label: 'Home' },
  { to: '/solutions',         label: 'Solutions' },
  { to: '/industries',        label: 'Industries' },
  { to: '/products/industrial-chemicals', label: 'Industrial chemicals' },
  { to: '/contact',           label: 'Contact' },
] as const

export default function NotFoundPage() {
  return (
    <>
      <SEO title="Not found" />
      <section className="mesh-hero min-h-[60vh] grid place-items-center">
        <div className="container-mx text-center py-24">
          <p className="eyebrow mb-3">404</p>
          <h1 className="text-display-lg sm:text-display-xl text-ink">Page not found</h1>
          <p className="mt-4 text-body-lg text-ink-muted max-w-xl mx-auto">
            The page you're looking for doesn't exist — but here's where you probably wanted to go:
          </p>
          <ul className="mt-8 flex flex-wrap justify-center gap-2">
            {TOP_ROUTES.map((r) => (
              <li key={r.to}>
                <Link to={r.to} className="btn-secondary">
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}