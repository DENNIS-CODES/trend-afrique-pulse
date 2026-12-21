# TrendWall

A landing page for TrendWall, a product that ranks African fashion looks city by city based on how people respond to them. It ships in English, French and Arabic, with a full right-to-left layout for Arabic.

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS. Every locale is prerendered to static HTML.

| English | Français | العربية |
| ------- | -------- | ------- |
| `/en`   | `/fr`    | `/ar`   |

## Run it

Requires Node 20.9+ and Corepack (bundled with Node).

```bash
corepack enable
yarn install
cp .env.example .env.local
yarn dev
```

Open http://localhost:3000. You are redirected to `/en`, `/fr` or `/ar` based on your browser's language.

| Script           | What it does                                        |
| ---------------- | --------------------------------------------------- |
| `yarn dev`       | Dev server                                          |
| `yarn build`     | Production build                                    |
| `yarn lint`      | ESLint (Next.js core-web-vitals + TypeScript rules) |
| `yarn typecheck` | Generates route types, then runs `tsc`              |
| `yarn format`    | Prettier, with Tailwind class sorting               |
| `yarn test:e2e`  | Builds, starts and tests the production server      |

## Project layout

```
src/
  app/
    [locale]/           layout (sets lang/dir, fonts, metadata), page, 404
    actions/            server action for the waitlist form
    sitemap.ts          sitemap with hreflang alternates
  components/
    sections/           one file per page section
    ui/                 button styles, eyebrow label, status badge
    site-header.tsx     navigation, mobile menu, language switcher
    reveal-observer.tsx scroll reveal for the whole page
  content/              structural data: photos, trends, creators
  i18n/
    config.ts           locales, direction, Accept-Language negotiation
    dictionaries/       en.ts is the source; fr.ts and ar.ts must match its shape
    format.ts           Intl-based number and country-name formatting
  proxy.ts              redirects locale-less URLs to the best locale
e2e/                    Playwright tests
```

## Decisions

**Content is split the way a headless CMS would split it.** `src/content` holds IDs, numbers and references, which are the same in every language. `src/i18n/dictionaries` holds every visible string, alt text included. `fr.ts` and `ar.ts` are typed against `en.ts`, so a missing or misnamed key fails the build. Swapping these files for CMS collections (for example Payload with localised fields) would not change any component.

**Numbers and country names are not translated by hand.** `Intl.NumberFormat` and `Intl.DisplayNames` produce "12.4K" in English, "12,4 k" in French and the Arabic forms, and spell country names per locale. Formatting runs on the server, so client components get finished strings and hydration can't drift between ICU versions.

**Right-to-left support comes from logical CSS.** Components use `ms-*`, `pe-*`, `start-*` and `text-start` instead of left/right, so `dir="rtl"` mirrors the layout without a second stylesheet. Directional icons flip with `rtl:-scale-x-100`. Arabic text gets its own typeface (IBM Plex Sans Arabic), more line height and no letter-spacing, since letter-spacing breaks the joins between Arabic letters. The creator tabs mirror their arrow keys in RTL. The headline is not animated letter by letter, because splitting Arabic words into separate letters breaks them.

**Most of the page is server-rendered.** Client components are limited to what needs state: the header (menu), the country explorer, the creator tabs, the waitlist form and the reveal observer. Scroll reveals use one `IntersectionObserver` and a `data-reveal` attribute, so the sections stay server components and no animation library is needed. Reduced-motion users get no motion at all, and a `<noscript>` rule keeps content visible without JavaScript.

**Built for slow mobile networks.** The page is static HTML. Images go through `next/image` (AVIF/WebP, sized per viewport, lazy below the fold). The editorial serif is Georgia, which ships with every OS and costs no download. The Arabic font is only fetched on Arabic pages.

**The waitlist form is secure by default.** A server action validates with zod on the server and works without JavaScript. The form uses `noValidate` so errors appear in the page language rather than the browser's. A honeypot field catches bots, and email addresses are never logged. Signups are forwarded to `WAITLIST_WEBHOOK_URL`; without one, nothing is stored.

**Security headers.** The image optimiser only accepts `images.pexels.com`; a wildcard would let anyone use it as an open proxy. Responses send `nosniff`, frame-deny, referrer, permissions and HSTS headers.

## Accessibility

The tests run [axe](https://github.com/dequelabs/axe-core) against WCAG 2.2 AA in all three languages, on desktop and mobile. The page also has:

- A skip link, visible focus rings and a localised `aria-label` on every landmark
- Toggle buttons with `aria-pressed` for the country picker, and WAI-ARIA tabs with roving focus for creators
- A mobile menu with `aria-expanded` that closes on Escape
- A ranked `<ol>` for the wall, a `<table>` with row headers for the city snapshot, and written alt text for every photo in every language
- Form errors linked with `aria-describedby` and announced through `role="alert"`

## Tests

`yarn test:e2e` builds the app and runs Playwright against the production server on desktop Chrome and a Pixel 7 viewport. It covers:

- Locale negotiation from `Accept-Language`, plus the localised 404
- `lang`/`dir` attributes and a mirrored layout in Arabic
- The language switcher, and locale-aware numbers and country names
- Wall ranking, the country picker, keyboard tabs (including RTL) and the mobile menu
- The waitlist with and without JavaScript, including localised errors
- No horizontal scrolling in any locale, and the axe scans above

## Content

All names, numbers and trends are placeholder data for the demo. Photos come from [Pexels](https://www.pexels.com) under the Pexels License.

## License

[MIT](LICENSE)
