# Good Luck WIC — Modernised React Frontend

Industrial water-treatment company website, rebuilt as a fast, accessible, SEO-friendly React SPA using the design system extracted from Stripe's DESIGN.md (remapped to a navy + cyan industrial palette via the `awesome-design` skill).

## Stack

- **Vite 5** + **React 18** + **TypeScript**
- **Tailwind CSS 3** (tokens derived from `awesome-design-md/design-md/stripe/DESIGN.md`)
- **React Router v6** for nested routes
- **Framer Motion** for tasteful reveals
- **lucide-react** for icons (replaces the legacy icon-font mess)
- **React Hook Form** + **Zod** for forms
- **react-helmet-async** for per-route SEO
- **Inter** (Google Fonts CDN via `rsms.me/inter`) as the Sohne-analog open-source substitute — supports English + Thai natively

## Setup

```bash
cd app
npm install
npm run dev      # http://localhost:5173
npm run build    # produces ./dist
```

## Folder layout

```
app/
├── index.html                # document shell, Inter font preconnect
├── tailwind.config.js        # all design tokens (navy + cyan remap)
├── src/
│   ├── main.tsx              # entry — BrowserRouter + HelmetProvider
│   ├── App.tsx               # routes + lazy-loaded pages
│   ├── styles/global.css     # component classes (btn-primary-pill, card-*, .mesh-*)
│   ├── i18n/LanguageContext.tsx  # English + Thai dictionaries
│   ├── data/
│   │   ├── site.ts           # address, phones, emails, form endpoint
│   │   ├── services.ts       # 25 service definitions (replaces 25 PHP files)
│   │   ├── industrialChemicals.ts  # chemical catalog seed
│   │   └── customers.ts      # 22 Thai enterprise references
│   ├── components/
│   │   ├── Header.tsx        # sticky nav + mega-menu + locale toggle
│   │   ├── Footer.tsx        # 4-column footer
│   │   ├── Hero.tsx          # gradient mesh hero + trust strip
│   │   ├── SEO.tsx           # per-route Helmet wrapper
│   │   └── ScrollToTop.tsx
│   └── pages/
│       ├── HomePage.tsx
│       ├── AboutPage.tsx
│       ├── ContactPage.tsx
│       ├── QuotePage.tsx
│       ├── SolutionsIndexPage.tsx     # /solutions
│       ├── CategoryPage.tsx          # /solutions/chemicals
│       ├── ServiceDetailPage.tsx     # /solutions/chemicals/boiler-water-treatment-chemical
│       ├── IndustrialChemicalsPage.tsx  # /products/industrial-chemicals (filter+search table)
│       └── NotFoundPage.tsx
```

## Routes

| Path | Page |
|---|---|
| `/` | Home |
| `/about` | About |
| `/contact` | Contact (form + map + addresses) |
| `/quote` | Request a quote (multi-step form) |
| `/solutions` | All categories |
| `/solutions/:category` | Category page |
| `/solutions/:category/:slug` | Service detail |
| `/products/industrial-chemicals` | Filterable chemical catalog |

## Design system source

Every color, radius, spacing step, and type role is anchored to:
`/Users/prakhar/Desktop/goodluck/awesome-design-md/design-md/stripe/DESIGN.md`

The Stripe `indigo` primary (`#533afd`) is remapped to water-cyan (`#0ea5e9`) per the user's chosen palette; all other tokens are byte-for-byte from the spec.

## What this app does NOT touch (yet)

- Legacy PHP files (`*.php` at the public root) — kept for SEO fallback until the new SPA is indexed.
- Forms currently post to a placeholder endpoint. Replace `site.formEndpoint` in `src/data/site.ts` with a real Formspree / Web3Forms / API URL.
- Industrial chemicals catalog is seeded from PDFs and the legacy `industrial-chemical.php`. Some entries are marked TBD — to be confirmed by the marketing team.
- Hero / service page images reference legacy asset paths like `/images/services/boiling.jpg`. Copy these into `app/public/images/services/` (or set up a CDN) before launch.

## To deploy

1. `npm run build` → `app/dist/`
2. Drop `dist/` contents at the document root of `goodluck-wic.com` (alongside the legacy PHP files).
3. Add Apache SPA fallback to `.htaccess` so unknown paths fall back to `index.html`:
   ```apache
   <IfModule mod_rewrite.c>
     RewriteEngine On
     RewriteCond %{REQUEST_FILENAME} !-f
     RewriteCond %{REQUEST_FILENAME} !-d
     RewriteRule ^ index.html [L]
   </IfModule>
   ```
4. (Optional) Add canonical redirects from legacy `.php` URLs to the new SPA routes via `.htaccess`.
5. Submit a fresh `sitemap.xml` and `robots.txt` to Search Console.