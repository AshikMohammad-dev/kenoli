# Kenoli Beauty Lounge — Official Website

A premium, static Next.js website for Kenoli Beauty Lounge, Thrissur, Kerala. The site is designed around the supplied WhatsApp Business reference and converts visitors into appointment enquiries through WhatsApp and direct phone calls.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. For the production static artifact:

```bash
npm run lint
npm run typecheck
npm run build
```

The deployable output is written to `out/`.

## Local image assets

All website images are bundled locally in one folder: `public/images/kenoli/`. This includes the Kenoli logo, hero image, Hair, Skin, Bridal, and salon interior visuals. The ZIP can be downloaded, extracted, and run without relying on remote image URLs.

The five photography assets are clearly labelled as illustrative demo visuals in source configuration. Replace them with approved Kenoli photography before publishing the official production site. The circular logo is derived from the supplied WhatsApp reference.

## Deployment

The project uses `output: "export"` and can be hosted on Vercel, Netlify, Cloudflare Pages, or conventional static hosting. Use `npm run build` as the build command and `out` as the output directory.

## Content approval before production

The only business details treated as verified in this first build are the salon name, primary phone/WhatsApp number, Thrissur/ Kerala location, service categories, and tagline supplied in the brief. The complete address, secondary number, email, social URLs, opening hours, exact map pin, testimonials, pricing, credentials, awards, and staff details remain marked as owner confirmation items in `src/config/business.ts`.

## QA

Focused browser checks live in `tests/kenoli.spec.ts`. Run them with:

```bash
npx playwright test
```

No customer form data is stored locally or server-side. The appointment form composes a WhatsApp message and opens the official WhatsApp destination; availability is still confirmed by the salon.
