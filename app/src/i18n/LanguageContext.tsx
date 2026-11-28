import { createContext, useContext, useState, type ReactNode } from 'react'

/**
 * Language toggle — English + Thai (Bangkok-based company).
 * All copy lives here so adding a third language later is one file change.
 */

export type Locale = 'en' | 'th'

type Dict = Record<string, string>

const en: Dict = {
  // Brand
  'brand.name': 'Good Luck Wide Infinity Co., Ltd.',
  'brand.shortName': 'Good Luck WIC',
  'brand.tagline': 'Industrial water management — engineered since 2009.',
  'brand.hero.eyebrow': 'Since 2009 · Bangkok, Thailand',
  'brand.hero.title': 'Chemicals, plants, and specialty services — under one Bangkok roof.',
  'brand.hero.subtitle':
    'Good Luck Wide Infinity Co., Ltd. formulates water-treatment chemicals, builds full-scale plants (RO, ETP, ZLD), supplies industrial chemicals, and operates our own robotic sludge-removal systems. Single-source. 22+ named Thai enterprise customers. NSF & Organic Certified lines available.',
  'brand.pillars': 'Water. People. Future.',

  // Nav
  'nav.solutions': 'Solutions',
  'nav.chemicals': 'Water Treatment Chemicals',
  'nav.plants': 'Water Treatment Plants',
  'nav.filtration': 'Filtration',
  'nav.diffusers': 'Diffusers',
  'nav.separation': 'Separation',
  'nav.sludge': 'Robotic Sludge Removal',
  'nav.industrial': 'Industrial Chemicals',
  'nav.industries': 'Industries',
  'nav.services': 'Services',
  'nav.dataCenter': 'Data Center',
  'nav.about': 'About',
  'nav.contact': 'Contact',
  'nav.quote': 'Request a Quote',

  // Home sections
  'home.trust.years': 'Years in operation',
  'home.trust.customers': 'Named Thai enterprise customers',
  'home.trust.lab': 'In-house analytical lab',
  'home.trust.verticals': 'Industry verticals served',
  'home.trust.certified': 'NSF & Organic Certified lines',

  'home.solutions.title': 'Single-source water management.',
  'home.solutions.subtitle':
    'From chemical programs to full plants and our own robotic sludge-removal systems, every program we run is custom-fit to the customer — engineered from a raw-water survey, supported from our Bangkok lab.',

  'home.featured.title': 'Featured capabilities',
  'home.featured.subtitle':
    'Six categories that span a typical industrial water cycle.',

  // About
  'about.title': 'About Good Luck',
  'about.lede':
    'Since 2009, Good Luck Wide Infinity Co., Ltd. has provided comprehensive water-management solutions promoting energy conservation, water reuse, and reclamation across Thailand.',
  'about.mission.title': 'Our mission',
  'about.mission.body':
    'Deliver the most valuable solutions and best customer experience in meeting water and environmental needs — through innovative technology, products, and services — making deep positive contributions to industry, society, and the environment.',
  'about.vision.title': 'Our vision',
  'about.vision.body':
    'Comprehensive water management that promotes energy conservation, water reuse, and reclamation.',
  'about.pillars.title': 'Four pillars of customer commitment',
  'about.pillars.1': 'Continuous process improvement',
  'about.pillars.2': 'Superior product quality',
  'about.pillars.3': 'Exceptional customer service',
  'about.pillars.4': 'Flawless execution and start-up',

  // Contact
  'contact.title': 'Contact',
  'contact.subtitle':
    'Talk to our Bangkok office about your water-treatment challenge. We reply within one business day.',
  'contact.address.label': 'Visit our office',
  'contact.address.value':
    '1214 Mooban Phairot, Soi Bangna-Trat 27, Bangna Nuea, Bangna, Bangkok 10260 Thailand',
  'contact.phone.label': 'Call us',
  'contact.phone.value': '(+66) 094 432 2926',
  'contact.email.label': 'Email',
  'contact.email.sales': 'sales@goodluck-wic.com',
  'contact.email.info': 'info@goodluck-wic.com',
  'contact.hours.title': 'Working hours',
  'contact.hours.weekdays': 'Mon – Fri · 09:00 – 17:00',
  'contact.hours.weekend': 'Sat – Sun · Closed',
  'contact.form.title': 'Send a message',
  'contact.form.name': 'Your name',
  'contact.form.email': 'Email',
  'contact.form.phone': 'Phone',
  'contact.form.message': 'How can we help?',
  'contact.form.submit': 'Send message',
  'contact.form.success':
    "Thanks — we'll reply within one business day. For urgent enquiries call (+66) 094 432 2926.",

  // Quote
  'quote.title': 'Request a quote',
  'quote.subtitle':
    'Tell us about your facility and water challenge. We tailor each program after a raw-water survey.',
  'quote.category': 'Category',
  'quote.details': 'Tell us about your facility',
  'quote.submit': 'Submit request',

  // Footer
  'footer.about':
    'Since 2009, Good Luck has provided comprehensive water-management solutions promoting energy conservation, water reuse, and reclamation.',
  'footer.links.company': 'Company',
  'footer.links.solutions': 'Solutions',
  'footer.links.contact': 'Get in touch',
  'footer.legal': '© 2026 Good Luck Wide Infinity Co., Ltd. · Bangkok, Thailand',
  'footer.social': 'Connect',

  // Common
  'common.learnMore': 'Learn more',
  'common.viewAll': 'View all',
  'common.readMore': 'Read more',
  'common.backToTop': 'Back to top',
  'common.lang.english': 'English',
  'common.lang.thai': 'ภาษาไทย',
}

const th: Dict = {
  'brand.name': 'บริษัท กู๊ดลัค ไวด์ อินฟินิตี้ จำกัด',
  'brand.shortName': 'Good Luck WIC',
  'brand.tagline': 'การจัดการน้ำอุตสาหกรรม — วิศวกรรมมาตั้งแต่ปี 2009',
  'brand.hero.eyebrow': 'ตั้งแต่ปี 2009 · กรุงเทพฯ ประเทศไทย',
  'brand.hero.title': 'สารเคมี โรงงาน และบริการเฉพาะทาง — ภายใต้หลังคาเดียว',
  'brand.hero.subtitle':
    'กู๊ดลัคออกแบบสารเคมีบำบัดน้ำ สร้างโรงงานบำบัดน้ำเต็มรูปแบบ (RO, ETP, ZLD) จัดหาสารเคมีอุตสาหกรรม และดำเนินงานระบบหุ่นยนต์กำจัดตะกอนที่พัฒนาเอง ศูนย์รวมบริการ ลูกค้าองค์กรในไทยกว่า 22 ราย',
  'brand.pillars': 'น้ำ · ผู้คน · อนาคต',

  'nav.solutions': 'โซลูชัน',
  'nav.chemicals': 'สารเคมีบำบัดน้ำ',
  'nav.plants': 'โรงงานบำบัดน้ำ',
  'nav.filtration': 'ระบบกรอง',
  'nav.diffusers': 'หัวพ่นฟองอากาศ',
  'nav.separation': 'การแยกตะกอน',
  'nav.sludge': 'หุ่นยนต์กำจัดตะกอน',
  'nav.industrial': 'สารเคมีอุตสาหกรรม',
  'nav.industries': 'อุตสาหกรรม',
  'nav.services': 'บริการ',
  'nav.dataCenter': 'ศูนย์ข้อมูล',
  'nav.about': 'เกี่ยวกับเรา',
  'nav.contact': 'ติดต่อ',
  'nav.quote': 'ขอใบเสนอราคา',

  'home.trust.years': 'ปีที่ดำเนินงาน',
  'home.trust.customers': 'ลูกค้าองค์กรในไทย',
  'home.trust.lab': 'ห้องปฏิบัติการภายใน',
  'home.trust.verticals': 'อุตสาหกรรมที่ให้บริการ',
  'home.trust.certified': 'ผลิตภัณฑ์รับรอง NSF และ Organic',

  'home.solutions.title': 'ศูนย์รวมการจัดการน้ำครบวงจร',
  'home.solutions.subtitle':
    'ตั้งแต่โปรแกรมสารเคมีไปจนถึงโรงงานบำบัดน้ำเต็มรูปแบบและระบบหุ่นยนต์กำจัดตะกอนที่เราพัฒนาเอง ทุกโปรแกรมออกแบบเฉพาะลูกค้า — เริ่มจากการสำรวจคุณภาพน้ำดิบ พร้อมซัพพอร์ตจากห้องปฏิบัติการของเราในกรุงเทพฯ',

  'home.featured.title': 'ความสามารถเด่น',
  'home.featured.subtitle': 'หกหมวดหมู่ที่ครอบคลุมวงจรน้ำอุตสาหกรรมทั่วไป',

  'about.title': 'เกี่ยวกับกู๊ดลัค',
  'about.lede':
    'ตั้งแต่ปี 2009 บริษัท กู๊ดลัค ไวด์ อินฟินิตี้ จำกัด ให้บริการโซลูชันการจัดการน้ำครบวงจร ส่งเสริมการอนุรักษ์พลังงาน การนำน้ำกลับมาใช้ใหม่ และการฟื้นฟูทรัพยากรน้ำทั่วประเทศไทย',
  'about.mission.title': 'พันธกิจ',
  'about.mission.body':
    'มอบโซลูชันที่มีคุณค่าและประสบการณ์ลูกค้าที่ดีที่สุดในการตอบสนองความต้องการด้านน้ำและสิ่งแวดล้อม ผ่านนวัตกรรมเทคโนโลยี ผลิตภัณฑ์ และบริการ — เพื่อสร้างคุณประโยชน์เชิงบวกต่ออุตสาหกรรม สังคม และสิ่งแวดล้อม',
  'about.vision.title': 'วิสัยทัศน์',
  'about.vision.body':
    'การจัดการน้ำครบวงจรที่ส่งเสริมการอนุรักษ์พลังงาน การนำน้ำกลับมาใช้ใหม่ และการฟื้นฟู',
  'about.pillars.title': 'เสาหลัก 4 ประการ',
  'about.pillars.1': 'พัฒนากระบวนการอย่างต่อเนื่อง',
  'about.pillars.2': 'คุณภาพผลิตภัณฑ์ระดับสูง',
  'about.pillars.3': 'การบริการลูกค้าที่เป็นเลิศ',
  'about.pillars.4': 'การดำเนินงานและเปิดเครื่องที่ราบรื่น',

  'contact.title': 'ติดต่อเรา',
  'contact.subtitle':
    'พูดคุยกับสำนักงานกรุงเทพฯ เกี่ยวกับความท้าทายด้านการบำบัดน้ำของคุณ เราตอบกลับภายใน 1 วันทำการ',
  'contact.address.label': 'สำนักงาน',
  'contact.address.value':
    '1214 หมู่บ้านไพโรจน์ ซอยบางนา-ตราด 27 แขวงบางนาเหนือ เขตบางนา กรุงเทพฯ 10260',
  'contact.phone.label': 'โทรศัพท์',
  'contact.phone.value': '(+66) 094 432 2926',
  'contact.email.label': 'อีเมล',
  'contact.email.sales': 'sales@goodluck-wic.com',
  'contact.email.info': 'info@goodluck-wic.com',
  'contact.hours.title': 'เวลาทำการ',
  'contact.hours.weekdays': 'จันทร์ – ศุกร์ · 09:00 – 17:00',
  'contact.hours.weekend': 'เสาร์ – อาทิตย์ · ปิด',
  'contact.form.title': 'ส่งข้อความ',
  'contact.form.name': 'ชื่อ',
  'contact.form.email': 'อีเมล',
  'contact.form.phone': 'โทรศัพท์',
  'contact.form.message': 'เราช่วยอะไรได้บ้าง',
  'contact.form.submit': 'ส่งข้อความ',
  'contact.form.success':
    'ขอบคุณ — เราจะตอบกลับภายใน 1 วันทำการ หากเร่งด่วนโทร (+66) 094 432 2926',

  'quote.title': 'ขอใบเสนอราคา',
  'quote.subtitle':
    'บอกเราเกี่ยวกับโรงงานและปัญหาน้ำของคุณ เราปรับโปรแกรมหลังการสำรวจคุณภาพน้ำดิบ',
  'quote.category': 'หมวดหมู่',
  'quote.details': 'เล่าเกี่ยวกับโรงงานของคุณ',
  'quote.submit': 'ส่งคำขอ',

  'footer.about':
    'ตั้งแต่ปี 2009 กู๊ดลัคให้บริการโซลูชันการจัดการน้ำครบวงจร ส่งเสริมการอนุรักษ์พลังงาน การนำน้ำกลับมาใช้ใหม่ และการฟื้นฟู',
  'footer.links.company': 'บริษัท',
  'footer.links.solutions': 'โซลูชัน',
  'footer.links.contact': 'ติดต่อ',
  'footer.legal': '© 2026 บริษัท กู๊ดลัค ไวด์ อินฟินิตี้ จำกัด · กรุงเทพฯ ประเทศไทย',
  'footer.social': 'ติดตาม',

  'common.learnMore': 'เรียนรู้เพิ่มเติม',
  'common.viewAll': 'ดูทั้งหมด',
  'common.readMore': 'อ่านเพิ่มเติม',
  'common.backToTop': 'กลับด้านบน',
  'common.lang.english': 'English',
  'common.lang.thai': 'ภาษาไทย',
}

const dictionaries: Record<Locale, Dict> = { en, th }

interface LanguageContextValue {
  locale: Locale
  setLocale: (l: Locale) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>('en')

  const t = (key: string): string => {
    const dict = dictionaries[locale]
    return dict[key] ?? dictionaries.en[key] ?? key
  }

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used inside <LanguageProvider>')
  return ctx
}