# Flowmate — SaaS Landing Page

**Live site:** https://flowmate-fonerge.netlify.app

A landing page for Flowmate, a task management tool for small teams: boards, deadlines and team chat in one calm place.

> Portfolio project by **queencdn**. "Flowmate" is a fictional brand created for demonstration purposes. All names, companies and testimonials are made up.

## Pages

| Page | What's there |
|------|--------------|
| `/` | Hero with an HTML/CSS product mockup, customer logos, bento feature grid, how it works, integrations, testimonials, pricing with monthly / yearly toggle, FAQ, final call to action |
| `/demo` | Demo request form (name, work email, company, team size, comment) with success state |
| `/start` | Sign-up form (email, team name) with a live workspace preview and success state |
| `/changelog` | Product updates by date |
| `404` | Styled not-found page |

## Features

- Dark theme by default, light theme toggle (saved between visits)
- Product UI mockups built in HTML/CSS, no stock images
- Pricing toggle without any UI framework (a few lines of TypeScript)
- Netlify Forms with inline success state and a no-JS fallback
- Subtle scroll reveal and hover states, respects `prefers-reduced-motion`
- SEO: unique titles and descriptions, Open Graph image, sitemap, robots.txt, JSON-LD (Organization, WebSite, FAQPage, Service, BreadcrumbList)
- Lighthouse 100 / 100 / 100 / 100 on mobile and desktop

## Tech Stack

- [Astro](https://astro.build) (static output) + TypeScript
- Tailwind CSS v4 (design tokens in `src/styles/global.css`)
- Lucide icons, Geist + Geist Mono via Fontsource
- Netlify hosting and Netlify Forms

## Getting Started

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # type check + production build to dist/
npm run preview   # preview the production build
```

Content (features, pricing, FAQ, testimonials, changelog) lives in `src/data/`. Brand, URL and SEO defaults are in `src/config/site.ts`.

## Deploy

Netlify builds `main` automatically (`netlify.toml`: `npm run build`, publish `dist`). For forms to work, turn on form detection in Netlify: **Site configuration → Forms → Enable form detection**, then redeploy.

## Author

**queencdn** — turnkey web development
