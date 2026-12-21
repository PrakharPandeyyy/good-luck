import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, AlertTriangle } from 'lucide-react'
import SEO from '@/components/SEO'
import { useLanguage } from '@/i18n/LanguageContext'
import { site } from '@/data/site'
import { submitForm } from '@/lib/submitForm'

const schema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().optional(),
  message: z.string().min(10, 'Tell us a bit more about your challenge'),
  company_website: z.string().optional(), // honeypot
})

type FormData = z.infer<typeof schema>

export default function ContactPage() {
  const { t, locale: curLocale } = useLanguage()
  const [sent, setSent] = useState(false)
  const [failed, setFailed] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormData) => {
    // With zodResolver wired, handleSubmit only calls this once the schema
    // passes, so this is belt-and-braces. It used to be the ONLY validation,
    // and returning silently here made the submit button appear dead whenever
    // input satisfied the loose field rules but failed the stricter schema.
    const parsed = schema.safeParse(data)
    if (!parsed.success) {
      console.error('[form] schema rejected submission', parsed.error.issues)
      setFailed(true)
      return
    }
    setFailed(false)
    const result = await submitForm({ ...parsed.data, locale: curLocale })
    if (result.ok) {
      setSent(true)
      reset()
    } else {
      // Never pretend. An enquiry the customer believes was sent, but which
      // reached nobody, is far worse than one they can see failed and retry.
      setFailed(true)
    }
  }

  return (
    <>
      <SEO title={t('contact.title')} path="/contact" />

      <section className="page-hero">
        <div className="container-mx">
          <p className="eyebrow mb-3">{t('nav.contact')}</p>
          <h1 className="text-display-md sm:text-display-lg lg:text-display-xl text-ink max-w-4xl text-balance">
            {t('contact.title')}
          </h1>
          <p className="mt-6 max-w-3xl text-body-lg text-ink-muted">{t('contact.subtitle')}</p>
        </div>
      </section>

      <section className="section-y">
        <div className="container-mx grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Contact details */}
          <div className="space-y-3">
            <Card index={0} icon={<MapPin className="h-5 w-5" />} title={t('contact.address.label')}>
              {site.contact.addressLines.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
            </Card>
            <Card index={1} icon={<Phone className="h-5 w-5" />} title={t('contact.phone.label')}>
              {site.contact.phones.map((p) => (
                <a key={p.href} href={p.href} className="block link-on-light">
                  {p.label}
                </a>
              ))}
            </Card>
            <Card index={2} icon={<Mail className="h-5 w-5" />} title={t('contact.email.label')}>
              <a href={`mailto:${site.contact.emails.sales}`} className="block link-on-light">
                {site.contact.emails.sales}
              </a>
              <a href={`mailto:${site.contact.emails.info}`} className="block link-on-light">
                {site.contact.emails.info}
              </a>
            </Card>
            <Card index={3} icon={<Clock className="h-5 w-5" />} title={t('contact.hours.title')}>
              <dl className="mt-1 space-y-1.5">
                {[t('contact.hours.weekdays'), t('contact.hours.weekend')].map((row) => {
                  const [days, hours] = row.split('·').map((part) => part.trim())
                  return (
                    <div key={row} className="flex items-center justify-between gap-4">
                      <dt className="text-caption text-ink-subtle">{days}</dt>
                      <dd className="tnum text-body-sm font-medium text-ink">{hours}</dd>
                    </div>
                  )
                })}
              </dl>
            </Card>
          </div>

          {/* Form — now on light card */}
          <div className="lg:col-span-2">
            <div className="card-feature-light">
              <h2 className="text-display-md text-inverse-ink">{t('contact.form.title')}</h2>
              <p className="mt-2 text-body text-ink-muted">{t('contact.subtitle')}</p>

              {failed && (
                <div className="mt-6 rounded-md border border-danger/30 bg-danger/10 p-5">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-danger" />
                    <div>
                      <p className="text-body font-medium text-inverse-ink">
                        {curLocale === 'th' ? 'ส่งข้อความไม่สำเร็จ' : 'We could not send your message.'}
                      </p>
                      <p className="mt-1 text-body-sm text-ink-muted">
                        {curLocale === 'th'
                          ? 'กรุณาติดต่อเราโดยตรง เราตอบกลับทุกช่องทาง'
                          : 'Please reach us directly — we answer either route.'}
                      </p>
                      <p className="mt-3 text-body-sm">
                        <a href={site.contact.phones[0].href} className="link-on-light font-medium">
                          {site.contact.phones[0].label}
                        </a>
                        <span className="text-ink-subtle"> · </span>
                        <a href={`mailto:${site.contact.emails.sales}`} className="link-on-light font-medium">
                          {site.contact.emails.sales}
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {sent ? (
                <div className="mt-8 rounded-md bg-success/10 border border-success/30 p-6 flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-success" />
                  <p className="text-body text-inverse-ink">{t('contact.form.success')}</p>
                </div>
              ) : (
                <form
                  className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2"
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                >
                  {/* Honeypot. Hidden from people and from screen readers, so
                      only a bot fills it; the API silently discards those. */}
                  <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
                    <label htmlFor="company_website">Do not fill this in</label>
                    <input id="company_website" type="text" tabIndex={-1} autoComplete="off"
                      {...register('company_website')} />
                  </div>

                  <div>
                    <label className="block text-caption text-ink-muted mb-1" htmlFor="name">
                      {t('contact.form.name')}
                    </label>
                    <input
                      id="name"
                      className="text-input"
                      {...register('name', { required: true, minLength: 2 })}
                    />
                    {errors.name && (
                      <p className="mt-1 text-micro text-danger">{errors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-caption text-ink-muted mb-1" htmlFor="email">
                      {t('contact.form.email')}
                    </label>
                    <input
                      id="email"
                      type="email"
                      className="text-input"
                      {...register('email', { required: true })}
                    />
                    {errors.email && (
                      <p className="mt-1 text-micro text-danger">{errors.email.message}</p>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-caption text-ink-muted mb-1" htmlFor="phone">
                      {t('contact.form.phone')}
                    </label>
                    <input id="phone" className="text-input" {...register('phone')} />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-caption text-ink-muted mb-1" htmlFor="message">
                      {t('contact.form.message')}
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      className="text-input"
                      {...register('message', { required: true, minLength: 10 })}
                    />
                    {errors.message && (
                      <p className="mt-1 text-micro text-danger">{errors.message.message}</p>
                    )}
                  </div>
                  <div className="sm:col-span-2 flex items-center gap-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" />
                      {isSubmitting ? '…' : t('contact.form.submit')}
                    </button>
                    <p className="text-micro text-ink-subtle">
                      We reply within 1 business day.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-hairline bg-surface-1">
        <iframe
          title="Good Luck WIC office map"
          src={site.contact.mapEmbedSrc}
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  )
}

function Card({ icon, title, children, index = 0 }: { icon: React.ReactNode; title: string; children: React.ReactNode; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 1, x: -14 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      whileHover={{ x: 4 }}
      className="card-feature flex items-start gap-3 shadow-level-1 hover:shadow-level-2"
    >
      <span className="icon-tile-10 shrink-0">{icon}</span>
      <div className="min-w-0 flex-1">
        <h4 className="text-heading-sm text-ink">{title}</h4>
        <div className="mt-1 text-body text-ink-muted">{children}</div>
      </div>
    </motion.div>
  )
}