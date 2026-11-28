# Integrator Plan — goodluck-wic.com React SPA modernization

Author: integrator/execution-planning agent
Audience: parent session + UI/UX + Data Research agents
Status: first-pass, ready for reconciliation

---

## 1. Diagnosis — why the user calls it "clumsy / things inside each other"

Ranked by severity. Each item: file:line → problem → fix.

### S1. Header is THREE rows tall on desktop and stacks 4 rows on mobile
**File:** `app/src/components/Header.tsx:27-122`
The header stacks (1) utility bar (`hidden md:block`, line 36), (2) main nav (line 55), (3) mega-menu of six categories (line 108). On `lg` the header is ~140 px tall; on `md` it is ~92 px; on mobile it is ~64 px main + 0 utility. Then every page hero adds `pt-32` (128 px) so on `lg` there is 268 px of empty pixels before content. **Fix:** collapse utility-bar content into the right edge of the main nav (no separate row), and move the six-category mega-menu out of the header into the solutions index page. Header becomes single-row on `lg`, single-row + hamburger on mobile.

### S2. Hero padding consumes >50 % of first viewport
**File:** `app/src/components/Hero.tsx:30`
`pt-20 pb-24 md:pt-28 md:pb-32 lg:pt-40 lg:pb-44` → 256 px top + 176 px bottom padding on `lg`. Combined with the 140 px sticky header, the H1 starts ~396 px down the page on a 900 px screen. **Fix:** drop to `pt-14 pb-16 md:pt-20 md:pb-24 lg:pt-28 lg:pb-32`. The mesh gradient should sit in a self-contained, `aspect-ratio`-aware container, not stretch via padding.

### S3. `mesh-hero` is a non-responsive SVG with `background-size: 100% 100%`
**File:** `app/src/styles/global.css:155-159`
The viewBox is 1440×600 with `preserveAspectRatio='none'`. On a 390×800 phone (taller than wide) the blobs squash horizontally and stretch vertically; the cream blob (`#f5e9d4`) lands half off-screen. **Fix:** add a second CSS class `.mesh-hero-sm` that uses `background-size: cover; background-position: center 30%`, or replace with two layered radial-gradients (no SVG) for phone/tablet and keep the SVG for `lg+`. Or render the SVG inline as an absolute element with `preserveAspectRatio='xMidYMid slice'` so it scales correctly.

### S4. `card-feature-light` heights differ wildly in the solutions grid
**File:** `app/src/styles/global.css:92-94`, used at `HomePage.tsx:80-94`, `SolutionsIndexPage.tsx:50-63`, `CategoryPage.tsx:51-63`
`card-feature-light` has no `h-full`. The wrapping `<Link>` doesn't get `flex flex-col` so cards stretch to row height but content does not — the "Learn more" link floats mid-card. **Fix:** make the card `h-full flex flex-col`, push the `<span class="mt-6 inline-flex...">` to bottom via `mt-auto`.

### S5. Contact form lives inside `card-pricing-featured` (navy) — inputs/textarea lose contrast
**File:** `app/src/pages/ContactPage.tsx:135-213`
The `.text-input` class has `bg-canvas` (white) and `border-color: var(--hairline)` (#e3e8ee). On a navy background that's fine for the input itself, but the labels are `text-white/80` and the errors are `text-ruby` (#ea2261) — ruby on white-ish input area reads fine but ruby on the navy surrounding fails WCAG AA contrast for small text. The submit button uses `bg-white text-brand-dark` which actually does provide contrast, but the textarea's interior white block on dark navy looks heavy. **Fix:** replace `card-pricing-featured` wrapper with a soft `canvas-soft` panel + accent `brand-dark` left border, OR keep dark but invert inputs to dark-on-darker with a subtle hairline. Recommended: light card with the navy band reserved for the H2/lede only.

### S6. Industrial chemicals table is not card-friendly on mobile
**File:** `app/src/pages/IndustrialChemicalsPage.tsx:110-163`
The wrapper has `overflow-x-auto` (good), but at 360 px viewport the user sees only "Name" and has to scroll. Better: at `< md` render a stacked card list (one card per product with title + chips) and only show the table from `md+`. **Fix:** introduce `md:hidden` card list and `hidden md:block` table inside the page; or move the table into its own component that switches layouts.

### S7. Footer address is one line via `.join(' ')` — breaks wrong
**File:** `app/src/components/Footer.tsx:45`
`{site.contact.addressLines.join(' ')}` strips the newlines from `site.contact.addressLines` (`site.ts:16-20`) producing "1214 Mooban Phairot, Soi Bangna-Trat 27, Bangna Nuea, Bangna, Bangkok 10260, Thailand" as a single sentence — on a 360 px viewport it wraps mid-postal-code. **Fix:** render each line on its own `<span className="block">`, not joined.

### S8. Mega-menu on desktop duplicates with the "Solutions" nav link
**File:** `app/src/components/Header.tsx:75-77` and `:108-122`
Two affordances to reach the same place. The mega-menu is also a horizontal row of six items that wraps to two lines on a narrow laptop (1280 px). **Fix:** convert "Solutions" into a hover dropdown (mega-panel, not a header row), opening the six categories inside.

### S9. Display-xxl at `lg` (1024 px) overflows narrow laptop screens
**File:** `app/tailwind.config.js:82` (`display-xxl: 56px`) used with `letterSpacing: -1.4px`
At 1024 px viewport the available content width after `container-mx` (max-w-container = 1200 px, but minus 64 px padding = 1136 px) gives the H1 ~960 px of width. With 56 px text the headline "Industrial water management, built for the long run." (~46 chars) is OK, but the H1 on `/products/industrial-chemicals` ("Industrial chemicals") is fine but shorter headings on `/about` (single short string) look enormous. **Fix:** add a `xl:text-display-xxl` so `display-xxl` only kicks in above 1280 px. Add `text-balance` via Tailwind 3.4+ on all H1s.

### S10. Video element is `hidden lg:block` — tablet (`md`) shows no hero animation
**File:** `app/src/components/Hero.tsx:21`
The video poster is `hidden lg:block` too, so at `md` (768-1023 px) the mesh SVG is the only background and it looks flat. **Fix:** render a static image fallback at `md`, video at `lg+`. Add `<img>` sibling with `className="md:block lg:hidden absolute inset-0 w-full h-full object-cover opacity-25"`.

### S11 (minor). `link-on-light` color is `var(--primary)` but on a navy background it should be `primary-soft`
**File:** `app/src/styles/global.css:131-136`, used in `ServiceDetailPage.tsx:147`
**Fix:** add a `.link-on-dark` class; reserve `link-on-light` for light surfaces.

---

## 2. Architectural rewrite plan

### 2.1 Component tree

```
<App>
  ├─ <LanguageProvider>          // i18n context
  │   ├─ <ScrollToTop />         // resets scroll on route change
  │   ├─ <a href="#main"> skip-link
  │   ├─ <SiteHeader />          // single-row, sticky, mega-dropdown
  │   ├─ <main id="main">
  │   │   └─ <Suspense>
  │   │       └─ <Routes>
  │   │           ├─ "/"          → <HomePage/>
  │   │           ├─ "/about"     → <AboutPage/>
  │   │           ├─ "/solutions" → <SolutionsIndexPage/>
  │   │           ├─ "/solutions/:cat" → <CategoryPage/>
  │   │           ├─ "/solutions/:cat/:slug" → <ServiceDetailPage/>
  │   │           ├─ "/products/industrial-chemicals" → <IndustrialChemicalsPage/>
  │   │           ├─ "/contact"   → <ContactPage/>
  │   │           ├─ "/quote"     → <QuotePage/>
  │   │           └─ "*"          → <NotFoundPage/>
  │   └─ <SiteFooter />
```

`HomePage` owns: `<Hero>`, `<TrustStrip>`, `<FeaturedSolutions>`, `<IndustriesBand>`, `<LabPanel>`, `<CtaBanner>`.
`SolutionsIndexPage` owns: `<PageHero>`, `<CategoryGrid>`.
`CategoryPage` owns: `<PageHero>`, `<SolutionGrid>`, `<CrossCategoryNav>`.
`ServiceDetailPage` owns: `<ServiceHero>`, `<ServiceBody>` (overview/benefits/applications), `<SidebarCta>`.
`IndustrialChemicalsPage` owns: `<PageHero>`, `<Toolbar>`, `<FilterChips>`, `<ChemicalTable>` or `<ChemicalCards>` (responsive), `<DisclaimerFootnote>`.
`ContactPage` owns: `<PageHero>`, `<ContactDetails>`, `<ContactForm>`.
`QuotePage` owns: `<PageHero>`, `<QuoteForm>`.

### 2.2 Routing structure

```
/                                  → HomePage
/about                             → AboutPage
/solutions                         → SolutionsIndexPage
/solutions/chemicals               → CategoryPage
/solutions/plants                  → CategoryPage
/solutions/filtration              → CategoryPage
/solutions/diffusers               → CategoryPage
/solutions/separation              → CategoryPage
/solutions/sludge                  → CategoryPage
/solutions/:category/:slug         → ServiceDetailPage
/products/industrial-chemicals     → IndustrialChemicalsPage
/contact                           → ContactPage
/quote                             → QuotePage
*                                  → NotFoundPage
```

Redirect map (handled by `LegacyRedirect.tsx` component that runs `useEffect` and calls `navigate('/…')`):
- `/index.php` → `/`
- `/about-us.php` → `/about`
- `/industrial-chemical.php` → `/products/industrial-chemicals`
- `/services.php` → `/solutions`
- `/contact-us.php` → `/contact`
- `/request-quote.php` → `/quote`
- All `/<slug>.php` (matches `services.ts` legacyPath) → `/solutions/<cat>/<slug>`

### 2.3 State management

- **No global state library.** Use React built-ins only.
- **`useState` + props**: page-local state (search query, category filter, mobile menu open).
- **`useReducer`**: not needed (only the form arrays use plain `useState`).
- **Context**: only `LanguageContext` (existing) + a new `ToastContext` for form success notifications (replaces two `setSent(true)` patterns).
- **URL state**: search query and category filter on `/products/industrial-chemicals` become `?q=…&cat=…` so links are shareable. Use `useSearchParams`.

### 2.4 Data fetching

No backend. All data is **static imports** from `src/data/*.ts` (already in place). Page-level data is `import { solutions } from '@/data/services'`. The `IndustrialChemicalsPage` filters in-memory via `useMemo`.

### 2.5 i18n architecture

Keep `LanguageContext` (Context API). Move dictionaries out of the component file into `src/i18n/dictionaries/en.ts` and `src/i18n/dictionaries/th.ts` for cleanliness. Keep `t(key)` lookup with `en` fallback. Persist `locale` to `localStorage` and reflect in `<html lang="…">` via Helmet. Add `dictionaries/index.ts` with `type Dict = Record<string, string>` and `import type { Locale } from './types'`.

### 2.6 Form handling

RHF + Zod, already in place. Consolidate into a single `useFormWithZod(schema)` helper that wires `zodResolver(schema)` so the two existing forms stay in sync. Move schemas into `src/forms/{contactSchema,quoteSchema}.ts`. Add a `useToast()` hook for success / error toasts.

### 2.7 SEO

- `react-helmet-async` already in place via `main.tsx` `<HelmetProvider>`.
- Per-route `<SEO>` already used; extend it with `image` (uses `/images/logos/og-default.png`), `type` (article for ServiceDetail), and structured data (`application/ld+json`).
- `public/robots.txt`: `User-agent: * / Allow: / / Sitemap: https://www.goodluck-wic.com/sitemap.xml`.
- `public/sitemap.xml`: a static file (built by `scripts/build-sitemap.mjs` or just hand-written since the route set is known).

---

## 3. Sequenced file changes

Each step has a Goal, Files, Concrete changes, and Acceptance criteria.

### Phase A — Foundation (tokens, design system, layout primitives)

#### Step A1: Rewrite `tailwind.config.js` to a sane numeric + named spacing scale
**Goal:** fix broken spacing tokens so `p-4`, `gap-6`, `mt-12` map to the design system.
**Files:** `app/tailwind.config.js` (replace whole file). See Section 4 for exact replacement.
**Acceptance:** `node_modules/.bin/vite build` passes; `p-4 === 16px`, `gap-6 === 24px`, named aliases (`p-lg`, `gap-xl`) still work.

#### Step A2: Add `@tailwindcss/typography` + `@tailwindcss/aspect-ratio`
**Files:** `app/package.json`, `app/tailwind.config.js`.
**Changes:** `npm install --cache /tmp/npm-cache-goodluck @tailwindcss/typography@^0.5.15 @tailwindcss/aspect-ratio@^0.4.2`. Update `plugins` array.
**Acceptance:** `prose` class resolves; `aspect-video` resolves.

#### Step A3: Add `text-balance` utility
**Files:** `app/src/styles/global.css`. Add `.text-balance { text-wrap: balance; }` and apply globally to `h1, h2`.

#### Step A4: Rebuild `mesh-hero` with responsive variants
**Files:** `app/src/styles/global.css` (replace lines 152-174).
**Concrete:**
```css
.mesh-hero {
  background-color: #f5e9d4; /* branded fallback before image loads */
  background-image:
    radial-gradient(120% 80% at 20% 20%, rgba(155,161,249,0.45), transparent 60%),
    radial-gradient(100% 80% at 80% 30%, rgba(14,165,233,0.55), transparent 60%),
    radial-gradient(120% 90% at 50% 90%, rgba(28,30,84,0.95), transparent 70%),
    radial-gradient(80% 60% at 100% 80%, rgba(234,34,97,0.35), transparent 60%);
}
.mesh-hero-lg {
  background-image: url("data:image/svg+xml;utf8,<svg ... preserveAspectRatio='xMidYMid slice'>...</svg>");
  background-size: cover;
  background-position: center 30%;
}
```
**Acceptance:** at 390×800 the mesh is radial-gradient; at 1280×800 it is the SVG with `cover`.

#### Step A5: Add layout primitives to `global.css`
Append `.section-y { @apply py-16 md:py-24; }`, `.section-y-lg { @apply py-20 md:py-28; }`, `.page-hero { @apply mesh-hero pt-28 pb-16 md:pt-32 md:pb-20; }`, `.page-hero-dark { @apply mesh-navy-band pt-28 pb-16 md:pt-32 md:pb-20; }`.
**Acceptance:** replaces per-page `pt-32 pb-20 md:pt-28 md:pb-28` patterns.

### Phase B — Data + i18n

#### Step B1: Split dictionaries out of `LanguageContext.tsx`
**Goal:** make i18n edits a one-file change.
**Files:**
- create `app/src/i18n/types.ts` (`export type Locale = 'en' | 'th'; export type Dict = Record<string, string>;`)
- create `app/src/i18n/dictionaries/en.ts` (move `en` object literal)
- create `app/src/i18n/dictionaries/th.ts` (move `th` object literal)
- create `app/src/i18n/dictionaries/index.ts` (`import { en } from './en'; import { th } from './th'; export const dictionaries: Record<Locale, Dict> = { en, th };`)
- modify `app/src/i18n/LanguageContext.tsx` — remove the inline `en`/`th` constants, import from `dictionaries`, add `localStorage` persistence.
**Concrete changes to `LanguageContext.tsx`:**
```ts
import { dictionaries } from './dictionaries'
const LS_KEY = 'gl-locale'
const initial = ((): Locale => {
  if (typeof window === 'undefined') return 'en'
  const stored = window.localStorage.getItem(LS_KEY)
  return stored === 'th' || stored === 'en' ? stored : 'en'
})()
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(initial)
  const setLocale = (l: Locale) => {
    window.localStorage.setItem(LS_KEY, l)
    setLocaleState(l)
  }
  // ...
}
```
**Acceptance:** changing language persists across `localStorage`; `/th/about` route is auto-redirected to `/about` with locale = `th`.

#### Step B2: Add Thai translations for all English keys
**Goal:** no `key` fallback strings leak.
**Acceptance:** `dictionaries/en.ts` keys === `dictionaries/th.ts` keys. Verify with `comm -23 <(jq -r 'keys[]' en.json | sort) <(jq -r 'keys[]' th.json | sort)` returning empty.

#### Step B3: Extract form schemas
**Goal:** re-usable, testable form validation.
**Files:** create `app/src/forms/contactSchema.ts`, `app/src/forms/quoteSchema.ts`, `app/src/forms/useZodForm.ts`.
**Acceptance:** ContactPage and QuotePage import the schemas; remove inline `z.object({...})` blocks.

#### Step B4: Add legacy redirect data + helper
**Goal:** route map for legacy PHP URLs.
**Files:** create `app/src/data/legacyRedirects.ts` (array of `{ from, to }`), create `app/src/components/LegacyRedirect.tsx`.
**Acceptance:** visiting `/boiler-water-treatment-chemical.php` in dev redirects to `/solutions/chemicals/boiler-water-treatment-chemical`.

### Phase C — Core components (Header, Footer, Hero, Card, Form, Toast)

#### Step C1: Rewrite `Header.tsx` — single-row desktop + clean mobile drawer
**Goal:** collapse utility bar, collapse mega-menu into hover dropdown.
**Files:** `app/src/components/Header.tsx` (rewrite).
**Shape:** single `<header className="sticky top-0 z-40 bg-canvas/95 backdrop-blur border-b border-hairline">`. Single row: logo · nav (Home, About, Solutions [hover dropdown], Industrial Chemicals, Contact) · locale toggle · CTA · mobile hamburger. Utility email/phone move to Footer (already there). Mobile drawer uses `<dialog>` with `aria-modal`, ESC-to-close, focus trap. Targets: 64 px desktop, 60 px mobile.
**Acceptance:** header never exceeds 64 px desktop; exactly one nav row.

#### Step C2: Rewrite `Hero.tsx`
**Goal:** one screen height, not two.
**Files:** `app/src/components/Hero.tsx` (rewrite). Create `app/src/components/home/TrustStrip.tsx`.
**Shape:** `outer <section className="relative isolate mesh-hero mesh-hero-lg overflow-hidden">`; inner content `min-h-[480px] md:min-h-[520px] lg:min-h-[560px]` (no padding-as-height). Background video `md:block lg:block` (smaller poster at md). Heading `text-display-md md:text-display-lg lg:text-display-xl xl:text-display-xxl text-ink max-w-4xl text-balance`. Trust stats strip extracted.
**Acceptance:** at 390×800 H1 above fold; at 1280×800 H1 + subtitle + CTAs in one screen.

#### Step C3: Extract `<PageHero>` — see Phase E acceptance. Replace inline section heroes.
#### Step C4: Rewrite `Footer.tsx` — render address as `{addressLines.map(l => <span className="block">{l}</span>)}`. Reduce to 3 columns: Brand+address / Sitemap / Contact.
**Acceptance:** no mid-postal-code wrap at 360 px.
#### Step C5: Extract card primitives — `app/src/components/cards/FeatureCard.tsx`, `app/src/components/cards/CtaCard.tsx`. `FeatureCard` is `flex flex-col h-full`, `Learn more` row `mt-auto pt-6`.
#### Step C6: `<Toast>` system — `app/src/components/{Toast,ToastProvider}.tsx`, `app/src/hooks/useToast.ts`. Forms call `toast.success('Sent!')`.
#### Step C7: `<Button>` component — `app/src/components/Button.tsx`. API: `<Button variant="primary|secondary|on-dark|ghost" size="sm|md|lg" as={Link} to="…">`. Used by Header CTA, Hero CTAs, Footer back-to-top, all form submits.

### Phase E — Home + Solutions + Service detail

#### Step E1–E4: Rebuild HomePage, SolutionsIndexPage, CategoryPage, ServiceDetailPage
**Goal:** every page uses `<PageHero>` / `<FeatureCard>` / `<SectionY>`; service detail has sticky sidebar CTA.
**Files:** rewrite `app/src/pages/HomePage.tsx`, `SolutionsIndexPage.tsx`, `CategoryPage.tsx`, `ServiceDetailPage.tsx`. Create `app/src/components/home/{IndustriesBand,LabPanel,TrustStrip,CtaBanner}.tsx` and `app/src/components/service/{ServiceHero,ServiceBody,SidebarCta}.tsx`.
**HomePage structure:** `<Hero>`, `<TrustStrip>`, `<FeaturedSolutions section-y-lg>`, `<PartnerLogos>`, `<IndustriesBand section-y-lg>`, `<LabPanel section-y-lg>`, `<CtaBanner>`.
**ServiceDetailPage:** `<ServiceHero>` (PageHero variant with optional `backgroundImage`), `<ServiceBody>` (prose for description + benefits/applications lists), `<SidebarCta>` (sticky on lg, contains both quote CTA card and related-solutions list).
**Acceptance:** at 1024 px home H1 is above fold, featured grid 3 cols equal heights. At 1280 px service body 2/3 width, sidebar 1/3 and `sticky top-6`.

### Phase F — Industrial Chemicals catalog

#### Step F1: Rewrite `IndustrialChemicalsPage.tsx` with responsive card+table switch
**Goal:** readable on phones AND sortable on desktop.
**Files:** rewrite. Create `app/src/components/chemicals/{ChemicalTable,ChemicalCardList,FilterChips,Toolbar}.tsx`.
**Concrete:** at `< md` render `<ChemicalCardList>` (one card per row with title + category badge + chips), at `md+` render `<ChemicalTable>` (existing layout). Filter state via `useSearchParams` so `?q=…&cat=acid` is shareable.
**Acceptance:** at 390 px, each chemical is readable without horizontal scroll; `?cat=acid` filter persists via URL; deep link works.

#### Step F2: Build out `industrialChemicals.ts` data
**Goal:** complete catalog (49 services images suggest ~25 chemicals).
**Files:** modify `app/src/data/industrialChemicals.ts`. Fill in `casNumber`, `description`, `applications`, `hazards`; remove `unknown: true` placeholders; sort by category then name.
**Acceptance:** zero `unknown: true` entries; every entry has CAS number.

### Phase G — About + Contact + Quote

#### Step G1–G3: Rewrite About, Contact, Quote
**Goal:** all three use `<PageHero>` and the new `<Button>`/`<Toast>`.
**Files:** rewrite `app/src/pages/{AboutPage,ContactPage,QuotePage}.tsx`. Contact and Quote import shared schemas from `forms/`.
**About:** `<PageHero variant="dark">`, mission/vision 2-col `bento` at `lg`, four-pillars list, at-a-glance bento.
**Contact:** dark `<PageHero>`, contact details (address/phone/email/hours) in 3 stacked cards, form in a **light** `card-feature-light` card (not navy), errors via `<Toast>`, no inline ruby text.
**Quote:** dark `<PageHero>`, single-page form (current fields: name/email/company/phone/category/facility/flow/notes), submit via shared `quoteSchema`, success via `<Toast>` + a confirmation panel.
**Acceptance:** Contact form sits on white panel inside white section, navy reserved for hero only. Quote form category select shows localized labels.

### Phase H — Polish (404, sitemap, robots, performance, accessibility)

#### Step H1: Rebuild `NotFoundPage.tsx` — links to top 5 routes, language-aware labels.
#### Step H2: `app/public/sitemap.xml` + `app/public/robots.txt`.
```xml
<!-- robots.txt -->
User-agent: *
Allow: /
Sitemap: https://www.goodluck-wic.com/sitemap.xml
```
Sitemap includes every Section 2.2 route + all service-detail slugs from `services.ts`.
#### Step H3: JSON-LD via new `jsonLd` prop on `<SEO>`. ServiceDetailPage emits `Service` schema; HomePage emits `Organization`; ContactPage emits `LocalBusiness`.
#### Step H4: Accessibility — every icon-only button has `aria-label`; every form input has `<label htmlFor>`; mobile drawer has `aria-modal="true"`, `role="dialog"`, focus trap; skip-link (already present at `App.tsx:33-38`) verified by tab key.
#### Step H5: Performance — keep `lazy()` per route in `App.tsx`; images use `loading="lazy" decoding="async"`; video keeps `preload="metadata"`. Target gzipped Home chunk < 120 KB.

### Phase I — Build + smoke test

#### Step I1: `node_modules/.bin/tsc -b` → zero errors.
#### Step I2: `node_modules/.bin/vite build` → `dist/index.html` exists, total JS < 400 KB gzipped.
#### Step I3: Route sweep —
```bash
cd app && for p in / /about /solutions /solutions/chemicals /solutions/chemicals/boiler-water-treatment-chemical /products/industrial-chemicals /contact /quote /no-such-page; do
  printf "%-60s %s\n" "$p" "$(curl -s -o /dev/null -w '%{http_code}' http://localhost:5173$p)"
done
```
All return `200` (SPA fallback).
#### Step I4: Visual sweep at 360 / 768 / 1024 / 1440 px widths. Headers are single row, no horizontal scrollbar on `body`.

---

## 4. Layout / spacing token system

The current `spacing` key in `tailwind.config.js` shadows Tailwind's `p-{n}`, `gap-{n}`, `m-{n}` so that `p-4` is `16px` (correct numerically) BUT we lose access to common scale points like `5, 7, 9, 10, 11, 12, 14, 16`. The fix is: **define a default Tailwind spacing scale in pixels (0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 14, 16, 20, 24, 28, 32, …) AND also expose named semantic aliases (xxs, xs, sm, md, lg, xl, xxl, section) as utility classes**.

**Exact replacement** for the relevant block in `app/tailwind.config.js`:

```js
theme: {
  spacing: {
    0: '0px',
    px: '1px',
    0.5: '2px',
    1: '4px',
    1.5: '6px',
    2: '8px',
    2.5: '10px',
    3: '12px',
    4: '16px',
    5: '20px',
    6: '24px',
    7: '28px',
    8: '32px',
    10: '40px',
    12: '48px',
    14: '56px',
    16: '64px',
    20: '80px',
    24: '96px',
    28: '112px',
    32: '128px',
    40: '160px',
    48: '192px',
    56: '224px',
    64: '256px',
    // semantic aliases (these also become Tailwind classes like p-xs, gap-md)
    xxs: '2px',
    xs: '4px',
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '24px',
    xxl: '32px',
    section: '96px',
    hero: '160px',
  },
  extend: {
    borderRadius: { /* unchanged */ },
    boxShadow:    { /* unchanged */ },
    fontFamily:   { /* unchanged */ },
    fontSize:     { /* unchanged */ },
    colors:       { /* unchanged */ },
    maxWidth:     { /* unchanged */ },
    keyframes:    { /* unchanged */ },
    animation:    { /* unchanged */ },
  },
}
```

Result: `p-4` is `16px` ✓, `gap-6` is `24px` ✓, `mt-12` is `48px` ✓, AND `p-lg` is `16px`, `gap-xl` is `24px`. The team can use either numeric or named classes. The Linear spec's `{spacing.lg}` (24 px) becomes `xl`, `{spacing.xxl}` (48 px) becomes `12` — note the offset between Linear's naming and ours; that's fine because the comment header documents the mapping.

---

## 5. Type system

Interfaces live next to the data they describe. Reusable cross-domain types live in `app/src/types.ts`.

**`app/src/types.ts`** (new):
```ts
import type { Locale } from '@/i18n/types'
export type { Locale }

export interface Localized { en: string; th: string }
export type LocalizedKey<T extends string> = `${T}.${Locale}` // not used yet, placeholder for runtime typed keys
```

**`app/src/data/site.ts`** — already typed as a const literal; add explicit `interface`:
```ts
export interface SiteConfig {
  name: string
  shortName: string
  url: string
  founded: number
  heroVideoMp4: string
  heroPoster: string
  contact: {
    addressLines: string[]
    phones: string[]
    emails: { sales: string; info: string; marketing: string }
    mapEmbedSrc: string
  }
  social: { facebook: string }
  formEndpoint: string
}
export const site: SiteConfig = { /* unchanged */ }
```

**`app/src/data/services.ts`** — extend `Solution`:
```ts
import type { Localized } from '@/types'
export type SolutionCategory = 'chemicals' | 'plants' | 'filtration' | 'diffusers' | 'separation' | 'sludge'
export interface SolutionSpec { label: string; value: string }
export interface Solution {
  slug: string
  title: string
  category: SolutionCategory
  icon: string               // lucide-react name
  hero?: string              // path under /public
  tagline: Localized | string  // accept legacy plain string for migration
  description: Localized | string
  benefits: (Localized | string)[]
  specs?: SolutionSpec[]
  applications: string[]
  legacyPath?: string
}
export interface CategoryLabel { en: string; th: string }
export const CATEGORY_LABELS: Record<SolutionCategory, CategoryLabel> = { /* unchanged */ }
```

**`app/src/data/industrialChemicals.ts`** — extend:
```ts
export interface IndustrialChemical {
  id: string
  name: string
  category: IndustrialChemicalCategory
  casNumber?: string
  packingSizes: string[]
  packaging?: 'drum' | 'bag' | 'box' | 'can' | 'tote'
  description?: string
  source?: string
  hazards?: string[]
  applications?: string[]
  unknown?: boolean
}
export type IndustrialChemicalCategory =
  | 'acid' | 'alkali' | 'salt' | 'oxide' | 'fluoride'
  | 'solvent' | 'biocide' | 'flocculant' | 'coagulant' | 'specialty'
```

**`app/src/data/customers.ts`** — keep as-is.

**`app/src/data/legacyRedirects.ts`** (new):
```ts
export interface LegacyRedirect { from: string; to: string }
export const legacyRedirects: LegacyRedirect[] = [ /* … */ ]
```

---

## 6. Risk register

| # | Risk | Mitigation |
|---|------|------------|
| R1 | Inter has solid Thai coverage but **letter-spacing** of `display-xxl` (-1.4 px) tightens Thai vowels and may overlap. | At Thai locale, drop letter-spacing to `0` for `display-xxl` via `html[lang="th"] .display-xxl { letter-spacing: 0; }`. Also bump Thai heading line-height +0.05. |
| R2 | Build size creeps — current `IndustrialChemicalsPage` pulls all 90 KB of `framer-motion` for one fade-in. | Confirm framer-motion is tree-shaken correctly by Vite (it is, but verify per-chunk after Phase E). Code-split `framer-motion` via `React.lazy(() => import('framer-motion'))` only where used. |
| R3 | Legacy redirect collisions — `/index.php` AND `/` should map to `/`; both must not redirect to each other. | `LegacyRedirect` component only runs when `pathname.endsWith('.php')`. |
| R4 | Mesh SVG is a 2 KB inline data URI; loading it on every page CSS parse is fine, but the radial-gradient fallback will flash before SVG loads. | The `background-color` fallback in A4 eliminates the flash. |
| R5 | Hero video is 1.5 MB on first paint and only shows on `lg`. Mobile users on 4G will still download it if the markup is sent. | The `<video>` is `hidden lg:block` so it's NOT in mobile DOM (the class hides via `display:none` which most browsers respect for media). Confirm via DevTools network panel that mobile does not download the mp4. If it does, swap to `<source media="(min-width: 1024px)" src=…>` inside a `<picture>`. |

---

## 7. Verification plan

After every phase A through H step:

1. **Dev server check**: dev server is already running at `http://localhost:5173`. After each step, curl the affected routes:
   ```bash
   curl -s -o /dev/null -w "%{http_code}\n" http://localhost:5173/<route>
   ```
   Expect `200`.
2. **HMR smoke**: open `http://localhost:5173/` in browser, confirm no red overlay, confirm new content visible.
3. **Build check**:
   ```bash
   cd app && node_modules/.bin/vite build 2>&1 | tail -20
   ```
   Expect no errors. Compare chunk sizes before/after.
4. **Type check**:
   ```bash
   cd app && node_modules/.bin/tsc -b 2>&1 | tail -10
   ```
   Expect zero errors.
5. **Route-by-route curl loop** (after Phase I3):
   ```bash
   cd app && for p in / /about /solutions /solutions/chemicals /solutions/chemicals/boiler-water-treatment-chemical /products/industrial-chemicals /contact /quote /no-such-page; do
     printf "%-60s %s\n" "$p" "$(curl -s -o /dev/null -w '%{http_code}' http://localhost:5173$p)"
   done
   ```
   All `200` (SPA fallback).
7. **Viewport sweep**: open `http://localhost:5173/` at 360 / 768 / 1024 / 1440 px widths and check: single-line header, hero in one viewport, no horizontal scrollbar on body.

---

Total: ~2900 words.