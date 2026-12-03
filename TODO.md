# Kenoli Beauty Lounge — Delivery TODO

## 1. Static Next.js foundation and route manifest
- Use Next.js App Router with React and strict TypeScript.
- Configure `output: "export"`, `images.unoptimized: true`, and `trailingSlash: true`.
- Generate a deployable `out` directory and serve a valid `public/manus-routes.json` listing `/`.
- Keep the site statically generated with no backend, database, authentication, payment gateway, API route, or subscription service.

## 2. Brand-led responsive experience
- Reuse the supplied Kenoli circular logo reference.
- Use the specified burgundy, wine, dark burgundy, champagne gold, warm ivory, blush, charcoal, and white palette as design tokens.
- Use an editorial display/body type pairing, generous whitespace, asymmetrical compositions, subtle transitions, accessible focus styles, and intentional mobile layouts.
- Include sticky transparent-to-solid navigation, desktop anchors, mobile menu drawer, skip link, and sticky-header-aware anchor scrolling.

## 3. Core content sections
- Include hero, brand introduction, Hair/Skin/Makeup service categories, bridal and occasion makeup, reasons to choose Kenoli, gallery, appointment enquiry, contact/location, FAQ, footer, floating WhatsApp, and mobile call/WhatsApp/book actions.
- Do not publish fabricated prices, reviews, awards, certifications, staff claims, years, or customer counts.
- Keep testimonials and before/after transformations disabled until genuine approved material is available.
- Clearly identify generated demo visuals as illustrative and list them for replacement before production.

## 4. WhatsApp appointment enquiry
- Implement client-side validation for full name, Indian mobile number, service category, preferred service, future date, preferred time, and optional message.
- On submit, build the structured WhatsApp message and open `https://wa.me/919292014425` using `encodeURIComponent`.
- Never store personal information; explain that availability is subject to confirmation and do not claim the appointment is confirmed.
- Add service-specific enquiry messages and a general floating WhatsApp action.

## 5. Gallery, FAQ, and accessibility interactions
- Add gallery category filtering, keyboard-accessible lightbox, lazy-loaded images, descriptive alt text, and mobile-friendly controls.
- Add an accessible FAQ accordion with answers limited to verified or explicitly pending information.
- Respect reduced-motion preferences and maintain usable keyboard focus order.

## 6. SEO and contact configuration
- Centralise business details and pending owner-confirmation fields in configuration.
- Add static metadata, Open Graph values, non-indexing demonstration robots policy, sitemap, favicon, and BeautySalon JSON-LD using verified facts only.
- Show primary phone/WhatsApp and Thrissur, Kerala location; keep complete address, hours, email, secondary number, socials, and map embed pending verification.

## 7. QA and delivery
- Run lint, typecheck, static build, and focused browser checks for navigation, mobile menu, appointment validation, WhatsApp link generation, gallery filtering, FAQ, and no horizontal overflow.
- Inspect desktop and mobile screenshots and resolve critical layout or console issues.
- Commit the finished source, generated output, tests, README, and owner-confirmation notes to the canonical project branch.
