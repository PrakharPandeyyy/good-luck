# goodluck-wic.com — UI/UX Redesign Spec

> Design-only. No code edits, no data model changes, no copy beyond placeholder labels. Direction: **Linear.app** primary, **Vercel** secondary for type cap.

---

## 1. Diagnosis

**P0 — broken**
1. `/products/industrial-chemicals` table unusable on mobile. `IndustrialChemicalsPage.tsx:110` wraps a 6-col `<table>` in `overflow-x-auto` — ~1,200 px horizontal scroll on 375 px viewport, no hint, no row→card fallback.
2. Two nav surfaces + hero pad stack to ~200 px before copy. `Header.tsx:36-52` utility bar + `Header.tsx:108-122` mega-menu + `HomePage.tsx:30` `pt-40`. On `<lg` mega-menu never collapses; category list still loads.
3. Mesh gradient + 25 %-opacity video + display-xxl headline → invisible heading. `Hero.tsx:17-46`. The dark-navy blob at `cx='1020'` swallows the `<h1>`.

**P1 — ugly**
4. Three button shapes on one screen. `btn-primary-pill` (9999 px) at `Header.tsx:92` + `HomePage.tsx:199` white-pill + an **invented** border-pill at `HomePage.tsx:204` (not defined in `global.css`). Primary CTA reads as one of many.
5. Display weight 300 (`tailwind.config.js:82`). All `<h2>` render thin on dark canvas; "clumsy".
6. Identical mesh-hero on 5 routes (`Hero.tsx`, `SolutionsIndexPage.tsx:16`, `CategoryPage.tsx:38`, `ServiceDetailPage.tsx:43`, `IndustrialChemicalsPage.tsx:55`). No rhythm between landing / index / category / detail.
7. `CategoryPage` and `SolutionsIndexPage` use the same display classes — indistinguishable hierarchy.
8. `card-feature-light` `p-8` + grid `gap-6` — text in a small interior rectangle inside a large one.
9. `ServiceDetailPage.tsx:97-129` sidebar stacks unrelated dark `card-pricing-featured` and light `card-feature-light` with no separator.

**P2 — polish**
- `eyebrow` 10 px uppercase (`global.css:145-149`) — too small.
- Footer icon baselines drift on Thai text (`Footer.tsx:44,56` `mt-0.5` hack).
- `text-display-md` 26 px — flat step from 32 to 22.
- About `pillars` grid 2-up at desktop (`AboutPage.tsx:51`) — empty column on 1440 px.

**Root causes:** one hero reused 5×; display weight 300 (Linear/Vercel use 500–600); spacing scale only 5 named steps; `brand-dark` and cyan `primary` collide as CTA fills.

---

## 2. Information architecture review

Current (5): Home · About · Solutions (mega-menu) · Industrial Chemicals · Contact/Quote. Problems: Industrial Chemicals is a sibling of Solutions but is itself a chemical. `services.php` lists consulting/lab/resin-leasing/AMC — **no home** in the SPA. `SolutionsIndexPage` repeats each category as a 3-up block.

Recommended (6 surfaces, no count change): `Home / Industries (NEW) / Solutions (hub) / Industrial Chemicals (catalog, top-level) / Services (NEW summary) / About / Contact / Quote`.

Keep `Industrial Chemicals` top-level — table+search+CAS is unique UX. Add **Industries** as peer of Solutions (buyers think vertical first; `customers.ts` has 9 verticals). Add **Services** as summary page (Lab Analysis, Resin Re-bedding, Membrane Cleaning, AMC, Salt Delivery, Leased Systems, Consulting, Start-up) — reuses `ServiceDetailPage` template.

---

## 3. Service taxonomy unification

**Cross-cuts in `services.ts`:** RO under `chemicals/ro-membrane-treatment-chemical` AND `plants/ro-plant`; Softener under `chemicals/ion-exchange-resin` AND `plants/softener-resin`; Sand/Dual-media/ACF are conceptually pre-filters but live under `plants`; Sludge straddles `separation` and `sludge`; `filtration` and `diffusers` are 3-4-item buckets fighting in mega-menu.

**Proposed 6 top tabs + 1 industry hub:**

```
Industries (NEW)
├─ Textile & Dyeing, Power & Energy, Palm Oil & Food,
│  Pulp & Print, Pharma & F&B, Aquaculture, Construction Materials

Solutions (hub)
├─ Water Treatment Chemicals (5)   ├─ Water Treatment Plants (9)
├─ Filtration & Pre-treatment (4) ├─ Aeration (3, merged with diffusers)
├─ Separation & Dewatering (4)    └─ Robotic Sludge Removal (6, flagship)

Industrial Chemicals (top-level — route unchanged)
└─ Acids · Alkalis · Salts · Oxides · Fluorides · Solvents ·
   Biocides · Flocculants · Coagulants · Specialty

Services (NEW)
└─ Lab Analysis · Resin Re-bedding · Membrane Autopsy · AMC · Salt Delivery ·
   Leased Systems · Consulting · Start-up
```

**Duplicate resolution:** keep both RO pages but cross-link at top of `/solutions/ro-plant` ("RO Membrane Chemistry" → chemicals, "RO Plants / Equipment" → plants). Same on Softener. Sand/Dual-media/ACF stay under Plants; mega-menu "Filtration" column lists them as related.

**Tree:**

```
goodluck-wic.com
├─ Home                          /
├─ Industries                    /industries
├─ Solutions                     /solutions
│  ├─ Chemicals                  /solutions/chemicals
│  ├─ Plants                     /solutions/plants
│  ├─ Filtration                 /solutions/filtration
│  ├─ Aeration (diffusers)       /solutions/diffusers
│  ├─ Separation                 /solutions/separation
│  └─ Robotic Sludge Removal     /solutions/sludge
├─ Industrial Chemicals          /products/industrial-chemicals
├─ Services                      /services
├─ About                         /about
├─ Contact                       /contact
└─ Request a Quote               /quote
```

**EN/TH labels:**

| EN | TH |
|---|---|
| Industries | อุตสาหกรรมที่ให้บริการ |
| Solutions | โซลูชันทั้งหมด |
| Water Treatment Chemicals | สารเคมีบำบัดน้ำ |
| Water Treatment Plants | โรงงานบำบัดน้ำ |
| Filtration & Pre-treatment | ระบบกรองและพรีทรีทเมนต์ |
| Aeration | ระบบเติมอากาศ |
| Separation & Dewatering | การแยกและลดความชื้นตะกอน |
| Robotic Sludge Removal | หุ่นยนต์กำจัดตะกอน |
| Industrial Chemicals | สารเคมีอุตสาหกรรม |
| Services | บริการ |
| Request a Quote | ขอใบเสนอราคา |

---

## 4. Design system

**Picked:** Linear.app primary, Vercel secondary for type cap. Linear's near-black canvas + hairline ladder + surface-1/2/3 panel system is the "engineering platform" posture; Thai alphabet breaks at 56+ px so Vercel's 48 px `display-xl` is the display ceiling.

### Color (final hex)

`canvas #0B0D10` · `surface-1/2/3 #14191F / #1A2029 / #222A33` · `hairline #232A33` · `hairline-strong #2F3845` · `ink #F5F7FA` · `ink-muted #B8C1CC` · `ink-subtle #7E8896` · `primary #5BA8E0` · `primary-deep #3D87C2` · `primary-press #2868A0` · `primary-soft #7FC0EA` · `primary-subdued #1A2E40` · `success #27A644` · `danger #E5484D` · `warning #F5A524` · `inverse-canvas #FFFFFF` · `inverse-ink #0B0D10`. `5BA8E0` replaces `#0EA5E9` — same hue, lower chroma for dark canvas.

### Type (px / wt / lh / ls)

`display-xl 48/600/52/-1.2` · `display-lg 36/600/40/-0.8` · `display-md 28/600/34/-0.5` · `heading-lg 22/500/28/-0.3` · `heading-md 18/500/26/-0.2` · `body-lg 17/400/26/-0.1` · `body 15/400/24/0` · `body-sm 13/400/20/0` · `caption 12/400/16/0` · `micro 11/500/14/+0.4` · `button 14/500/20/0` · `eyebrow 12/500/16/+1.0` (uppercase) · `mono 13/400/20/0`. Display is **600, not 300** — Thai needs weight.

### Spacing / radius / shadows

Spacing (4 px): `0 1 2 3 4 6 8 12 16 24 32` = `0/4/8/12/16/24/32/48/64/96/128` px. Radius: `xs 4 · sm 6 · md 8 · lg 12 · xl 16 · pill 9999`. Shadows: `level-1 0 1px 2px rgba(0,0,0,0.4)`; `level-2 0 8px 24px rgba(0,0,0,0.5), 0 2px 6px rgba(0,0,0,0.3)`; `level-3 0 24px 48px rgba(0,0,0,0.55), 0 2px 6px rgba(0,0,0,0.4)`.

### Component classes that must exist

`btn-primary` `btn-primary-on-light` `btn-secondary` `btn-ghost` `btn-on-dark` `btn-icon-circular` · `card-feature` `card-feature-light` `card-pricing` `card-pricing-featured` `card-product` · `text-input` `text-input-on-dark` `dropdown-select` · `pill-tag-soft` `pill-status` · `table-row` `table-cell-header` `table-cell-body` · `nav-bar` `nav-link` `nav-cta` · `mesh-hero` `mesh-dark-band` `mesh-soft-band` `surface-1-panel` · `eyebrow` `icon-tile-10` `breadcrumb` · `link-on-light` `link-on-dark`.

### `tailwind.config.js` — theme.extend (verbatim)

```js
extend: {
  canvas: '#0B0D10',
  'surface-1': '#14191F', 'surface-2': '#1A2029', 'surface-3': '#222A33',
  hairline: { DEFAULT: '#232A33', strong: '#2F3845' },
  ink: { DEFAULT: '#F5F7FA', muted: '#B8C1CC', subtle: '#7E8896' },
  primary: { DEFAULT: '#5BA8E0', deep: '#3D87C2', press: '#2868A0',
             soft: '#7FC0EA', subdued: '#1A2E40' },
  success: '#27A644', danger: '#E5484D', warning: '#F5A524',
  'inverse-canvas': '#FFFFFF', 'inverse-ink': '#0B0D10',
  fontFamily: {
    sans: ['Inter', 'Inter var', "'Helvetica Neue'", 'system-ui', '-apple-system', 'sans-serif'],
    mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
  },
  fontSize: {
    'display-xl': ['48px', { lineHeight: '52px', letterSpacing: '-1.2px', fontWeight: '600' }],
    'display-lg': ['36px', { lineHeight: '40px', letterSpacing: '-0.8px', fontWeight: '600' }],
    'display-md': ['28px', { lineHeight: '34px', letterSpacing: '-0.5px', fontWeight: '600' }],
    'heading-lg': ['22px', { lineHeight: '28px', letterSpacing: '-0.3px', fontWeight: '500' }],
    'heading-md': ['18px', { lineHeight: '26px', letterSpacing: '-0.2px', fontWeight: '500' }],
    'body-lg':    ['17px', { lineHeight: '26px', fontWeight: '400' }],
    'body':       ['15px', { lineHeight: '24px', fontWeight: '400' }],
    'body-sm':    ['13px', { lineHeight: '20px', fontWeight: '400' }],
    'caption':    ['12px', { lineHeight: '16px', fontWeight: '400' }],
    'micro':      ['11px', { lineHeight: '14px', letterSpacing: '0.4px', fontWeight: '500' }],
    'button':     ['14px', { lineHeight: '20px', fontWeight: '500' }],
    'eyebrow':    ['12px', { lineHeight: '16px', letterSpacing: '1.0px', fontWeight: '500' }],
    'mono':       ['13px', { lineHeight: '20px', fontWeight: '400' }],
  },
  borderRadius: { xs: '4px', sm: '6px', md: '8px', lg: '12px', xl: '16px', pill: '9999px' },
  boxShadow: {
    'level-1': '0 1px 2px rgba(0,0,0,0.4)',
    'level-2': '0 8px 24px rgba(0,0,0,0.5), 0 2px 6px rgba(0,0,0,0.3)',
    'level-3': '0 24px 48px rgba(0,0,0,0.55), 0 2px 6px rgba(0,0,0,0.4)',
  },
  maxWidth: { container: '1200px', prose: '720px' },
  spacing: { 0: '0px', 1: '4px', 2: '8px', 3: '12px', 4: '16px', 6: '24px',
             8: '32px', 12: '48px', 16: '64px', 24: '96px', 32: '128px' },
  keyframes: {
    'mesh-fade-in': { '0%': { opacity: '0', transform: 'translateY(-8px)' },
                      '100%': { opacity: '1', transform: 'translateY(0)' } },
    'reveal':       { '0%': { opacity: '0', transform: 'translateY(12px)' },
                      '100%': { opacity: '1', transform: 'translateY(0)' } },
  },
  animation: {
    'mesh-fade-in': 'mesh-fade-in 600ms ease-out both',
    'reveal':       'reveal 500ms ease-out both',
  },
},
```

### Additions to `app/src/styles/global.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --canvas: #0B0D10;
    --surface-1: #14191F; --surface-2: #1A2029; --surface-3: #222A33;
    --hairline: #232A33; --hairline-strong: #2F3845;
    --ink: #F5F7FA; --ink-muted: #B8C1CC; --ink-subtle: #7E8896;
    --primary: #5BA8E0; --primary-deep: #3D87C2; --primary-press: #2868A0;
    --primary-soft: #7FC0EA; --primary-subdued: #1A2E40;
    --success: #27A644; --danger: #E5484D; --warning: #F5A524;
    --inverse-canvas: #FFFFFF; --inverse-ink: #0B0D10;
  }
  html { -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility; scroll-behavior: smooth; }
  body { @apply bg-canvas text-ink font-sans; font-feature-settings: 'ss01' 1, 'cv11' 1; color: var(--ink); }
  h1,h2,h3,h4,h5,h6 { @apply font-semibold text-ink; letter-spacing: -0.01em; }
  ::selection { background: var(--primary-deep); color: var(--inverse-canvas); }
  .tnum { font-variant-numeric: tabular-nums; font-feature-settings: 'tnum' 1; }
}

@layer components {
  .container-mx { @apply mx-auto w-full max-w-container px-6 md:px-8; }

  .btn-primary { @apply inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-button transition-colors;
    background: var(--primary); color: var(--inverse-canvas); }
  .btn-primary:hover { background: var(--primary-deep); }
  .btn-primary:active { background: var(--primary-press); }
  .btn-primary-on-light { @apply inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-button transition-colors;
    background: var(--inverse-canvas); color: var(--inverse-ink); }
  .btn-primary-on-light:hover { background: var(--primary-soft); }
  .btn-secondary { @apply inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-button transition-colors;
    background: var(--surface-2); color: var(--ink); border: 1px solid var(--hairline-strong); }
  .btn-secondary:hover { background: var(--surface-3); }
  .btn-ghost { @apply inline-flex items-center justify-center gap-2 rounded-md px-3 py-2 text-button transition-colors; color: var(--ink); }
  .btn-ghost:hover { background: var(--surface-1); }
  .btn-on-dark { @apply inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-button transition-colors;
    background: var(--surface-3); color: var(--ink); border: 1px solid var(--hairline-strong); }
  .btn-on-dark:hover { background: var(--primary-deep); border-color: var(--primary); }
  .btn-icon-circular { @apply inline-grid place-items-center rounded-pill; width: 36px; height: 36px;
    background: var(--surface-2); color: var(--ink); border: 1px solid var(--hairline); }
  .btn-icon-circular:hover { background: var(--surface-3); }

  .card-feature { @apply rounded-lg bg-surface-1 p-6; border: 1px solid var(--hairline); box-shadow: 0 1px 2px rgba(0,0,0,0.4); }
  .card-feature:hover { background: var(--surface-2); border-color: var(--hairline-strong); }
  .card-feature-light { @apply rounded-lg bg-inverse-canvas p-6; border: 1px solid #E3E8EE; box-shadow: 0 1px 3px rgba(13,37,61,0.08); }
  .card-pricing { @apply rounded-lg bg-surface-1 p-8; border: 1px solid var(--hairline); }
  .card-pricing-featured { @apply rounded-lg p-8; background: var(--surface-2); border: 1px solid var(--hairline-strong);
    box-shadow: 0 8px 24px rgba(0,0,0,0.5); }
  .card-product { @apply rounded-lg bg-surface-1 overflow-hidden; border: 1px solid var(--hairline); }
  .card-product .card-product-body { @apply p-6; }
  .surface-1-panel { @apply bg-surface-1 rounded-lg; border: 1px solid var(--hairline); }
  .icon-tile-10 { @apply grid place-items-center rounded-md; width: 40px; height: 40px;
    background: var(--surface-2); color: var(--primary); }

  .text-input { @apply w-full rounded-md px-3 py-2 text-body transition-colors;
    background: var(--surface-1); color: var(--ink); border: 1px solid var(--hairline-strong); }
  .text-input:focus { outline: none; border-color: var(--primary); box-shadow: 0 0 0 3px rgba(91,168,224,0.18); }
  .text-input-on-dark { @apply w-full rounded-md px-3 py-2 text-body transition-colors;
    background: rgba(255,255,255,0.06); color: var(--ink); border: 1px solid rgba(255,255,255,0.18); }
  .text-input-on-dark:focus { outline: none; border-color: var(--primary-soft); box-shadow: 0 0 0 3px rgba(127,192,234,0.18); }
  .dropdown-select { @apply appearance-none w-full rounded-md px-3 py-2 text-body pr-9 transition-colors;
    background: var(--surface-1); color: var(--ink); border: 1px solid var(--hairline-strong);
    background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%237E8896' stroke-width='2'><polyline points='6 9 12 15 18 9'/></svg>");
    background-repeat: no-repeat; background-position: right 12px center; }

  .pill-tag-soft { @apply inline-flex items-center gap-1 rounded-md px-2 py-1 text-micro;
    background: var(--primary-subdued); color: var(--primary-soft); }
  .pill-status { @apply inline-flex items-center gap-1 rounded-pill px-2 py-1 text-caption;
    background: var(--surface-2); color: var(--ink-muted); border: 1px solid var(--hairline); }
  .pill-status.success { background: rgba(39,166,68,0.18); color: #6FE08A; border-color: transparent; }
  .pill-status.warning { background: rgba(245,165,36,0.18); color: #FFCE73; border-color: transparent; }

  .table-row { @apply text-body-sm; background: var(--canvas); border-top: 1px solid var(--hairline); color: var(--ink); }
  .table-row:hover { background: var(--surface-1); }
  .table-cell-header { @apply px-4 py-3 text-micro text-ink-subtle uppercase text-left; background: var(--surface-2); }
  .table-cell-body { @apply px-4 py-3 text-body-sm text-ink-muted; }

  .nav-bar { @apply sticky top-0 z-40 w-full; background: rgba(11,13,16,0.85); backdrop-filter: blur(8px);
    border-bottom: 1px solid var(--hairline); height: 56px; }
  .nav-link { @apply text-body-sm transition-colors; color: var(--ink-muted); }
  .nav-link:hover, .nav-link[aria-current="page"] { color: var(--ink); }
  .nav-cta { @apply inline-flex items-center justify-center gap-2 rounded-md px-3 py-2 text-button transition-colors;
    background: var(--primary); color: var(--inverse-canvas); height: 36px; }
  .nav-cta:hover { background: var(--primary-deep); }

  .mesh-hero { background-image: linear-gradient(180deg, #0B0D10 0%, #0B0D10 40%, #14191F 100%);
    position: relative; overflow: hidden; }
  .mesh-hero::before { content: ''; position: absolute; inset: 0;
    background: radial-gradient(ellipse 80% 60% at 50% 0%, rgba(91,168,224,0.18) 0%, transparent 70%); pointer-events: none; }
  .mesh-hero::after { content: ''; position: absolute; inset: 0;
    background-image: radial-gradient(circle at 20% 30%, rgba(91,168,224,0.08) 0%, transparent 40%),
                      radial-gradient(circle at 80% 70%, rgba(127,192,234,0.06) 0%, transparent 40%);
    pointer-events: none; }
  .mesh-dark-band { background: var(--surface-1); border-top: 1px solid var(--hairline); border-bottom: 1px solid var(--hairline); }
  .mesh-soft-band { background: var(--surface-1); }

  .footer-dark { background: var(--canvas); border-top: 1px solid var(--hairline);
    color: var(--ink-subtle); padding: 64px 0 32px; }
  .footer-dark h4 { @apply text-micro uppercase text-ink-muted mb-4; }

  .eyebrow { @apply text-eyebrow uppercase; color: var(--primary); }
  .breadcrumb { @apply flex flex-wrap items-center gap-2 text-caption text-ink-subtle; }
  .breadcrumb a { @apply hover:text-primary; }
  .breadcrumb .separator { color: var(--hairline-strong); }
  .link-on-light { color: var(--primary); }
  .link-on-light:hover { color: var(--primary-deep); text-decoration: underline; }
  .link-on-dark { color: var(--primary-soft); }
  .link-on-dark:hover { color: var(--primary); text-decoration: underline; }
}

/* DELETE legacy: btn-primary-pill, btn-secondary-pill, btn-on-dark-pill,
   card-cream-band, card-dashboard-mockup, mesh-navy-band, mesh-navy-band-light,
   footer-light. No two systems coexist. */
```

---

## 5. Component refactor plan

**Hero** — Vercel-style stacked: eyebrow → display-lg → body-lg → CTA row → faint radial backdrop (top-third only). **No video layer.** Trust strip = 5 stats, single row, hairline-divided verticals.

**Navbar** — single 56 px sticky bar, `backdrop-blur`, 1 px hairline on scroll. Mega-menu on hover of "Solutions": 6-col dropdown, CSS-only. Below `lg`: full-screen overlay. **Drop the dark utility bar**; move sales@ + phone + locale toggle into the mega-menu footer row.

**Service card family** — replace `card-feature-light` copy-paste with 4 named components: `ServiceCard` (icon + heading + body + "Learn more →"), `ProductCard` (16:9 image cap + body), `PricingCard` (featured uses `card-pricing-featured`), `IndustryCard` (vertical label + 3 solution tags).

**Service detail** — 2-col desktop, stacked mobile. Left 66 %: hero → overview → benefits (3-up) → applications (flex pills) → specs table. Right 33 %: **sticky sidebar** with one dark CTA card + slim "Related in [category]" list. If `hero` image missing, render `surface-1-panel` with `icon-tile-10` (not broken image).

**Industrial chemicals** — **card grid, not table.** 3-up desktop, 1-up mobile. Each card: name, category pill, CAS in mono, packing, "View datasheet →". Toolbar: search + multi-select filter chips + sort dropdown. Optional `<details>` "Switch to table view" (progressive disclosure). Default = cards.

**Forms** — single-page, **not wizard**. Contact form on `card-feature-light` against dark canvas. Quote form on 2-col grid: program details + facility context. Inputs use `text-input-on-dark` inside dark bands, `text-input` inside light-polarity forms.

**Footer** — 5-col desktop: brand+tagline · Solutions · Industries · Industrial Chemicals · Contact. Below: legal row + back-to-top + locale toggle. `footer-dark`, not `footer-light`.

---

## 6. Responsive plan

Tailwind breakpoints kept: `sm 640 · md 768 · lg 1024 · xl 1280 · 2xl 1536`.

- **Card grids:** 3 → 2 → 1 across `lg → sm → <sm`.
- **Nav:** horizontal until `lg`; full-screen overlay below.
- **Industries grid:** 6 → 4 → 2 → 1.
- **Hero:** `py-12 sm:py-16 lg:py-24`. Display scales `display-md → display-lg → display-xl` (28 → 36 → 48).
- **Footer:** 5 → 2 → 1 across `xl → md → <md`.
- **Industrial chemicals (advanced table view):** each row becomes stacked card below `md` — `@media (max-width:768px){ table thead{display:none} tr{display:block} td{display:flex;justify-content:space-between} }`.

---

## 7. Motion plan

Framer Motion only for: hero copy reveal (one block, `opacity+y:8`, 400 ms easeOut); section-in-view stagger on `SolutionsIndex` category rows (`staggerChildren:0.04`, child 350 ms, easeOut, threshold 0.2); mega-menu open (`opacity+y:-4px`, 180 ms easeOut); mobile drawer slide from right (240 ms easeOut). Hover on `ServiceCard`: CSS only — `transition-colors` + `hover:shadow-level-2`. **Don'ts:** no parallax, no scroll-bound animation, no animated counters, no marquee, no animated mesh, no Lottie.

---

### Open questions for parent (non-blocking)

1. Confirm `5BA8E0` (lower chroma) vs current `#0EA5E9` for `primary` on dark canvas.
2. Keep `/products/industrial-chemicals` URL? Recommend yes.
3. `/industries` and `/services` slugs OK?