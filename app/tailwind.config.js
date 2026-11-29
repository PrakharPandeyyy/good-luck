/** @type {import('tailwindcss').Config} */
// Design system: Linear.app primary (dark canvas, hairline ladder, surface panels)
// with Vercel-style display type. Tokens below are merged from
// _/INTEGRATION_PLAN.md (spacing) and _/DESIGN_SPEC.md (colors/type).
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    // Full Tailwind numeric spacing scale + named semantic aliases.
    // This was the root cause of "clumsy / things inside each other" in the
    // previous build: numeric utilities (p-12, mt-32, etc.) had collapsed.
    spacing: {
      0: '0px', 1: '4px', 2: '8px', 3: '12px', 4: '16px', 5: '20px', 6: '24px',
      7: '28px', 8: '32px', 9: '36px', 10: '40px', 11: '44px', 12: '48px',
      14: '56px', 16: '64px', 20: '80px', 24: '96px', 28: '112px', 32: '128px',
      36: '144px', 40: '160px', 44: '176px', 48: '192px', 52: '208px', 56: '224px', 60: '240px', 64: '256px', 72: '288px', 80: '320px', 96: '384px',
      // named aliases used by semantic component classes
      xxs: '2px', xs: '4px', sm: '8px', md: '12px', lg: '16px', xl: '24px', xxl: '32px',
      section: '96px', hero: '160px',
    },
    extend: {
      colors: {
        canvas: { DEFAULT: '#F4F8FC', soft: '#FFFFFF', cream: '#F5E9D4' },
        'surface-1': '#FFFFFF',
        'surface-2': '#EDF3FA',
        'surface-3': '#E1EAF5',
        hairline: { DEFAULT: '#D8E2EE', strong: '#B9C9DD' },
        // ink.subtle darkened from #6E8099 (3.78:1 — failed WCAG AA) to 4.86:1 on canvas.
        ink: { DEFAULT: '#0B2545', muted: '#43597A', subtle: '#5F6E84' },
        // Sampled from Good Luck's own collateral + logo mark, not invented.
        primary: {
          // Derived from the logo mark (#378DD4, HSL 207/65/52), not from the
          // AI-generated posters. `bright` is the logo colour itself.
          DEFAULT: '#1D6098',
          bright: '#368CD4',
          deep: '#144A76',
          press: '#0F395C',
          soft: '#5BA3DD',
          // Text-on-dark-surface blue. `soft` only reaches 3.91:1 on brand-dark;
          // this hits 6.32:1. Use on navy/footer sections, never on light.
          'on-dark': '#7FB0EA',
          subdued: '#E7EEF3',
        },
        accent: {
          DEFAULT: '#D32F2F',
          deep: '#B32424',
          soft: '#F6DADA',
          subdued: '#FDEDED',
        },
        'brand-dark': '#0E2A52',
        success: '#1F9254',
        danger: '#D32F2F',
        warning: '#C77700',
        'inverse-canvas': '#FFFFFF',
        'inverse-ink': '#0B2545',
      },
      // Elevation, finally defined — shadow-level-* was used in 33 places and
      // existed nowhere, so every card was relying on a stray rgba(0,0,0,.4)
      // left over from the old dark theme.
      //
      // Tinted with the ink navy rather than black, and kept deliberately
      // shallow: this is an engineering site, so depth comes from hairline
      // rules and hierarchy, not from floating cards.
      boxShadow: {
        'level-1': '0 1px 2px rgba(11,37,69,0.05)',
        'level-2': '0 2px 8px rgba(11,37,69,0.07)',
        'level-3': '0 12px 32px rgba(11,37,69,0.10)',
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', '"IBM Plex Sans Thai"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      fontSize: {
        // Steps were 48/36/28/22/18 — ratios of 1.33, 1.29, 1.27, 1.22. Too
        // even to establish hierarchy, so every heading carried similar weight
        // and the page relied on boxes to separate ideas instead of type.
        // Widened at the top (1.47, 1.46) and tightened lower down, so a
        // headline is a genuine event and body copy packs in densely.
        'display-xl':  ['56px', { lineHeight: '58px', letterSpacing: '-1.6px', fontWeight: '600' }],
        'display-lg':  ['38px', { lineHeight: '44px', letterSpacing: '-0.9px', fontWeight: '600' }],
        'display-md':  ['26px', { lineHeight: '34px', letterSpacing: '-0.4px', fontWeight: '600' }],
        'heading-lg':  ['20px', { lineHeight: '28px', letterSpacing: '-0.2px', fontWeight: '600' }],
        'heading-md':  ['17px', { lineHeight: '26px', letterSpacing: '-0.1px', fontWeight: '600' }],
        'body-lg':     ['17px', { lineHeight: '26px', fontWeight: '400' }],
        'body':        ['15px', { lineHeight: '24px', fontWeight: '400' }],
        'body-sm':     ['13px', { lineHeight: '20px', fontWeight: '400' }],
        'caption':     ['12px', { lineHeight: '16px', fontWeight: '400' }],
        'micro':       ['11px', { lineHeight: '14px', letterSpacing: '0.4px', fontWeight: '500' }],
        'button':      ['14px', { lineHeight: '20px', fontWeight: '500' }],
        'eyebrow':     ['12px', { lineHeight: '16px', letterSpacing: '1.0px', fontWeight: '500' }],
        'mono':        ['13px', { lineHeight: '20px', fontWeight: '400' }],
      },
      borderRadius: {
        xs: '4px', sm: '6px', md: '8px', lg: '12px', xl: '16px', pill: '9999px',
      },
      boxShadow: {
        'level-1': '0 1px 2px rgba(0,0,0,0.4)',
        'level-2': '0 8px 24px rgba(0,0,0,0.5), 0 2px 6px rgba(0,0,0,0.3)',
        'level-3': '0 24px 48px rgba(0,0,0,0.55), 0 2px 6px rgba(0,0,0,0.4)',
      },
      maxWidth: { container: '1200px', prose: '720px' },
      keyframes: {
        'mesh-fade-in': {
          '0%': { opacity: '0', transform: 'translateY(-8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        reveal: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'mesh-fade-in': 'mesh-fade-in 600ms ease-out both',
        reveal: 'reveal 500ms ease-out both',
      },
    },
  },
  plugins: [],
}