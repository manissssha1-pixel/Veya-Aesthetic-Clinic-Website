# Veya Aesthetic Clinic

A consultation-first aesthetic clinic website and Meta ad funnel, built as a production-quality Next.js
application. Two public routes, a documented lead-automation pipeline, and two ready-to-run Meta ads.

## Live links

- **Homepage:** https://veya-aesthetic-clinic-six.vercel.app/
- **Consultation landing page:** https://veya-aesthetic-clinic-six.vercel.app/consultation
- **Automation diagram:** https://claude.ai/code/artifact/642fa8f7-4231-472f-925c-bdbb499a35be

## Overview

Veya is a fictional premium aesthetic clinic. The brief: build a homepage and a dedicated ad landing
page that feel like they were designed by a human product team for a real clinic — calm, editorial,
medically responsible — while remaining fully implemented, accessible, and deployable, not a mockup.

- **Homepage** (`/`) — full brand site: philosophy, consultation-first positioning, treatment overview,
  an editorial visual break, differentiators, FAQ, and a closing CTA.
- **Consultation landing page** (`/consultation`) — a focused, single-goal page for a Meta ad campaign,
  with an inline lead-capture form (validation, loading/success/error states).
- **Lead follow-up automation** — a diagrammed n8n pipeline from form submission through CRM storage,
  tagging, notifications, booking-status handling, and error recovery. See
  [`docs/automation-diagram.svg`](docs/automation-diagram.svg) for a static export, or the published
  interactive version linked below.
- **Meta ads** — two complete ads (FlowLedger, Dr. Aarya Mehta Aesthetics) in
  [`docs/meta-ads.md`](docs/meta-ads.md).

## Architecture

Next.js App Router, organized so presentation, content, and route wiring stay separate:

```
src/
  app/
    layout.tsx                 Root HTML shell, fonts, global metadata
    (marketing)/
      layout.tsx                Full site header + footer
      page.tsx                  Homepage
    consultation/
      layout.tsx                Minimal, distraction-free header + footer
      page.tsx                  Landing page
    api/consultation/route.ts   Form submission endpoint (validates + logs)
    icon.tsx, opengraph-image.tsx, sitemap.ts, robots.ts
  components/
    layout/                     SiteHeader, SiteFooter, LandingHeader, LandingFooter
    ui/                         Button, Container, Reveal, Eyebrow, Accordion
    sections/                   Homepage sections
    consultation/                Landing page sections
    forms/                      ConsultationForm
  lib/
    content/                    Copy and structured content (site, treatments, faq)
    utils.ts
docs/                           Automation diagram, Meta ads, AI prompt log, image credits
scripts/                        Playwright-based visual + accessibility QA scripts (dev-only)
```

Two route groups give the homepage and landing page their own header/footer without duplicating the
root layout — the landing page intentionally has no navigation away from the form.

## Technology

- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript** (strict)
- **Tailwind CSS v4** — design tokens (color, type, spacing) defined once in `src/app/globals.css`
- **next/font** — self-hosted Fraunces (display serif) + Inter (body), no external font requests
- **next/image** — responsive, optimized local imagery (see `docs/image-credits.md`)
- No UI/animation libraries — scroll reveals, the accordion, and form states are hand-built with plain
  React state and CSS transitions that respect `prefers-reduced-motion`.

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build

```bash
npm run build
npm run start
```

`npm run lint` runs ESLint (flat config, Next.js + TypeScript rules).

## QA scripts (optional, dev-only)

`scripts/screenshot-qa.js` captures full-page screenshots of both routes at nine breakpoints (320–1920px)
via Playwright; `scripts/accessibility-qa.js` runs an axe-core accessibility scan against both routes and
exercises the mobile nav and form states. Both require the dev server running and Playwright installed
(`npm install -D playwright @axe-core/playwright && npx playwright install chromium`):

```bash
node scripts/screenshot-qa.js ./qa-output
node scripts/accessibility-qa.js ./qa-output
```

## Deployment

The app is a standard Next.js project and deploys to any Next.js-compatible host:

- **Vercel** (recommended): `vercel` from the project root, or connect the repo in the Vercel
  dashboard — zero configuration needed.
- **Any Node host / Railway**: `npm run build && npm run start` (reads `PORT` from the environment).

No environment variables or external services are required — the consultation form posts to a local API
route (`/api/consultation`) that validates input and logs the request; wiring it to a real CRM/automation
platform means pointing that route at the webhook described in the automation diagram.

## Public routes

| Route | Purpose |
|---|---|
| `/` | Homepage |
| `/consultation` | Meta ad landing page |
| `/api/consultation` | POST endpoint for the consultation form |
| `/sitemap.xml`, `/robots.txt` | SEO |

## Automation

The lead follow-up pipeline (landing page → n8n webhook → validation → CRM → tagging → notifications →
booking-status handling → capped follow-up → error handling) is documented in full, with a plain-language
explanation of each stage, at:

- Interactive version: published as a Claude Artifact (see the diagram link shared alongside this
  project)
- Static export: [`docs/automation-diagram.svg`](docs/automation-diagram.svg)

## Design decisions

- **Palette**: warm ivory, deep charcoal, muted stone, and a single clay/terracotta accent — chosen to
  avoid both generic medical-template blue and the common AI-generated purple/gradient look. Color
  tokens were tuned after an axe-core audit flagged the initial stone/accent values as failing WCAG AA
  contrast at small text sizes (see `docs/ai-prompts.md`).
- **Type**: Fraunces (editorial serif, used for headings) paired with Inter (body/UI), reflecting the
  "editorial beauty publication" brief rather than a generic SaaS sans-serif.
- **No card-grid homepage**: treatments are presented as an editorial numbered list, not a repeating
  card grid; a full-bleed image break with a pull quote interrupts the page rhythm deliberately.
- **No fabricated trust signals**: no invented testimonials, review counts, awards, or years-in-business
  claims anywhere on the site or in the ads — every trust-building section relies on stated philosophy
  (consultation-first, conservative, no pressure) rather than manufactured social proof.
- **Responsible medical language**: treatment copy uses "may," "can," and "depending on suitability"
  throughout; nothing promises a specific outcome.

## Further documentation

- [`docs/ai-prompts.md`](docs/ai-prompts.md) — how this project was scoped and built
- [`docs/meta-ads.md`](docs/meta-ads.md) — both complete Meta ads
- [`docs/image-credits.md`](docs/image-credits.md) — photo sourcing and licensing
