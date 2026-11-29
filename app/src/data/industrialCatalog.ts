/**
 * The real industrial chemicals catalogue — 119 products.
 *
 * Transcribed from the company's own four scanned catalogue pages
 * (images/services/01.jpeg, 2.jpeg, 3.jpeg, 4.jpeg) and cross-checked by two
 * independent passes. This replaces a 15-entry stub in which every `source`
 * field read 'TBD'.
 *
 * What is NOT here, because the source does not contain it:
 *   - CAS registry numbers. The scanned table has no CAS column, so every
 *     entry leaves it undefined rather than carrying a guessed number.
 *   - Categories. The source has no category column either. `category` below
 *     is INFERRED from the product name so the catalogue can be filtered; it
 *     is a navigation aid, not source data.
 *
 * Source spellings are preserved exactly as printed, including apparent
 * typos, which are flagged with `suspectedTypo` for the client to confirm
 * rather than silently corrected: "Ascobic Acid", "Linear Alkybenzene
 * Sulfonate", "Sorbital", "Vassaline", "Ammonium. Chloride".
 */

import type { Bilingual } from './services'
import type { IndustrialChemicalCategory } from './industrialChemicals'

export interface CatalogProduct {
  id: string
  /** Printed index in the source catalogue, 1-119. */
  n: number
  name: Bilingual
  category: IndustrialChemicalCategory
  /** Grade, form or principal as printed (e.g. "Nouryon (Akzo)", "Flake"). */
  grade?: string
  /** Country of origin as printed. */
  origin?: Bilingual
  /** Pack weight. "Tank" where the source states bulk supply. */
  packing?: string
  /** Bag / Drum / Box / Tank. */
  container?: string
  /** Source spelling looks like a typo; confirm before correcting. */
  suspectedTypo?: boolean
}

export const catalogProducts: CatalogProduct[] = [
  { id: 'acetic-acid-1', n: 1, name: { en: 'Acetic Acid', th: 'อาซีติค เอซิด' }, category: 'acid', origin: { en: 'USA', th: 'สหรัฐอเมริกา' }, packing: '30 kg', container: 'Drum' },
  { id: 'aluminium-fluoride-2', n: 2, name: { en: 'Aluminium Fluoride', th: 'อลูมิเนี่ยมฟลูออไรด์ จีน' }, category: 'fluoride', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'aluminium-sulphate-3', n: 3, name: { en: 'Aluminium Sulphate', th: 'สารส้มขุ่นเม็ด' }, category: 'coagulant', origin: { en: 'Thailand', th: 'ไทย' }, packing: '25 kg', container: 'Bag' },
  { id: 'ammonium-bifluoride-4', n: 4, name: { en: 'Ammonium Bifluoride', th: 'แอมโมเนียมไบฟลูออไรด์ จีน' }, category: 'fluoride', grade: 'Crystal', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'ammonium-bifluoride-5', n: 5, name: { en: 'Ammonium Bifluoride', th: 'แอมโมเนียมไบฟลูออไรด์ เยอรมัน' }, category: 'fluoride', grade: 'Solvay, Flake', origin: { en: 'Germany', th: 'เยอรมนี' }, packing: '20 kg', container: 'Bag' },
  { id: 'ammonium-hydroxide-6', n: 6, name: { en: 'Ammonium Hydroxide', th: 'แอมโมเนียน้ำ' }, category: 'alkali', origin: { en: 'Thailand', th: 'ไทย' }, packing: '22 kg', container: 'Drum' },
  { id: 'ammonium-sulphate-7', n: 7, name: { en: 'Ammonium Sulphate', th: 'แอมโมเนี่ยมซัลเฟต' }, category: 'salt', origin: { en: 'Thailand', th: 'ไทย' }, packing: '50 kg', container: 'Bag' },
  { id: 'ammonium-chloride-8', n: 8, name: { en: 'Ammonium. Chloride', th: 'แอมโมเนียมคลอไรด์' }, category: 'salt', grade: 'Tianjin', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag', suspectedTypo: true },
  { id: 'ascobic-acid-vitamin-c-9', n: 9, name: { en: 'Ascobic Acid (Vitamin C)', th: 'แอสคอบิต แอซิด' }, category: 'acid', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Box', suspectedTypo: true },
  { id: 'barium-carbonate-10', n: 10, name: { en: 'Barium Carbonate', th: 'แบเรี่ยมคาร์บอเนต' }, category: 'alkali', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'barium-stearate-11', n: 11, name: { en: 'Barium Stearate', th: 'แบเรียมสเตียเรท' }, category: 'salt', origin: { en: 'China', th: 'จีน' }, packing: '15 kg', container: 'Bag' },
  { id: 'bentonite-calcium-12', n: 12, name: { en: 'Bentonite (Calcium)', th: 'เบนโทไนท์' }, category: 'specialty', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'bonderlube-13', n: 13, name: { en: 'Bonderlube', th: 'บอนเดอร์ลูบ' }, category: 'specialty', grade: 'Henkel', origin: { en: 'Thailand', th: 'ไทย' }, packing: '25 kg', container: 'Bag' },
  { id: 'borax-decahydrate-14', n: 14, name: { en: 'Borax Decahydrate', th: 'บอแรกซ์ 10 น้ำ' }, category: 'specialty', grade: 'US Borax', origin: { en: 'USA', th: 'สหรัฐอเมริกา' }, packing: '25 kg', container: 'Bag' },
  { id: 'borax-pentahydrate-15', n: 15, name: { en: 'Borax Pentahydrate', th: 'บอแรกซ์ 5 น้ำ' }, category: 'specialty', grade: 'US Borax', origin: { en: 'USA', th: 'สหรัฐอเมริกา' }, packing: '25 kg', container: 'Bag' },
  { id: 'boric-acid-optibor-tg-16', n: 16, name: { en: 'Boric Acid Optibor TG', th: 'บอริค เอซิด' }, category: 'acid', grade: 'Granular', origin: { en: 'USA', th: 'สหรัฐอเมริกา' }, packing: '25 kg', container: 'Bag' },
  { id: 'calcium-carbonate-light-17', n: 17, name: { en: 'Calcium Carbonate (light)', th: 'แคลเซี่ยมคาร์บอเนต - เบา' }, category: 'salt', origin: { en: 'Thailand', th: 'ไทย' }, packing: '25 kg', container: 'Bag' },
  { id: 'calcium-lignosulphonate-18', n: 18, name: { en: 'Calcium Lignosulphonate', th: 'แคลเซี่ยมลิกโนซัลโฟเนต' }, category: 'flocculant', grade: 'Lignotech', origin: { en: 'South Africa', th: 'แอฟริกาใต้' }, packing: '25 kg', container: 'Bag' },
  { id: 'calcium-oxide-19', n: 19, name: { en: 'Calcium Oxide', th: 'แคลเซี่ยมอ๊อกไซด์' }, category: 'oxide', grade: 'ปูนร้อน', origin: { en: 'Thailand', th: 'ไทย' }, packing: '25 kg', container: 'Bag' },
  { id: 'carboxymethylcellulose-20', n: 20, name: { en: 'CarboxyMethylCellulose', th: 'ซี.เอ็ม.ซี' }, category: 'specialty', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'china-clay-21', n: 21, name: { en: 'China Clay', th: 'ไชน่าเคลย์' }, category: 'specialty', grade: 'PS-100', origin: { en: 'Thailand', th: 'ไทย' }, packing: '25 kg', container: 'Bag' },
  { id: 'chromic-acid-22', n: 22, name: { en: 'Chromic Acid', th: 'โครมิค เอซิด' }, category: 'acid', origin: { en: 'Germany', th: 'เยอรมนี' }, packing: '50 kg', container: 'Drum' },
  { id: 'citric-acid-anhydrous-23', n: 23, name: { en: 'Citric Acid Anhydrous', th: 'ซิติค เอซิด แอนไฮดรัส ไทย' }, category: 'acid', origin: { en: 'Thailand', th: 'ไทย' }, packing: '25 kg', container: 'Bag' },
  { id: 'citric-acid-monohydrate-24', n: 24, name: { en: 'Citric Acid Monohydrate', th: 'ซิติค เอซิด โมโนไฮเดรท จีน' }, category: 'acid', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'citric-acid-monohydrate-25', n: 25, name: { en: 'Citric Acid Monohydrate', th: 'ซิติค เอซิด โมโนไฮเดรท ไทย' }, category: 'acid', origin: { en: 'Thailand', th: 'ไทย' }, packing: '25 kg', container: 'Bag' },
  { id: 'copper-sulphate-pentahydrate-26', n: 26, name: { en: 'Copper Sulphate Pentahydrate', th: 'คอปเปอร์ซัลเฟต' }, category: 'salt', origin: { en: 'Taiwan', th: 'ไต้หวัน' }, packing: '25 kg', container: 'Bag' },
  { id: 'diammonium-phosphate-27', n: 27, name: { en: 'Diammonium Phosphate', th: 'ไดแอมโมเนี่ยมฟอสเฟต' }, category: 'salt', grade: 'DAP', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'dissolvine-d-40-28', n: 28, name: { en: 'Dissolvine D-40', th: 'ดีสโซวิน ดี-40' }, category: 'specialty', grade: 'Nouryon (Akzo)', origin: { en: 'China', th: 'จีน' }, packing: '250 kg', container: 'Drum' },
  { id: 'dissolvine-gl-47-s-29', n: 29, name: { en: 'Dissolvine GL-47-S', th: 'ดีสโซวิน จีแอล-47-เอส' }, category: 'specialty', grade: 'Nouryon (Akzo)', origin: { en: 'China', th: 'จีน' }, packing: '250 kg', container: 'Drum' },
  { id: 'dissolvine-na-edta-4na-30', n: 30, name: { en: 'Dissolvine NA (EDTA 4NA)', th: 'ดีสโซวิน เอ็นเอ' }, category: 'specialty', grade: 'Nouryon (Akzo)', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'dissolvine-na2-edta-2na-31', n: 31, name: { en: 'Dissolvine NA2 (EDTA 2NA)', th: 'ดีสโซวิน เอ็นเอ2' }, category: 'specialty', grade: 'Nouryon (Akzo)', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'dissolvine-na-e-32', n: 32, name: { en: 'Dissolvine NA-E', th: 'ดีสโซวิน เอ็นเอ-อี' }, category: 'specialty', grade: 'Nouryon (Akzo)', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'dissolvine-na-x-33', n: 33, name: { en: 'Dissolvine NA-X', th: 'ดีสโซวิน เอ็นเอ-เอ็กซ์' }, category: 'specialty', grade: 'Nouryon (Akzo)', origin: { en: 'Netherlands', th: 'เนเธอร์แลนด์' }, packing: '25 kg', container: 'Bag' },
  { id: 'dissolvine-z-edta-acid-34', n: 34, name: { en: 'Dissolvine Z (EDTA Acid)', th: 'ดีสโซวิน แซด' }, category: 'acid', grade: 'Nouryon (Akzo)', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'ferric-chloride-35', n: 35, name: { en: 'Ferric Chloride', th: 'เฟอร์ริคคลอไรด์ 98%' }, category: 'coagulant', grade: '98% Solid', origin: { en: 'Japan', th: 'ญี่ปุ่น' }, packing: '40 kg', container: 'Box' },
  { id: 'ferrous-sulphate-36', n: 36, name: { en: 'Ferrous Sulphate', th: 'เฟอร์รัสซัลเฟต' }, category: 'coagulant', origin: { en: 'Thailand', th: 'ไทย' }, packing: '25 kg', container: 'Bag' },
  { id: 'formalin-40-37', n: 37, name: { en: 'Formalin 40%', th: 'ฟอร์มาลีน' }, category: 'biocide', origin: { en: 'Thailand', th: 'ไทย' }, packing: '20 kg', container: 'Drum' },
  { id: 'gluconic-acid-50-38', n: 38, name: { en: 'Gluconic Acid 50%', th: 'กลูโคนิค เอซิด' }, category: 'acid', grade: 'Roquette', origin: { en: 'Italy', th: 'อิตาลี' }, packing: '265 kg', container: 'Drum' },
  { id: 'graphite-39', n: 39, name: { en: 'Graphite', th: 'กราไฟท์-285' }, category: 'specialty', origin: { en: 'China', th: 'จีน' }, packing: '20 kg', container: 'Bag' },
  { id: 'hydrated-lime-40', n: 40, name: { en: 'Hydrated Lime', th: 'ไฮเดรทไลม์' }, category: 'alkali', grade: 'ปูนขาว ปูนเย็น', origin: { en: 'Thailand', th: 'ไทย' }, packing: '25 kg', container: 'Bag' },
  { id: 'kenite-700-41', n: 41, name: { en: 'Kenite # 700', th: 'คีไนท์ #700 (อเมริกา)' }, category: 'specialty', grade: 'Imerys', origin: { en: 'USA', th: 'สหรัฐอเมริกา' }, packing: '20 kg', container: 'Bag' },
  { id: 'kenite-700-42', n: 42, name: { en: 'Kenite # 700', th: 'คีไนท์ #700 (เม็กซิโก)' }, category: 'specialty', grade: 'Imerys', origin: { en: 'Mexico', th: 'เม็กซิโก' }, packing: '20 kg', container: 'Bag' },
  { id: 'linear-alkybenzene-sulfonate-43', n: 43, name: { en: 'Linear Alkybenzene Sulfonate', th: 'แอล.เอ.เอส.' }, category: 'specialty', grade: 'Solvay', origin: { en: 'Indonesia', th: 'อินโดนีเซีย' }, packing: '210 kg', container: 'Drum', suspectedTypo: true },
  { id: 'lithium-chloride-44', n: 44, name: { en: 'Lithium Chloride', th: 'ลิเที่ยมคลอไรด์' }, category: 'salt', origin: { en: 'Japan', th: 'ญี่ปุ่น' }, packing: '25 kg', container: 'Box' },
  { id: 'magnesium-chloride-45', n: 45, name: { en: 'Magnesium Chloride', th: 'แมกนี่เซี่ยมคลอไรด์' }, category: 'salt', grade: 'Dead Sea', origin: { en: 'Israel', th: 'อิสราเอล' }, packing: '25 kg', container: 'Bag' },
  { id: 'magnesium-oxide-46', n: 46, name: { en: 'Magnesium Oxide', th: 'แมกนี่เซี่ยมอ๊อกไซด์' }, category: 'oxide', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'magnesium-sulphate-47', n: 47, name: { en: 'Magnesium Sulphate', th: 'แมกนี่เซี่ยมซัลเฟต' }, category: 'salt', grade: 'Heptahydrate', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'mica-48', n: 48, name: { en: 'Mica', th: 'ไมก้า' }, category: 'specialty', origin: { en: 'Malaysia', th: 'มาเลเซีย' }, packing: '25 kg', container: 'Bag' },
  { id: 'oleic-acid-49', n: 49, name: { en: 'Oleic Acid', th: 'โอเลอิค เอซิด' }, category: 'acid', grade: 'Green Oleo', origin: { en: 'Italy', th: 'อิตาลี' }, packing: '180 kg', container: 'Drum' },
  { id: 'oxalic-acid-50', n: 50, name: { en: 'Oxalic Acid', th: 'อ๊อกซาลิค เอซิด' }, category: 'acid', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'phosphoric-acid-85-51', n: 51, name: { en: 'Phosphoric Acid 85%', th: 'ฟอสฟอริค เอซิด 85%' }, category: 'acid', origin: { en: 'China', th: 'จีน' }, packing: '35 kg', container: 'Drum' },
  { id: 'potassium-aluminium-fluoride-52', n: 52, name: { en: 'Potassium Aluminium Fluoride', th: 'โปตัสเซี่ยมอลูมิเนี่ยมฟลูออไรด์' }, category: 'fluoride', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'potassium-carbonate-53', n: 53, name: { en: 'Potassium Carbonate', th: 'โปตัสเซี่ยมคาร์บอเนต' }, category: 'alkali', grade: 'UNID', origin: { en: 'Korea', th: 'เกาหลี' }, packing: '25 kg', container: 'Bag' },
  { id: 'potassium-chloride-pure-54', n: 54, name: { en: 'Potassium Chloride Pure', th: 'โปตัสเซี่ยมคลอไรด์ (เพียว)' }, category: 'salt', grade: 'Dead Sea', origin: { en: 'Israel', th: 'อิสราเอล' }, packing: '25 kg', container: 'Bag' },
  { id: 'potassium-chloride-technical-55', n: 55, name: { en: 'Potassium Chloride Technical', th: 'โปตัสเซี่ยมคลอไรด์ (เทคนิเคิล)' }, category: 'salt', grade: 'Dead Sea', origin: { en: 'Israel', th: 'อิสราเอล' }, packing: '25 kg', container: 'Bag' },
  { id: 'potassium-feldspar-56', n: 56, name: { en: 'Potassium Feldspar', th: 'โปตัสเซี่ยมเฟลสปาร์' }, category: 'specialty', origin: { en: 'Thailand', th: 'ไทย' }, packing: '25 kg', container: 'Bag' },
  { id: 'potassium-hydroxide-95-5-57', n: 57, name: { en: 'Potassium Hydroxide 95.5%', th: 'โปตัสเซี่ยมไฮดร๊อกไซด์' }, category: 'alkali', grade: 'Nippon Soda', origin: { en: 'Japan', th: 'ญี่ปุ่น' }, packing: '25 kg', container: 'Bag' },
  { id: 'potassium-nitrate-58', n: 58, name: { en: 'Potassium Nitrate', th: 'โปตัสเซี่ยมไนเตรท' }, category: 'salt', grade: 'SQM', origin: { en: 'Chile', th: 'ชิลี' }, packing: '25 kg', container: 'Bag' },
  { id: 'potassium-permanganate-59', n: 59, name: { en: 'Potassium Permanganate', th: 'โปตัสเซี่ยมเปอร์แมงกาเนต' }, category: 'biocide', grade: 'ด่างทับทิม', origin: { en: 'China', th: 'จีน' }, packing: '50 kg', container: 'Drum' },
  { id: 'potassium-silicate-39-be-60', n: 60, name: { en: 'Potassium Silicate 39 Be', th: 'โปตัสเซี่ยมซิลิเกต 39 โบเม่' }, category: 'salt', origin: { en: 'Germany', th: 'เยอรมนี' }, packing: '290 kg', container: 'Drum' },
  { id: 'potassium-silicate-40-be-61', n: 61, name: { en: 'Potassium Silicate 40 Be', th: 'โปตัสเซี่ยมซิลิเกต 40 โบเม่' }, category: 'salt', origin: { en: 'Thailand', th: 'ไทย' }, packing: '280 kg', container: 'Drum' },
  { id: 'potassium-silicofluoride-62', n: 62, name: { en: 'Potassium Silicofluoride', th: 'โปตัสเซี่ยมซิลิโคฟลูออไรด์' }, category: 'fluoride', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'quartz-63', n: 63, name: { en: 'Quartz', th: 'ควอทซ์' }, category: 'specialty', origin: { en: 'China', th: 'จีน' }, packing: '50 kg', container: 'Bag' },
  { id: 'soap-flake-64', n: 64, name: { en: 'Soap Flake', th: 'สบู่เกล็ด' }, category: 'specialty', origin: { en: 'Thailand', th: 'ไทย' }, packing: '25 kg', container: 'Bag' },
  { id: 'sod-hypochlorite-65', n: 65, name: { en: 'Sod.Hypochlorite', th: 'คลอรีน 10%' }, category: 'biocide', origin: { en: 'Thailand', th: 'ไทย' }, packing: '25 kg', container: 'Bag' },
  { id: 'soda-carbonate-dense-66', n: 66, name: { en: 'Soda Carbonate Dense', th: 'โซดาแอช หนัก' }, category: 'alkali', grade: 'Tianjin', origin: { en: 'China', th: 'จีน' }, packing: '50 kg', container: 'Bag' },
  { id: 'soda-carbonate-light-67', n: 67, name: { en: 'Soda Carbonate Light', th: 'โซดาแอช เบา' }, category: 'alkali', grade: 'Tianjin', origin: { en: 'China', th: 'จีน' }, packing: '40 kg', container: 'Bag' },
  { id: 'sodium-aluminium-fluoride-68', n: 68, name: { en: 'Sodium Aluminium Fluoride', th: 'โซเดี่ยมอลูมิเนี่ยมฟลูออไรด์' }, category: 'fluoride', grade: 'Cryolite', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'sodium-bicarbonate-69', n: 69, name: { en: 'Sodium Bicarbonate', th: 'โซเดี่ยมไบคาร์บอเนต' }, category: 'alkali', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'sodium-bifluoride-70', n: 70, name: { en: 'Sodium Bifluoride', th: 'โซเดี่ยมไบฟลูออไรด์' }, category: 'fluoride', grade: 'Onoda', origin: { en: 'Japan', th: 'ญี่ปุ่น' }, packing: '25 kg', container: 'Bag' },
  { id: 'sodium-bisulphate-71', n: 71, name: { en: 'Sodium Bisulphate', th: 'โซเดี่ยมไบซัลเฟต' }, category: 'salt', grade: 'Grillo', origin: { en: 'Germany', th: 'เยอรมนี' }, packing: '25 kg', container: 'Bag' },
  { id: 'sodium-chlorate-72', n: 72, name: { en: 'Sodium Chlorate', th: 'โซเดี่ยมคลอเรท (ฟินแลนด์)' }, category: 'salt', origin: { en: 'Finland', th: 'ฟินแลนด์' }, packing: '25 kg', container: 'Bag' },
  { id: 'sodium-chlorate-73', n: 73, name: { en: 'Sodium Chlorate', th: 'โซเดี่ยมคลอเรท (จีน)' }, category: 'salt', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'sodium-chloride-74', n: 74, name: { en: 'Sodium Chloride เกลือแห้ง', th: 'โซเดี่ยมคลอไรด์ 99.9%' }, category: 'salt', grade: 'TRS', origin: { en: 'Thailand', th: 'ไทย' }, packing: '50 kg', container: 'Bag' },
  { id: 'sodium-chloride-75', n: 75, name: { en: 'Sodium Chloride เกลือชื้น', th: 'โซเดี่ยมคลอไรด์ 97.5%' }, category: 'salt', grade: 'TRS', origin: { en: 'Thailand', th: 'ไทย' }, packing: '50 kg', container: 'Bag' },
  { id: 'sodium-citrate-76', n: 76, name: { en: 'Sodium Citrate', th: 'โซเดี่ยมซิเตรท' }, category: 'salt', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'sodium-dichloro-iso-cyanurate-77', n: 77, name: { en: 'Sodium Dichloro Iso Cyanurate', th: 'คลอรีน 60% พิเศษ' }, category: 'biocide', grade: 'Shikoku', origin: { en: 'Japan', th: 'ญี่ปุ่น' }, packing: '50 kg', container: 'Drum' },
  { id: 'sodium-fluoride-78', n: 78, name: { en: 'Sodium Fluoride', th: 'โซเดี่ยมฟลูออไรด์' }, category: 'fluoride', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'sodium-gluconate-79', n: 79, name: { en: 'Sodium Gluconate', th: 'โซเดี่ยมกลูโคเนต จีน' }, category: 'salt', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'sodium-hexametaphosphate-80', n: 80, name: { en: 'Sodium Hexametaphosphate', th: 'โซเดี่ยมเฮซาเมตตาฟอสเฟต (จีน)' }, category: 'salt', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'sodium-hexametaphosphate-81', n: 81, name: { en: 'Sodium Hexametaphosphate', th: 'โซเดี่ยมเฮซาเมตตาฟอสเฟต (ไทย)' }, category: 'salt', grade: 'Aditya Birla', origin: { en: 'Thailand', th: 'ไทย' }, packing: '25 kg', container: 'Bag' },
  { id: 'sodium-hydroxide-82', n: 82, name: { en: 'Sodium Hydroxide', th: 'โซดาไฟ' }, category: 'alkali', grade: 'Pearl, Flake', origin: { en: 'Various', th: 'หลายประเทศ' }, packing: '25 kg', container: 'Bag' },
  { id: 'sodium-lignosulphonate-83', n: 83, name: { en: 'Sodium Lignosulphonate', th: 'โซเดี่ยมลิกโนซัลโฟเนต' }, category: 'flocculant', grade: 'Lignotech', origin: { en: 'South Africa', th: 'แอฟริกาใต้' }, packing: '10 kg', container: 'Bag' },
  { id: 'sodium-metabisulphite-84', n: 84, name: { en: 'Sodium Metabisulphite', th: 'โซเดี่ยมเมตตาไบซัลไฟต์ (ไทย)' }, category: 'salt', origin: { en: 'Thailand', th: 'ไทย' }, packing: '25 kg', container: 'Bag' },
  { id: 'sodium-metabisulphite-85', n: 85, name: { en: 'Sodium Metabisulphite', th: 'โซเดี่ยมเมตตาไบซัลไฟต์ (จีน)' }, category: 'salt', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'sodium-metabisulphite-86', n: 86, name: { en: 'Sodium Metabisulphite', th: 'โซเดี่ยมเมตตาไบซัลไฟต์ (เยอรมัน)' }, category: 'salt', grade: 'BASF', origin: { en: 'Germany', th: 'เยอรมนี' }, packing: '25 kg', container: 'Bag' },
  { id: 'sodium-metasilicate-anhydrous-87', n: 87, name: { en: 'Sodium Metasilicate Anhydrous', th: 'โซเดี่ยมเมตตาซิลิเกต แอนไฮดรัส' }, category: 'salt', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'sodium-metasilicate-pentahydrate-88', n: 88, name: { en: 'Sodium Metasilicate Pentahydrate', th: 'โซเดี่ยมเมตตาซิลิเกต เพนต้า จีน' }, category: 'salt', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'sodium-metasilicate-pentahydrate-89', n: 89, name: { en: 'Sodium Metasilicate Pentahydrate', th: 'โซเดี่ยมเมตตาซิลิเกต เพนต้า PQ' }, category: 'salt', grade: 'PQ Holland', origin: { en: 'Netherlands', th: 'เนเธอร์แลนด์' }, packing: '25 kg', container: 'Bag' },
  { id: 'sodium-nitrate-90', n: 90, name: { en: 'Sodium Nitrate', th: 'โซเดี่ยมไนเตรท ชิลี' }, category: 'salt', grade: 'SQM', origin: { en: 'Chile', th: 'ชิลี' }, packing: '25 kg', container: 'Bag' },
  { id: 'sodium-nitrate-91', n: 91, name: { en: 'Sodium Nitrate', th: 'โซเดี่ยมไนเตรท จีน' }, category: 'salt', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'sodium-nitrite-92', n: 92, name: { en: 'Sodium Nitrite', th: 'โซเดี่ยมไนไตร๊ท' }, category: 'salt', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'sodium-percarbonate-93', n: 93, name: { en: 'Sodium Percarbonate', th: 'โซเดี่ยมเปอร์คาร์บอเนต (เกาหลี)' }, category: 'salt', grade: 'OCI, Coated', origin: { en: 'Korea', th: 'เกาหลี' }, packing: '25 kg', container: 'Bag' },
  { id: 'sodium-percarbonate-94', n: 94, name: { en: 'Sodium Percarbonate', th: 'โซเดี่ยมเปอร์คาร์บอเนต (จีน)' }, category: 'salt', grade: 'Uncoated', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'sodium-potassium-silicate-95', n: 95, name: { en: 'Sodium Potassium Silicate', th: 'โซเดี่ยมโปตัสเซี่ยมซิลิเกต' }, category: 'salt', origin: { en: 'Thailand', th: 'ไทย' }, packing: 'Bulk / tank', container: 'Tank' },
  { id: 'sodium-silicate-96', n: 96, name: { en: 'Sodium Silicate', th: 'โซเดี่ยมซิลิเกต' }, category: 'salt', origin: { en: 'Thailand', th: 'ไทย' }, packing: '25 kg', container: 'Drum' },
  { id: 'sodium-silicofluoride-97', n: 97, name: { en: 'Sodium Silicofluoride', th: 'โซเดี่ยมซิลิโคฟลูออไรด์ (ญี่ปุ่น)' }, category: 'fluoride', origin: { en: 'Japan', th: 'ญี่ปุ่น' }, packing: '25 kg', container: 'Bag' },
  { id: 'sodium-silicofluoride-98', n: 98, name: { en: 'Sodium Silicofluoride', th: 'โซเดี่ยมซิลิโคฟลูออไรด์ (จีนพิเศษ)' }, category: 'fluoride', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'sodium-silicofluoride-99', n: 99, name: { en: 'Sodium Silicofluoride', th: 'โซเดี่ยมซิลิโคฟลูออไรด์ (ไต้หวัน)' }, category: 'fluoride', origin: { en: 'Taiwan', th: 'ไต้หวัน' }, packing: '25 kg', container: 'Bag' },
  { id: 'sodium-sulphate-anhydrous-100', n: 100, name: { en: 'Sodium Sulphate Anhydrous', th: 'โซเดี่ยมซัลเฟต' }, category: 'salt', origin: { en: 'China', th: 'จีน' }, packing: '50 kg', container: 'Bag' },
  { id: 'sodium-sulphite-101', n: 101, name: { en: 'Sodium Sulphite', th: 'โซเดี่ยมซัลไฟต์' }, category: 'salt', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'sodium-sulphite-102', n: 102, name: { en: 'Sodium Sulphite', th: 'โซเดี่ยมซัลไฟต์' }, category: 'salt', origin: { en: 'Thailand', th: 'ไทย' }, packing: '25 kg', container: 'Bag' },
  { id: 'sodium-thiosulphate-103', n: 103, name: { en: 'Sodium Thiosulphate', th: 'โซเดี่ยมไทโอซัลเฟต' }, category: 'salt', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'sodium-tripolyphosphate-104', n: 104, name: { en: 'Sodium Tripolyphosphate', th: 'โซเดี่ยมไทร์โปลี่ฟอสเฟต' }, category: 'salt', grade: 'STPP', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'sorbital-105', n: 105, name: { en: 'Sorbital', th: 'ซอร์บิทอล' }, category: 'specialty', container: 'Drum', suspectedTypo: true },
  { id: 'stearic-acid-palmax-106', n: 106, name: { en: 'Stearic Acid Palmax', th: 'สเตียริค เอซิด' }, category: 'acid', grade: 'IOI Acidchem', origin: { en: 'Malaysia', th: 'มาเลเซีย' }, packing: '25 kg', container: 'Bag' },
  { id: 'sulfamic-acid-107', n: 107, name: { en: 'Sulfamic Acid', th: 'ซัลฟามิค เอซิด' }, category: 'acid', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'sulfur-powder-108', n: 108, name: { en: 'Sulfur Powder', th: 'กำมะถันผง' }, category: 'specialty', origin: { en: 'Thailand', th: 'ไทย' }, packing: '25 kg', container: 'Bag' },
  { id: 'talcum-109', n: 109, name: { en: 'Talcum', th: 'เทาคั้ม' }, category: 'specialty', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'tetrasodium-pyrophosphate-110', n: 110, name: { en: 'TetraSodium Pyrophosphate', th: 'เต็ตตะโซเดี่ยมไพโรฟอสเฟต' }, category: 'salt', grade: 'TSPP', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'thiourea-111', n: 111, name: { en: 'Thiourea', th: 'ไทโอยูเรีย' }, category: 'specialty', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'titanium-dioxide-112', n: 112, name: { en: 'Titanium Dioxide', th: 'ติตาเนี่ยมไดอ๊อกไซด์' }, category: 'oxide', grade: 'Anatase B101', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'tri-sodium-phosphate-113', n: 113, name: { en: 'Tri Sodium Phosphate', th: 'ไทร์โซเดี่ยมฟอสเฟต' }, category: 'salt', grade: 'TSP', origin: { en: 'China', th: 'จีน' }, packing: '25 kg', container: 'Bag' },
  { id: 'vassaline-114', n: 114, name: { en: 'Vassaline', th: 'วาสลีน' }, category: 'specialty', container: 'Drum', suspectedTypo: true },
  { id: 'wire-lubricant-powder-115', n: 115, name: { en: 'Wire Lubricant Powder', th: 'แป้งดึงลวด' }, category: 'specialty', origin: { en: 'Thailand', th: 'ไทย' }, packing: '25 kg', container: 'Bag' },
  { id: 'zinc-carbonate-116', n: 116, name: { en: 'Zinc Carbonate', th: 'ซิงค์คาร์บอเนต' }, category: 'salt', origin: { en: 'Thailand', th: 'ไทย' }, packing: '25 kg', container: 'Bag' },
  { id: 'zinc-chloride-117', n: 117, name: { en: 'Zinc Chloride', th: 'ซิงค์คลอไรด์ 98%' }, category: 'salt', grade: '98%', origin: { en: 'Taiwan', th: 'ไต้หวัน' }, packing: '25 kg', container: 'Box' },
  { id: 'zinc-oxide-118', n: 118, name: { en: 'Zinc Oxide', th: 'ซิงค์อ๊อกไซด์' }, category: 'oxide', origin: { en: 'Thailand', th: 'ไทย' }, packing: '25 kg', container: 'Bag' },
  { id: 'zinc-sulphate-119', n: 119, name: { en: 'Zinc Sulphate', th: 'ซิงค์ซัลเฟต' }, category: 'salt', origin: { en: 'Thailand', th: 'ไทย' }, packing: '25 kg', container: 'Bag' },
]

export const catalogCount = catalogProducts.length
