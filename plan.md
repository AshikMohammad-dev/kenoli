# Kenoli Beauty Lounge — Implementation Plan

## Scope

Build a single-page, statically exportable Next.js website for Kenoli Beauty Lounge in Thrissur, Kerala. The experience will be a premium editorial salon site focused on brand discovery and appointment enquiries through WhatsApp and phone. It will not include a backend, database, authentication, payments, scraping, or fabricated business claims.

## Implementation approach

- Use Next.js App Router with TypeScript, strict mode, Tailwind CSS, and `output: "export"` so the production artifact is a deployable `out/` directory.
- Keep all repeated business data in `src/config/business.ts`, and content collections in typed data files under `src/data/`.
- Use a small client-side interaction layer for sticky navigation, mobile drawer, service/category tabs, gallery filtering/lightbox, FAQ accordion, scroll reveals, and appointment form validation.
- Generate WhatsApp enquiry links with `encodeURIComponent`, never store form data, and clearly state that availability is subject to confirmation.
- Mark unverified address, secondary phone, email, social links, hours, map coordinates, testimonials, and real salon photography as owner-confirmation items. Avoid publishing false reviews, prices, credentials, awards, or years.
- Configure static SEO metadata, JSON-LD with only verified facts, a non-indexing demonstration robots policy, and a route manifest.
- Use a generated editorial image set for the demo, with a visible note in the business configuration and README that these visuals are illustrative and must be replaced with approved Kenoli photography before production.

## Design direction

**Movement:** A burgundy-and-champagne editorial beauty journal with asymmetrical compositions, quiet luxury, and Kerala-aware warmth. The supplied WhatsApp reference is the primary brand cue.

**Core principles:** 1) make the logo and wine-red identity unmistakable, 2) give the eye room through ivory whitespace, 3) make every service path lead naturally to a human WhatsApp conversation, 4) be transparent wherever business information is not verified.

**Color philosophy:** Deep burgundy carries confidence and intimacy; wine red adds warmth; champagne gold creates a restrained premium accent; warm ivory makes the page feel tactile rather than clinical; charcoal keeps long-form reading comfortable.

**Layout paradigm:** Editorial split screens and offset image frames rather than centered dashboard cards. Full-bleed moments are followed by quiet text-led pauses, with diagonal or clipped image edges used sparingly.

**Signature elements:** Champagne-gold hairline rules, a circular burgundy logo seal, and thin vertical section labels that echo magazine margins.

**Interaction philosophy:** Interactions should feel like turning a page: soft fades, controlled reveals, clear focus states, and no noisy effects. Reduced-motion users receive the same content without movement.

**Animation:** Use CSS transitions and minimal Motion-style reveal classes; respect `prefers-reduced-motion`. Avoid scroll hijacking, long loading screens, and continuous pulsing.

**Typography system:** Cormorant Garamond for display headlines and editorial labels; Manrope for navigation, body copy, buttons, and form controls. Use oversized but restrained hero type, narrow measure body copy, and wide tracking for eyebrow labels.

**Brand essence:** A premium Thrissur beauty lounge for people who want hair, skin, and makeup experiences shaped around their own style. Personality: poised, warm, considered.

**Brand voice:** Sensory, confident, and personal without overpromising. Example lines: “A new chapter in fashion begins.” and “Come as you are. Leave feeling unmistakably you.”

**Wordmark & logo:** Reuse the circular Kenoli seal from the supplied reference as the primary mark, paired with a restrained wordmark lockup rather than redrawing the logo.

**Signature brand color:** `#5C1025` deep burgundy.

## Structure

- `src/app/`: root layout, page, global styles, robots, sitemap.
- `src/components/`: navigation, hero, service cards, bridal band, gallery/lightbox, FAQ, contact, floating actions, appointment form.
- `src/config/`: verified and pending business details, brand tokens, WhatsApp destination.
- `src/data/`: service category content, gallery metadata, FAQ content, and intentionally empty testimonials.
- `public/images/`: cropped supplied logo plus clearly illustrative generated demo imagery.
- `public/manus-routes.json`: source route manifest.
- `tests/`: lightweight Playwright checks for the main conversion and interaction paths.

## Content constraints

Only Kenoli Beauty Lounge, Thrissur, Kerala, India, the primary phone/WhatsApp number `+91 92920 14425`, the business category, and the supplied tagline are treated as verified from the brief. The page will expose confirmation notes in the source configuration and use “Enquire for pricing” rather than invented prices. Testimonials and before/after transformations remain disabled until genuine approved assets exist.

## Delivery workflow

Implement the page, declare the development command, verify HTTP, run lint/typecheck/build, inspect responsive screenshots, run focused Playwright checks, fix critical issues, and commit the finished version to the project’s canonical `main` branch. Do not publish as public production without owner approval.
