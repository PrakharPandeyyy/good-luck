/**
 * Industrial chemicals catalog.
 *
 * Two datasets here:
 *   1. `industrialChemicals` — discrete SKUs (acids, alkalis, salts, oxides,
 *      fluorides, ion-exchange resins). All real catalog entries are inside
 *      four scanned JPGs (images/services/01.jpeg, 02.jpg, 3.jpeg, 4.jpeg)
 *      that this session could not OCR. Each SKU is flagged `unknown: true`
 *      until marketing re-types the catalog.
 *   2. `treatmentPrograms` — treatment-program categories from the
 *      `Water Treatment Chemicals` PDF (p.3–7). These are what the sales
 *      team actually quotes — chemical classes, not SKUs.
 *
 * Bilingual (EN + TH) for every user-facing field.
 */

import type { Bilingual } from './services'

export type Locale = 'en' | 'th'

export type IndustrialChemicalCategory =
  | 'acid'
  | 'alkali'
  | 'salt'
  | 'oxide'
  | 'fluoride'
  | 'solvent'
  | 'biocide'
  | 'flocculant'
  | 'coagulant'
  | 'specialty'

export const INDUSTRIAL_CATEGORY_LABELS: Record<IndustrialChemicalCategory, Bilingual> = {
  acid: { en: 'Acids', th: 'กรด' },
  alkali: { en: 'Alkalis', th: 'ด่าง' },
  salt: { en: 'Salts', th: 'เกลือ' },
  oxide: { en: 'Oxides', th: 'ออกไซด์' },
  fluoride: { en: 'Fluorides', th: 'ฟลูออไรด์' },
  solvent: { en: 'Solvents', th: 'ตัวทำละลาย' },
  biocide: { en: 'Biocides', th: 'สารฆ่าเชื้อ' },
  flocculant: { en: 'Flocculants', th: 'สารตกตะกอน' },
  coagulant: { en: 'Coagulants', th: 'สารรวมตะกอน' },
  specialty: { en: 'Specialty', th: 'พิเศษ' },
}

export interface IndustrialChemical {
  id: string
  name: Bilingual
  category: IndustrialChemicalCategory
  /** CAS Registry Number — leave undefined if unknown */
  casNumber?: string
  packingSizes: string[]
  /** drum / bag / box / can / bottle / tote — leave undefined if unknown */
  packaging?: string
  description?: Bilingual
  /** Country of origin / supplier — currently `TBD` for every entry */
  source?: string
  hazards?: Bilingual[]
  applications?: Bilingual[]
  /** true until marketing confirms the SKU details */
  unknown?: boolean
}

export const industrialChemicals: IndustrialChemical[] = [
  // ===== Acids =====
  {
    id: 'acetic-acid',
    name: { en: 'Acetic Acid', th: 'กรดแอซีติก' },
    category: 'acid',
    casNumber: undefined, // TBD
    packingSizes: ['30 kg'],
    packaging: 'drum',
    source: 'TBD', // legacy table said "U.S.A." but repeated 119× — verify
    description: {
      en: 'Industrial-grade acetic acid for pH adjustment, cleaning and process chemistry.',
      th: 'กรดแอซีติกเกรดอุตสาหกรรมสำหรับปรับ pH ทำความสะอาด และเคมีกระบวนการ',
    },
    hazards: [{ en: 'Corrosive', th: 'กัดกร่อน' }],
    applications: [
      { en: 'pH adjustment', th: 'การปรับ pH' },
      { en: 'Cleaning', th: 'การทำความสะอาด' },
      { en: 'Process chemistry', th: 'เคมีกระบวนการ' },
    ],
    unknown: true,
  },
  {
    id: 'citric-acid',
    name: { en: 'Citric Acid', th: 'กรดซิตริก' },
    category: 'acid',
    casNumber: undefined,
    packingSizes: ['25 kg'],
    packaging: 'bag',
    source: 'TBD',
    description: {
      en: 'Mild organic acid for descaling and chelating.',
      th: 'กรดอินทรีย์อ่อนสำหรับการขจัดตะกรันและคีเลชัน',
    },
    applications: [
      { en: 'Descaling', th: 'การขจัดตะกรัน' },
      { en: 'Chelating', th: 'การคีเลชัน' },
    ],
    unknown: true,
  },
  {
    id: 'hydrochloric-acid',
    name: { en: 'Hydrochloric Acid', th: 'กรดไฮโดรคลอริก' },
    category: 'acid',
    casNumber: undefined,
    packingSizes: ['30 kg'],
    packaging: 'drum',
    source: 'TBD',
    hazards: [
      { en: 'Highly corrosive', th: 'กัดกร่อนรุนแรง' },
      { en: 'Respiratory irritant', th: 'ระคายเคืองระบบหายใจ' },
    ],
    applications: [
      { en: 'pH adjustment', th: 'การปรับ pH' },
      { en: 'Acid cleaning', th: 'การล้างด้วยกรด' },
      { en: 'Mineral processing', th: 'การแปรรูปแร่' },
    ],
    unknown: true,
  },
  {
    id: 'sulfuric-acid',
    name: { en: 'Sulphuric Acid', th: 'กรดซัลฟิวริก' },
    category: 'acid',
    casNumber: undefined,
    packingSizes: ['30 kg'],
    packaging: 'drum',
    source: 'TBD',
    hazards: [
      { en: 'Highly corrosive', th: 'กัดกร่อนรุนแรง' },
      { en: 'Strong dehydrating agent', th: 'ดูดน้ำรุนแรง' },
    ],
    applications: [
      { en: 'pH adjustment', th: 'การปรับ pH' },
      { en: 'Waste-water treatment', th: 'การบำบัดน้ำเสีย' },
    ],
    unknown: true,
  },
  {
    id: 'phosphoric-acid',
    name: { en: 'Phosphoric Acid', th: 'กรดฟอสฟอริก' },
    category: 'acid',
    casNumber: undefined,
    packingSizes: ['35 kg'],
    packaging: 'drum',
    source: 'TBD',
    hazards: [
      { en: 'Corrosive', th: 'กัดกร่อน' },
      { en: 'Skin irritant', th: 'ระคายเคืองผิวหนัง' },
    ],
    applications: [
      { en: 'Boiler treatment', th: 'การบำบัดหม้อไอน้ำ' },
      { en: 'Process chemistry', th: 'เคมีกระบวนการ' },
    ],
    unknown: true,
  },

  // ===== Alkalis =====
  {
    id: 'sodium-hydroxide',
    name: { en: 'Sodium Hydroxide (Caustic Soda)', th: 'โซเดียมไฮดรอกไซด์ (โซดาไฟ)' },
    category: 'alkali',
    casNumber: undefined,
    packingSizes: ['25 kg'],
    packaging: 'bag',
    source: 'TBD',
    hazards: [
      { en: 'Highly corrosive', th: 'กัดกร่อนรุนแรง' },
      { en: 'Strong exothermic reaction with water', th: 'เกิดปฏิกิริยาคายความร้อนรุนแรงกับน้ำ' },
    ],
    applications: [
      { en: 'pH adjustment', th: 'การปรับ pH' },
      { en: 'Caustic cleaning', th: 'การล้างด้วยด่าง' },
    ],
    unknown: true,
  },
  {
    id: 'ammonium-hydroxide',
    name: { en: 'Ammonium Hydroxide', th: 'แอมโมเนียมไฮดรอกไซด์' },
    category: 'alkali',
    casNumber: undefined,
    packingSizes: ['25 kg'],
    packaging: 'drum',
    source: 'TBD',
    hazards: [
      { en: 'Corrosive', th: 'กัดกร่อน' },
      { en: 'Respiratory irritant', th: 'ระคายเคืองระบบหายใจ' },
    ],
    applications: [
      { en: 'pH adjustment', th: 'การปรับ pH' },
      { en: 'Cleaning', th: 'การทำความสะอาด' },
    ],
    unknown: true,
  },
  {
    id: 'sodium-carbonate',
    name: { en: 'Sodium Carbonate (Soda Ash)', th: 'โซเดียมคาร์บอเนต (โซดาแอช)' },
    category: 'alkali',
    casNumber: undefined,
    packingSizes: ['25 kg'],
    packaging: 'bag',
    source: 'TBD',
    applications: [
      { en: 'pH adjustment', th: 'การปรับ pH' },
      { en: 'Water softening', th: 'การทำน้ำอ่อน' },
    ],
    unknown: true,
  },

  // ===== Salts =====
  {
    id: 'sodium-chloride',
    name: { en: 'Sodium Chloride', th: 'โซเดียมคลอไรด์' },
    category: 'salt',
    casNumber: undefined,
    packingSizes: ['25 kg'],
    packaging: 'bag',
    source: 'TBD',
    applications: [
      { en: 'Softener regeneration', th: 'การฟื้นสภาพเครื่องทำน้ำอ่อน' },
      { en: 'Process', th: 'กระบวนการ' },
    ],
    unknown: true,
  },
  {
    id: 'calcium-chloride',
    name: { en: 'Calcium Chloride', th: 'แคลเซียมคลอไรด์' },
    category: 'salt',
    casNumber: undefined,
    packingSizes: ['25 kg'],
    packaging: 'bag',
    source: 'TBD',
    applications: [{ en: 'Waste-water treatment', th: 'การบำบัดน้ำเสีย' }],
    unknown: true,
  },

  // ===== Fluorides =====
  {
    id: 'aluminium-fluoride',
    name: { en: 'Aluminium Fluoride', th: 'อะลูมิเนียมฟลูออไรด์' },
    category: 'fluoride',
    casNumber: undefined,
    packingSizes: ['25 kg'],
    packaging: 'bag',
    source: 'TBD',
    hazards: [{ en: 'Toxic if ingested', th: 'เป็นพิษหากรับประทาน' }],
    applications: [{ en: 'Industrial chemistry', th: 'เคมีอุตสาหกรรม' }],
    unknown: true,
  },
  {
    id: 'ammonium-bifluoride',
    name: { en: 'Ammonium Bifluoride', th: 'แอมโมเนียมไบฟลูออไรด์' },
    category: 'fluoride',
    casNumber: undefined,
    packingSizes: [], // not specified in legacy table
    packaging: undefined,
    source: 'TBD',
    hazards: [
      { en: 'Highly toxic', th: 'เป็นพิษสูง' },
      { en: 'Corrosive', th: 'กัดกร่อน' },
    ],
    applications: [{ en: 'Surface treatment', th: 'การปรับสภาพพื้นผิว' }],
    unknown: true,
  },

  // ===== Oxides =====
  {
    id: 'aluminium-sulphate',
    name: { en: 'Aluminium Sulphate', th: 'อะลูมิเนียมซัลเฟต' },
    category: 'oxide',
    casNumber: undefined,
    packingSizes: [],
    packaging: undefined,
    source: 'TBD',
    hazards: [{ en: 'Irritant', th: 'ระคายเคือง' }],
    applications: [
      { en: 'Coagulation', th: 'การรวมตะกอน' },
      { en: 'Waste-water treatment', th: 'การบำบัดน้ำเสีย' },
    ],
    unknown: true,
  },

  // ===== Specialty =====
  {
    id: 'ion-exchange-resin-cation',
    name: { en: 'Cation Exchange Resin', th: 'เรซินแลกเปลี่ยนแคทไอออน' },
    category: 'specialty',
    packingSizes: ['25 L'],
    packaging: 'drum',
    description: {
      en: 'TULSION premium cation resin for water softening and DM plants.',
      th: 'เรซินแคทไอออน TULSION ระดับพรีเมียมสำหรับการทำน้ำอ่อนและโรงงาน DM',
    },
    applications: [
      { en: 'Water softening', th: 'การทำน้ำอ่อน' },
      { en: 'DM plants', th: 'โรงงาน DM' },
    ],
    unknown: true,
  },
  {
    id: 'ion-exchange-resin-anion',
    name: { en: 'Anion Exchange Resin', th: 'เรซินแลกเปลี่ยนแอนไอออน' },
    category: 'specialty',
    packingSizes: ['25 L'],
    packaging: 'drum',
    description: {
      en: 'TULSION premium anion resin for demineralisation and polishing.',
      th: 'เรซินแอนไอออน TULSION ระดับพรีเมียมสำหรับการดีมิเนอรัลไลเซชันและการขัดเงา',
    },
    applications: [
      { en: 'Demineralisation', th: 'การดีมิเนอรัลไลเซชัน' },
      { en: 'Polishers', th: 'เครื่องขัดเงา' },
    ],
    unknown: true,
  },

  // ===== Slugs reserved for catalog expansion =====
  // The real catalog of ~119 SKUs is locked inside the four scanned catalog
  // posters (images/services/01.jpeg, 02.jpg, 3.jpeg, 4.jpeg) plus the
  // embedded images in the Industrial_Chemicals_*.pdf file. Marketing to
  // populate via the admin panel; placeholder entries follow.
  {
    id: 'placeholder-01',
    name: { en: '[Product to confirm]', th: '[รอยืนยันชื่อผลิตภัณฑ์]' },
    category: 'specialty',
    packingSizes: ['25 kg'],
    packaging: 'bag',
    description: {
      en: 'Placeholder — real SKU to be confirmed from the catalog poster images.',
      th: 'ตัวยึดตำแหน่ง — รอยืนยัน SKU จริงจากรูปแคตตาล็อก',
    },
    unknown: true,
  },
  {
    id: 'placeholder-02',
    name: { en: '[Product to confirm]', th: '[รอยืนยันชื่อผลิตภัณฑ์]' },
    category: 'specialty',
    packingSizes: ['30 kg'],
    packaging: 'drum',
    description: {
      en: 'Placeholder — real SKU to be confirmed from the catalog poster images.',
      th: 'ตัวยึดตำแหน่ง — รอยืนยัน SKU จริงจากรูปแคตตาล็อก',
    },
    unknown: true,
  },
]

// ============ Treatment programs (chemical classes, not SKUs) ============
// From `Water Treatment Chemicals_Good Luck WIC_Marketing Team.pdf` p.3–7.
// Each program line is backed by multiple proprietary SKUs the marketing PDF
// does not disclose. The UI lists these under the chemical-services page.

export type TreatmentProgramCategory = 'boiler' | 'cooling' | 'ro' | 'wastewater'

export interface TreatmentProgram {
  id: string
  name: Bilingual
  category: TreatmentProgramCategory
  /** Tied back to a Solution slug from services.ts (boiler-water-treatment-chemical, etc.) */
  serviceSlug: string
}

export const treatmentPrograms: TreatmentProgram[] = [
  // Boiler
  {
    id: 'boiler-scale-inhibitor',
    name: { en: 'Polymeric scale & deposit inhibitors', th: 'สารยับยั้งตะกรันและคราบตะกอนพอลิเมอร์' },
    category: 'boiler',
    serviceSlug: 'boiler-water-treatment-chemical',
  },
  {
    id: 'boiler-corrosion-inhibitor',
    name: { en: 'Corrosion inhibitors', th: 'สารยับยั้งการกัดกร่อน' },
    category: 'boiler',
    serviceSlug: 'boiler-water-treatment-chemical',
  },
  {
    id: 'boiler-oxygen-scavenger',
    name: { en: 'Oxygen scavenger', th: 'สารจับออกซิเจน' },
    category: 'boiler',
    serviceSlug: 'boiler-water-treatment-chemical',
  },
  {
    id: 'boiler-condensate',
    name: { en: 'Condensate treatments', th: 'การบำบัดน้ำคอนเดนเสท' },
    category: 'boiler',
    serviceSlug: 'boiler-water-treatment-chemical',
  },
  {
    id: 'boiler-feed',
    name: { en: 'Boiler feed-water treatment', th: 'การบำบัดน้ำป้อนหม้อไอน้ำ' },
    category: 'boiler',
    serviceSlug: 'boiler-water-treatment-chemical',
  },

  // Cooling
  {
    id: 'cooling-antifoulant',
    name: { en: 'Antifoulants', th: 'สารป้องกันการอุดตัน' },
    category: 'cooling',
    serviceSlug: 'cooling-water-treatment-chemical',
  },
  {
    id: 'cooling-scale-inhibitor',
    name: { en: 'Scale inhibitors', th: 'สารยับยั้งตะกรัน' },
    category: 'cooling',
    serviceSlug: 'cooling-water-treatment-chemical',
  },
  {
    id: 'cooling-corrosion-inhibitor',
    name: { en: 'Corrosion inhibitors', th: 'สารยับยั้งการกัดกร่อน' },
    category: 'cooling',
    serviceSlug: 'cooling-water-treatment-chemical',
  },
  {
    id: 'cooling-dispersant',
    name: { en: 'Dispersants', th: 'สารกระจายตัว' },
    category: 'cooling',
    serviceSlug: 'cooling-water-treatment-chemical',
  },
  {
    id: 'cooling-biocide',
    name: { en: 'Microbiological control agents (biocides)', th: 'สารควบคุมจุลินทรีย์ (สารฆ่าเชื้อ)' },
    category: 'cooling',
    serviceSlug: 'cooling-water-treatment-chemical',
  },
  {
    id: 'cooling-closed-loop',
    name: { en: 'Closed-loop treatments', th: 'การบำบัดระบบปิด' },
    category: 'cooling',
    serviceSlug: 'cooling-water-treatment-chemical',
  },

  // RO / Membrane
  {
    id: 'ro-antiscalant',
    name: { en: 'RO scale & fouling control', th: 'ควบคุมตะกรันและการอุดตัน RO' },
    category: 'ro',
    serviceSlug: 'ro-membrane-treatment-chemical',
  },
  {
    id: 'ro-dechlorination',
    name: { en: 'Dechlorination', th: 'การกำจัดคลอรีน' },
    category: 'ro',
    serviceSlug: 'ro-membrane-treatment-chemical',
  },
  {
    id: 'ro-microbiological',
    name: { en: 'Microbiological control for membrane separation', th: 'การควบคุมจุลินทรีย์สำหรับการแยกด้วยเมมเบรน' },
    category: 'ro',
    serviceSlug: 'ro-membrane-treatment-chemical',
  },
  {
    id: 'ro-coag-floc',
    name: { en: 'Coagulation / flocculation for membrane separation', th: 'การรวมตะกอน/ตกตะกอนสำหรับการแยกด้วยเมมเบรน' },
    category: 'ro',
    serviceSlug: 'ro-membrane-treatment-chemical',
  },
  {
    id: 'ro-cleaning',
    name: { en: 'Membrane cleaning', th: 'การทำความสะอาดเมมเบรน' },
    category: 'ro',
    serviceSlug: 'ro-membrane-treatment-chemical',
  },

  // Waste-water
  {
    id: 'ww-flocculant',
    name: { en: 'Flocculants', th: 'สารตกตะกอน' },
    category: 'wastewater',
    serviceSlug: 'waste-water-treatment-chemical',
  },
  {
    id: 'ww-coagulant',
    name: { en: 'Coagulants', th: 'สารรวมตะกอน' },
    category: 'wastewater',
    serviceSlug: 'waste-water-treatment-chemical',
  },
  {
    id: 'ww-activated-carbon',
    name: { en: 'Coagulant activated carbon', th: 'คาร์บอนกัมมันต์รวมตะกอน' },
    category: 'wastewater',
    serviceSlug: 'waste-water-treatment-chemical',
  },
  {
    id: 'ww-antifoam',
    name: { en: 'Antifoams / defamers', th: 'สารลดฟอง' },
    category: 'wastewater',
    serviceSlug: 'waste-water-treatment-chemical',
  },
  {
    id: 'ww-metal-precipitant',
    name: { en: 'Metal precipitants', th: 'สารตกตะกอนโลหะ' },
    category: 'wastewater',
    serviceSlug: 'waste-water-treatment-chemical',
  },
]

// ============ In-house lab capabilities (sales asset, not products) ============
// From `Water Treatment Chemicals…` PDF p.7.

export const labCapabilities: Bilingual[] = [
  { en: 'On-site quality control', th: 'ควบคุมคุณภาพหน้างาน' },
  { en: 'Instant advice', th: 'คำปรึกษาทันที' },
  { en: 'Permanent assistance', th: 'การสนับสนุนถาวร' },
  { en: 'Quality-parameter verification', th: 'การยืนยันพารามิเตอร์คุณภาพ' },
  { en: 'Quantification of anions & cations', th: 'การวัดปริมาณแอนไอออนและแคทไอออน' },
  { en: 'Determination of deposits', th: 'การวิเคราะห์คราบตะกอน' },
  { en: 'Microbiological research', th: 'งานวิจัยจุลินทรีย์' },
  { en: 'Membrane autopsy', th: 'การชันสูตรเมมเบรน' },
  { en: 'Stereo-microscopic research', th: 'งานวิจัยกล้องจุลทรรศน์สเตอริโอ' },
  { en: 'Ion chromatography', th: 'โครมาโทกราฟีไอออน' },
]

export const getIndustrialChemicalById = (id: string): IndustrialChemical | undefined =>
  industrialChemicals.find((c) => c.id === id)

export const getTreatmentProgramsByCategory = (cat: TreatmentProgramCategory): TreatmentProgram[] =>
  treatmentPrograms.filter((p) => p.category === cat)