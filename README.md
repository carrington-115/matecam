# Matecam website

Marketing website for **Matecam**, a technology consulting firm. Built with
[Next.js](https://nextjs.org) (App Router), React, TypeScript and Tailwind CSS,
using [shadcn/ui](https://ui.shadcn.com) components on Base UI.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Home: hero, services, audiences, process, stats, case studies, testimonials, FAQ |
| `/about` | Hero, founder's letter, mission, values, FAQ |
| `/services` | Grid of all services |
| `/services/[slug]` | One page per service: hero, customer logos, how teams use it, benefits, tools, customer stories, FAQ, CTA |
| `/customers`, `/contact` | Starter pages, still to be filled in |

All pages are available in English and French.

The seven services are `web-design`, `web-applications`, `mobile-applications`,
`desktop-applications`, `machine-learning-applications`,
`machine-learning-and-data` and `cloud-infrastructure-and-automation`.

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts: `npm run build`, `npm start`, `npm run lint`.

> This project uses a newer Next.js with breaking changes (see `AGENTS.md`).
> The docs for the installed version are in `node_modules/next/dist/docs/`.

## Project structure

```
src/
  app/                    routes (about, services, services/[slug], ...)
  components/
    home/                 home sections, shared Hero, FAQ and content data
    services/             service page sections and the content in data.ts
    ui/                   shadcn/ui primitives
  lib/seo.ts              metadata + link-preview helper
public/
  images/                 Unsplash photos used across the site
  logos/                  placeholder customer logos
  og/                     link-preview images (one per page)
```

### Editing content

- **Service pages:** all copy, images, benefits, FAQs and customer stories live
  in `src/components/services/data.ts`. The service list itself is in
  `src/components/home/content.ts`.
- **About page:** the founder's name and letter, mission, values and FAQs are
  at the top and in the body of `src/app/about/page.tsx`.
- **Placeholders to replace before launch:** customer logos in `public/logos`
  (real brand marks, not real customers), customer stories and names, and the
  stats and case studies on the home page.

Photos are from [Unsplash](https://unsplash.com) and used under the
[Unsplash License](https://unsplash.com/license).

## Languages (English / French)

English is the default. A language dropdown in the header switches the whole
site to French, and the choice is remembered in the browser (localStorage).

- Content is written in English in the code. Wrap text as `<T>English text</T>`
  (or `useT()("English text")` in client code) and add the French in
  `src/lib/fr.ts` (site and home content) or `src/lib/fr-services.ts` (service
  pages), keyed by the exact English text. Anything without a French entry
  falls back to English.
- After adding or changing text, run `node scripts/i18n-check.cjs` to list
  missing or misspelled translations.
- Not translated yet: image alt text, page titles and link-preview text
  (these stay in English).

## Link previews (Open Graph)

Each page declares its own title, description and preview image through
`pageMetadata()` in `src/lib/seo.ts`. The images in `public/og/*.jpg` are
1200×630 screenshots of each page's top section, so shared links in WhatsApp,
Slack, LinkedIn and similar apps show the real design.

- Set `NEXT_PUBLIC_SITE_URL` (for example `https://matecam.com`) in production.
  Preview tags need absolute URLs. On Vercel, the production domain is used
  automatically when it is not set.
- The images are static. After changing the top of a page, capture a new
  1200×630 screenshot and replace its file in `public/og`.

## Deployment and previews

The site is deployed on [Vercel](https://vercel.com). The workflow in
`.github/workflows/vercel-preview.yml` runs lint and a type check, then deploys
a **preview** for every pull request and every push to a branch other than
`main`. For pull requests, the preview URL is posted as a comment.

### One-time setup

1. Create a Vercel project for this repository (or run `npx vercel link`
   locally). Linking writes `.vercel/project.json`, which contains your
   `orgId` and `projectId`.
2. Create a Vercel access token at <https://vercel.com/account/tokens>.
3. In GitHub, go to **Settings > Secrets and variables > Actions** and add:
   - `VERCEL_TOKEN`
   - `VERCEL_ORG_ID`
   - `VERCEL_PROJECT_ID`
4. Optional: in Vercel, turn off the built-in Git integration deployments
   (Project Settings > Git) if you only want the GitHub Actions previews, to
   avoid duplicate deployments.

Production deploys are not part of this workflow. Pushes to `main` are
deployed by Vercel's own Git integration if it is enabled.
