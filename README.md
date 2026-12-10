# ZaksonTech

Marketing website for ZaksonTech, an IT consultancy. Built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com), output as a fully static site.

> Most copy, services, case studies and contact details are **placeholders** and are marked on the page with an amber "to be confirmed" badge (`src/components/GuessNote.astro`) and `GUESS` comments in the source.

## Getting started

Requires Node.js 22.23.4 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run preview  # serve the production build
npm run check    # type-check .astro and .ts files
```

## Structure

| Path | What it holds |
| --- | --- |
| `src/data/site.ts` | Site name, tagline, contact details, navigation |
| `src/data/services.ts` | Service lines shown on Home and Services |
| `src/data/caseStudies.ts` | Case studies (each gets a page at `/case-studies/<slug>`) |
| `src/layouts/BaseLayout.astro` | Root layout: `<head>`, header, footer. Extra head tags go in the `head` slot |
| `src/components/` | Header, footer, page header, CTA band, placeholder badge |
| `src/pages/` | Home, Services, About, Case studies, Contact, 404 |
| `src/styles/global.css` | Tailwind import and brand colour tokens |

## Deploying

- **Netlify**: connect the repo; `netlify.toml` already sets the build command and `dist` publish folder.
- **Vercel**: import the repo; the Astro preset is detected automatically, no adapter needed.

Update `site` in `astro.config.mjs` and the sitemap line in `public/robots.txt` once the real domain is known.
