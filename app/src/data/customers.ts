/**
 * Trust signals and customer references.
 * Sourced from `REFERENCE_JUN 2024.pdf` — a Thai reference list issued by
 * Good Luck marketing in mid-2024. Every entry is a real customer.
 *
 * `vertical` and `products` are bilingual. `featured` marks the 9 marquee
 * customers safe for the homepage trust strip.
 * `public` is preserved from the legacy file; the UI agent can show/hide
 * based on it.
 *
 * Provenance, verified against the PDF:
 *  - `name` and `products` ARE printed on the reference sheet. Its two
 *    columns are "Customer Name" and "Product Supplying", and all 22 rows
 *    match.
 *  - `vertical` is NOT. The sheet carries no industry column; verticals are
 *    inferred from company names (Modern Dyestuff -> textiles & dyeing) so
 *    the Industries page can group them. Treat as editorial, not as a
 *    sourced claim, and correct freely if the business says otherwise.
 */

import type { Bilingual } from './services'

export interface CustomerReference {
  name: string
  vertical: Bilingual
  /** Goods Luck has supplied to this customer */
  products: Bilingual[]
  /** Show on the homepage trust strip */
  featured: boolean
  /** Show on the full customer list (false = internal only) */
  public: boolean
}

export const customers: CustomerReference[] = [
  {
    name: 'Modern Dyestuff',
    vertical: { en: 'Textiles & Dyeing', th: 'สิ่งทอและการย้อม' },
    products: [
      { en: 'Boiler chemicals', th: 'สารเคมีหม้อไอน้ำ' },
      { en: 'Cooling chemicals', th: 'สารเคมีหอทำความเย็น' },
    ],
    featured: false,
    public: true,
  },
  {
    name: 'Roha Dyechem',
    vertical: { en: 'Textiles & Dyeing', th: 'สิ่งทอและการย้อม' },
    products: [
      { en: 'Boiler chemicals', th: 'สารเคมีหม้อไอน้ำ' },
      { en: 'Cooling chemicals', th: 'สารเคมีหอทำความเย็น' },
    ],
    featured: true,
    public: true,
  },
  {
    name: 'Pacific Fish Ltd.',
    vertical: { en: 'Aquaculture', th: 'การเพาะเลี้ยงสัตว์น้ำ' },
    products: [{ en: 'Boiler chemicals', th: 'สารเคมีหม้อไอน้ำ' }],
    featured: true,
    public: true,
  },
  {
    name: 'Thaiperoxide',
    vertical: { en: 'Specialty Chemicals', th: 'สารเคมีพิเศษ' },
    products: [{ en: 'Boiler chemicals', th: 'สารเคมีหม้อไอน้ำ' }],
    featured: true,
    public: true,
  },
  {
    name: 'Nova Printex',
    vertical: { en: 'Print & Pulp', th: 'การพิมพ์และเยื่อกระดาษ' },
    products: [
      { en: 'Boiler chemicals', th: 'สารเคมีหม้อไอน้ำ' },
      { en: 'Waste-water chemicals', th: 'สารเคมีบำบัดน้ำเสีย' },
    ],
    featured: true,
    public: true,
  },
  {
    name: 'Fena Spinning',
    vertical: { en: 'Textiles & Dyeing', th: 'สิ่งทอและการย้อม' },
    products: [{ en: 'Cooling chemicals', th: 'สารเคมีหอทำความเย็น' }],
    featured: false,
    public: true,
  },
  {
    name: 'Eco Blue',
    vertical: { en: 'Industrial', th: 'อุตสาหกรรม' },
    products: [
      { en: 'Boiler chemicals', th: 'สารเคมีหม้อไอน้ำ' },
      { en: 'Cooling chemicals', th: 'สารเคมีหอทำความเย็น' },
    ],
    featured: false,
    public: true,
  },
  {
    name: 'Sun Thai Rubber Group',
    vertical: { en: 'Rubber', th: 'ยาง' },
    products: [
      { en: 'Boiler chemicals', th: 'สารเคมีหม้อไอน้ำ' },
      { en: 'Cooling chemicals', th: 'สารเคมีหอทำความเย็น' },
    ],
    featured: true,
    public: true,
  },
  {
    name: 'Kangwal Spinning',
    vertical: { en: 'Textiles & Dyeing', th: 'สิ่งทอและการย้อม' },
    products: [{ en: 'Cooling chemicals', th: 'สารเคมีหอทำความเย็น' }],
    featured: false,
    public: true,
  },
  {
    name: 'Indo Thai Synthetic',
    vertical: { en: 'Textiles & Dyeing', th: 'สิ่งทอและการย้อม' },
    products: [{ en: 'Cooling chemicals', th: 'สารเคมีหอทำความเย็น' }],
    featured: false,
    public: true,
  },
  {
    name: 'Rajratan',
    vertical: { en: 'Industrial', th: 'อุตสาหกรรม' },
    products: [{ en: 'Cooling chemicals', th: 'สารเคมีหอทำความเย็น' }],
    featured: false,
    public: true,
  },
  {
    name: 'Ivax Paper',
    vertical: { en: 'Paper', th: 'กระดาษ' },
    products: [{ en: 'RO chemicals', th: 'สารเคมี RO' }],
    featured: false,
    public: true,
  },
  {
    name: 'MCG Power Plant',
    vertical: { en: 'Power & Energy', th: 'พลังงานและไฟฟ้า' },
    products: [
      { en: 'RO chemicals', th: 'สารเคมี RO' },
      { en: 'Boiler chemicals', th: 'สารเคมีหม้อไอน้ำ' },
      { en: 'Cooling chemicals', th: 'สารเคมีหอทำความเย็น' },
    ],
    featured: true,
    public: true,
  },
  {
    name: 'PC Palm',
    vertical: { en: 'Palm Oil', th: 'น้ำมันปาล์ม' },
    products: [
      { en: 'RO chemicals', th: 'สารเคมี RO' },
      { en: 'Boiler chemicals', th: 'สารเคมีหม้อไอน้ำ' },
    ],
    featured: true,
    public: true,
  },
  {
    name: 'SRF Industries (Thailand)',
    vertical: { en: 'Industrial', th: 'อุตสาหกรรม' },
    products: [{ en: 'RO chemicals', th: 'สารเคมี RO' }],
    featured: false,
    public: true,
  },
  {
    name: 'Group 79',
    vertical: { en: 'Industrial', th: 'อุตสาหกรรม' },
    products: [{ en: 'RO chemicals', th: 'สารเคมี RO' }],
    featured: false,
    public: true,
  },
  {
    name: 'Watsaduphan',
    vertical: { en: 'Industrial', th: 'อุตสาหกรรม' },
    products: [{ en: 'RO chemicals', th: 'สารเคมี RO' }],
    featured: false,
    public: true,
  },
  {
    name: 'Shera Public Company Limited',
    vertical: { en: 'Construction Materials', th: 'วัสดุก่อสร้าง' },
    products: [{ en: 'Boiler chemicals', th: 'สารเคมีหม้อไอน้ำ' }],
    featured: true,
    public: true,
  },
  {
    name: 'Meka Wood',
    vertical: { en: 'Wood Products', th: 'ผลิตภัณฑ์ไม้' },
    products: [
      { en: 'Boiler chemicals', th: 'สารเคมีหม้อไอน้ำ' },
      { en: 'Cooling chemicals', th: 'สารเคมีหอทำความเย็น' },
    ],
    featured: false,
    public: true,
  },
  {
    name: 'Femina Lace Dye Works',
    vertical: { en: 'Textiles & Dyeing', th: 'สิ่งทอและการย้อม' },
    products: [{ en: 'Boiler chemicals', th: 'สารเคมีหม้อไอน้ำ' }],
    featured: false,
    public: true,
  },
  {
    name: 'PJT Technology',
    vertical: { en: 'Industrial', th: 'อุตสาหกรรม' },
    products: [
      { en: 'RO chemicals', th: 'สารเคมี RO' },
      { en: 'Cooling chemicals', th: 'สารเคมีหอทำความเย็น' },
    ],
    featured: false,
    public: true,
  },
  {
    name: 'Chang Raek Biopower',
    vertical: { en: 'Power & Energy', th: 'พลังงานและไฟฟ้า' },
    products: [
      { en: 'Clarifier chemicals', th: 'สารเคมีถังตกตะกอน' },
      { en: 'RO chemicals', th: 'สารเคมี RO' },
      { en: 'Boiler chemicals', th: 'สารเคมีหม้อไอน้ำ' },
      { en: 'Cooling chemicals', th: 'สารเคมีหอทำความเย็น' },
    ],
    featured: true,
    public: true,
  },
]

export const verticals: Bilingual[] = Array.from(
  new Map(customers.map((c) => [c.vertical.en, c.vertical])).values(),
)

export const featuredCustomers = customers.filter((c) => c.featured)

export const publicCustomers = customers.filter((c) => c.public)