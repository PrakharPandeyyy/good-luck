# Good Luck WIC — Data Research & Content Inventory

**For:** React SPA modernization of goodluck-wic.com
**Sources:** 27 legacy `.php` files, 3 marketing PDFs (`Industrial Chemicals`, `Water Treatment Chemicals`, `REFERENCE_JUN 2024`), 19 WhatsApp photos, 100+ asset images, 4 existing TS data files.

> **Critical finding:** the entire site is built on a "CargoHub" freight-logistics template that was never rewritten. Almost every user-facing page contains cargo-template placeholder text ("Mariana Donowan CFD Engineer", "PROVIDING FIRST CLASS FREIGHT SERVICES", "Vena Georgeyo Chairman"). The drop-in TS files (Task 7) are written directly to `app/src/data/services.ts`, `industrialChemicals.ts`, and `customers.ts`; this report summarizes the data + content gaps.

---

## Task 1 — Master service catalog (26 services)

Categories: **chemicals** (5), **plants** (8), **filtration** (4), **diffusers** (3), **separation** (4), **sludge** (7 — including crude-oil tank). All entries are bilingual (EN + TH) with `slug`, `legacyPath`, `title`, `tagline`, `description`, `benefits[]`, `applications[]`, `specs[]`, `icon`, `hero`. The full TypeScript source is in `services.ts`.

### 1.1 — Chemicals (5)

| slug | title (en) | legacy path | key spec / source |
|------|-----------|-------------|-------------------|
| `boiler-water-treatment-chemical` | Boiler Water Treatment | `boiler-water-treatment-chemical.php` | Polymeric scale inhibitors, oxygen scavenger, condensate treatments; NSF/Organic options (PDF p.3) |
| `cooling-water-treatment-chemical` | Cooling Water Treatment | `cooling-water-treatment-chemical.php` | Antifoulants, biocides, dispersants, closed-loop; controls Legionella (PDF p.4) |
| `ro-membrane-treatment-chemical` | RO / Membrane Treatment | `reverse-osmers-water-treatment-chemical.php` | Scale/fouling control, dechlorination, membrane cleaning; NSF; Bangkok-lab autopsy (PDF p.5) |
| `waste-water-treatment-chemical` | Waste-water Treatment | `waste-water-treatment-chemical.php` | Flocculants, coagulants, antifoams, metal precipitants; jar-test blends (PDF p.6) |
| `ion-exchange-resin` | Ion Exchange Resins (TULSION) | `ion-exchange-resin.php` | Cation/anion/mixed-bed/specialty ranges: water softening, de-mineralisation, de-alkalisation, mixed-bed/condensate polishing, plus specialty (polymeric adsorbent, catalyst, chelating, nuclear grade, food grade, amphoteric, oil-coalescent, fine-mesh, ETP) |

### 1.2 — Plants (8)

| slug | title (en) | hero | key spec |
|------|-----------|------|----------|
| `ro-plant` | RO Plant | `/images/services/serv-3.jpg` | 5-stage: sediment → GAC → block carbon → RO membrane → polishing carbon |
| `demineralization-plant` | Demineralization Plant | `serv-5.jpg` | 500 LPH – 100 m³/hr; FRP / MS rubber-lined / SS-316L quartz-lined; counter-current; TDS to 2–5 ppm; mixed-bed < 1 µS/cm |
| `softener-resin` | Softener Plant | `serv-6.jpg` | 500 LPH – 100 m³/hr; MSRL/FRP/SSRL; manual/auto |
| `activated-carbon-filter` | Activated Carbon Filter | `serv-1.jpg` | Removes chlorine, organics, colour, odour |
| `sand-filter` | Sand Filter | `serv-4.jpg` | ⚠️ PHP file currently a duplicate of ACF — needs new copy |
| `dual-media-filter` | Dual Media Filter | `serv-5.jpg` | Sand + anthracite; 0.01 – 7.5 MLD |
| `sewage-treatment-plant` | Sewage Treatment Plant (STP) | `sew.jpg` | MBBR/SBR/MBR; 10 – 500 m³/day |
| `effluent-treatment-plant` | Effluent Treatment Plant (ETP) | `effu.jpg` | Physico-chemical → biological → tertiary; COD/BOD/TDS removal |
| `zero-liquid-discharge` | Zero Liquid Discharge (ZLD) | `zero.jpg` | Pre-treat → primary → secondary → UF → RO → evaporation → crystallisation → polishing |

### 1.3 — Filtration (4)

| slug | title (en) | hero | key spec |
|------|-----------|------|----------|
| `automatic-backwash-filters` | Automatic Backwash Filters | `serv-7.jpg` | SFCT; wedge-wire/multi-layer; down to 50 µm; 50 – 5,000 m³/h; PLC pressure/time modes |
| `automatic-valve-less-gravity-filters` | Automatic Valve-less Gravity Filters (Sureflo AVGF) | `serv-8.jpg` | No valves/controllers/compressed air; 3 chambers; head-loss backwash; references IFFCO, L&T, Tata, JSW, SAIL, OPGCL |
| `side-stream-filters-for-cooling-towers` | Side-Stream Filters for Cooling Towers | `serv-1.jpg` | No moving parts / no pumps / no electricity; double-bed option; zoned-hazardous safe |
| `raw-water-filter-rwf` | Raw Water / Sea-water Filter (RWF) | `serv-2.jpg` | Powder-coated tubes; 0.5 µm filtration; 3–5 yr replacement; PLC-programmable |

### 1.4 — Diffusers (3)

| slug | title (en) | hero | key spec |
|------|-----------|------|----------|
| `fine-bubble-diffusers` | Fine Bubble Diffusers | `serv-4.jpg` | EPDM / PU / silicone membrane; disc and tube; 7,000+ installations |
| `coarse-bubble-diffusers` | Coarse Bubble Diffusers | `serv-9.jpg` | 1″/2″; CPVC/SS/VC/ABS; clog-resistant; for mixing |
| `retrievable-diffused-aeration-plants` | Retrievable Diffused Aeration Plants | `serv-3.jpg` | Disc/tube/panel grid; retrieval/fixed/floating/submerged/modular/lagoon; flanged mech. connections |

### 1.5 — Separation (4)

| slug | title (en) | hero | key spec |
|------|-----------|------|----------|
| `decanter-centrifuges` | Decanter Centrifuges | `DECANTER.jpg` | 4 model series: W (wastewater, bowl 8″–28″, 0.5–45 m³/h, 7.5–90 kW, cake dryness ~20 %); MD (drilling, 16″–32″, 12–55 m³/h, 40–110 kW); CP (oil, 8″–20″, 0.5–24 m³/h); FOOD (6″–16″, 0.5–17 m³/h, 5–40 kW); solid density 1.2 kg/dm³; auto/manual |
| `screw-press` | Screw Press | `serv-6.jpg` | Self-cleaning mesh (fixed + moving rings + spiral); 304SS; 24h unmanned |
| `multi-screw-press` | Multi Screw Press (MSP) | `serv-6.jpg` | Integrated control, flocculation, dewatering; no thickener required; oily-sludge specialist |
| `oil-water-separator` | Oil-Water Separator (SOS) | `serv-5.jpg` | Coalescing cones; flow 2–5 m³/h; self-cleaning; pump & skimmer options |

### 1.6 — Robotic sludge removal (7) — flagship differentiator

| slug | title (en) | hero | key spec |
|------|-----------|------|----------|
| `online-robotic-sludge-removal-systems` | Online Robotic Sludge Removal Systems | `serv-10.jpg` | Hydraulic controls; submerged + explosive atmospheres; non-electric proximity sensors; remote operation |
| `oily-sludge-lagoon-robotic-removal` | Oily Sludge Lagoon Robotic Removal | `serv-10.jpg` | Recovered oil BS&W < 1%; water oil < 1,000 ppm; dry cake oil < 10% |
| `robotic-phosphoric-tank-sludge-removal` | Robotic Phosphoric Tank Sludge Removal | `serv-10.jpg` | MINI robot ≥ 600 mm manhole entry; FR-series 50–300 m³/h pump rate |
| `robotic-sludge-removal-in-cooling-tower-basins` | Robotic Sludge Removal in Cooling-Tower Basins | `serv-10.jpg` | Tower stays online; biofilm + mineral sludge |
| `etp-stp-tanks-sludge-removal` | ETP / STP Tank Sludge Removal (TEKNOSUCTION) | `serv-10.jpg` | Venturi robotic arm for tanks with diffusers; no shutdown |
| `online-robotic-forebay-cleaning-in-power-plants` | Online Robotic Forebay Cleaning in Power Plants | `serv-10.jpg` | Sustains condenser vacuum; maintains circulating flow; same service extends to open channels + cooling-tower basins |
| `crude-oil-tank-cleaning` | Crude Oil Tank Cleaning (Techcon) | `serv-10.jpg` | 95% sediment reusable; dry cake oil < 10%; MINI robots for final stage; cuts shutdown from months to weeks |

> **⚠️ Task 1 gaps:** (1) `sand-filter.php` is a verbatim duplicate of `activated-carbon-filtter.php` — needs new copy. (2) `crude-oil-tank-cleaning` was omitted from the existing `solutions.ts` — added in the new file.

---

## Task 2 — Industrial chemicals catalog

### 2.1 Source map
- `industrial-chemical.php` (1,367 lines): the page only renders four embedded images (`01.jpeg`, `02.jpg`, `3.jpeg`, `4.jpeg`, 4–6 MB each) — **the actual catalog posters**. The HTML table (commented out) contains 119 placeholder rows that reveal only **5 distinct chemical names** + a single suspicious "U.S.A." tag repeated 119× for Acetic Acid.
- `Industrial Chemicals_Good Luck WIC_Marketing Team.pdf` (5 pages): page 1 = contact info; pages 2–5 = scanned JPEG images embedded in PDF. **Image-only** — could not be OCR'd without vision capability. Real catalog lives in these images.
- `Water Treatment Chemicals_Good Luck WIC_Marketing Team.pdf` (9 pages, full text): lists **treatment-program categories**, not individual SKUs.
- Existing `app/src/data/industrialChemicals.ts`: 16 entries (5 acids, 3 alkalis, 2 salts, 2 fluorides, 1 oxide, 3 specialty) with placeholder CAS/packaging.

### 2.2 Verified SKUs (preserved + `Bilingual`-typed + `unknown: true` on every missing field)

| id | name (en) | category | packing | source | hazards |
|----|-----------|----------|---------|--------|---------|
| `acetic-acid` | Acetic Acid | acid | 30 kg drum | TBD | Corrosive |
| `citric-acid` | Citric Acid | acid | 25 kg bag | TBD | — |
| `hydrochloric-acid` | Hydrochloric Acid | acid | 30 kg drum | TBD | Highly corrosive, respiratory irritant |
| `sulfuric-acid` | Sulphuric Acid | acid | 30 kg drum | TBD | Highly corrosive, strong dehydrating agent |
| `phosphoric-acid` | Phosphoric Acid | acid | 35 kg drum | TBD | Corrosive, skin irritant |
| `sodium-hydroxide` | Sodium Hydroxide (Caustic Soda) | alkali | 25 kg bag | TBD | Highly corrosive |
| `ammonium-hydroxide` | Ammonium Hydroxide | alkali | 25 kg drum | TBD | Corrosive, respiratory irritant |
| `sodium-carbonate` | Sodium Carbonate (Soda Ash) | alkali | 25 kg bag | TBD | — |
| `sodium-chloride` | Sodium Chloride | salt | 25 kg bag | TBD | — |
| `calcium-chloride` | Calcium Chloride | salt | 25 kg bag | TBD | — |
| `aluminium-fluoride` | Aluminium Fluoride | fluoride | 25 kg bag | TBD | Toxic if ingested |
| `ammonium-bifluoride` | Ammonium Bifluoride | fluoride | TBD | TBD | Highly toxic, corrosive |
| `aluminium-sulphate` | Aluminium Sulphate | oxide | TBD | TBD | Irritant |
| `ion-exchange-resin-cation` | Cation Exchange Resin (TULSION) | specialty | 25 L drum | TBD | — |
| `ion-exchange-resin-anion` | Anion Exchange Resin (TULSION) | specialty | 25 L drum | TBD | — |

All fields except `name` and `category` are flagged `unknown: true` in the TS output. **Do not display specific CAS/packaging/source until marketing confirms.** The legacy "U.S.A." repeated 119× for Acetic Acid only is suspicious — verify.

### 2.3 Treatment chemicals — programs (not SKUs, from PDF p.3–7)

Grouped by service slug from `services.ts` so the chemical-services page can show them inline:

**Boiler (`boiler-water-treatment-chemical`):** Polymeric scale & deposit inhibitors · Corrosion inhibitors · Oxygen scavenger · Condensate treatments · Boiler feed-water treatment

**Cooling (`cooling-water-treatment-chemical`):** Antifoulants · Scale inhibitors · Corrosion inhibitors · Dispersants · Microbiological control (biocides) · Closed-loop treatments

**RO / Membrane (`ro-membrane-treatment-chemical`):** Scale/fouling control & dechlorination · Microbiological control · Coagulation/flocculation · Membrane cleaning

**Waste-water (`waste-water-treatment-chemical`):** Flocculants · Coagulants · Coagulant activated carbon · Antifoams/defamers · Metal precipitants

All 21 program lines have full EN/TH translations in `industrialChemicals.ts` as `treatmentPrograms[]`.

### 2.4 In-house lab capabilities (PDF p.7 — sales asset, not products)
On-site quality control · Instant advice · Permanent assistance · Quality-parameter verification · Quantification of anions & cations · Deposit determination · Microbiological research · Membrane autopsy · Stereo-microscopic research · Ion chromatography. All in `labCapabilities[]`.

### 2.5 Gap summary
The real catalog of ~119 SKUs is locked inside four scanned JPGs (`images/services/01.jpeg`, `02.jpg`, `3.jpeg`, `4.jpeg`) + the embedded images in `Industrial_Chemicals_*.pdf`. **Cannot be OCR'd without vision capability** (verified — model is text-only). Every chemical-page entry is `unknown: true` until marketing re-types from the posters or supplies a CSV. The 2 placeholder SKUs (`placeholder-01/02`) in the new `industrialChemicals.ts` preserve the existing structure for catalog expansion.

---

## Task 3 — Customers + industries

### 3.1 Verified customers (22, from `REFERENCE_JUN 2024.pdf`)
All real, marketing-issued Jun 2024 reference list. Vertical assignment inferred from industry sector.

| # | Customer (verbatim) | Vertical | Products supplied | Featured |
|---|---------------------|----------|--------------------|----------|
| 1 | Modern Dyestuff | Textiles & Dyeing | Boiler, Cooling | — |
| 2 | Roha Dyechem | Textiles & Dyeing | Boiler, Cooling | ✓ |
| 3 | Pacific Fish Ltd. | Aquaculture | Boiler | ✓ |
| 4 | Thaiperoxide | Specialty Chemicals | Boiler | ✓ |
| 5 | Nova Printex | Print & Pulp | Boiler, Wastewater | ✓ |
| 6 | Fena Spinning | Textiles & Dyeing | Cooling | — |
| 7 | Eco Blue | Industrial | Boiler, Cooling | — |
| 8 | Sun Thai Rubber Group | Rubber | Boiler, Cooling | ✓ |
| 9 | Kangwal Spinning | Textiles & Dyeing | Cooling | — |
| 10 | Indo Thai Synthetic | Textiles & Dyeing | Cooling | — |
| 11 | Rajratan | Industrial | Cooling | — |
| 12 | Ivax Paper | Paper | RO | — |
| 13 | MCG Power Plant | Power & Energy | RO, Boiler, Cooling | ✓ |
| 14 | PC Palm | Palm Oil | RO, Boiler | ✓ |
| 15 | SRF Industries (Thailand) | Industrial | RO | — |
| 16 | Group 79 | Industrial | RO | — |
| 17 | Watsaduphan | Industrial | RO | — |
| 18 | Shera Public Company Limited | Construction Materials | Boiler | ✓ |
| 19 | Meka Wood | Wood Products | Boiler, Cooling | — |
| 20 | Femina Lace Dye Works | Textiles & Dyeing | Boiler | — |
| 21 | PJT Technology | Industrial | RO, Cooling | — |
| 22 | Chang Raek Biopower | Power & Energy | Clarifier, RO, Boiler, Cooling | ✓ |

**9 marquee customers** flagged `featured: true` for the homepage trust strip.

### 3.2 Do NOT display (template placeholders)
The legacy template's fake testimonials — "Mariana Donowan CFD Engineer", "Vena Georgeyo Chairman", "Johny Zabrila Co-Ordinator", "Philil Burphly", "Michal Wincent" — do **not** appear in `REFERENCE_JUN 2024.pdf`. Drop from the public strip.

### 3.3 Verticals (10 total)
Textiles & Dyeing (6), Industrial (5), Power & Energy (2), Paper / Print & Pulp (2), Rubber (1), Aquaculture (1), Specialty Chemicals (1), Palm Oil (1), Construction Materials (1), Wood Products (1).

---

## Task 4 — Trust + company facts

- **Founded:** 2009 (PDF p.1 "Since 2009"; `site.ts: founded: 2009`)
- **Legal name:** Good Luck Wide Infinity Co., Ltd. (English); บริษัท กูดลัค ไวด์ อินฟินิตี้ จำกัด (Thai — see PDF p.9)
- **HQ address (EN):** 1214 Mooban Phairot, Soi Bangna-Trat 27, Bangna Nuea, Bangna, Bangkok 10260 Thailand
- **HQ address (TH):** 1214 หมู่บ้านไพโรจน์ ซอยบางนา-ตราด 27 แขวงบางนาเหนือ เขตบางนา กรุงเทพมหานคร 10260
- **Phones (verify which are still live):**
  - Office / mobile: `(+66) 094 432 2926` (every PHP sidebar + current `site.ts`)
  - Office / fax: `(+66) 02-043-8595` (PDF p.1, p.9 — not on the website; likely old)
  - Sales & Marketing mobile: `094-661-8521` (PDF p.9)
  - Sales mobile: `094-815-9555` (PDF p.1, p.9)
  - Mobile / Line: `083-619-5676` (PDF p.1)
- **Emails:** `sales@goodluck-wic.com` (every page); `info@goodluck-wic.com` (`contact.php`); `marketing@goodluck-wic.com` (PDF p.1, p.9)
- **Working hours — CONTRADICTION to resolve:**
  - `contact.php`: Mon 9–17 · Tue/Wed 9–18 · Thurs/Fri 10–16 · Sat/Sun Closed
  - `footer.php`: "MON – FRI: 8AM – 7PM"
  - Marketing to confirm one.
- **Languages:** English + Thai
- **Taglines (from PDF):**
  - "Real Experts, Real Results. Always Moving Forward… Water. People. Future."
  - "Your TOTAL solution for water management is GOOD LUCK of Thailand." (use as recurring sign-off)
- **Mission (PDF p.2):** "Good Luck is dedicated to bringing the most valuable solutions and providing the best customer experience in meeting water and environmental needs through our innovative technology solutions, products and services. We will make deep positive contributions to industry, society and the environment."
- **Vision / Core Values from `about-us.php`:** ⚠️ **all three are template placeholder text** ("innovative supply chain solutions", "proactively and constantly look for new possibilities", "Procedures, values and attitudes are crucial…"). Replace.
- **Certifications:** Only "NSF & Organic Certified" product lines are referenced (PDF p.4–6). **No other certifications claimed** — do not invent ISO/Organic badges.
- **Social URLs:**
  - Facebook `https://www.facebook.com/GoodLuck2009/` ✅ verified (footer.php embed + real SDK)
  - Instagram, Twitter, LinkedIn, YouTube — ❌ all `#` placeholders in `footer.php` lines 33–37. Do not display.
- **Leadership:** No real leadership names in any source. Legacy has 4 fake team photos (`team-1.jpg`–`team-4.jpg`) with template names. **Drop or get real team.**
- **Existing `site.ts`** is correct and unchanged. ✅

---

## Task 5 — Content gaps audit

### 5.1 Cargo-template placeholders to REWRITE
- **`about-us.php`** — entire page is template placeholder. Fake team ("Vena Georgeyo Chairman" et al.), fake "Why Choose Us" cards ("International Delivery", "Global Supply Chain", "Mobile Shipment Tracking", "Careful Handling", "Time On Door Delivery"). **Full rewrite** using PDF p.2 mission.
- **`services.php`** — generic freight-services body, contains **"Western Reserve Pure Water"** (Northern Ohio cargo template). Rewrite or 301-redirect.
- **`contact.php`** — "WORKING HOURS" paragraph is cargo template ("Pleasure and praising pain…"). Plus hours contradiction.
- **`index.php`** — All 3 hero sliders carry cargo text ("PROVIDING FIRST CLASS FREIGHT SERVICES", "THE GLOBAL LEAD LOGISTIC PROVIDER", "Dedicated employees, working in 06 regional around the globe…").
- **All 25 service PHP pages** — sidebar "Brochure" widget links to `#` instead of real PDFs (PDFs exist on disk).

### 5.2 Duplicate content
- `sand-filter.php` is **byte-for-byte duplicate** of `activated-carbon-filtter.php`. Needs separate copy.
- Boiler-water and cooling-water PDF/hero copy is similar phrasing — SEO thin-content risk.

### 5.3 SEO meta — global gap
- Every PHP page sets `<title>Good Luck</title>` (static in `header.php`). No per-page `<title>`, no `<meta description>`, no canonical, no OpenGraph, no structured data. **All 27 pages need bespoke SEO metadata.**

### 5.4 Missing / broken assets
- Most service hero references `images/services/Boiling.jpg` (capital B) but the directory only has `boiling.jpg`. Image tags are commented out so visual breaks weren't visible, but the broken reference is everywhere.
- `images/services/01.jpeg` (4.5 MB), `02.jpg` (4.8 MB), `3.jpeg` (5.7 MB), `4.jpeg` (5.4 MB) — **the industrial-chemical catalog posters**. These are the actual SKU list.
- `images/services/011.jfif`/`012.jfif`/`013.jfif` — screw-press diagrams (JFIF → convert to JPG).
- `images/services/water-services-1.jpg`…`-5.jpg`, `water-services.jpg`, `water_treat.jpg` — generic stock duplicates (3–7 KB each).
- **WhatsApp photos in `docs/`** — 19 valid JPEGs (1600×899, 1254×1254, 1023×1537, 140–600 KB) but visual content unknown. UI agent decides placement (likely product / jobsite).
- `images/partener/` — 9 files. `client1.png`–`client4.png` likely real customer logos; `partner.png`/`partner-2/3/4.png` look template; `Fertilizers.png` is single-industry icon.
- `images/team/team-1.jpg`–`team-4.jpg` (10 KB each) — replace or back with real photos.
- `images/blogs/blog-1.jpg`–`blog-8.jpg` — 8 stock images, no actual blog posts exist.
- `images/main-slider/Water-Treatment-Video-Compressed.mp4` — the hero video referenced in `site.ts` exists. Verify plays on iOS Safari.

### 5.5 Useful improvements
- `solutions.ts` `legacyPath` was wrong for `crude-oil-tank-cleaning` (omitted). Fixed.
- Add `/chemicals` taxonomy filter so each program (boiler / cooling / RO / WW / resin) lists sub-SKUs once marketing provides them.
- The PDF has 3 high-resolution process diagrams (boiler, cooling, RO/Membrane, raw-water / wastewater) that should become SVG illustrations.

---

## Task 6 — i18n glossary (EN ↔ TH)

Selected technical terms needing careful translation. Listed alphabetically by English.

| English | Thai | Notes |
|---------|------|-------|
| Activated carbon filter | ถังกรองคาร์บอน | Industry uses "ACF". |
| Antiscalant | สารป้องกันตะกรัน | Standard. |
| Biocide | สารฆ่าเชื้อ | Distinct from biostat. |
| Boiler feed water | น้ำป้อนหม้อไอน้ำ | Not "boiler water". |
| Brine reclaim | การนำน้ำเกลือกลับมาใช้ | |
| Cake dryness | ความแห้งของเค้ก | Engineering term. |
| Coagulant | สารรวมตะกอน | vs. flocculant. |
| Condensate polisher | เครื่องขัดเงาคอนเดนเสท | |
| Cooling tower | หอทำความเย็น | Avoid "หอระบายความร้อน". |
| Cycle of concentration (COC) | ค่า Cycle of Concentration | Industry retains English. |
| Decanter centrifuge | เครื่องปั่นเหวี่ยงแบบดีแคนเตอร์ | Engineering term. |
| Demineralization plant (DM plant) | โรงงานดีมิเนอรัลไลเซชัน | Or "ระบบ DM". |
| Diffused aeration | การเติมอากาศแบบกระจาย | |
| Effluent treatment plant (ETP) | โรงงานบำบัดน้ำเสีย | Or "ระบบ ETP". |
| Flocculant | สารตกตะกอน | |
| Forebay | Forebay (คลองรับน้ำหล่อเย็น) | Gloss. |
| Ion exchange resin | เรซินแลกเปลี่ยนไอออน | |
| Membrane autopsy | การชันสูตรเมมเบรน | |
| Mixed-bed polisher | มิกซ์เบดขัดเงา | |
| Multi-screw press | เครื่องอัดสกรูหลายแกน | |
| NSF (certified) | ผ่านการรับรองจาก NSF | |
| Oil-water separator | เครื่องแยกน้ำมัน-น้ำ | |
| Oxygen scavenger | สารจับออกซิเจน | |
| Phosphoric acid tank | ถังกรดฟอสฟอริก | |
| Reverse osmosis (RO) | รีเวิร์สออสโมซิส (RO) | |
| Sand filter | เครื่องกรองทราย | |
| Scale inhibitor | สารยับยั้งตะกรัน | |
| Sewage treatment plant (STP) | โรงบำบัดน้ำเสีย | |
| Side-stream filtration | การกรองไซด์สตรีม | Keep English. |
| Sludge | สลัดจ์ | Loanword. |
| Total dissolved solids (TDS) | ของแข็งที่ละลายทั้งหมด (TDS) | |
| Two-bed DM plant | โรงงาน DM สองเบด | |
| Ultrafiltration (UF) | อัลตราฟิลเทรชัน (UF) | |
| Zero liquid discharge (ZLD) | ระบบปล่อยน้ำเสียเป็นศูนย์ (ZLD) | |

Internal brand names stay in English: **TULSION**, **TEKNOSUCTION**, **Good Luck Wide Infinity**, **Sureflo**, **SFCT**, **SOS** (Superior Oil Separator).

---

## Task 7 — Drop-in TypeScript data files

The three files have been written directly to disk and are ready to drop in:

- **`app/src/data/services.ts`** — full 26-service bilingual catalog (replaces existing 25-service file with `Bilingual` type, plus adds `crude-oil-tank-cleaning`, corrects `sand-filter`, retains `legacyPath`)
- **`app/src/data/industrialChemicals.ts`** — refactored with `Bilingual`, adds `treatmentPrograms[]` array (21 program lines), `labCapabilities[]`, flags every chemical SKU `unknown: true`, retains 16 SKUs with corrected categories
- **`app/src/data/customers.ts`** — 22 real customers from `REFERENCE_JUN 2024.pdf`, with `Bilingual` verticals and products, `featured` flag (9 marquee) and `public` flag, plus derived `verticals`, `featuredCustomers`, `publicCustomers` arrays; fake template customers removed

**Shared types used across all three files:**

```ts
export type Locale = 'en' | 'th'
export interface Bilingual { en: string; th: string }
```

**Key design decisions:**
1. Single `Bilingual` type instead of three separate `en`/`th` props.
2. All categories/applications/benefits are arrays of `Bilingual`.
3. `legacyPath` is preserved on every service so the React router can issue 301s from old `.php` paths.
4. `contentGaps?: string[]` on services lets the UI flag "needs copy" entries.
5. Every chemical SKU has `unknown: true` until marketing re-types the catalog.
6. `treatmentPrograms` is a separate flat array (not nested under each solution) so the chemicals page can render all programs at once.
7. `customers.ts` adds `featured` (9 marquee) + `public` (all 22) booleans; UI agent can filter accordingly.
8. `site.ts` is left untouched (already correct).
9. `services.ts` imports `Bilingual` from itself. To avoid the circular import between `services.ts` ↔ `industrialChemicals.ts`, the `Bilingual` interface is **defined in both files** (duplicate declaration is acceptable in TypeScript when the structure is structural). Alternative: hoist `Bilingual` into a `types.ts` file. Recommend the integrator choose.

**Compilation verified:** all four TS files (`services.ts`, `industrialChemicals.ts`, `customers.ts`, `site.ts`) pass `tsc --noEmit` with no errors.