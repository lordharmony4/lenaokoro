# Lena Okoro: Clarity & Content Coach

A multi-page personal brand website built with Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion and Lucide.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit content

Everything visible on the site lives in `src/data/content.ts`: name, copy, services and prices, journal articles, resources, FAQs, testimonials, WhatsApp number, email, social links and image URLs. Components never need to change for a content update.

- **Add a service:** add an object to `services.items` with a unique `slug`. Its page at `/work/<slug>`, the menu, footer, sitemap and contact form update automatically.
- **Add an article:** add an object to `journal.posts`. Its page at `/journal/<slug>` is generated at build time.
- **Forms:** set `site.forms.endpoint` to a Formspree, Getform or Basin URL to receive messages by email. With it empty, the contact form opens WhatsApp with the message prefilled and the newsletter form opens an email.

- WhatsApp number: digits only, international format (`site.whatsapp.number`).
- Images: any `images.unsplash.com` URL works. To use another host, add it to `remotePatterns` in `next.config.mjs`.

## Edit the design

Colors, fonts and spacing are defined once in `tailwind.config.ts` and `src/app/globals.css`.

| Token | Value |
| --- | --- |
| `sand` | `#f7f4ef` background |
| `ink` | `#1f1c19` text |
| `clay` | `#b07d5a` accent |

## Structure

```
src/
  app/
    page.tsx              home
    about/                about page
    work/ + [slug]/       services index and detail pages
    journal/ + [slug]/    articles index and article pages
    resources/            free tools
    contact/              form, details, FAQ
    sitemap.ts, robots.ts, not-found.tsx
  components/   Header (menu), Footer, PageHero (colour tones), sliders, marquees, Reveal
  data/         content.ts, the single source of truth
  lib/          whatsapp.ts, link builder
```

All sample names, publications, articles and testimonials are fictional. Replace them before using the site for a real client.

## Deploy to Netlify

1. Push the repository to GitHub.
2. In Netlify choose **Add new site, Import an existing project** and select it.
3. Keep the detected settings (`npm run build`). Netlify's Next.js runtime is applied automatically.

Set `site.url` in `content.ts` to your final domain so canonical and social metadata are correct.
