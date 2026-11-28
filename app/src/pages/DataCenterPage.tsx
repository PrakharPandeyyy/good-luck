import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, FlaskConical, TestTube2, Building2, CheckCircle2 } from 'lucide-react'
import SEO from '@/components/SEO'
import { useLanguage } from '@/i18n/LanguageContext'
import { industrialChemicals, INDUSTRIAL_CATEGORY_LABELS, treatmentPrograms, labCapabilities } from '@/data/industrialChemicals'
import { customers } from '@/data/customers'
import { l } from '@/i18n/bilingual'

export default function DataCenterPage() {
  const { locale } = useLanguage()
  return (
    <>
      <SEO title="Technical information" description="Good Luck product, program, laboratory and customer-reference information presented directly online." path="/technical-information" />

      <section className="page-hero">
        <div className="container-mx">
          <p className="eyebrow mb-3">Technical information</p>
          <h1 className="max-w-4xl text-display-md sm:text-display-lg lg:text-display-xl text-ink text-balance">
            Product and capability information—presented directly on the website.
          </h1>
          <p className="mt-5 max-w-3xl text-body-lg text-ink-muted">
            No brochure download is required. Browse the verified product list, treatment programs, analytical capabilities and customer references below.
          </p>
        </div>
      </section>

      <section className="section-y">
        <div className="container-mx">
          <div className="flex items-center gap-3 mb-6">
            <span className="icon-tile-10"><TestTube2 className="h-5 w-5" /></span>
            <div>
              <p className="eyebrow">Industrial products</p>
              <h2 className="text-display-md text-ink">Current structured chemical inventory</h2>
            </div>
          </div>
          <div className="overflow-x-auto rounded-xl border border-hairline">
            <table className="w-full chem-table">
              <thead>
                <tr>
                  <th className="table-cell-header">Product</th>
                  <th className="table-cell-header">Category</th>
                  <th className="table-cell-header">Packing</th>
                  <th className="table-cell-header">Applications</th>
                  <th className="table-cell-header">Status</th>
                </tr>
              </thead>
              <tbody>
                {industrialChemicals.filter((chemical) => !chemical.id.startsWith('placeholder')).map((chemical, i) => (
                  <motion.tr
                    key={chemical.id}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.3, delay: (i % 12) * 0.02 }}
                    className="table-row"
                  >
                    <td className="table-cell-body font-medium text-ink" data-label="Product">{l(chemical.name, locale)}</td>
                    <td className="table-cell-body" data-label="Category">{l(INDUSTRIAL_CATEGORY_LABELS[chemical.category], locale)}</td>
                    <td className="table-cell-body" data-label="Packing">{chemical.packingSizes.length ? chemical.packingSizes.join(', ') : 'Confirm on enquiry'} {chemical.packaging ?? ''}</td>
                    <td className="table-cell-body" data-label="Applications">{(chemical.applications ?? []).map((application) => l(application, locale)).join(', ') || 'Application-specific'}</td>
                    <td className="table-cell-body" data-label="Status">
                      <span className={chemical.unknown ? 'pill-status' : 'pill-status success'}>
                        {chemical.unknown ? 'On request' : 'Structured'}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          <Link to="/products/industrial-chemicals" className="btn-secondary mt-6">
            Search the catalog <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="mesh-dark-band section-y">
        <div className="container-mx">
          <div className="flex items-center gap-3 mb-6">
            <span className="icon-tile-10"><FlaskConical className="h-5 w-5" /></span>
            <div>
              <p className="eyebrow">Water-treatment programs</p>
              <h2 className="text-display-md text-ink">Products grouped by operating system</h2>
            </div>
          </div>
          <div className="overflow-x-auto rounded-xl border border-hairline">
            <table className="w-full chem-table">
              <thead>
                <tr>
                  <th className="table-cell-header">Program family</th>
                  <th className="table-cell-header">Treatment / product class</th>
                  <th className="table-cell-header">Product page</th>
                </tr>
              </thead>
              <tbody>
                {treatmentPrograms.map((program, i) => (
                  <motion.tr
                    key={program.id}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.3, delay: (i % 12) * 0.02 }}
                    className="table-row"
                  >
                    <td className="table-cell-body capitalize" data-label="Family">{program.category}</td>
                    <td className="table-cell-body font-medium text-ink" data-label="Treatment">{l(program.name, locale)}</td>
                    <td className="table-cell-body" data-label="Product page">
                      <Link to={`/solutions/chemicals/${program.serviceSlug}`} className="text-primary">View product</Link>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-mx grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-3">Laboratory and field support</p>
            <h2 className="text-display-md text-ink">Analytical capabilities</h2>
            <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {labCapabilities.map((capability, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.3, delay: (i % 8) * 0.04 }}
                  whileHover={{ y: -3 }}
                  className="card-feature flex items-start gap-2.5 py-3 shadow-level-1 hover:shadow-level-2"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span className="text-body-sm text-ink">{l(capability, locale)}</span>
                </motion.li>
              ))}
            </ul>
          </div>
          <div>
            <div className="flex items-center gap-3">
              <span className="icon-tile-10"><Building2 className="h-5 w-5" /></span>
              <div>
                <p className="eyebrow">Customer references</p>
                <h2 className="text-display-md text-ink">Named Thai enterprises</h2>
              </div>
            </div>
            <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {customers.filter((customer) => customer.public).map((customer, i) => (
                <motion.li
                  key={customer.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.3, delay: (i % 8) * 0.04 }}
                  whileHover={{ y: -3 }}
                  className="card-feature flex items-center justify-between py-3 shadow-level-1 hover:shadow-level-2"
                >
                  <span className="text-body-sm font-medium text-ink">{customer.name}</span>
                  <span className="pill-tag-soft">{l(customer.vertical, locale)}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
