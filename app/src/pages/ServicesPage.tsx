import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, FlaskConical, Microscope, Wrench, Truck, RefreshCcw, BookOpen, Power, Settings2 } from 'lucide-react'
import SEO from '@/components/SEO'
import { useLanguage } from '@/i18n/LanguageContext'
import { site } from '@/data/site'

interface ServiceItem {
  icon: React.ComponentType<{ className?: string }>
  title: { en: string; th: string }
  body: { en: string; th: string }
}

const SERVICES: ServiceItem[] = [
  { icon: FlaskConical, title: { en: 'Lab Analysis',          th: 'การวิเคราะห์ในห้องปฏิบัติการ' },
    body: { en: 'Water analysis, ion chromatography, deposit determination at our Bangkok lab.', th: 'วิเคราะห์น้ำ โครมาโทกราฟีไอออนิกส์ วิเคราะห์การสะสมตัว ที่ห้องปฏิบัติการกรุงเทพฯ' } },
  { icon: RefreshCcw,   title: { en: 'Resin Re-bedding',      th: 'การเปลี่ยนเรซิน' },
    body: { en: 'Profile resin health; supply + swap cation, anion, and mixed-bed grades.', th: 'ตรวจสุขภาพเรซิน จัดส่งและเปลี่ยนเรซิน cation, anion, mixed-bed' } },
  { icon: Microscope,   title: { en: 'Membrane Autopsy',      th: 'การผ่าดูเมมเบรน' },
    body: { en: 'On-site dissection + microscopy to identify foulants and recommend cleaning.', th: 'ผ่าดูเมมเบรนหน้างาน วิเคราะห์สาเหตุอุดตัน แนะนำการทำความสะอาด' } },
  { icon: Wrench,       title: { en: 'Annual Maintenance',    th: 'สัญญาบำรุงรักษารายปี' },
    body: { en: 'Preventative maintenance contracts and service agreements.', th: 'สัญญาบำรุงรักษาเชิงป้องกันและข้อตกลงการให้บริการ' } },
  { icon: Truck,        title: { en: 'Salt Delivery',         th: 'บริการจัดส่งเกลือ' },
    body: { en: 'Automatic, periodic, or on-call salt delivery for softener installations.', th: 'จัดส่งเกลืออัตโนมัติ ตามรอบ หรือตามคำขอ สำหรับระบบ Softener' } },
  { icon: Settings2,    title: { en: 'Leased Systems',        th: 'เช่าระบบบำบัดน้ำ' },
    body: { en: 'Short- or long-term leases of media, RO, softener, ion-exchange systems.', th: 'เช่าระบบระยะสั้นหรือยาว: สารกระอง, RO, Softener, Ion-exchange' } },
  { icon: BookOpen,     title: { en: 'Engineering Consulting', th: 'ที่ปรึกษาวิศวกรรม' },
    body: { en: 'System surveys, raw-water analysis, recovery-rate optimization.', th: 'สำรวจระบบ วิเคราะห์น้ำดิบ เพิ่มประสิทธิภาพการนำน้ำกลับมาใช้' } },
  { icon: Power,        title: { en: 'Start-up & Commissioning', th: 'เปิดเครื่องและทดสอบระบบ' },
    body: { en: 'Equipment start-up, performance validation, training for in-house operators.', th: 'เปิดเครื่อง ทดสอบประสิทธิภาพ ฝึกอบรมพนักงานหน้างาน' } },
]

export default function ServicesPage() {
  const { locale, t } = useLanguage()
  return (
    <>
      <SEO
        title={locale === 'th' ? 'บริการ' : 'Services'}
        description="Lab analysis, resin re-bedding, membrane autopsy, AMC, salt delivery, leased systems, consulting, start-up."
        path="/services"
      />

      <section className="page-hero">
        <div className="container-mx">
          <p className="eyebrow mb-3">{t('nav.services')}</p>
          <h1 className="text-display-md sm:text-display-lg lg:text-display-xl text-ink max-w-4xl text-balance">
            {locale === 'th'
              ? 'บริการครบวงจรเพื่อให้โปรแกรมของคุณทำงานได้'
              : 'Full-lifecycle services that keep your program running.'}
          </h1>
          <p className="mt-6 max-w-3xl text-body-lg text-ink-muted">
            {locale === 'th'
              ? 'จากการวิเคราะห์ในห้องปฏิบัติการไปจนถึงการบำรุงรักษาในสถานที่ บริการของเราสนับสนุนทุกขั้นตอนของวงจรชีวิตโปรแกรมบำบัดน้ำของคุณ'
              : 'From lab analysis to on-site maintenance, our services support every step of your water program lifecycle.'}
          </p>
        </div>
      </section>

      <section className="section-y">
        <div className="container-mx">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <motion.div
                key={s.title.en}
                initial={{ opacity: 1, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                whileHover={{ y: -4 }}
                className="card-feature flex flex-col shadow-level-1 hover:shadow-level-2"
              >
                <span className="icon-tile-10 self-start"><s.icon className="h-5 w-5" /></span>
                <h3 className="mt-5 text-heading-lg text-ink">{s.title[locale]}</h3>
                <p className="mt-2 text-body text-ink-muted">{s.body[locale]}</p>
              </motion.div>
            ))}
          </div>

          <div className="card-pricing-featured mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-display-md text-ink text-balance">
                {locale === 'th' ? 'ต้องการความช่วยเหลือเร่งด่วน?' : 'Need urgent help?'}
              </h3>
              <p className="mt-2 text-body text-ink-muted">
                {locale === 'th'
                  ? <>โทรหาเราที่ <a href={site.contact.phones[0].href} className="link-on-light">{site.contact.phones[0].label}</a> หรือส่งข้อความผ่านแบบฟอร์มการติดต่อ</>
                  : <>Call us at <a href={site.contact.phones[0].href} className="link-on-light">{site.contact.phones[0].label}</a> or send us a request via the contact form.</>}
              </p>
            </div>
            <Link to="/contact" className="btn-primary">
              {t('nav.contact')}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}