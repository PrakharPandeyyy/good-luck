import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Send, CheckCircle2, AlertTriangle } from 'lucide-react'
import SEO from '@/components/SEO'
import { useLanguage } from '@/i18n/LanguageContext'
import { site } from '@/data/site'
import { submitForm } from '@/lib/submitForm'
import { ALL_CATEGORIES, CATEGORY_LABELS, type Solution } from '@/data/services'
import { site as siteData } from '@/data/site'

const categories: Solution['category'][] = ALL_CATEGORIES

const schema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Please enter a valid email'),
  company: z.string().optional(),
  phone: z.string().optional(),
  category: z.enum(categories as [Solution['category'], ...Solution['category'][]]),
  facility: z.string().min(5, 'Tell us about your facility'),
  flow: z.string().optional(),
  notes: z.string().optional(),
})

type FormData = z.infer<typeof schema>

export default function QuotePage() {
  const { t, locale } = useLanguage()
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
    const result = await submitForm({ ...parsed.data, kind: 'quote', locale })
    if (result.ok) {
      setSent(true)
      reset()
    } else {
      // A quote request that silently evaporates is a lost sale the business
      // never learns about. Surface it and offer a direct route instead.
      setFailed(true)
    }
  }

  return (
    <>
      <SEO title={t('quote.title')} path="/quote" />

      <section className="page-hero">
        <div className="container-mx">
          <p className="eyebrow mb-3">{t('nav.quote')}</p>
          <h1 className="text-display-md sm:text-display-lg lg:text-display-xl text-ink max-w-4xl text-balance">
            {t('quote.title')}
          </h1>
          <p className="mt-6 max-w-3xl text-body-lg text-ink-muted">{t('quote.subtitle')}</p>
        </div>
      </section>

      <section className="section-y">
        <div className="container-mx max-w-3xl">
          {failed && (
            <div className="mb-6 rounded-md border border-danger/30 bg-danger/10 p-5">
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-danger" />
                <div>
                  <p className="text-body font-medium text-ink">
                    {locale === 'th' ? 'ส่งคำขอไม่สำเร็จ' : 'We could not send your request.'}
                  </p>
                  <p className="mt-1 text-body-sm text-ink-muted">
                    {locale === 'th'
                      ? 'กรุณาติดต่อเราโดยตรง เราตอบกลับทุกช่องทาง'
                      : 'Please reach us directly \u2014 we answer either route.'}
                  </p>
                  <p className="mt-3 text-body-sm">
                    <a href={site.contact.phones[0].href} className="link-on-light font-medium">
                      {site.contact.phones[0].label}
                    </a>
                    <span className="text-ink-subtle"> \u00b7 </span>
                    <a href={`mailto:${site.contact.emails.sales}`} className="link-on-light font-medium">
                      {site.contact.emails.sales}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          )}

          {sent ? (
            <div className="card-pricing-featured">
              <CheckCircle2 className="h-6 w-6 text-success" />
              <h2 className="mt-4 text-display-md text-ink">Request received</h2>
              <p className="mt-3 text-body text-ink-muted">
                Thanks — we'll be in touch within one business day. For urgent enquiries call
                <a href={`tel:${siteData.contact.phones[0].href}`} className="ml-1 link-on-light underline">
                  {siteData.contact.phones[0].label}
                </a>.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <Field id="name" label={t('contact.form.name')} error={errors.name?.message}>
                  <input id="name" className="text-input" {...register('name', { required: true, minLength: 2 })} />
                </Field>
                <Field id="email" label={t('contact.form.email')} error={errors.email?.message}>
                  <input id="email" type="email" className="text-input" {...register('email', { required: true })} />
                </Field>
                <Field id="company" label="Company">
                  <input id="company" className="text-input" {...register('company')} />
                </Field>
                <Field id="phone" label={t('contact.form.phone')}>
                  <input id="phone" className="text-input" {...register('phone')} />
                </Field>
              </div>

              <Field id="category" label={t('quote.category')}>
                <select
                  id="category"
                  className="dropdown-select"
                  {...register('category', { required: true })}
                  defaultValue="chemicals"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {CATEGORY_LABELS[c][locale]}
                    </option>
                  ))}
                </select>
              </Field>

              <Field id="facility" label={t('quote.details')} error={errors.facility?.message}>
                <textarea
                  id="facility"
                  rows={4}
                  className="text-input"
                  placeholder={locale === 'th' ? 'ประเภทโรงงาน แหล่งน้ำ ปัญหาที่พบ...' : 'Facility type, water source, challenge...'}
                  {...register('facility', { required: true, minLength: 5 })}
                />
              </Field>

              <Field id="flow" label={locale === 'th' ? 'อัตราการไหล (ถ้ามี)' : 'Flow rate (if known)'}>
                <input id="flow" className="text-input" {...register('flow')} />
              </Field>

              <Field id="notes" label={locale === 'th' ? 'หมายเหตุเพิ่มเติม' : 'Additional notes'}>
                <textarea id="notes" rows={3} className="text-input" {...register('notes')} />
              </Field>

              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {isSubmitting ? '…' : t('quote.submit')}
                </button>
                <p className="text-caption text-ink-subtle">We reply within 1 business day.</p>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  )
}

function Field({
  id, label, error, children,
}: {
  id: string
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label className="block text-caption text-ink-muted mb-1" htmlFor={id}>
        {label}
      </label>
      {children}
      {error && <p className="mt-1 text-micro text-danger">{error}</p>}
    </div>
  )
}