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
| `src/data/integrations.ts` | Form, booking and analytics settings (read from env vars) |
| `src/styles/global.css` | Tailwind import and brand colour tokens |

## Consultation form, booking and analytics

All three use free services and are switched on with environment variables (see `.env.example`). Set them in `.env` locally and in your host's environment settings (Netlify: *Site configuration > Environment variables*), then redeploy. The site builds and works without them.

| Variable | Service | What it does | Without it |
| --- | --- | --- | --- |
| `PUBLIC_WEB3FORMS_ACCESS_KEY` | [Web3Forms](https://web3forms.com) (free) | Emails each consultation request to you | Contact page shows an email link instead of the form |
| `PUBLIC_CAL_BOOKING_URL` | [Cal.com](https://cal.com) (free) | "Book a call" buttons on Contact and the thank-you page | Buttons are hidden |
| `PUBLIC_CF_ANALYTICS_TOKEN` | [Cloudflare Web Analytics](https://www.cloudflare.com/web-analytics/) (free, no cookies) | Page-view analytics, production builds only | No analytics script |

The form submits in the background and shows a confirmation inline; without JavaScript it posts normally and lands on `/contact/thanks`. A hidden honeypot field filters basic spam.

## SEO

`BaseLayout` sets the title, description and canonical URL, and `src/components/Seo.astro` adds Open Graph / Twitter cards (using `public/og-image.png`) and schema.org `ProfessionalService` structured data built from `site.ts`. Pass `noindex` to `BaseLayout` to keep a page out of search results, and `image` to use a different share image.

## Deploying

- **Netlify**: connect the repo; `netlify.toml` already sets the build command and `dist` publish folder.
- **Vercel**: import the repo; the Astro preset is detected automatically, no adapter needed.

Update `site` in `astro.config.mjs` and the sitemap line in `public/robots.txt` once the real domain is known.
