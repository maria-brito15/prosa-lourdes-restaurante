# Prosa Lourdes Restaurante

[Português](README.md) · **English**

A static, mobile-first one-page site for a restaurant serving home-style Minas Gerais food in Lourdes, Belo Horizonte. Built with Astro 7, strict TypeScript and Tailwind CSS 4, with iFood, WhatsApp and Google Maps integration and deployment on Netlify.

![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Playwright](https://img.shields.io/badge/tests-Playwright_+_axe--core-2EAD33?logo=playwright&logoColor=white)
![Node](https://img.shields.io/badge/node-%E2%89%A522.12-339933?logo=nodedotjs&logoColor=white)

**Demo:** https://prosalourdesrestaurante.netlify.app/ (in Portuguese)

## Contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Implementation decisions](#implementation-decisions)
- [Images](#images)
- [SEO and metadata](#seo-and-metadata)
- [Accessibility and performance](#accessibility-and-performance)
- [Tests](#tests)
- [Deployment](#deployment)

## Features

- Menu by category and a gallery with filter and lightbox
- Orders through iFood and reservations through WhatsApp
- Map, address and opening hours
- Testimonials from public reviews
- Shortcut bar on mobile

## Tech stack

| Layer | Choice |
|---|---|
| Framework | [Astro 7](https://astro.build/), `output: 'static'`, no client-side UI framework |
| Language | TypeScript (`strict`), checked with `astro check` |
| Styles | Tailwind CSS 4 via `@tailwindcss/vite` and design tokens in CSS custom properties (`tokens.css`) |
| Typography | Fraunces and DM Sans via `@fontsource-variable`, self-hosted |
| Interaction | [Motion](https://motion.dev/) (word-by-word reveal, filters and lightbox) and minimal TypeScript scripts |
| Icons | `@lucide/astro`, inline SVG rendered at build time |
| Images | `astro:assets` (`<Picture>`, responsive AVIF/WebP) with a graphic placeholder per slot |
| SEO | `@astrojs/sitemap`, generated `robots.txt`, JSON-LD `Restaurant` |
| Tests | Playwright (e2e) and `@axe-core/playwright` (WCAG A/AA) |
| Hosting | Netlify, with security and cache headers in `netlify.toml` |

## Getting started

```bash
git clone https://github.com/maria-brito15/prosa-lourdes-restaurante.git
cd prosa-lourdes-restaurante
npm install          # Node ≥ 22.12
npm run dev          # http://localhost:4321
npm run check        # astro check (types + diagnostics)
npm run build        # outputs dist/
npm run preview      # serves dist/
npm run test:e2e     # build + Playwright + axe
```

Before running the tests for the first time: `npx playwright install chromium`.

## Project structure

```
src/
├── config/business.ts       # single source: address, hours, WhatsApp, iFood, Linktree, messages
│                            #   + derived: fullAddress, mapsLink, mapsEmbed, whatsappUrl(), telUrl
├── data/
│   ├── menu.ts              #   categories, dishes and menu of the day (null = generic notice)
│   ├── gallery.ts           #   filterable gallery (dishes, buffet, salads, space, team)
│   ├── images.ts            #   image slots → file + alt + placeholder label
│   ├── testimonials.ts      #   literal excerpts from public reviews
│   └── team.ts
├── types/business.ts        # contracts (Business, MenuItem, GalleryItem, Testimonial, …)
├── utils/images.ts          # findImage(): import.meta.glob over src/assets/images
├── components/
│   ├── layout/              # Header, Footer, MobileBar
│   ├── sections/            # Hero, About, Delivery, Reservations, Menu (+ Gallery), Philosophy,
│   │                        #   Testimonials, Location, FinalCta, Marquee
│   └── ui/                  # Photo (photo or placeholder), Logo
├── layouts/BaseLayout.astro # <head>, Open Graph, JSON-LD
├── scripts/                 # navigation.ts, gallery.ts, animations.ts
└── styles/                  # tokens.css, global.css, animations.css
tests/                       # site.spec.ts, seo.spec.ts, serve.mjs (static server for dist/)
```

All business data comes from `config/` and `data/`. Sections contain no hand-written address, opening hours or links, and the map, phone and WhatsApp links are derived in `business.ts` itself.

## Implementation decisions

- **No client-side framework JavaScript.** All content is rendered at build time and stays readable without JavaScript. The script sent covers the mobile menu, scroll-spy, contextual bottom bar, gallery and animations, and respects `prefers-reduced-motion`.
- **Null fields are omitted.** When the price, menu of the day or opening hours are `null`, the section shows a neutral notice or hides the information, never an invented value. A test checks that there are no prices in the HTML.
- **Placeholder per slot.** `<Photo>` looks for the file with `import.meta.glob`. If it doesn't exist, it renders an illustrated placeholder in the brand's style with a descriptive `aria-label`. Adding the photo replaces the placeholder without editing components.
- **Accessible gallery.** Filters are `<button aria-pressed>` with Motion transitions. The lightbox uses the native `<dialog>`, with arrow keys, ESC, scroll locking and focus returned to the element that opened it.
- **Contextual bottom bar on mobile.** It appears after the hero and disappears in the final section, using two `IntersectionObserver`s instead of listening to `scroll`.
- **Map without an API key.** Google Maps through an `iframe` with `loading="lazy"` and a directions link built from the address.
- **Typographic reveal.** Headings with `data-split` are split into words on the client and animated in sequence. Without JS, the text stays intact.

## Images

The restaurant's photographs are not versioned (see `.gitignore`). Without them, the build uses the brand's placeholders. With them in `src/assets/images/`, `astro:assets` generates AVIF/WebP at 480–1800 px with explicit `width`/`height`. The Open Graph banner (`public/og-image.png`, 1200×630) is rendered with the site's fonts.

## SEO and metadata

- `<title>`, `description`, canonical and `robots`
- Open Graph and Twitter Card tags, with `og:image` dimensions and `alt`
- JSON-LD `Restaurant`/`LocalBusiness` with `servesCuisine`, `telephone`, `PostalAddress`, `hasMap`, `acceptsReservations`, `paymentAccepted`, `openingHoursSpecification` (generated from the configured hours) and an `OrderAction` whose `EntryPoint` is iFood
- `sitemap-index.xml` via `@astrojs/sitemap` and `robots.txt` generated in `src/pages/robots.txt.ts`

The domain comes from `SITE_URL` or Netlify's `URL` variable. Without a domain, the canonical, absolute OG tags and sitemap are omitted instead of pointing to an invented address.

## Accessibility and performance

- Semantic HTML, a single `h1`, `aria-labelledby` on each section and a "skip to content" link
- AA contrast checked with axe, touch targets of at least 44 px and ratings with `role="img"` and an `aria-label`
- Self-hosted fonts, inlined critical CSS (`inlineStylesheets: 'auto'`) and compressed HTML
- `/_astro/*` served with `Cache-Control: immutable`, plus `nosniff`, `X-Frame-Options`, `Referrer-Policy` and `Permissions-Policy` headers

## Tests

`npm run test:e2e` creates the build and runs the tests against `dist/`, served by `tests/serve.mjs`:

| Suite | Coverage |
|---|---|
| `site.spec.ts` | no console errors; no horizontal overflow across several viewports; axe WCAG A/AA; business links (iFood, WhatsApp, Linktree, Maps); no invented prices, opening hours from the profile and stars only in testimonials; mobile menu; bottom bar after the hero; gallery filter; lightbox (open, navigate, ESC) |
| `seo.spec.ts` | metadata, Open Graph and structured data |

## Deployment

Netlify, with `npm run build` as the build command, `dist/` as the publish folder and Node 24 (see `netlify.toml`). The site is fully static, with no functions and no SPA fallback.

---

Developed by [Maria Brito](https://dudabrito.netlify.app/)

Want to support the developer of this site? [Buy me a coffee on Ko-fi](https://ko-fi.com/dudapbrt) ☕ Donations go to the developer, not to the restaurant.
