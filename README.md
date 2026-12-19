# Good Luck Wide Infinity Co., Ltd. — website

Rebuild of **goodluck-wic.com**, a Bangkok industrial water-treatment and
chemicals supplier, replacing the previous PHP site.

React 18 + TypeScript + Vite + Tailwind. Fully bilingual (EN / TH). Builds to
static files — no server runtime required.

---

## Quick start

```bash
cd app
npm install
npm run dev          # http://localhost:5173
```

## Build

```bash
cd app
npm run build        # tsc -b && vite build && prune
npm run preview      # serve the built output on :4173
```

`npm run build` runs three steps:

1. `tsc -b` — typecheck; the build fails on any type error
2. `vite build` — bundle into `app/dist`
3. `scripts/prune-dist.mjs` — strip media that nothing references

`public/` doubles as the project's asset archive: it still holds the scanned
catalogue pages the product data was transcribed from and earlier generations
of imagery. Vite copies all of it, so an unpruned build is ~84 MB of which
~65 MB is never requested. The prune step removes those **from `dist/` only** —
`public/` is left intact.

| | size |
|---|---|
| JS + CSS (the actual download) | ~760 KB, ~155 KB gzipped |
| `dist/` after prune | ~22 MB |
| `dist/` without prune | ~84 MB |

---

## Deploying

The output is plain static files. `app/public/.htaccess` is copied into
`dist/` and handles Apache/LiteSpeed hosting (Hostinger):

- canonical host + HTTPS
- **38 legacy `.php` → new-route 301s**, ordered *before* the SPA fallback
- SPA fallback to `index.html`
- immutable caching for fingerprinted assets, `no-cache` for `index.html`
- compression, security headers, WebP/woff2 MIME types

> The redirect block is **generated**, not hand-written:
> ```bash
> cd app && npm run htaccess
> ```
> It reads the `legacyPath` fields in `src/data/services.ts`, so redirects
> cannot drift from the routes they point at. Re-run it after changing any
> slug or category.

Deploy by uploading the **contents of `app/dist/`** to `public_html/`.
Include the dotfile — `.htaccess` is easy to miss and nothing routes without it.

---

## Layout

```
app/
  src/
    components/     ProcessFlow, ModelTable, ResultsChart, Img, HeroVideo …
    data/           content layer — see below
    pages/          one component per route
    i18n/           EN/TH strings and the locale context
    styles/         design tokens + component classes
  scripts/          gen-htaccess.py, prune-dist.mjs
  public/           static assets + .htaccess
images/, css/, js/  the previous PHP site, kept for reference
```

### The content layer

Everything a visitor reads lives in `src/data/` and is bilingual:

| file | what it holds |
|---|---|
| `services.ts` | 34 products: specs, benefits, process trains, model ranges |
| `industrialCatalog.ts` | the 119-product chemicals catalogue |
| `customers.ts` | 22 named Thai customers and what we supply them |
| `industrialChemicals.ts` | treatment programmes and lab capabilities |
| `site.ts` | company details, contact, social |
| `imageCredits.ts` | photography provenance |

---

## Conventions worth knowing

**Claims must be sourceable.** Published specifications are traceable to the
company's own documents (`website/docs/`) or to the legacy PHP pages. During
the rebuild, 15 of 17 audited specification claims turned out to have no source
at all and were removed rather than left live. If you add a figure, note where
it came from. Source spellings are preserved verbatim and flagged with
`suspectedTypo` rather than silently corrected.

**Third-party results carry attribution structurally.** `ReferenceResults`
exists so partner case studies cannot be rendered without their attribution —
the AeroOptimus savings figures are that partner's Indian installations, not
Good Luck's.

**An animation may never gate visibility.** Reveal effects start *visible* and
animate as an enhancement. An earlier implementation relied on
`IntersectionObserver` to restore `opacity: 0`; when the observer did not fire,
22 of 23 animated blocks stayed permanently invisible. Anything scroll-driven
needs a failsafe.

**Images go through `<Img>`.** It emits `<picture>` with a WebP source and the
original as fallback. A `<picture>` does *not* fall back to `<img>` when a
`<source>` 404s, so a missing `.webp` renders as a broken image; `Img` detects
that and retries. Generate siblings for any new raster:

```bash
cd app/public && cwebp -q 82 -m 6 path/to/image.jpg -o path/to/image.webp
```

**Diagrams beat wrong photographs.** Where no honest photo of a product exists
— robotic sludge ROVs, screw presses, diffusers — the page leads with a
`ProcessFlow` diagram built from real process copy instead of vaguely
industrial stock.

---

## Known gaps

- Several products still carry photography that does not depict them. Real
  photos, or dealer imagery from AeroOptimus / Thermax / Scogen / Zondex, would
  resolve this better than any stock library.
- Meta tags are applied client-side. Google executes JS and will see them, but
  most social-preview scrapers do not — pre-rendering each route to static HTML
  is the fix.
- Two details need confirming from the business: the legal name (*Wide
  Infinite* on the marketing collateral vs *Wide Infinity* on the site and in
  the PDFs) and which phone number is current — the one on the site appears in
  none of the source documents.
