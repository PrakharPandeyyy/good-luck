import { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'

import { LanguageProvider } from '@/i18n/LanguageContext'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ScrollToTop from '@/components/ScrollToTop'

const HomePage = lazy(() => import('@/pages/HomePage'))
const AboutPage = lazy(() => import('@/pages/AboutPage'))
const ContactPage = lazy(() => import('@/pages/ContactPage'))
const QuotePage = lazy(() => import('@/pages/QuotePage'))
const SolutionsIndexPage = lazy(() => import('@/pages/SolutionsIndexPage'))
const CategoryPage = lazy(() => import('@/pages/CategoryPage'))
const ServiceDetailPage = lazy(() => import('@/pages/ServiceDetailPage'))
const IndustrialChemicalsPage = lazy(() => import('@/pages/IndustrialChemicalsPage'))
const IndustriesPage = lazy(() => import('@/pages/IndustriesPage'))
const ServicesPage = lazy(() => import('@/pages/ServicesPage'))
const DataCenterPage = lazy(() => import('@/pages/DataCenterPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

function PageLoader() {
  return (
    <div className="container-mx py-32">
      <div className="h-6 w-32 rounded bg-surface-2 animate-pulse" />
      <div className="mt-6 h-10 w-3/4 rounded bg-surface-2 animate-pulse" />
      <div className="mt-4 h-4 w-1/2 rounded bg-surface-2 animate-pulse" />
    </div>
  )
}

export default function App() {
  return (
    // reducedMotion="user" makes every Framer Motion transform/layout animation
    // defer to the OS setting while still allowing opacity fades, so scroll
    // reveals resolve to their final state instead of never appearing.
    <MotionConfig reducedMotion="user">
    <LanguageProvider>
      <ScrollToTop />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-primary focus:text-inverse-canvas focus:px-3 focus:py-2 focus:rounded-md"
      >
        Skip to content
      </a>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main id="main" className="flex-1">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/quote" element={<QuotePage />} />
              <Route path="/solutions" element={<SolutionsIndexPage />} />
              <Route path="/solutions/:category" element={<CategoryPage />} />
              <Route path="/solutions/:category/:slug" element={<ServiceDetailPage />} />
              <Route path="/products/industrial-chemicals" element={<IndustrialChemicalsPage />} />
              <Route path="/industries" element={<IndustriesPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/technical-information" element={<DataCenterPage />} />
              <Route path="/data-center" element={<DataCenterPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </LanguageProvider>
    </MotionConfig>
  )
}