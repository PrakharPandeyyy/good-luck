/**
 * Solution taxonomy — 26 services covering chemicals, plants, filtration,
 * diffusers, separation and the robotic sludge-removal differentiator.
 * Bilingual (EN + TH) for every user-facing field.
 * Replaces the legacy 30+ duplicated PHP service pages.
 * `legacyPath` lets the React router issue 301s from the old .php URLs.
 */

export type Locale = 'en' | 'th'

export type Category =
  | 'chemicals'
  | 'plants'
  | 'filtration'
  | 'diffusers'
  | 'separation'
  | 'sludge'
  | 'fans'

export interface Bilingual { en: string; th: string }
export interface Spec { label: Bilingual; value: string }

/**
 * Measured outcomes achieved by a technology partner at THEIR installations.
 *
 * Kept deliberately separate from `applications` so the UI can never present
 * someone else's reference sites as Good Luck's own work. Any component that
 * renders `cases` must also render `note` (or equivalent attribution).
 */
export interface ReferenceResults {
  partner: string
  partnerCountry: Bilingual
  note: Bilingual
  cases: {
    customer: string
    /** Baseline drive train that was replaced. */
    drive: 'gearbox' | 'belt' | 'direct'
    /** Measured power saving, percent, as stated in the partner's documentation. */
    savingsPct: number
  }[]
}

/** One step in a treatment train, rendered by <ProcessFlow>. */
export interface ProcessStage {
  label: Bilingual
  detail?: Bilingual
}

/** A selectable product range, rendered by <ModelTable>. */
export interface ModelSeries {
  name: Bilingual
  constants?: { label: Bilingual; value: string }[]
  columns: Bilingual[]
  rows: string[][]
}

export interface Solution {
  slug: string
  title: Bilingual
  category: Category
  icon: string // lucide-react icon name
  hero?: string
  gallery?: string[]
  tagline: Bilingual
  description: Bilingual
  benefits: Bilingual[]
  specs?: Spec[]
  applications: Bilingual[]
  /** Treatment train, drawn as a diagram instead of a stock photo. */
  process?: ProcessStage[]
  /** Selectable model range, so a buyer can quote a designation. */
  models?: ModelSeries[]
  /** Third-party reference installations — must be rendered with attribution. */
  referenceResults?: ReferenceResults
  legacyPath?: string
  /** Fields where data is missing or where the legacy PHP page is placeholder text */
  contentGaps?: string[]
}

export const CATEGORY_LABELS: Record<Category, Bilingual> = {
  chemicals: { en: 'Water Treatment Chemicals', th: 'สารเคมีบำบัดน้ำ' },
  plants: { en: 'Water Treatment Plants', th: 'โรงงานบำบัดน้ำ' },
  filtration: { en: 'Filtration', th: 'ระบบกรอง' },
  diffusers: { en: 'Diffusers', th: 'หัวพ่นฟองอากาศ' },
  separation: { en: 'Separation', th: 'เครื่องแยก' },
  sludge: { en: 'Robotic Sludge Removal', th: 'หุ่นยนต์กำจัดตะกอน' },
  fans: { en: 'Energy-Saving Fans', th: 'พัดลมประหยัดพลังงาน' },
}

/** Single source of truth for category ordering — import this instead of re-listing categories per file. */
export const ALL_CATEGORIES: Category[] = [
  'chemicals', 'plants', 'filtration', 'diffusers', 'separation', 'sludge', 'fans',
]

export const solutions: Solution[] = [
  // ============ Chemicals ============
  {
    slug: 'boiler-water-treatment-chemical',
    title: { en: 'Boiler Water Treatment', th: 'สารเคมีบำบัดน้ำหม้อไอน้ำ' },
    category: 'chemicals', icon: 'Flame', hero: '/media/products/real-chem-boiler.jpg',
    gallery: ['/media/products/real-chem-boiler.jpg'],
    tagline: {
      en: 'Scale, corrosion, and oxygen control — engineered for your boiler pressure and feed-water profile.',
      th: 'ป้องกันตะกรัน การกัดกร่อน และออกซิเจน — ออกแบบตามแรงดันหม้อไอน้ำและคุณภาพน้ำป้อน',
    },
    description: {
      en: 'A complete program of scale and corrosion inhibitors, oxygen scavengers, condensate treatments and feed-water chemistries — sized to your boiler pressure, blowdown rate and feed-water quality. Programs are designed after a raw-water survey and tuned on-site from our Bangkok lab.',
      th: 'โปรแกรมสารเคมีครบวงจรสำหรับหม้อไอน้ำ ประกอบด้วยสารยับยั้งตะกรันและการกัดกร่อน สารจับออกซิเจน การบำบัดน้ำคอนเดนเสท และสารเคมีน้ำป้อน ออกแบบตามแรงดันหม้อไอน้ำ อัตราการระบายน้ำทิ้ง และคุณภาพน้ำดิบ ปรับแต่งหน้างานจากห้องปฏิบัติการในกรุงเทพฯ',
    },
    benefits: [
      { en: 'Prevents scale, corrosion, and carryover', th: 'ป้องกันตะกรัน การกัดกร่อน และการฟุ้งกระจาย' },
      { en: 'Reduces blowdown rate and fuel consumption', th: 'ลดอัตราการระบายน้ำทิ้งและการใช้เชื้อเพลิง' },
      { en: 'Extends boiler life and protects turbines', th: 'ยืดอายุหม้อไอน้ำและปกป้องกังหัน' },
    ],
    applications: [
      { en: 'Industrial steam boilers', th: 'หม้อไอน้ำอุตสาหกรรม' },
      { en: 'Heat-recovery boilers (HRSG)', th: 'หม้อไอน้ำระบบ HRSG' },
      { en: 'Power-plant boilers', th: 'หม้อไอน้ำโรงไฟฟ้า' },
      { en: 'Process heaters', th: 'เครื่องทำความร้อนกระบวนการ' },
    ],
    legacyPath: 'boiler-water-treatment-chemical.php',
  },
  {
    slug: 'cooling-water-treatment-chemical',
    title: { en: 'Cooling Water Treatment', th: 'สารเคมีบำบัดน้ำหอทำความเย็น' },
    category: 'chemicals', icon: 'Droplets', hero: '/media/products/real-chem-cooling.jpg',
    gallery: ['/media/products/real-chem-cooling.jpg'],
    tagline: {
      en: 'Antifoulants, biocides, and dispersants — keeping cooling towers and closed loops clean and efficient.',
      th: 'สารป้องกันตะกรัน สารฆ่าเชื้อ และสารกระจายตัว — รักษาหอทำความเย็นและระบบปิดให้สะอาด',
    },
    description: {
      en: 'Cooling-tower and closed-loop programs combining antifoulants, scale and corrosion inhibitors, broad-spectrum biocides and dispersants — tailored to cycle-of-concentration, water source and discharge regulations.',
      th: 'โปรแกรมหอทำความเย็นและระบบปิด ผสมผสานสารป้องกันตะกรัน สารยับยั้งการกัดกร่อน สารฆ่าเชื้อแบคทีเรีย และสารกระจายตัว ปรับตาม Cycle of Concentration แหล่งน้ำ และข้อกำหนดการปล่อยน้ำทิ้ง',
    },
    benefits: [
      { en: 'Controls Legionella, biofilm, and scaling', th: 'ควบคุม Legionella ไบโอฟิล์ม และตะกรัน' },
      { en: 'Improves heat-transfer efficiency', th: 'เพิ่มประสิทธิภาพการถ่ายเทความร้อน' },
      { en: 'Reduces water consumption at higher cycles', th: 'ลดการใช้น้ำที่รอบการทำความเย็นสูง' },
      { en: 'Compatible with blowdown permit limits', th: 'สอดคล้องกับข้อกำหนดการระบายน้ำทิ้ง' },
    ],
    applications: [
      { en: 'Open cooling towers', th: 'หอทำความเย็นแบบเปิด' },
      { en: 'Closed-loop HVAC', th: 'ระบบ HVAC แบบปิด' },
      { en: 'Evaporative condensers', th: 'คอนเดนเซอร์ระเหย' },
      { en: 'Process cooling', th: 'การทำความเย็นกระบวนการ' },
    ],
    legacyPath: 'cooling-water-treatment-chemical.php',
  },
  {
    slug: 'ro-membrane-treatment-chemical',
    title: { en: 'RO / Membrane Treatment', th: 'สารเคมีเมมเบรน RO' },
    category: 'chemicals', icon: 'Filter', hero: '/media/products/real-chem-membrane.jpg',
    gallery: ['/media/products/real-chem-membrane.jpg'],
    tagline: {
      en: 'Scale, fouling, and microbiological control for RO and NF membranes — plus certified cleaning programs.',
      th: 'ควบคุมตะกรัน การอุดตัน และจุลินทรีย์สำหรับเมมเบรน RO และ NF',
    },
    description: {
      en: 'RO-specific antiscalants, dechlorination, microbiological control, coagulation / flocculation aids and membrane cleaning programs. We maintain NSF- and Organic-acceptable product lines for customers who fall under those regulations, and back every program with in-house membrane autopsy.',
      th: 'สารป้องกันตะกรันเฉพาะ RO การกำจัดคลอรีน การควบคุมจุลินทรีย์ สารช่วยตกตะกอน/กระจายตัว และโปรแกรมทำความสะอาดเมมเบรน เรามีกลุ่มผลิตภัณฑ์ที่สอดคล้องกับข้อกำหนด NSF และ Organic สำหรับลูกค้าที่อยู่ภายใต้ระเบียบดังกล่าว พร้อมบริการชันสูตรเมมเบรนในห้องปฏิบัติการของเรา',
    },
    benefits: [
      { en: 'Extends membrane life between cleanings', th: 'ยืดอายุเมมเบรนระหว่างการทำความสะอาด' },
      { en: 'Reduces salt passage and differential pressure', th: 'ลดการผ่านของเกลือและความดันต่าง' },
      { en: 'NSF & Organic Certified options for F&B / pharma', th: 'มีตัวเลือกที่ผ่าน NSF และ Organic สำหรับอาหาร/เภสัช' },
      { en: 'Membrane autopsy at our Bangkok lab', th: 'มีบริการชันสูตรเมมเบรนที่ห้องปฏิบัติการในกรุงเทพฯ' },
    ],
    applications: [
      { en: 'Industrial RO', th: 'ระบบ RO อุตสาหกรรม' },
      { en: 'Sea-water desalination', th: 'การแยกเกลือออกจากน้ำทะเล' },
      { en: 'Pharma / F&B process water', th: 'น้ำกระบวนการเภสัช/อาหารและเครื่องดื่ม' },
      { en: 'Boiler feed-water polish', th: 'การขัดเงาน้ำป้อนหม้อไอน้ำ' },
    ],
    legacyPath: 'reverse-osmers-water-treatment-chemical.php',
  },
  {
    slug: 'waste-water-treatment-chemical',
    title: { en: 'Waste-water Treatment', th: 'สารเคมีบำบัดน้ำเสีย' },
    category: 'chemicals', icon: 'Recycle', hero: '/media/products/real-chem-wastewater.jpg',
    gallery: ['/media/products/real-chem-wastewater.jpg'],
    tagline: {
      en: 'Flocculants, coagulants, and antifoams — closing the loop from wastewater to reuse or discharge.',
      th: 'สารตกตะกอน สารรวมตะกอน และสารลดฟอง — ปิดวงจรจากน้ำเสียสู่การนำกลับมาใช้หรือการปล่อยทิ้ง',
    },
    description: {
      en: 'Coagulants, flocculants, antifoams and metal-precipitation chemistries for primary, secondary and tertiary wastewater treatment. Custom-blended after on-site jar testing.',
      th: 'สารรวมตะกอน สารตกตะกอน สารลดฟอง และสารตกตะกอนโลหะ สำหรับการบำบัดน้ำเสียขั้นต้น ขั้นที่สอง และขั้นสูง ผสมตามผลทดสอบแจทหน้างาน',
    },
    benefits: [
      { en: 'Meets regulatory discharge limits', th: 'เป็นไปตามข้อกำหนดการปล่อยน้ำทิ้ง' },
      { en: 'Maximises water reuse and recovery', th: 'เพิ่มการนำน้ำกลับมาใช้สูงสุด' },
      { en: 'Reduces sludge volume and disposal cost', th: 'ลดปริมาณสลัดจ์และค่ากำจัด' },
      { en: 'Custom jar-test blends before deployment', th: 'ผสมสูตรเฉพาะตามผลทดสอบแจทก่อนใช้งาน' },
    ],
    applications: [
      { en: 'ETP', th: 'ระบบ ETP' },
      { en: 'STP', th: 'ระบบ STP' },
      { en: 'ZLD pre-treatment', th: 'การปรับสภาพก่อน ZLD' },
      { en: 'Industrial effluent', th: 'น้ำเสียอุตสาหกรรม' },
    ],
    legacyPath: 'waste-water-treatment-chemical.php',
  },
  {
    slug: 'ion-exchange-resin',
    title: { en: 'Ion Exchange Resins', th: 'เรซินแลกเปลี่ยนไอออน' },
    category: 'chemicals', icon: 'Beaker', hero: '/media/products/real-ion-exchange-resin.jpg',
    gallery: ['/media/products/real-ion-exchange-resin.jpg'],
    tagline: {
      en: 'Cation, anion, mixed-bed and specialty resins — supplied, analysed, and re-bedded.',
      th: 'เรซินแคทไอออน แอนไอออน มิกซ์เบด และเรซินพิเศษ — จัดหา วิเคราะห์ และเปลี่ยน',
    },
    description: {
      en: 'Supply of TULSION premium ion-exchange resins plus our resin-health analysis and re-bedding service. TULSION is a globally-recognised brand across water softening, demineralisation, de-alkalisation, mixed-bed and condensate polishing.',
      th: 'จัดหาเรซินแลกเปลี่ยนไอออน TULSION ระดับพรีเมียม พร้อมบริการวิเคราะห์สภาพเรซินและเปลี่ยนเรซินใหม่ TULSION เป็นแบรนด์ที่ได้รับการยอมรับทั่วโลกในการลดความกระด้าง การดีมิเนอรัลไลเซชัน การลดอัลคาไลน์ มิกซ์เบดและการขัดเงาคอนเดนเสท',
    },
    benefits: [
      { en: 'Resin-health lab analysis', th: 'วิเคราะห์สภาพเรซินในห้องปฏิบัติการ' },
      { en: 'Re-bedding and media replacement service', th: 'บริการเปลี่ยนเรซินและสื่อกรอง' },
      { en: 'Optimised regeneration cycles', th: 'ปรับรอบการฟื้นสภาพเรซินให้เหมาะสม' },
      { en: 'Cation, anion, and mixed-bed grades stocked', th: 'สต็อกเรซินแคทไอออน แอนไอออน และมิกซ์เบด' },
    ],
    applications: [
      { en: 'DM plants', th: 'โรงงาน DM' },
      { en: 'Polishers', th: 'เครื่องขัดเงา' },
      { en: 'Condensate polishers', th: 'เครื่องขัดเงาคอนเดนเสท' },
      { en: 'Process-water demineralisation', th: 'การดีมิเนอรัลไลซ์น้ำกระบวนการ' },
      { en: 'Specialty (biodiesel, biotech, sugar, fluoride removal, metals)', th: 'งานพิเศษ (ไบโอดีเซล เทคโนโลยีชีวภาพ น้ำตาล กำจัดฟลูออไรด์ โลหะ)' },
    ],
    legacyPath: 'ion-exchange-resin.php',
  },

  // ============ Plants ============
  {
    slug: 'ro-plant',
    title: { en: 'RO Plant', th: 'โรงงาน RO' },
    category: 'plants', icon: 'Waves', hero: '/media/products/real-chem-membrane.jpg',
    gallery: ['/media/products/real-chem-membrane.jpg'],
    tagline: {
      en: 'Reverse-osmosis plants — skid-mounted, containerised, or fully built-out.',
      th: 'โรงงานรีเวิร์สออสโมซิส — ติดตั้งบนสกัด คอนเทนเนอร์ หรือสร้างเต็มรูปแบบ',
    },
    description: {
      en: 'Reverse-osmosis plants designed to your feed-water analysis and recovery target. Five-stage purification: sediment → GAC → block carbon → RO membrane → polishing carbon.',
      th: 'โรงงาน RO ออกแบบตามการวิเคราะห์น้ำป้อนและเป้าการนำน้ำกลับมาใช้ ตั้งแต่ 1 ลบ.ม./ชม. จนถึงระบบอุตสาหกรรมหลายขั้นตอน กระบวนการ 5 ขั้น: กรองตะกอน → GAC → คาร์บอนอัดแท่ง → เมมเบรน RO → คาร์บอนขัดเงา',
    },
    benefits: [
      { en: 'High recovery, low energy', th: 'อัตรานำกลับสูง พลังงานต่ำ' },
      { en: 'Containerised and skid options', th: 'มีตัวเลือกเป็นคอนเทนเนอร์และสกัด' },
      { en: 'Instrumented for remote monitoring', th: 'ติดตั้งเครื่องมือสำหรับมอนิเตอร์ระยะไกล' },
      { en: 'Backed by our RO chemistry program', th: 'สนับสนุนโดยโปรแกรมสารเคมี RO ของเรา' },
    ],
    applications: [
      { en: 'Boiler feed', th: 'น้ำป้อนหม้อไอน้ำ' },
      { en: 'Process water', th: 'น้ำกระบวนการ' },
      { en: 'Potable reuse', th: 'การนำน้ำกลับมาใช้เป็นน้ำดื่ม' },
      { en: 'Pharma / F&B', th: 'เภสัช/อาหารและเครื่องดื่ม' },
    ],
    legacyPath: 'ro-plant.php',
  },
  {
    slug: 'demineralization-plant',
    title: { en: 'Demineralization Plant', th: 'โรงงานดีมิเนอรัลไลเซชัน' },
    category: 'plants', icon: 'TestTube', hero: '/media/sourced/photo-1533163238111-4a7ced54f2e4.jpg',
    gallery: ['/media/sourced/photo-1533163238111-4a7ced54f2e4.jpg'],
    tagline: {
      en: 'Two-bed and mixed-bed DM plants for high-purity water.',
      th: 'โรงงาน DM แบบสองเบดและมิกซ์เบดสำหรับน้ำบริสุทธิ์สูง',
    },
    description: {
      en: 'Demineralisation trains combining cation, anion and mixed-bed polishing — for high-purity process water and boiler-feed. Two-bed DM reduces TDS to 2–5 ppm; a mixed-bed unit is used in series as a polisher.',
      th: 'ระบบดีมิเนอรัลไลเซชันที่รวมแคทไอออน แอนไอออน และมิกซ์เบดขัดเงา — สำหรับน้ำกระบวนการบริสุทธิ์สูงและน้ำป้อนหม้อไอน้ำ Two-bed DM ลด TDS ได้ถึง 2–5 ppm และใช้มิกซ์เบดต่ออนุกรมเป็นชุดขัดเงา',
    },
    benefits: [
      { en: 'High-purity output', th: 'น้ำออกบริสุทธิ์สูง' },
      { en: 'Auto-regeneration cycles', th: 'รอบการฟื้นสภาพอัตโนมัติ' },
      { en: 'Skid or full E-house delivery', th: 'จัดส่งแบบสกัดหรือ E-house เต็มรูปแบบ' },
      { en: 'Integrated with our resin supply', th: 'บูรณาการกับบริการจัดหาเรซินของเรา' },
    ],
    applications: [
      { en: 'Boiler feed', th: 'น้ำป้อนหม้อไอน้ำ' },
      { en: 'Power plant', th: 'โรงไฟฟ้า' },
      { en: 'Electronics', th: 'อิเล็กทรอนิกส์' },
      { en: 'Pharma', th: 'เภสัชกรรม' },
    ],
    specs: [
      { label: { en: 'Capacity', th: 'กำลังการผลิต' }, value: '500 LPH – 100 m³/hr' },
      { label: { en: 'Design', th: 'การออกแบบ' }, value: 'Counter-current' },
    ],
    legacyPath: 'demineralization-plant.php',
  },
  {
    slug: 'softener-resin',
    title: { en: 'Softener Plant', th: 'เครื่องทำน้ำอ่อน' },
    category: 'plants', icon: 'Layers', hero: '/media/sourced/photo-1674578745937-c73f81bdda07.jpg',
    gallery: ['/media/sourced/photo-1674578745937-c73f81bdda07.jpg'],
    tagline: {
      en: 'Industrial water softeners with compact down-flow design.',
      th: 'เครื่องทำน้ำอ่อนอุตสาหกรรม — แบบคู่ สาม และต่อเนื่อง',
    },
    description: {
      en: 'Industrial softening plants that remove Ca/Mg via sodium-cycle cation resin. Compact, international-grade construction, manual or auto operation.',
      th: 'เครื่องทำน้ำอ่อนอุตสาหกรรมที่กำจัด Ca/Mg ด้วยเรซินแคทไอออนรอบโซเดียม ดีไซน์กะทัดรัด ใช้วัสดุระดับสากล ทำงานแบบแมนนวลหรืออัตโนมัติ',
    },
    benefits: [
      { en: 'Continuous soft water on demand', th: 'น้ำอ่อนต่อเนื่องตามต้องการ' },
      { en: 'Auto-resin top-up from our service team', th: 'เติมเรซินอัตโนมัติโดยทีมบริการของเรา' },
      { en: 'Sized to your peak flow', th: 'ขนาดตามอัตราการไหลสูงสุดของคุณ' },
    ],
    applications: [
      { en: 'Boiler feed pre-treatment', th: 'การปรับสภาพก่อนป้อนหม้อไอน้ำ' },
      { en: 'Cooling make-up', th: 'น้ำเติมหอทำความเย็น' },
      { en: 'Laundry', th: 'ซักรีด' },
      { en: 'F&B', th: 'อาหารและเครื่องดื่ม' },
    ],
    specs: [
      { label: { en: 'Capacity', th: 'กำลังการผลิต' }, value: '500 LPH – 100 m³/hr' },
      { label: { en: 'Materials', th: 'วัสดุ' }, value: 'MSRL / FRP / SSRL' },
      { label: { en: 'Modes', th: 'โหมด' }, value: 'Manual / Auto' },
    ],
    legacyPath: 'softener-resin.php',
  },
  {
    slug: 'activated-carbon-filter',
    title: { en: 'Activated Carbon Filter', th: 'เครื่องกรองคาร์บอน' },
    category: 'plants', icon: 'Wind', hero: '/media/sourced/photo-1774789599304-cca1e1ffbb95.jpg',
    gallery: ['/media/sourced/photo-1774789599304-cca1e1ffbb95.jpg'],
    tagline: {
      en: 'Vessel-grade ACF for chlorine, organics, and odour removal.',
      th: 'ถังกรองคาร์บอนเกรดอุตสาหกรรมสำหรับกำจัดคลอรีน สารอินทรีย์ และกลิ่น',
    },
    description: {
      en: 'Industrial-grade activated-carbon filters for dechlorination, organic removal and odour control. Custom media selection based on feed-water survey.',
      th: 'ถังกรองคาร์บอนอุตสาหกรรมสำหรับกำจัดคลอรีน สารอินทรีย์ และกลิ่น เลือกสื่อกรองตามผลสำรวจน้ำ',
    },
    benefits: [
      { en: 'Removes chlorine, organics, colour, odour', th: 'กำจัดคลอรีน สารอินทรีย์ สี และกลิ่น' },
      { en: 'Sized to flow and contact time', th: 'ขนาดตามอัตราการไหลและเวลาสัมผัส' },
      { en: 'Top-up media service available', th: 'มีบริการเติมสื่อกรอง' },
      { en: 'Compatible with RO pre-treatment', th: 'ใช้ร่วมกับการปรับสภาพก่อน RO ได้' },
    ],
    applications: [
      { en: 'RO pre-treatment', th: 'การปรับสภาพก่อน RO' },
      { en: 'F&B process water', th: 'น้ำกระบวนการอาหารและเครื่องดื่ม' },
      { en: 'Aquarium / aquaculture', th: 'ตู้ปลา/การเพาะเลี้ยงสัตว์น้ำ' },
      { en: 'Pharma', th: 'เภสัชกรรม' },
    ],
    legacyPath: 'activated-carbon-filtter.php',
  },
  {
    slug: 'sand-filter',
    title: { en: 'Sand Filter', th: 'เครื่องกรองทราย' },
    category: 'plants', icon: 'Sandwich', hero: '/media/sourced/photo-1533077162801-86490c593afb.jpg',
    gallery: ['/media/sourced/photo-1533077162801-86490c593afb.jpg'],
    tagline: {
      en: 'Multi-media sand filters for raw-water clarification and turbidity reduction.',
      th: 'เครื่องกรองทรายหลายชั้นสำหรับทำน้ำใสและลดความขุ่น',
    },
    description: {
      en: 'Multi-media sand filters for raw-water clarification, removing turbidity, sediment and particulate. Suitable as pre-treatment for RO/DM and cooling make-up.',
      th: 'เครื่องกรองทรายหลายชั้นสำหรับทำน้ำดิบใส กำจัดความขุ่น ตะกอน และอนุภาค เหมาะเป็นระบบปรับสภาพก่อนเข้า RO/DM และน้ำเติมหอทำความเย็น',
    },
    benefits: [
      { en: 'Pre-treatment for RO / DM', th: 'ระบบปรับสภาพก่อน RO/DM' },
      { en: 'Low operating cost', th: 'ค่าใช้จ่ายในการทำงานต่ำ' },
      { en: 'Manual or auto backwash', th: 'ล้างย้อนแบบแมนนวลหรืออัตโนมัติ' },
      { en: 'Vessel-grade construction', th: 'โครงสร้างระดับถังแรงดัน' },
    ],
    applications: [
      { en: 'Raw water clarification', th: 'การทำน้ำดิบใส' },
      { en: 'RO pre-treatment', th: 'การปรับสภาพก่อน RO' },
      { en: 'Cooling make-up', th: 'น้ำเติมหอทำความเย็น' },
    ],
    contentGaps: [
      'sand-filter.php is currently a verbatim duplicate of activated-carbon-filtter.php — needs new copy.',
    ],
    legacyPath: 'sand-filter.php',
  },
  {
    slug: 'dual-media-filter',
    title: { en: 'Dual Media Filter', th: 'เครื่องกรองสองสื่อ' },
    category: 'plants', icon: 'LayoutGrid', hero: '/media/sourced/photo-1771273954407-05345d61543e.jpg',
    gallery: ['/media/sourced/photo-1771273954407-05345d61543e.jpg'],
    tagline: {
      en: 'Anthracite + sand dual-media filters for higher solids capacity.',
      th: 'เครื่องกรองสองสื่อ (แอนทราไซต์ + ทราย) เพื่อรองรับของแข็งสูง',
    },
    description: {
      en: 'Dual-media (anthracite over sand) filters that capture finer solids and run longer between backwashes. Widely used in raw-water treatment for removing suspended solids.',
      th: 'เครื่องกรองสองสื่อ (แอนทราไซต์บนทราย) จับของแข็งละเอียดได้ดีและยืดระยะเวลาระหว่างการล้างย้อน ใช้กันทั่วไปในการกำจัดของแข็งแขวนลอยในน้ำดิบ',
    },
    benefits: [
      { en: 'Higher dirt-holding capacity', th: 'ความสามารถในการกักเก็บสิ่งสกปรกสูงกว่า' },
      { en: 'Lower pressure drop', th: 'ความดันตกต่ำกว่า' },
      { en: 'Longer run cycles', th: 'รอบการทำงานยาวนานขึ้น' },
      { en: 'Optional auto backwash', th: 'มีตัวเลือกล้างย้อนอัตโนมัติ' },
    ],
    applications: [
      { en: 'RO pre-treatment', th: 'การปรับสภาพก่อน RO' },
      { en: 'Cooling make-up', th: 'น้ำเติมหอทำความเย็น' },
      { en: 'Industrial process', th: 'กระบวนการอุตสาหกรรม' },
    ],
    specs: [{ label: { en: 'Capacity', th: 'กำลังการผลิต' }, value: '0.01 – 7.5 MLD' }],
    legacyPath: 'dual-media-filter.php',
  },
  {
    slug: 'sewage-treatment-plant',
    title: { en: 'Sewage Treatment Plant (STP)', th: 'โรงบำบัดน้ำเสีย (STP)' },
    // Hero omitted: previous image was low-resolution clip-art, not a product
    // photograph. The process train below carries the page instead.
    category: 'plants', icon: 'Waves',
    tagline: {
      en: 'Containerised and built-out STP plants for domestic and industrial flows.',
      th: 'โรงบำบัดน้ำเสียในคอนเทนเนอร์และแบบสร้างเต็มสำหรับน้ำเสียชุมชนและอุตสาหกรรม',
    },
    description: {
      en: 'Fully integrated, prefabricated sewage treatment plants. Available as turnkey or containerised plug-and-play.',
      th: 'โรงบำบัดน้ำเสียแบบสำเร็จรูปครบชุด จัดส่งแบบครบวงจรหรือแบบคอนเทนเนอร์พร้อมใช้งาน',
    },
    benefits: [
      { en: 'Plug-and-play container', th: 'คอนเทนเนอร์เสียบและใช้ได้ทันที' },
      { en: 'Low sludge yield', th: 'ผลผลิตสลัดจ์ต่ำ' },
      { en: 'Auto control panels', th: 'แผงควบคุมอัตโนมัติ' },
      { en: 'Sized to population or BOD load', th: 'ขนาดตามประชากรหรือภาระ BOD' },
    ],
    /** Train as drawn on the legacy STP page's own schematic. */
    process: [
      { label: { en: 'Bar screen', th: 'ตะแกรงดักขยะ' }, detail: { en: 'Removes gross solids and rags', th: 'ดักของแข็งขนาดใหญ่และเศษผ้า' } },
      { label: { en: 'Equalisation tank', th: 'ถังปรับสมดุล' }, detail: { en: 'Evens out flow and load', th: 'ปรับอัตราการไหลและภาระให้สม่ำเสมอ' } },
      { label: { en: 'Aeration tank', th: 'ถังเติมอากาศ' }, detail: { en: 'Biological breakdown of organics', th: 'ย่อยสลายสารอินทรีย์ด้วยชีวภาพ' } },
      { label: { en: 'Tube settler', th: 'ถังตกตะกอนแบบท่อ' }, detail: { en: 'Separates biomass from treated water', th: 'แยกตะกอนชีวภาพออกจากน้ำที่บำบัดแล้ว' } },
      { label: { en: 'Chlorine contact tank', th: 'ถังสัมผัสคลอรีน' }, detail: { en: 'Disinfection before discharge or reuse', th: 'ฆ่าเชื้อก่อนปล่อยหรือนำกลับมาใช้' } },
      { label: { en: 'Sludge drying bed', th: 'ลานตากตะกอน' }, detail: { en: 'Dewaters waste sludge for disposal', th: 'รีดน้ำออกจากตะกอนเพื่อนำไปกำจัด' } },
    ],
    applications: [
      { en: 'Factories', th: 'โรงงาน' },
      { en: 'Resorts', th: 'รีสอร์ท' },
      { en: 'Hospitals', th: 'โรงพยาบาล' },
      { en: 'Worker camps', th: 'แคมป์คนงาน' },
    ],
    specs: [{ label: { en: 'Capacity', th: 'กำลังการผลิต' }, value: '10 – 500 m³/day' }],
    legacyPath: 'sweage-treatment-plant.php',
  },
  {
    slug: 'effluent-treatment-plant',
    title: { en: 'Effluent Treatment Plant (ETP)', th: 'โรงบำบัดน้ำเสียอุตสาหกรรม (ETP)' },
    // Hero intentionally omitted: the previous image was a third party's flow
    // diagram carrying an "ENVICARE SYSTEMS SERVICES" watermark. The process
    // train below replaces it with our own drawing.
    category: 'plants', icon: 'Recycle',
    tagline: {
      en: 'Industrial ETP — physical, chemical, and biological stages.',
      th: 'โรงงานบำบัดน้ำเสียอุตสาหกรรม — ขั้นตอนกายภาพ เคมี และชีวภาพ',
    },
    description: {
      en: 'Effluent treatment plants combining equalisation, physico-chemical, biological and tertiary stages for industrial wastewater containing COD, BOD, inorganics, TDS and other contaminants.',
      th: 'โรงงานบำบัดน้ำเสียอุตสาหกรรมที่รวมการปรับสมดุล กายภาพ-เคมี ชีวภาพ และขั้นสูง สำหรับน้ำเสียที่มี COD BOD สารอนินทรีย์ TDS และมลสารอื่น ๆ',
    },
    benefits: [
      { en: 'Meets regulatory discharge', th: 'เป็นไปตามข้อกำหนดการปล่อยน้ำทิ้ง' },
      { en: 'Maximises water reuse', th: 'เพิ่มการนำน้ำกลับมาใช้สูงสุด' },
      { en: 'Turnkey delivery', th: 'จัดส่งแบบครบวงจร' },
      { en: 'Integrated with our chemistry program', th: 'บูรณาการกับโปรแกรมสารเคมีของเรา' },
    ],
    /** Unit operations exactly as named on the legacy ETP page. */
    process: [
      { label: { en: 'Equalisation', th: 'การปรับสมดุล' }, detail: { en: 'Buffers variable flow and load', th: 'รองรับอัตราการไหลและภาระที่ผันแปร' } },
      { label: { en: 'Physico-chemical treatment', th: 'การบำบัดทางกายภาพ-เคมี' }, detail: { en: 'Coagulation and flocculation', th: 'การรวมตะกอนและการจับกลุ่ม' } },
      { label: { en: 'Biological treatment', th: 'การบำบัดทางชีวภาพ' }, detail: { en: 'Reduces COD and BOD', th: 'ลดค่า COD และ BOD' } },
      { label: { en: 'Multimedia filtration', th: 'การกรองแบบมัลติมีเดีย' } },
      { label: { en: 'Activated carbon treatment', th: 'การบำบัดด้วยถ่านกัมมันต์' } },
      { label: { en: 'Chemical softening', th: 'การลดความกระด้างด้วยสารเคมี' } },
      { label: { en: 'Ion exchange', th: 'การแลกเปลี่ยนไอออน' } },
      { label: { en: 'Cartridge filtration', th: 'การกรองแบบคาร์ทริดจ์' } },
      { label: { en: 'Ultrafiltration', th: 'อัลตราฟิลเตรชัน' } },
      { label: { en: 'Reverse osmosis', th: 'รีเวิร์สออสโมซิส' }, detail: { en: 'Final polishing for reuse', th: 'ขัดเงาขั้นสุดท้ายเพื่อนำกลับมาใช้' } },
    ],
    applications: [
      { en: 'Textile', th: 'สิ่งทอ' },
      { en: 'Pharma', th: 'เภสัชกรรม' },
      { en: 'F&B', th: 'อาหารและเครื่องดื่ม' },
      { en: 'Chemical', th: 'เคมี' },
    ],
    legacyPath: 'efflulent-treatment-plant.php',
  },
  {
    slug: 'zero-liquid-discharge',
    title: { en: 'Zero Liquid Discharge (ZLD)', th: 'ระบบปล่อยน้ำเสียเป็นศูนย์ (ZLD)' },
    // Hero omitted: previous image was low-resolution clip-art, not a product
    // photograph. The process train below carries the page instead.
    category: 'plants', icon: 'ShieldCheck',
    tagline: {
      en: 'ZLD systems that recover water and salts — no liquid waste.',
      th: 'ระบบ ZLD ที่นำน้ำและเกลือกลับมาใช้ — ไม่มีน้ำเสียปล่อยทิ้ง',
    },
    description: {
      en: 'Wastewater passes through a train of unit operations — preliminary filtration, ultrafiltration and reverse osmosis, then evaporation, crystallisation and product-water polishing — so that water and salts are recovered and no liquid effluent leaves the site.',
      th: 'น้ำเสียผ่านชุดกระบวนการต่อเนื่อง — การกรองเบื้องต้น อัลตราฟิลเตรชัน และรีเวิร์สออสโมซิส จากนั้นจึงระเหย ตกผลึก และขัดเงาน้ำผลิตภัณฑ์ — เพื่อนำน้ำและเกลือกลับมาใช้ โดยไม่มีน้ำเสียออกจากโรงงาน',
    },
    benefits: [
      { en: 'Zero liquid waste', th: 'ไม่มีของเสียเหลว' },
      { en: 'Recovered water and salts', th: 'นำน้ำและเกลือกลับมาใช้' },
      { en: 'Reduces disposal cost', th: 'ลดค่ากำจัด' },
      { en: 'Compliant with strict discharge norms', th: 'เป็นไปตามข้อกำหนดการปล่อยน้ำทิ้งที่เข้มงวด' },
    ],
    /** Unit operations exactly as named on the legacy ZLD page. */
    process: [
      { label: { en: 'Preliminary filtration', th: 'การกรองเบื้องต้น' }, detail: { en: 'Removes gross and suspended solids', th: 'กำจัดของแข็งขนาดใหญ่และแขวนลอย' } },
      { label: { en: 'Ultrafiltration', th: 'อัลตราฟิลเตรชัน' } },
      { label: { en: 'Reverse osmosis', th: 'รีเวิร์สออสโมซิส' }, detail: { en: 'Concentrates the dissolved load', th: 'ทำให้สารละลายเข้มข้นขึ้น' } },
      { label: { en: 'Evaporation', th: 'การระเหย' } },
      { label: { en: 'Crystallisation', th: 'การตกผลึก' }, detail: { en: 'Recovers salts as solids', th: 'นำเกลือกลับมาในรูปของแข็ง' } },
      { label: { en: 'Product water polishing', th: 'การขัดเงาน้ำผลิตภัณฑ์' }, detail: { en: 'Final quality for reuse', th: 'คุณภาพขั้นสุดท้ายสำหรับนำกลับมาใช้' } },
    ],
    applications: [
      { en: 'Chemical process industries — regulatory compliance and water recovery', th: 'อุตสาหกรรมกระบวนการเคมี — การปฏิบัติตามกฎระเบียบและการนำน้ำกลับมาใช้' },
      { en: 'Textiles — dyeing and wash-water treatment and recycle', th: 'สิ่งทอ — บำบัดและหมุนเวียนน้ำย้อมและน้ำล้าง' },
      { en: 'Power plants — cooling-tower blowdown recycle', th: 'โรงไฟฟ้า — หมุนเวียนน้ำทิ้งจากหอทำความเย็น' },
      { en: 'Pharma — water reuse and regulatory compliance', th: 'เภสัชกรรม — การนำน้ำกลับมาใช้และการปฏิบัติตามกฎระเบียบ' },
    ],
    legacyPath: 'zero-liquid-discharge.php',
  },

  // ============ Filtration ============
  {
    slug: 'automatic-backwash-filters',
    title: { en: 'Automatic Backwash Filters', th: 'เครื่องกรองล้างย้อนอัตโนมัติ' },
    category: 'filtration', icon: 'RotateCw', hero: '/media/sourced/photo-1726731782158-fcf6822b6ca4.jpg',
    gallery: ['/media/sourced/photo-1726731782158-fcf6822b6ca4.jpg'],
    tagline: {
      en: 'Self-cleaning filters that backwash on differential pressure.',
      th: 'เครื่องกรองทำความสะอาดตัวเองที่ล้างย้อนตามค่าความดันต่าง',
    },
    description: {
      en: 'SFCT automatic backwash filters handle low-viscosity, large-flow, high-speed fluids. Fluid flows inside-out through a wedge-wire / multi-layer screen; the cleaning arm backwashes segment-by-segment without interrupting flow.',
      th: 'เครื่องกรอง SFCT ล้างย้อนอัตโนมัติ เหมาะกับของเหลวความหนืดต่ำ อัตราการไหลสูง ของเหลวไหลจากในออกนอกผ่านหน้าจอกรองแบบ wedge-wire หรือหลายชั้น แขนทำความสะอาดล้างย้อนทีละส่วนโดยไม่หยุดการไหล',
    },
    benefits: [
      { en: 'Self-cleaning on dP', th: 'ทำความสะอาดตัวเองตาม dP' },
      { en: 'No manual intervention', th: 'ไม่ต้องดูแลด้วยมือ' },
      { en: 'Lower maintenance cost', th: 'ค่าบำรุงรักษาต่ำ' },
    ],
    applications: [
      { en: 'Sea-water desalination', th: 'การแยกเกลือออกจากน้ำทะเล' },
      { en: 'Side-stream filtration', th: 'การกรองไซด์สตรีม' },
      { en: 'Cooling water filtration', th: 'การกรองน้ำหอทำความเย็น' },
      { en: 'Pre-filtration for UF / RO', th: 'การกรองเบื้องต้นก่อน UF/RO' },
    ],
    specs: [
      { label: { en: 'Micron rating', th: 'ระดับไมครอน' }, value: 'down to 50 µm' },
      { label: { en: 'Screen options', th: 'ตัวเลือกหน้าจอ' }, value: 'wedge-wire / multi-layer' },
      { label: { en: 'Control', th: 'การควบคุม' }, value: 'PLC, pressure & time modes' },
    ],
    legacyPath: 'automatic-backwash-filters.php',
  },
  {
    slug: 'automatic-valve-less-gravity-filters',
    title: { en: 'Automatic Valve-less Gravity Filters', th: 'เครื่องกรองแรงโน้มถ่วงไร้วาล์ว' },
    category: 'filtration', icon: 'Filter', hero: '/media/sourced/photo-1674578745937-c73f81bdda07.jpg',
    gallery: ['/media/sourced/photo-1674578745937-c73f81bdda07.jpg'],
    tagline: {
      en: 'Valve-less gravity filters for low-pressure, low-maintenance operation.',
      th: 'เครื่องกรองแบบแรงโน้มถ่วงไร้วาล์วสำหรับการทำงานแรงดันต่ำและบำรุงรักษาน้อย',
    },
    description: {
      en: 'Sureflo AVGFs use hydraulic principles to backwash — no valves, no controllers, no compressed air. Three chambers: filter bed, filtrate collection, backwash storage. Head-loss principle initiates backwash automatically.',
      th: 'Sureflo AVGF ใช้หลักไฮดรอลิกในการล้างย้อน — ไม่มีวาล์ว ไม่มีตัวควบคุม ไม่ใช้ลมอัด 3 ห้อง: เบาะกรอง รวบรวมน้ำกรอง และเก็บน้ำล้างย้อน ใช้หลักการสูญเสียแรงดันเพื่อเริ่มล้างย้อนอัตโนมัติ',
    },
    benefits: [
      { en: 'No valves to fail', th: 'ไม่มีวาล์วที่จะเสีย' },
      { en: 'No electricity needed', th: 'ไม่ต้องใช้ไฟฟ้า' },
      { en: 'Low maintenance', th: 'บำรุงรักษาน้อย' },
      { en: 'Ideal for remote sites', th: 'เหมาะกับสถานที่ห่างไกล' },
    ],
    applications: [
      { en: 'Remote sites', th: 'สถานที่ห่างไกล' },
      { en: 'Pre-treatment', th: 'การปรับสภาพก่อน' },
      { en: 'Small flows', th: 'อัตราการไหลต่ำ' },
      { en: 'Cooling-tower side-stream', th: 'ไซด์สตรีมหอทำความเย็น' },
    ],
    legacyPath: 'automatic-valve-less-gravity-filters.php',
  },
  {
    slug: 'side-stream-filters-for-cooling-towers',
    title: { en: 'Side-Stream Filters for Cooling Towers', th: 'เครื่องกรองไซด์สตรีมสำหรับหอทำความเย็น' },
    category: 'filtration', icon: 'Droplet', hero: '/media/sourced/photo-1630142895963-6996ae6b3a5b.jpg',
    gallery: ['/media/sourced/photo-1630142895963-6996ae6b3a5b.jpg'],
    tagline: {
      en: 'Side-stream filtration to lower TSS and extend tower efficiency.',
      th: 'การกรองไซด์สตรีมเพื่อลด TSS และยืดประสิทธิภาพของหอทำความเย็น',
    },
    description: {
      en: 'Bleeds a portion of cooling-tower water, filters it, returns clean water to the loop. Controls TSS, reduces fouling, lowers blowdown. Common in steel, fertiliser and thermal power plants.',
      th: 'แยกน้ำส่วนหนึ่งจากวงจรหอทำความเย็น กรอง และส่งน้ำสะอาดกลับเข้าวงจร ควบคุม TSS ลดการอุดตัน ลดการระบายน้ำทิ้ง พบมากในโรงงานเหล็ก ปุ๋ย และโรงไฟฟ้าความร้อน',
    },
    benefits: [
      { en: 'Lowers TSS in cooling loop', th: 'ลด TSS ในวงจรทำความเย็น' },
      { en: 'Reduces suspended solids and fouling', th: 'ลดของแข็งแขวนลอยและการอุดตัน' },
      { en: 'Extends tower efficiency', th: 'ยืดประสิทธิภาพของหอทำความเย็น' },
      { en: 'Lower total water consumption', th: 'ลดการใช้น้ำรวม' },
    ],
    applications: [
      { en: 'Industrial cooling towers', th: 'หอทำความเย็นอุตสาหกรรม' },
      { en: 'HVAC cooling', th: 'การทำความเย็น HVAC' },
      { en: 'Process cooling', th: 'การทำความเย็นกระบวนการ' },
    ],
    legacyPath: 'side-stream-filters-for-cooling-towers.php',
  },
  {
    slug: 'raw-water-filter-rwf',
    title: { en: 'Raw Water / Sea-water Filter (RWF)', th: 'เครื่องกรองน้ำดิบ/น้ำทะเล (RWF)' },
    category: 'filtration', icon: 'Waves', hero: '/media/sourced/photo-1533163238111-4a7ced54f2e4.jpg',
    gallery: ['/media/sourced/photo-1533163238111-4a7ced54f2e4.jpg'],
    tagline: {
      en: 'Premium / sea-water pre-filtration for desalination plants.',
      th: 'การกรองเบื้องต้นสำหรับโรงงานดีซาลิเนชันน้ำทะเลและน้ำกร่อย',
    },
    description: {
      en: 'Compact tube-filtration design. Handles high turbidity and suspended solids, providing crystal-clear feed to RO membranes. Powder-coated tubes give 0.5-micron filtration; media reusable across many cycles vs. cartridges.',
      th: 'ดีไซน์กะทัดรัดใช้ท่อกรอง รองรับความขุ่นและของแข็งแขวนลอยสูง ให้น้ำป้อนใสสะอาดสำหรับเมมเบรน RO ท่อเคลือบผงให้การกรองถึง 0.5 ไมครอน สื่อกรองใช้ซ้ำได้หลายรอบเมื่อเทียบกับตลับ',
    },
    benefits: [
      { en: 'Self-cleaning elements', th: 'ท่อกรองทำความสะอาดตัวเอง' },
      { en: '0.5 µm filtration', th: 'กรองถึง 0.5 ไมครอน' },
      { en: 'Regenerative filtration', th: 'กรองแบบฟื้นสภาพได้' },
      { en: 'PLC-programmable', th: 'ตั้งโปรแกรม PLC ได้' },
    ],
    applications: [
      { en: 'Sea-water RO', th: 'RO น้ำทะเล' },
      { en: 'Brackish RO', th: 'RO น้ำกร่อย' },
      { en: 'River & potable water', th: 'น้ำแม่น้ำและน้ำดื่ม' },
      { en: 'Waste-water & process water', th: 'น้ำเสียและน้ำกระบวนการ' },
    ],
    specs: [
      { label: { en: 'Filtration', th: 'การกรอง' }, value: '0.5 µm' },
      { label: { en: 'Replacement', th: 'อายุการเปลี่ยน' }, value: '3–5 years' },
    ],
    legacyPath: 'raw-water-filter-rwf-sea-water-filters-for-de-salinization-plants.php',
  },

  // ============ Diffusers ============
  {
    slug: 'fine-bubble-diffusers',
    title: { en: 'Fine Bubble Diffusers', th: 'หัวพ่นฟองละเอียด' },
    category: 'diffusers', icon: 'CircleDot',
    tagline: {
      en: 'High-efficiency fine-bubble disc and tube diffusers for aeration basins.',
      th: 'หัวพ่นฟองละเอียดแบบจานและแบบท่อประสิทธิภาพสูงสำหรับบ่อเติมอากาศ',
    },
    description: {
      en: 'Disc and tube fine-bubble diffusers in EPDM, PU and silicone membranes. Used in over 7,000 water and municipal treatment plants. High oxygen-transfer efficiency for lagoons and aeration plants.',
      th: 'หัวพ่นฟองละเอียดทั้งแบบจานและแบบท่อ ผลิตจากเมมเบรน EPDM PU และซิลิโคน ใช้ในโรงบำบัดน้ำและน้ำเสียชุมชนมากกว่า 7,000 แห่ง ประสิทธิภาพการถ่ายเทออกซิเจนสูง',
    },
    benefits: [
      { en: 'High SOTE', th: 'ประสิทธิภาพการถ่ายเทออกซิเจนสูง' },
      { en: 'Low pressure drop', th: 'ความดันตกต่ำ' },
      { en: 'Anti-fouling membrane', th: 'เมมเบรนป้องกันการอุดตัน' },
      { en: 'EPDM / silicone options', th: 'มีตัวเลือก EPDM / ซิลิโคน' },
    ],
    process: [
      { label: { en: 'Blower', th: 'เครื่องเป่าอากาศ' }, detail: { en: 'Supplies low-pressure process air', th: 'จ่ายอากาศแรงดันต่ำเข้าสู่ระบบ' } },
      { label: { en: 'Air header and drop pipes', th: 'ท่อเมนและท่อลง' }, detail: { en: 'Distributes air across the basin', th: 'กระจายอากาศทั่วบ่อ' } },
      { label: { en: 'Diffuser grid', th: 'ชุดหัวจ่ายอากาศ' }, detail: { en: 'EPDM, PU or silicone membranes, disc or tube', th: 'เมมเบรน EPDM พียู หรือซิลิโคน แบบจานหรือแบบท่อ' } },
      { label: { en: 'Fine bubble release', th: 'ปล่อยฟองอากาศละเอียด' }, detail: { en: 'Small bubbles maximise surface area for oxygen transfer', th: 'ฟองขนาดเล็กเพิ่มพื้นที่ผิวสำหรับการถ่ายเทออกซิเจน' } },
      { label: { en: 'Oxygen transfer', th: 'การถ่ายเทออกซิเจน' }, detail: { en: 'High SOTE sustains the biological process', th: 'ค่า SOTE สูงช่วยรักษากระบวนการทางชีวภาพ' } },
    ],
    applications: [
      { en: 'Aeration basins', th: 'บ่อเติมอากาศ' },
      { en: 'SBR', th: 'ระบบ SBR' },
      { en: 'Lagoons', th: 'ลากูน' },
    ],
    specs: [
      { label: { en: 'Membrane', th: 'เมมเบรน' }, value: 'EPDM / PU / silicone' },
      { label: { en: 'Configuration', th: 'โครงสร้าง' }, value: 'disc / tube' },
    ],
    legacyPath: 'fine-bubble-diffusers.php',
  },
  {
    slug: 'coarse-bubble-diffusers',
    title: { en: 'Coarse Bubble Diffusers', th: 'หัวพ่นฟองหยาบ' },
    category: 'diffusers', icon: 'Circle',
    tagline: {
      en: 'Robust coarse-bubble diffusers for mixing and high-solids aeration.',
      th: 'หัวพ่นฟองหยาบทนทานสำหรับกวนผสมและเติมอากาศในน้ำที่มีของแข็งสูง',
    },
    description: {
      en: 'Large-bubble diffusers with moderate oxygen-transfer efficiency. Mounts available in CPVC, SS, VC or ABS. Ideal for equalisation tanks, channel aeration and high-solids basins.',
      th: 'หัวพ่นฟองใหญ่มีประสิทธิภาพการถ่ายเทออกซิเจนปานกลาง ติดตั้งได้หลายวัสดุ CPVC SS VC หรือ ABS เหมาะสำหรับถังปรับสมดุล คลองเติมอากาศ และบ่อที่มีของแข็งสูง',
    },
    benefits: [
      { en: 'Robust construction', th: 'โครงสร้างทนทาน' },
      { en: 'Handles high solids', th: 'รองรับของแข็งสูง' },
      { en: 'Ideal for mixing', th: 'เหมาะกับการกวนผสม' },
      { en: 'Lower cost', th: 'ค่าใช้จ่ายต่ำกว่า' },
    ],
    process: [
      { label: { en: 'Blower', th: 'เครื่องเป่าอากาศ' }, detail: { en: 'Supplies process air', th: 'จ่ายอากาศเข้าสู่ระบบ' } },
      { label: { en: 'Header on CPVC, SS, VC or ABS', th: 'ท่อเมน CPVC, SS, VC หรือ ABS' }, detail: { en: 'Available in 1 inch and 2 inch', th: 'มีขนาด 1 นิ้ว และ 2 นิ้ว' } },
      { label: { en: 'Coarse bubble diffusers', th: 'หัวจ่ายฟองอากาศหยาบ' }, detail: { en: 'Non-clogging, suited to heavy or abrasive duty', th: 'ไม่อุดตัน เหมาะกับงานหนักหรือมีสารขัดสี' } },
      { label: { en: 'Mixing and agitation', th: 'ผสมและกวน' }, detail: { en: 'Large bubbles drive circulation where mixing matters more than transfer efficiency', th: 'ฟองขนาดใหญ่สร้างการหมุนเวียน เหมาะเมื่อการผสมสำคัญกว่าประสิทธิภาพการถ่ายเทออกซิเจน' } },
    ],
    applications: [
      { en: 'Equalisation tanks', th: 'ถังปรับสมดุล' },
      { en: 'Channel aeration', th: 'คลองเติมอากาศ' },
      { en: 'High-solids basins', th: 'บ่อที่มีของแข็งสูง' },
    ],
    specs: [
      { label: { en: 'Sizes', th: 'ขนาด' }, value: '1″ / 2″' },
      { label: { en: 'Materials', th: 'วัสดุ' }, value: 'CPVC / SS / VC / ABS' },
    ],
    legacyPath: 'coarse-bubble-diffusers.php',
  },
  {
    slug: 'retrievable-diffused-aeration-plants',
    title: { en: 'Retrievable Diffused Aeration Plants', th: 'ระบบเติมอากาศแบบดึงขึ้นได้' },
    category: 'diffusers', icon: 'Settings2', hero: '/media/sourced/photo-1533163238111-4a7ced54f2e4.jpg',
    gallery: ['/media/sourced/photo-1533163238111-4a7ced54f2e4.jpg'],
    tagline: {
      en: 'Retrievable aeration grids that service without basin dewatering.',
      th: 'ระบบตะแกรงเติมอากาศแบบดึงขึ้นได้ บำรุงรักษาโดยไม่ต้องระบายน้ำออกจากบ่อ',
    },
    description: {
      en: 'Complete aeration plants per customer data, with on-site consultancy for ETP/STP. Supplied as ready-to-install grids from our factory. Disc, tube, panel grid systems; retrieval, fixed, floating-lateral, submerged-lateral, modular and lagoon variants. Factory-fabricated with flanged mechanical connections.',
      th: 'ออกแบบโรงงานเติมอากาศตามข้อมูลลูกค้า ให้คำปรึกษาหน้างานสำหรับ ETP/STP จัดส่งเป็นตะแกรงพร้อมติดตั้งจากโรงงาน มีแบบจาน ท่อ แผง ตะแกรงแบบดึงขึ้นได้ แบบยึด แบบลอย แบบจม แบบโมดูลาร์ และสำหรับลากูน ใช้ข้อต่อทางกลแบบหน้าแปลน',
    },
    benefits: [
      { en: 'Service without basin drain', th: 'บำรุงรักษาโดยไม่ต้องระบายน้ำ' },
      { en: 'Modular drop-in grids', th: 'ตะแกรงโมดูลาร์แบบเสียบ' },
      { en: 'Extends membrane life', th: 'ยืดอายุเมมเบรน' },
      { en: 'Reduces maintenance hours', th: 'ลดเวลาบำรุงรักษา' },
    ],
    applications: [
      { en: 'Municipal STPs', th: 'ระบบบำบัดน้ำเสียชุมชน' },
      { en: 'Large industrial ETPs', th: 'ระบบ ETP อุตสาหกรรมขนาดใหญ่' },
      { en: 'Lagoons', th: 'ลากูน' },
    ],
    legacyPath: 'retrievable-diffused-aeration-plants.php',
  },

  // ============ Separation ============
  {
    slug: 'decanter-centrifuges',
    title: { en: 'Decanter Centrifuges', th: 'เครื่องปั่นเหวี่ยงดีแคนเตอร์' },
    category: 'separation', icon: 'Disc3', hero: '/media/products/real-sep-decanter.jpg',
    gallery: ['/media/products/real-sep-decanter.jpg'],
    tagline: {
      en: 'Decanter centrifuges — high-solids separation and dewatering.',
      th: 'เครื่องปั่นเหวี่ยงแบบดีแคนเตอร์ — แยกของแข็งสูงและลดความชื้น',
    },
    description: {
      en: 'Scroll-bowl decanter centrifuges for clarification, thickening, classification, washing and dewatering. Designed for refinery and sewage sludge; configurable differential speed, chemical dosing and pond depth.',
      th: 'เครื่องปั่นเหวี่ยงดีแคนเตอร์แบบสกรูโบวล์ สำหรับการใส การหนาตัว การแยกประเภท การล้าง และการลดความชื้น ออกแบบสำหรับสลัดจ์โรงกลั่นและน้ำเสีย ปรับความเร็วรอบต่าง การเติมสารเคมี และความลึกบ่อได้',
    },
    benefits: [
      { en: 'High-solids dewatering', th: 'ลดความชื้นของแข็งสูง' },
      { en: 'Continuous duty', th: 'ทำงานต่อเนื่อง' },
      { en: 'Adjustable bowl speed', th: 'ปรับความเร็วโบวล์ได้' },
    ],
    applications: [
      { en: 'Sludge dewatering', th: 'การลดความชื้นสลัดจ์' },
      { en: 'Oily waste', th: 'ของเสียน้ำมัน' },
      { en: 'Food / palm oil', th: 'อาหาร/น้ำมันปาล์ม' },
      { en: 'Drilling muds & mining', th: 'โคลนขุดเจาะและเหมืองแร่' },
    ],
    specs: [
      { label: { en: 'Series', th: 'ซีรีส์' }, value: 'W (wastewater) · MD (drilling) · CP (oil) · FOOD' },
      { label: { en: 'Bowl diameter', th: 'เส้นผ่านศูนย์กลางโบวล์' }, value: '6″ – 32″' },
      { label: { en: 'Capacity', th: 'กำลังการผลิต' }, value: '0.5 – 55 m³/h' },
      { label: { en: 'Motor', th: 'มอเตอร์' }, value: '5 – 110 kW' },
      { label: { en: 'Cake dryness', th: 'ความแห้งของเค้ก' }, value: 'up to ~20%' },
    ],
    models: [
      {
        name: { en: 'W Series — waste water', th: 'ซีรีส์ W — น้ำเสีย' },
        columns: [
          { en: 'Model', th: 'รุ่น' },
          { en: 'Bowl dia.', th: 'เส้นผ่านศูนย์กลางโบลว์' },
          { en: 'Feed capacity', th: 'อัตราป้อน' },
          { en: 'Power (HP)', th: 'กำลัง (HP)' },
          { en: 'Power (kW)', th: 'กำลัง (kW)' },
        ],
        rows: [
          ['ST-200W', '8"',  '0.5 – 1.5 m³/h', '10',  '7.5'],
          ['ST-300W', '12"', '3 – 5 m³/h',     '25',  '18.5'],
          ['ST-360W', '14"', '6 – 12 m³/h',    '40',  '30'],
          ['ST-400W', '16"', '12 – 17 m³/h',   '50',  '40'],
          ['ST-460W', '18"', '15 – 20 m³/h',   '60',  '45'],
          ['ST-500W', '20"', '18 – 24 m³/h',   '75',  '55'],
          ['ST-600W', '24"', '20 – 30 m³/h',   '75',  '55'],
          ['ST-660W', '26"', '28 – 36 m³/h',   '100', '75'],
          ['ST-700W', '28"', '35 – 45 m³/h',   '125', '90'],
        ],
        constants: [
          { label: { en: 'Phase', th: 'เฟส' }, value: '2 phase' },
          { label: { en: 'Cake dryness', th: 'ความแห้งของเค้ก' }, value: 'up to 20%, depending on process application' },
          { label: { en: 'Solid density', th: 'ความหนาแน่นของแข็ง' }, value: '1.2 kg/dm³' },
          { label: { en: 'Machine type', th: 'ประเภทเครื่อง' }, value: 'auto or manual' },
        ],
      },
      {
        name: { en: 'MD Series — drilling muds & mining', th: 'ซีรีส์ MD — น้ำโคลนขุดเจาะและเหมืองแร่' },
        columns: [
          { en: 'Model', th: 'รุ่น' },
          { en: 'Bowl dia.', th: 'เส้นผ่านศูนย์กลางโบลว์' },
          { en: 'Feed capacity', th: 'อัตราป้อน' },
          { en: 'Power (HP)', th: 'กำลัง (HP)' },
          { en: 'Power (kW)', th: 'กำลัง (kW)' },
        ],
        rows: [
          ['ST-405', '16"', '12 – 17 m³/h', '50',  '40'],
          ['ST-460', '18"', '15 – 20 m³/h', '60',  '45'],
          ['ST-505', '20"', '18 – 24 m³/h', '75',  '55'],
          ['MD-605', '24"', '20 – 30 m³/h', '75',  '55'],
          ['MD-660', '26"', '28 – 36 m³/h', '100', '75'],
          ['MD-710', '28"', '35 – 45 m³/h', '125', '90'],
          ['MD-810', '32"', '45 – 55 m³/h', '150', '110'],
        ],
        constants: [
          { label: { en: 'Cake dryness', th: 'ความแห้งของเค้ก' }, value: 'up to 20%, depending on process application' },
          { label: { en: 'Solid density', th: 'ความหนาแน่นของแข็ง' }, value: '1.2 kg/dm³' },
          { label: { en: 'Machine type', th: 'ประเภทเครื่อง' }, value: 'auto or manual' },
        ],
      },
      {
        name: { en: 'CP Series — oil industries', th: 'ซีรีส์ CP — อุตสาหกรรมน้ำมัน' },
        columns: [
          { en: 'Model', th: 'รุ่น' },
          { en: 'Bowl dia.', th: 'เส้นผ่านศูนย์กลางโบลว์' },
          { en: 'Feed capacity', th: 'อัตราป้อน' },
          { en: 'Power (HP)', th: 'กำลัง (HP)' },
          { en: 'Power (kW)', th: 'กำลัง (kW)' },
        ],
        rows: [
          ['ST-205-CP', '8"',  '0.5 – 1.5 m³/h', '10', '7.5'],
          ['ST-305-CP', '12"', '3 – 5 m³/h',     '25', '18.5'],
          ['ST-360-CP', '14"', '6 – 12 m³/h',    '40', '30'],
          ['ST-405-CP', '16"', '12 – 17 m³/h',   '50', '40'],
          ['ST-460-CP', '18"', '15 – 20 m³/h',   '60', '45'],
          ['ST-505-CP', '20"', '18 – 24 m³/h',   '75', '55'],
        ],
        constants: [
          { label: { en: 'Phase', th: 'เฟส' }, value: '2 phase' },
          { label: { en: 'Cake dryness', th: 'ความแห้งของเค้ก' }, value: 'up to 20%, depending on process application' },
          { label: { en: 'Solid density', th: 'ความหนาแน่นของแข็ง' }, value: '1.2 kg/dm³' },
        ],
      },
      {
        name: { en: 'FOOD Series — food industries', th: 'ซีรีส์ FOOD — อุตสาหกรรมอาหาร' },
        columns: [
          { en: 'Model', th: 'รุ่น' },
          { en: 'Bowl dia.', th: 'เส้นผ่านศูนย์กลางโบลว์' },
          { en: 'Feed capacity', th: 'อัตราป้อน' },
          { en: 'Power (HP)', th: 'กำลัง (HP)' },
          { en: 'Power (kW)', th: 'กำลัง (kW)' },
        ],
        rows: [
          ['ST-152-F', '6"',  '0.5 – 1 m³/h',   '7.5', '—'],
          ['ST-205-F', '8"',  '0.5 – 1.5 m³/h', '10',  '7.5'],
          ['ST-305-F', '12"', '3 – 5 m³/h',     '25',  '18.5'],
          ['ST-360-F', '14"', '6 – 12 m³/h',    '40',  '30'],
          ['ST-405-F', '16"', '12 – 17 m³/h',   '50',  '40'],
        ],
        constants: [
          { label: { en: 'Phase', th: 'เฟส' }, value: '2 phase' },
          { label: { en: 'Cake dryness', th: 'ความแห้งของเค้ก' }, value: 'up to 20%, depending on process application' },
          { label: { en: 'Solid density', th: 'ความหนาแน่นของแข็ง' }, value: '1.2 kg/dm³' },
        ],
      },
    ],
    process: [
      { label: { en: 'Inlet zone', th: 'โซนป้อนเข้า' }, detail: { en: 'Accelerates the feed slurry to bowl speed while keeping degradation of feed solids to a minimum', th: 'เร่งสลัดจ์ป้อนให้ถึงความเร็วโบลว์ โดยลดการแตกตัวของของแข็งให้น้อยที่สุด' } },
      { label: { en: 'Screw conveyor', th: 'สกรูลำเลียง' }, detail: { en: 'Flight pitch, lead angle and differential speed matched to the process', th: 'ระยะพิทช์ มุมเกลียว และความเร็วต่างสัมพันธ์ ออกแบบตามกระบวนการ' } },
      { label: { en: 'Solids discharge', th: 'ทางออกของแข็ง' }, detail: { en: 'Cake can range from dry powder to paste; erosion-prone parts are replaceable on site', th: 'เค้กมีได้ตั้งแต่ผงแห้งจนถึงเนื้อข้น ชิ้นส่วนที่สึกหรอเปลี่ยนได้หน้างาน' } },
      { label: { en: 'Liquid discharge', th: 'ทางออกของเหลว' }, detail: { en: 'Two-phase level set by dam plates; three-phase discharges each phase into separate baffled compartments', th: 'แบบสองเฟสควบคุมระดับด้วยแผ่นเขื่อน แบบสามเฟสแยกแต่ละเฟสลงช่องที่กั้นไว้' } },
    ],
    legacyPath: 'decanter-centrifuges.php',
  },
  {
    slug: 'screw-press',
    title: { en: 'Screw Press', th: 'เครื่องอัดสกรู' },
    category: 'separation', icon: 'Cylinder', hero: '/media/sourced/photo-1746887995547-9f4e56ba300a.jpg',
    gallery: ['/media/sourced/photo-1746887995547-9f4e56ba300a.jpg'],
    tagline: {
      en: 'Screw presses — low-energy sludge dewatering.',
      th: 'เครื่องอัดสกรู — ลดความชื้นสลัดจ์ด้วยพลังงานต่ำ',
    },
    description: {
      en: 'Dewaters via force-water homo-direction, thin-layer dewatering and progressive screw extrusion. Self-cleaning filter mesh formed by fixed rings, moving rings and central spiral.',
      th: 'ลดความชื้นด้วยหลักการทิศทางเดียวกันของแรง-น้ำ การลดความชื้นแบบชั้นบาง และการอัดสกรูแบบต่อเนื่อง ตาข่ายกรองทำความสะอาดตัวเองด้วยวงแหวนคงที่ วงแหวนเคลื่อนที่ และสกรูตรงกลาง',
    },
    benefits: [
      { en: 'Clog-free self-cleaning', th: 'ทำความสะอาดตัวเอง ไม่อุดตัน' },
      { en: '24-hour unmanned operation', th: 'ทำงาน 24 ชั่วโมงไม่ต้องมีคนเฝ้า' },
      { en: 'Compact & durable', th: 'กะทัดรัดและทนทาน' },
      { en: 'Low energy', th: 'พลังงานต่ำ' },
    ],
    applications: [
      { en: 'Municipal & domestic', th: 'ชุมชนและที่อยู่อาศัย' },
      { en: 'Textile / dyeing', th: 'สิ่งทอ/ย้อม' },
      { en: 'F&B / dairy', th: 'อาหารและเครื่องดื่ม/นม' },
      { en: 'Petrochemical / pharma', th: 'ปิโตรเคมี/เภสัชกรรม' },
    ],
    legacyPath: 'screw-press.php',
  },
  {
    slug: 'multi-screw-press',
    title: { en: 'Multi Screw Press', th: 'เครื่องอัดสกรูหลายแกน' },
    category: 'separation', icon: 'Cylinder',
    tagline: {
      en: 'Multi-screw presses — higher cake solids at lower energy.',
      th: 'เครื่องอัดสกรูหลายแกน — เค้กแห้งกว่า พลังงานต่ำกว่า',
    },
    description: {
      en: 'Multi-Screw Press (MSP) integrates control cabinet, flocculation & conditioning tank, sludge concentration / dewatering zone, and filtrate collection tank. Designed for oily sludge dewatering with progressive compression zones.',
      th: 'Multi-Screw Press (MSP) รวมตู้ควบคุม ถังตกตะกอนและปรับสภาพ โซนความเข้มข้นและลดความชื้นของสลัดจ์ และถังรวบรวมน้ำกรอง ออกแบบสำหรับการลดความชื้นของสลัดจ์น้ำมันด้วยโซนการอัดที่เพิ่มขึ้น',
    },
    benefits: [
      { en: 'Handles low to very high solid content', th: 'รองรับของแข็งตั้งแต่น้อยจนถึงสูงมาก' },
      { en: 'No sludge thickener required', th: 'ไม่ต้องใช้ถังเพิ่มความเข้มข้น' },
      { en: 'Automatic continuous operation', th: 'ทำงานต่อเนื่องอัตโนมัติ' },
      { en: 'Self-cleaning, low maintenance', th: 'ทำความสะอาดตัวเอง บำรุงรักษาน้อย' },
    ],
    /** Dewatering chain as described on multi-screw-press.php. */
    process: [
      { label: { en: 'Metering tank', th: 'ถังจ่ายปริมาณ' }, detail: { en: 'Feeds sludge at a controlled rate', th: 'ป้อนสลัดจ์ในอัตราที่ควบคุมได้' } },
      { label: { en: 'Flocculation mixing tank', th: 'ถังผสมสารจับตะกอน' }, detail: { en: 'Polymer dosing and floc formation', th: 'จ่ายโพลิเมอร์และก่อตัวเป็นฟล็อก' } },
      { label: { en: 'Dewatering drum', th: 'ถังรีดน้ำ' }, detail: { en: 'Fixed and moving rings self-clean the screen', th: 'วงแหวนคงที่และเคลื่อนที่ทำความสะอาดตะแกรงในตัว' } },
      { label: { en: 'Progressive screw extrusion', th: 'อัดรีดด้วยสกรูแบบต่อเนื่อง' }, detail: { en: 'Pitch reduces along the shaft so pressure rises', th: 'ระยะเกลียวลดลงตามแกน ทำให้แรงดันเพิ่มขึ้น' } },
      { label: { en: 'Cake discharge', th: 'ระบายเค้ก' }, detail: { en: 'Dewatered cake leaves at the discharge port', th: 'เค้กที่รีดน้ำแล้วออกทางช่องระบาย' } },
    ],
    applications: [
      { en: 'Petrochemical refineries', th: 'โรงกลั่นปิโตรเคมี' },
      { en: 'Pulp & paper', th: 'เยื่อและกระดาษ' },
      { en: 'Blue-algae dewatering', th: 'การลดความชื้นสาหร่ายสีน้ำเงิน' },
      { en: 'Municipal WWTP', th: 'ระบบบำบัดน้ำเสียชุมชน' },
    ],
    legacyPath: 'multi-screw-press.php',
  },
  {
    slug: 'oil-water-separator',
    title: { en: 'Oil-Water Separator (SOS)', th: 'เครื่องแยกน้ำมัน-น้ำ (SOS)' },
    category: 'separation', icon: 'Waves', hero: '/media/sourced/photo-1786532852011-443cba5dc9fe.jpg',
    gallery: ['/media/sourced/photo-1786532852011-443cba5dc9fe.jpg'],
    tagline: {
      en: 'Coalescing-cone oil-water separators.',
      th: 'เครื่องแยกน้ำมัน-น้ำด้วยกรวยรวมหยด',
    },
    description: {
      en: 'SOS uses multiple conical oleophilic elements. Oily water enters the centre of the cones, rises to the top where free oil/grease overflows a weir, and partially-cleaned fluid cascades around each cone — small oil particles are stripped and drawn back to the centre. Flow 2–5 m³/h, self-cleaning.',
      th: 'SOS ใช้กรวยโอเลโอฟิลิกหลายตัว น้ำมัน-น้ำถูกสูบเข้าศูนย์กลางของกรวย ลอยขึ้นด้านบน น้ำมัน/ไขมันอิสระล้นข้ามเวียร์ และของเหลวที่ทำความสะอาดบางส่วนจะตกลงรอบกรวย อนุภาคน้ำมันเล็ก ๆ ถูกแยกออกและดึงกลับเข้าศูนย์กลาง',
    },
    benefits: [
      { en: 'High oil-removal efficiency', th: 'ประสิทธิภาพการกำจัดน้ำมันสูง' },
      { en: 'Corrosion-resistant', th: 'ทนต่อการกัดกร่อน' },
      { en: 'Skid or built-out', th: 'แบบสกัดหรือสร้างเต็มรูปแบบ' },
      { en: 'Low maintenance', th: 'บำรุงรักษาน้อย' },
    ],
    applications: [
      { en: 'Cooling-tower basin floating oil', th: 'น้ำมันลอยในบ่อหอทำความเย็น' },
      { en: 'ETP tank floating oil', th: 'น้ำมันลอยในถัง ETP' },
      { en: 'Industrial washers / coolant', th: 'เครื่องล้างอุตสาหกรรม/สารหล่อเย็น' },
      { en: 'Marine / bilge', th: 'ทะเล/บิลจ์' },
    ],
    legacyPath: 'oil-water-separator.php',
  },

  // ============ Sludge (flagship differentiator) ============
  {
    slug: 'online-robotic-sludge-removal-systems',
    title: { en: 'Online Robotic Sludge Removal Systems', th: 'ระบบหุ่นยนต์กำจัดสลัดจ์ออนไลน์' },
    category: 'sludge', icon: 'Bot',
    /** Placeholder-grade: no real company/jobsite photography exists yet for this flagship service (confirmed on both legacy and new sites). Showing the real operating environment (refinery tanks) honestly rather than a misleading generic "robot" stock photo. Swap for real installation photos when available. */
    tagline: {
      en: 'Our own robots — removing sludge without shutting down your facility.',
      th: 'หุ่นยนต์ของเรา — กำจัดสลัดจ์โดยไม่ต้องหยุดโรงงาน',
    },
    description: {
      en: 'Good Luck builds and operates robotic machines that remove sludge and sediments from closed, complex industrial structures — oily basins, cooling towers, holding pools, lagoons, tanks and water bodies. Hydraulic controls let it work fully submerged or inside flammable/explosive atmospheres.',
      th: 'Good Luck ออกแบบและใช้งานหุ่นยนต์เฉพาะทางสำหรับกำจัดสลัดจ์และตะกอนจากโครงสร้างอุตสาหกรรมที่ปิดและซับซ้อน ควบคุมด้วยไฮดรอลิกจึงทำงานได้ทั้งใต้น้ำและในบรรยากาศที่ติดไฟ/ระเบิดได้',
    },
    benefits: [
      { en: 'No costly facility shutdown', th: 'ไม่ต้องหยุดโรงงาน' },
      { en: 'Works submerged & in explosive atmospheres', th: 'ทำงานใต้น้ำและในบรรยากาศระเบิดได้' },
      { en: 'Remote operation — operators stay safe', th: 'ควบคุมระยะไกล ผู้ปฏิบัติงานปลอดภัย' },
      { en: 'Dry cake + water recycled back', th: 'เค้กแห้งและนำน้ำกลับมาใช้' },
    ],
    /** Sequence as described on online-robotic-sludge-removal-systems.php. */
    process: [
      { label: { en: 'Deploy without shutdown', th: 'ติดตั้งโดยไม่หยุดเดินระบบ' }, detail: { en: 'The unit enters the structure while it stays in service', th: 'นำหุ่นยนต์เข้าโครงสร้างขณะยังเดินระบบอยู่' } },
      { label: { en: 'Hydraulic operation', th: 'ควบคุมด้วยระบบไฮดรอลิก' }, detail: { en: 'Works fully submerged or in flammable atmospheres', th: 'ทำงานใต้น้ำหรือในบรรยากาศไวไฟได้' } },
      { label: { en: 'Navigate the structure', th: 'เคลื่อนที่ในโครงสร้าง' }, detail: { en: 'Non-electric proximity sensors steer around support columns unseen by the operator', th: 'เซ็นเซอร์ตรวจจับแบบไม่ใช้ไฟฟ้าช่วยหลบเสาค้ำที่ผู้ควบคุมมองไม่เห็น' } },
      { label: { en: 'Pump the sludge', th: 'สูบสลัดจ์' }, detail: { en: 'Propulsion and pump adapt to changes in sludge viscosity', th: 'ระบบขับเคลื่อนและปั๊มปรับตามความหนืดของสลัดจ์ที่เปลี่ยนไป' } },
      { label: { en: 'Dewater and recycle', th: 'รีดน้ำและหมุนเวียนกลับ' }, detail: { en: 'Dry cake for disposal; water returns to source, so there are no water losses', th: 'ได้เค้กแห้งสำหรับกำจัด น้ำกลับคืนสู่แหล่งเดิม จึงไม่มีการสูญเสียน้ำ' } },
    ],
    applications: [
      { en: 'Refineries', th: 'โรงกลั่น' },
      { en: 'Petrochemical plants', th: 'โรงงานปิโตรเคมี' },
      { en: 'Cooling towers', th: 'หอทำความเย็น' },
      { en: 'Oil separators', th: 'เครื่องแยกน้ำมัน' },
    ],
    legacyPath: 'online-robotic-sludge-removal-systems.php',
  },
  {
    slug: 'oily-sludge-lagoon-robotic-removal',
    title: { en: 'Oily Sludge Lagoon Robotic Removal', th: 'หุ่นยนต์กำจัดสลัดจ์น้ำมันในลากูน' },
    category: 'sludge', icon: 'Droplets', hero: '/media/sourced/photo-1777195148867-68a6f0e9aa8f.jpg',
    gallery: ['/media/sourced/photo-1777195148867-68a6f0e9aa8f.jpg'],
    /** Placeholder-grade — see note on first sludge entry. */
    tagline: {
      en: 'Robotic removal of oily sludge from lagoons — no draining, no shutdown.',
      th: 'หุ่นยนต์กำจัดสลัดจ์น้ำมันจากลากูน — ไม่ต้องระบาย ไม่ต้องหยุดเครื่อง',
    },
    description: {
      en: 'Robotic systems remove oily sludge from refinery / oil-field lagoons and pits. Mobile physico-chemical treatment recovers oil, recycles water back to source, and produces dry cake for disposal or co-processing.',
      th: 'ระบบหุ่นยนต์กำจัดสลัดจ์น้ำมันจากลากูนและบ่อของโรงกลั่นและแท่นขุดเจาะน้ำมัน ระบบบำบัดทางกายภาพ-เคมีเคลื่อนที่นำน้ำมันกลับคืน หมุนเวียนน้ำกลับสู่แหล่งเดิม และผลิตเค้กแห้งสำหรับกำจัดหรือนำไปเผาร่วม',
    },
    benefits: [
      { en: 'No lagoon draining', th: 'ไม่ต้องระบายลากูน' },
      { en: 'Reduces manual-entry risk', th: 'ลดความเสี่ยงจากการลงไปในพื้นที่' },
      { en: 'Recovers hydrocarbons', th: 'นำไฮโดรคาร์บอนกลับมาใช้' },
      { en: 'Meets environmental compliance', th: 'เป็นไปตามข้อกำหนดสิ่งแวดล้อม' },
    ],
    applications: [
      { en: 'Refinery lagoons', th: 'ลากูนโรงกลั่น' },
      { en: 'Terminal lagoons', th: 'ลากูนคลัง' },
      { en: 'Oil-storage pits', th: 'บ่อเก็บน้ำมัน' },
    ],
    legacyPath: 'oily-sludge-lagoon-robotic-sludge-removal-separation.php',
  },
  {
    slug: 'robotic-phosphoric-tank-sludge-removal',
    title: { en: 'Robotic Phosphoric Tank Sludge Removal', th: 'หุ่นยนต์กำจัดสลัดจ์ในถังกรดฟอสฟอริก' },
    category: 'sludge', icon: 'FlaskConical', hero: '/media/sourced/photo-1726731782158-fcf6822b6ca4.jpg',
    gallery: ['/media/sourced/photo-1726731782158-fcf6822b6ca4.jpg'],
    /** Placeholder-grade — see note on first sludge entry. */
    tagline: {
      en: 'Phosphoric-acid tank sludge removed robotically — corrosion-safe, no entry.',
      th: 'หุ่นยนต์กำจัดสลัดจ์ในถังกรดฟอสฟอริก — ปลอดภัยจากการกัดกร่อน ไม่ต้องลงไปในถัง',
    },
    description: {
      en: 'Submersible MINI robots enter through 600 mm+ manholes to remove sludge. Floating FR-series robots (50–300 m³/h pump rate) handle lagoons. Sludge treated in our mobile system to obtain dry cake and recycle acid at original concentration.',
      th: 'หุ่นยนต์ MINI แบบจมน้ำเข้าทางช่อง Manhole 600 มม. ขึ้นไปเพื่อกำจัดสลัดจ์ หุ่นยนต์ลอยน้ำซีรีส์ FR (อัตราการสูบ 50–300 ลบ.ม./ชม.) ใช้สำหรับลากูน สลัดจ์ที่กำจัดได้ถูกบำบัดในระบบเคลื่อนที่เพื่อให้ได้เค้กแห้งและนำกรดกลับมาใช้ที่ความเข้มข้นเดิม',
    },
    benefits: [
      { en: 'No confined-space entry', th: 'ไม่ต้องลงไปในพื้นที่อับอากาศ' },
      { en: 'Corrosion-resistant tooling', th: 'เครื่องมือทนการกัดกร่อน' },
      { en: 'Recovers phosphoric acid', th: 'นำกรดฟอสฟอริกกลับมาใช้' },
      { en: 'Dramatic downtime reduction', th: 'ลดเวลาหยุดเครื่องอย่างมาก' },
    ],
    applications: [
      { en: 'Fertiliser plants', th: 'โรงงานปุ๋ย' },
      { en: 'Phosphoric acid storage', th: 'คลังเก็บกรดฟอสฟอริก' },
      { en: 'Phosphoric acid lagoons', th: 'ลากูนกรดฟอสฟอริก' },
    ],
    legacyPath: 'robotic-phosphoric-tank-sludge-removal-dewatering.php',
  },
  {
    slug: 'robotic-sludge-removal-in-cooling-tower-basins',
    title: { en: 'Robotic Sludge Removal in Cooling-Tower Basins', th: 'หุ่นยนต์กำจัดสลัดจ์ในบ่อหอทำความเย็น' },
    category: 'sludge', icon: 'Fan', hero: '/media/sourced/photo-1630142896875-d71a6ee6db03.jpg',
    gallery: ['/media/sourced/photo-1630142896875-d71a6ee6db03.jpg'],
    /** Placeholder-grade — see note on first sludge entry. */
    tagline: {
      en: 'Robotic cleaning of cooling-tower basins — with the tower online.',
      th: 'หุ่นยนต์ทำความสะอาดบ่อหอทำความเย็น — ขณะที่หอยังทำงานอยู่',
    },
    description: {
      en: 'Removes mud, silt and scale from cooling-tower basins, channels and pump sumps without man entry. Found in power, steel, refinery and fertiliser plants. Sludge drained, bagged, or sent to mobile dewatering for dry cake.',
      th: 'กำจัดโคลน ตะกอนทราย และตะกรันจากบ่อหอทำความเย็น คูคลอง และบ่อสูบ โดยไม่ต้องลงไปในบ่อ ใช้ในโรงไฟฟ้า เหล็ก กลั่น และปุ๋ย',
    },
    benefits: [
      { en: 'Tower stays online', th: 'หอยังทำงานต่อ' },
      { en: 'Removes settled silt, mud and scale', th: 'กำจัดตะกอน โคลน และตะกรันที่สะสม' },
      { en: 'Recovers water for reuse', th: 'นำน้ำกลับมาใช้' },
    ],
    applications: [
      { en: 'Power plants', th: 'โรงไฟฟ้า' },
      { en: 'Industrial cooling towers', th: 'หอทำความเย็นอุตสาหกรรม' },
    ],
    legacyPath: 'robotic-sludge-removal-in-cooling-tower-basins.php',
  },
  {
    slug: 'etp-stp-tanks-sludge-removal',
    title: { en: 'ETP / STP Tank Sludge Removal (TEKNOSUCTION)', th: 'หุ่นยนต์กำจัดสลัดจ์ในถัง ETP/STP (TEKNOSUCTION)' },
    category: 'sludge', icon: 'Waves', hero: '/media/sourced/photo-1533163238111-4a7ced54f2e4.jpg',
    gallery: ['/media/sourced/photo-1533163238111-4a7ced54f2e4.jpg'],
    /** Placeholder-grade — see note on first sludge entry. */
    tagline: {
      en: 'Robotic sludge removal from ETP and STP tanks — without draining.',
      th: 'หุ่นยนต์กำจัดสลัดจ์ในถัง ETP/STP — โดยไม่ต้องระบายน้ำ',
    },
    description: {
      en: 'Semi-automatic "TEKNOSUCTION" robotic arm for tanks where diffused aeration or thickener rakes prevent submersible robots. Works on venturi principle to suck sludge; can be mounted on a structure to sweep the whole tank. No shutdown required.',
      th: 'แขนหุ่นยนต์กึ่งอัตโนมัติ "TEKNOSUCTION" สำหรับถังที่ระบบเติมอากาศแบบกระจายหรือที่ตกตะกอนขัดขวางการทำงานของหุ่นยนต์ใต้น้ำ ทำงานด้วยหลักการ Venturi ในการดูดสลัดจ์ ติดตั้งบนโครงสร้างเพื่อกวาดทั่วทั้งถัง ไม่ต้องหยุดเครื่อง',
    },
    benefits: [
      { en: 'No tank draining', th: 'ไม่ต้องระบายน้ำในถัง' },
      { en: 'No manual entry', th: 'ไม่ต้องลงไปในถัง' },
      { en: 'Recovers usable water', th: 'นำน้ำกลับมาใช้' },
      { en: 'Reduces downstream loading', th: 'ลดภาระของระบบถัดไป' },
    ],
    applications: [
      { en: 'Industrial ETP', th: 'ระบบ ETP อุตสาหกรรม' },
      { en: 'Municipal STP', th: 'ระบบ STP ชุมชน' },
      { en: 'Aeration tanks & thickeners', th: 'ถังเติมอากาศและถังตกตะกอน' },
    ],
    legacyPath: 'etp-stp-tanks-sludge-removal.php',
  },
  {
    slug: 'online-robotic-forebay-cleaning-in-power-plants',
    title: { en: 'Online Robotic Forebay Cleaning in Power Plants', th: 'หุ่นยนต์ทำความสะอาด Forebay ในโรงไฟฟ้า' },
    category: 'sludge', icon: 'Factory', hero: '/media/sourced/photo-1759384395680-c16405aee554.jpg',
    gallery: ['/media/sourced/photo-1759384395680-c16405aee554.jpg'],
    /** Placeholder-grade — see note on first sludge entry. */
    tagline: {
      en: 'Online robotic forebay cleaning — no plant shutdown.',
      th: 'หุ่นยนต์ทำความสะอาด Forebay ออนไลน์ — ไม่ต้องหยุดโรงไฟฟ้า',
    },
    description: {
      en: 'Robot is navigated by remote to remove silt/mud from forebays and open channels under running conditions. NO SHUTDOWN & NO MAN ENTRY. Same service extends to open channels and cooling-tower basins.',
      th: 'หุ่นยนต์ถูกนำทางด้วยรีโมตเพื่อกำจัดตะกอน/โคลนจาก forebay และคลองเปิด ภายใต้สภาพที่โรงไฟฟ้ายังทำงาน ไม่ต้องหยุดเครื่อง ไม่ต้องลงไปในบ่อ',
    },
    benefits: [
      { en: 'No plant shutdown', th: 'ไม่ต้องหยุดโรงไฟฟ้า' },
      { en: 'Maintains circulating-water flow', th: 'รักษาอัตราการไหลของน้ำหล่อเย็น' },
      { en: 'Robust remote operation', th: 'การควบคุมระยะไกลที่ทนทาน' },
    ],
    applications: [
      { en: 'Thermal power plants', th: 'โรงไฟฟ้าความร้อน' },
      { en: 'Combined-cycle plants', th: 'โรงไฟฟ้าแบบคอมไบน์ไซเคิล' },
      { en: 'Cooling-tower basins', th: 'บ่อหอทำความเย็น' },
      { en: 'Open channels', th: 'คลองเปิด' },
    ],
    legacyPath: 'online-robotic-forebay-cleaning-in-power-plants.php',
  },
  {
    slug: 'crude-oil-tank-cleaning',
    title: { en: 'Crude Oil Tank Cleaning', th: 'หุ่นยนต์ทำความสะอาดถังน้ำมันดิบ' },
    category: 'sludge', icon: 'Fuel', hero: '/media/sourced/photo-1774861630878-4475bd0b5799.jpg',
    gallery: ['/media/sourced/photo-1774861630878-4475bd0b5799.jpg'],
    /** Placeholder-grade — see note on first sludge entry. */
    tagline: {
      en: 'Robotic crude-oil tank cleaning — recover 95 % of sediments with substantially shorter shutdown time.',
      th: 'หุ่นยนต์ทำความสะอาดถังน้ำมันดิบ — นำตะกอนกลับมาใช้ 95% ลดเวลาหยุดเครื่องจากหลายเดือนเหลือไม่กี่สัปดาห์',
    },
    description: {
      en: 'Robotic arms with high-pressure pumps remove sediment from crude-oil tanks; mobile physico-chemical system reclaims oil, recycles water, produces dry cake with oil < 10 %. Sediments classified as hazardous waste. MINI robots used for final cleaning stage.',
      th: 'แขนหุ่นยนต์พร้อมปั๊มแรงดันสูงกำจัดตะกอนจากถังน้ำมันดิบ ระบบบำบัดทางกายภาพ-เคมีเคลื่อนที่นำน้ำมันกลับคืน นำน้ำกลับมาใช้ และผลิตเค้กแห้งที่มีน้ำมัน < 10% ตะกอนจัดเป็นของเสียอันตราย',
    },
    benefits: [
      { en: 'Lower direct cleaning costs', th: 'ลดค่าใช้จ่ายในการทำความสะอาด' },
      { en: '95 % sediment recycling', th: 'นำตะกอนกลับมาใช้ 95%' },
      { en: 'Reduced disposal volume', th: 'ลดปริมาณของเสียที่ต้องกำจัด' },
      { en: 'Substantially shorter shutdown', th: 'ลดเวลาหยุดเครื่องอย่างมาก' },
    ],
    applications: [
      { en: 'Large refineries', th: 'โรงกลั่นขนาดใหญ่' },
      { en: 'Petrochemical tank farms', th: 'ฟาร์มถังปิโตรเคมี' },
    ],
    specs: [
      { label: { en: 'Recovered sediment', th: 'ตะกอนที่นำกลับมาใช้' }, value: '95% reusable' },
      { label: { en: 'Dry cake oil', th: 'น้ำมันในเค้กแห้ง' }, value: '< 10%' },
    ],
    legacyPath: 'crude-oil-tank-cleaning.php',
  },

  // ============ Fans (Aero Optimus) ============
  {
    slug: 'permanent-magnet-direct-drive-fan-conversion',
    title: { en: 'Permanent Magnet Direct-Drive Fan Conversion', th: 'มอเตอร์พัดลมแม่เหล็กถาวรขับตรง (PM Direct Drive)' },
    category: 'fans', icon: 'Fan',
    hero: '/media/sourced/photo-1760904730891-8a63cde68d3b.jpg',
    gallery: ['/media/sourced/photo-1760904730891-8a63cde68d3b.jpg'],
    tagline: {
      en: 'India-pioneered IE5 permanent-magnet direct-drive motors — retrofit onto existing gearbox or belt-drive cooling-tower fans for 50%+ energy savings.',
      th: 'มอเตอร์แม่เหล็กถาวรขับตรงมาตรฐาน IE5 — ติดตั้งทดแทนระบบเกียร์หรือสายพานเดิมของพัดลมหอทำความเย็น ประหยัดพลังงานกว่า 50%',
    },
    description: {
      en: 'Cooling-tower fans normally run below 720 RPM, a speed conventional AC motors cannot sustain without overheating — forcing most towers onto lossy, high-maintenance gearbox or belt-drive systems. Our AeroOptimus permanent-magnet (PM) motor runs directly at fan speed with no gearbox or belt: the rotor carries the magnetic field itself, so there is no rotor-cage current loss. The result is 92–95% efficiency at varying load and >95% at full load (IE5-compliant to IEC 60034-30-2), against 70–80% / 80–95% for conventional systems. For gearbox-drive towers the PM motor simply replaces the gearbox; for belt-drive towers a new mounting frame is installed in its place — in both cases with minimal structural modification.',
      th: 'พัดลมหอทำความเย็นมักทำงานที่ความเร็วต่ำกว่า 720 RPM ซึ่งมอเตอร์ AC ทั่วไปทำงานต่อเนื่องไม่ได้โดยไม่ร้อนเกิน จึงต้องพึ่งระบบเกียร์หรือสายพานที่สูญเสียพลังงานและบำรุงรักษาบ่อย มอเตอร์แม่เหล็กถาวร (PM) ของ AeroOptimus ขับตรงที่ความเร็วพัดลมโดยไม่ต้องใช้เกียร์หรือสายพาน โรเตอร์เป็นแม่เหล็กถาวรจึงไม่มีการสูญเสียกระแสในโรเตอร์ ให้ประสิทธิภาพ 92–95% ที่โหลดแปรผันและมากกว่า 95% ที่โหลดเต็ม (มาตรฐาน IE5 ตาม IEC 60034-30-2) เทียบกับระบบเดิมที่ 70–80% และ 80–95% สำหรับหอแบบเกียร์ มอเตอร์ PM ติดตั้งแทนที่เกียร์โดยตรง ส่วนหอแบบสายพานจะติดตั้งโครงยึดใหม่แทนที่ชุดมอเตอร์และพูลเลย์เดิม โดยดัดแปลงโครงสร้างน้อยที่สุด',
    },
    benefits: [
      { en: 'More than 50% energy savings vs. mechanical drive — real conversions have measured 41–77% depending on the baseline system', th: 'ประหยัดพลังงานมากกว่า 50% เทียบกับระบบขับเชิงกล — การติดตั้งจริงวัดได้ 41–77% ขึ้นกับระบบเดิม' },
      { en: 'No belts, gears, alignment, or lubrication — minimal maintenance', th: 'ไม่มีสายพาน เกียร์ การปรับแนว หรือการหล่อลื่น — บำรุงรักษาน้อยมาก' },
      { en: 'Integrated VFD for real-time speed optimisation and temperature control', th: 'มี VFD ในตัวสำหรับปรับความเร็วและควบคุมอุณหภูมิแบบเรียลไทม์' },
      { en: 'Compact, lightweight — reduces structural load on the cooling-tower frame', th: 'กะทัดรัดและน้ำหนักเบา — ลดภาระโครงสร้างหอทำความเย็น' },
    ],
    specs: [
      { label: { en: 'Power range', th: 'กำลังไฟฟ้า' }, value: '0.37 – 110 kW' },
      { label: { en: 'Rated speed', th: 'ความเร็วรอบ' }, value: '50 – 2,900 RPM' },
      { label: { en: 'Efficiency standard', th: 'มาตรฐานประสิทธิภาพ' }, value: 'IE5 (IEC 60034-30-2)' },
      { label: { en: 'Speed control', th: 'การควบคุมความเร็ว' }, value: 'VFD (ABB or equivalent)' },
      { label: { en: 'Casing / rating', th: 'ตัวเรือน / มาตรฐานกันน้ำ' }, value: 'Aluminium alloy, IP65, Insulation Class H' },
      { label: { en: 'Mounting', th: 'การติดตั้ง' }, value: 'Flange or foot mounted' },
    ],
    applications: [
      { en: 'Cooling-tower fan retrofits — gearbox, belt-drive and direct-drive conversions', th: 'ปรับปรุงพัดลมหอทำความเย็น — แปลงจากระบบเกียร์ สายพาน และขับตรง' },
      { en: 'Industrial and thermal power-plant cooling towers', th: 'หอทำความเย็นอุตสาหกรรมและโรงไฟฟ้าพลังความร้อน' },
      { en: 'Process cooling in chemicals, pharma, food and tyre manufacturing', th: 'ระบบหล่อเย็นในอุตสาหกรรมเคมี ยา อาหาร และยางรถยนต์' },
    ],
    /** Measured results from the technology partner's own installations.
     *  Source: docs/AeroOptimus Permanent Magnet Motor + Fan Retrofits.pdf.
     *  These are AeroOptimus Innovations (India) reference sites — NOT Good Luck
     *  installations — and must stay attributed as such wherever rendered. */
    referenceResults: {
      partner: 'AeroOptimus Innovations',
      partnerCountry: { en: 'India', th: 'อินเดีย' },
      note: {
        en: 'Measured results from our technology partner AeroOptimus Innovations at their reference installations in India.',
        th: 'ผลการวัดจริงจาก AeroOptimus Innovations พันธมิตรด้านเทคโนโลยีของเรา ณ สถานที่ติดตั้งอ้างอิงในประเทศอินเดีย',
      },
      cases: [
        { customer: 'Nestlé Sanand',            drive: 'gearbox',      savingsPct: 60 },
        { customer: 'CEAT Tyres Nagpur',        drive: 'gearbox',      savingsPct: 70 },
        { customer: 'Borosil Jhagadia',         drive: 'gearbox',      savingsPct: 70.81 },
        { customer: 'AGI Glaspac Hyderabad',    drive: 'gearbox',      savingsPct: 72.8 },
        { customer: 'Gharda Chemicals Ratnagiri', drive: 'gearbox',    savingsPct: 61.53 },
        { customer: 'Vasudha Pharma Hyderabad', drive: 'gearbox',      savingsPct: 62 },
        { customer: 'Pidilite Vapi',            drive: 'gearbox',      savingsPct: 77 },
        { customer: 'HUL Haridwar',             drive: 'belt',         savingsPct: 63 },
        { customer: 'ITC Haridwar',             drive: 'belt',         savingsPct: 60.26 },
        { customer: 'Hester Lifesciences',      drive: 'direct',       savingsPct: 73 },
        { customer: 'Oneiro Lifesciences Vadodara', drive: 'direct',   savingsPct: 71 },
        { customer: 'Tatva Chintan Pharma Dahej',   drive: 'direct',   savingsPct: 71 },
        { customer: 'Zydus Dabhasha',           drive: 'direct',       savingsPct: 56 },
      ],
    },
  },
  /** Case-study photography from the AeroOptimus deck (docs/AeroOptimus Permanent Magnet Motor + Fan Retrofits.pdf)
   *  not yet extracted to site assets — hero/gallery above use representative stock photography of rooftop
   *  cooling-tower fan equipment, not Good Luck/AeroOptimus installation photos. */
  {
    slug: 'hybrid-carbon-composite-cooling-tower-fans',
    title: { en: 'Hybrid Carbon-Composite Cooling Tower Fans', th: 'พัดลมหอทำความเย็นคาร์บอนคอมโพสิตไฮบริด' },
    category: 'fans', icon: 'Wind',
    hero: '/media/sourced/photo-1761115435501-bebf019aba54.jpg',
    gallery: ['/media/sourced/photo-1761115435501-bebf019aba54.jpg'],
    tagline: {
      en: 'Aerospace-grade carbon-composite fan blades, tailor-made to your cooling tower — guaranteed lower energy consumption at the same airflow, or higher airflow at the same power.',
      th: 'ใบพัดคาร์บอนคอมโพสิตเกรดอากาศยาน ผลิตตามขนาดหอทำความเย็นของคุณ — รับประกันใช้พลังงานน้อยลงที่อัตราการไหลเท่าเดิม หรืออัตราการไหลสูงขึ้นที่พลังงานเท่าเดิม',
    },
    description: {
      en: 'Each AeroOptimus fan is tailor-made to the specific diameter and space profile of your cooling tower using the same carbon-composite material class used in aerospace. An improved blade profile raises the lift-to-drag ratio — more CFM delivered per unit of drag/power consumed — while the composite construction adds corrosion resistance, higher heat resistance, lower water absorption and a better strength-to-weight ratio than FRP or metal blades.',
      th: 'พัดลม AeroOptimus แต่ละตัวผลิตตามขนาดเส้นผ่านศูนย์กลางและพื้นที่จริงของหอทำความเย็นแต่ละแห่ง ใช้วัสดุคาร์บอนคอมโพสิตระดับเดียวกับที่ใช้ในอุตสาหกรรมอากาศยาน โปรไฟล์ใบพัดที่ปรับปรุงใหม่เพิ่มอัตราส่วนแรงยกต่อแรงต้าน ส่งลมได้มากขึ้นต่อพลังงานที่ใช้ พร้อมด้วยความทนต่อการกัดกร่อน ทนความร้อนสูงขึ้น ดูดซับน้ำน้อยลง และอัตราส่วนความแข็งแรงต่อน้ำหนักดีกว่าใบพัด FRP หรือโลหะทั่วไป',
    },
    benefits: [
      { en: 'Guaranteed reduction in energy consumption at the same airflow — or airflow increase at the same power', th: 'รับประกันลดการใช้พลังงานที่อัตราการไหลเท่าเดิม หรือเพิ่มอัตราการไหลที่พลังงานเท่าเดิม' },
      { en: 'Each fan tailor-made to your tower’s exact diameter and space profile', th: 'ผลิตตามขนาดและพื้นที่จริงของหอทำความเย็นแต่ละแห่ง' },
      { en: 'Corrosion-resistant, high heat resistance, low water absorption', th: 'ทนการกัดกร่อน ทนความร้อนสูง ดูดซับน้ำต่ำ' },
      { en: 'Superior strength-to-weight ratio reduces structural load on the tower', th: 'อัตราส่วนความแข็งแรงต่อน้ำหนักดีกว่า ลดภาระโครงสร้างหอทำความเย็น' },
    ],
    specs: [
      { label: { en: 'Fan diameter', th: 'เส้นผ่านศูนย์กลางพัดลม' }, value: '2 – 30 ft' },
      { label: { en: 'Blade count', th: 'จำนวนใบพัด' }, value: '4 – 12' },
      { label: { en: 'Air flow', th: 'อัตราการไหลของอากาศ' }, value: 'up to 1,000 m³/sec' },
      { label: { en: 'Pressure', th: 'ความดัน' }, value: 'up to 1,400 Pascal' },
      { label: { en: 'Speed', th: 'ความเร็วรอบ' }, value: '81 – 1,450 RPM' },
      { label: { en: 'Power rating', th: 'กำลังไฟฟ้า' }, value: '0.25 – 150 HP' },
      { label: { en: 'Operating temperature', th: 'อุณหภูมิใช้งาน' }, value: '-45°C to 120°C' },
    ],
    applications: [
      { en: 'Retrofit onto existing cooling towers — blades tailor-made per tower', th: 'ติดตั้งทดแทนบนหอทำความเย็นเดิม — ใบพัดผลิตตามขนาดของแต่ละหอ' },
      { en: 'Industrial and thermal power-plant cooling towers', th: 'หอทำความเย็นอุตสาหกรรมและโรงไฟฟ้าพลังความร้อน' },
      { en: 'Corrosive and high-temperature duty (-45°C to 120°C)', th: 'งานที่มีการกัดกร่อนและอุณหภูมิสูง (-45°C ถึง 120°C)' },
    ],
    /** Partner reference sites. Pidilite's 77% is the cumulative figure for the
     *  fan AND PM motor together (fan-only step measured 41%); AGI Glaspac and
     *  Gharda are gearbox-drive motor+fan conversions, so none of these are
     *  attributable to the blades alone. Source: AeroOptimus deck pp.13,16,17. */
    referenceResults: {
      partner: 'AeroOptimus Innovations',
      partnerCountry: { en: 'India', th: 'อินเดีย' },
      note: {
        en: 'Measured at our technology partner AeroOptimus Innovations’ reference installations in India. Figures are for the combined fan and drive conversion, not the blades alone.',
        th: 'วัดผลที่สถานที่ติดตั้งอ้างอิงของ AeroOptimus Innovations ในประเทศอินเดีย ตัวเลขเป็นผลรวมของการเปลี่ยนทั้งใบพัดและระบบขับ ไม่ใช่เฉพาะใบพัด',
      },
      cases: [
        { customer: 'Pidilite Vapi',              drive: 'gearbox', savingsPct: 77 },
        { customer: 'AGI Glaspac Hyderabad',      drive: 'gearbox', savingsPct: 72.8 },
        { customer: 'Gharda Chemicals Ratnagiri', drive: 'gearbox', savingsPct: 61.53 },
      ],
    },
  },
  // Case-study photography from the AeroOptimus deck not yet extracted to site assets —
  // hero/gallery above use representative stock photography, not real installation photos.
]

export const getSolutionBySlug = (slug: string): Solution | undefined =>
  solutions.find((s) => s.slug === slug)

export const getSolutionsByCategory = (cat: Category): Solution[] =>
  solutions.filter((s) => s.category === cat)