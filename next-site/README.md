# Fizz. Creative Studio website

Next.js (App Router, TypeScript), plain CSS, no animation library. Turkish is the default language at the root URL; English lives under `/en`, Albanian under `/sq`.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
npm run lint
```

## Where things live

| What | Where |
| --- | --- |
| All copy (TR / EN / SQ), services, process, FAQ, projects, SEO titles and descriptions | `lib/content.ts` |
| Language helpers, route slugs, site URL | `lib/i18n.ts` |
| Metadata, canonical, hreflang, Open Graph | `lib/seo.ts`, each page's `generateMetadata` |
| Sitemap / robots | `app/sitemap.ts`, `app/robots.ts` |
| Organization structured data | `app/[lang]/layout.tsx` |
| Design tokens and all styles | `app/globals.css` |
| Per-project logo and screenshot crop | `components/logos.ts` |
| Contact form UI / server route | `components/ContactForm.tsx`, `app/api/contact/route.ts` |
| Turkish at root, `/en`, `/sq` routing | `proxy.ts` |
| Original assets (never edit) | `public/assets/` |
| Social share image | `public/og/fizz-og.png` (1200x630, uses the original collage and wordmark) |

To add a project, add an entry to `projects` in `lib/content.ts`, its logo/crop in `components/logos.ts`, and its images under `public/assets/projects/`.

## Contact form

The form posts to `/api/contact`, which validates server-side (required fields, email format, length limits, honeypot, minimum fill time, simple per-IP rate limit) and sends through [Resend](https://resend.com).

1. Create a Resend account and verify a sending domain.
2. Copy `.env.example` to `.env.local` and fill `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM`.
3. Set the same variables on the hosting provider.

Until these are set the route answers `503` and the page shows an honest "form is not connected" message with a `mailto:` link. It never shows a fake success.

Note: the route needs a Node server runtime (Vercel, Netlify, a Node host). It will not run on GitHub Pages, which only serves static files. If the site stays on GitHub Pages, replace the route with a hosted form endpoint or keep the mailto fallback.

## Before launch (missing real inputs)

- Privacy notice (`privacyPage` in `lib/content.ts`) is a draft and marked as such. Fizz. must review it and fill the retention period, then remove the draft banner and the `noindex`.
- No intro video was supplied, so the "Watch our intro" button is not rendered. To add one, put the file in `public/` and add the button and modal in the hero with its real duration.
- No phone numbers or personal emails were supplied; none are shown.
- Resend credentials (see above).
- Confirm `NEXT_PUBLIC_SITE_URL` (defaults to `https://fizzcreativestudio.com`).
- Analytics and cookies are intentionally absent. Add them only with a consent banner and a real configuration.
- The Mbreti i Flokut screenshot shows the clinic's own public phone number as it appears on their live site.

## Card visuals (AI-generated, supplied by Azra)

`public/assets/projects/cards/*-full.webp` are the three complete project cards supplied on 2026-11-29 (image, title, description and button baked in), shown exactly as delivered and only wrapped in a link (`components/ProjectCard.tsx`, `CARD` in `components/logos.ts`). They are AI-generated, not photographs of the real clinic, dog or event, and the BEIM card contains a "1,28B" like badge. Swap them for real photos when available. Case pages still show the real website screenshots.

## Page layouts from the mockup

Services, process, about and contact follow Azra's mockup (paper-scrap service cards with icons, icon blobs joined by arrows, about with collage and facts, contact with icon list). Mockup details that are not real data were not carried over: the "3+ / 200+ / 10+" stats (replaced by true facts: 2 founders, 2 cities, 3 languages) and the placeholder contact details (real email and Instagram are used).

## Art direction layer (decorative graphics)

- `components/Art.tsx`: hand-drawn SVG details (torn paper, brush strokes, tape, arrows, sparks, service and process compositions). Palette colours only, `aria-hidden`.
- `components/Deco.tsx`: supplied collage artwork from `public/assets/studio/` (statue, notebook and coffee, torn-paper arrow, abstract shapes), used unmodified.
- `components/FxInit.tsx`: very light paper parallax (`data-px`), off for reduced motion and below 800px. Arrows and the process line draw once on scroll (`data-draw`, handled in `RevealInit.tsx`).
- Styles live at the end of `app/globals.css`. On mobile most details are hidden. The three supplied studio photos are not used on purpose (they are AI-generated; the brief allows only approved real photos).
