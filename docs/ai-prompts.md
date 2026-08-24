# AI Prompt Documentation

This project was built in a single working session with Claude Code, driven by one comprehensive brief
from the user covering all four deliverables (homepage, Meta landing page, automation diagram, Meta
ads) plus design direction, tone, and constraints. Rather than fabricate a multi-turn prompt history
that didn't happen, this document breaks that brief into the functional prompts it actually contained,
and records the decisions made in response to each.

## 1. Design direction prompt

The brief specified the register directly: premium, calm, editorial, restrained, medically responsible
— explicitly *not* a generic AI-generated clinic template, and *not* the common AI-SaaS look (purple/blue
gradients, glassmorphism, excessive rounded cards). Working from that:

- **Palette** was built as warm neutrals (ivory, charcoal, stone) plus a single muted clay/terracotta
  accent — deliberately avoiding both the generic "AI cream + terracotta" default and any blue/purple
  SaaS gradient. The accent and stone tones were later darkened from their first pass after an
  automated contrast audit (see §6) flagged them as failing WCAG AA at small text sizes.
- **Type** pairs Fraunces (an editorial serif with real optical-size variation) for headings against
  Inter for body and UI text — chosen for the "editorial beauty publication" reference point in the
  brief, not the default Inter/Space-Grotesk-everywhere pattern.
- **Layout** deliberately avoids a homepage built entirely from card grids: the treatments section is an
  editorial numbered list, not a card grid; there's a full-bleed editorial image break with a pull-quote;
  sections alternate image-left/image-right for rhythm instead of repeating one template.

## 2. Homepage prompt

Built as a Next.js App Router route with eight sections (Hero, Positioning, Consultation-First,
Treatments, Editorial Break, Why Veya, FAQ, Final CTA), each a separate component under
`src/components/sections/`. Copy was written to satisfy the brief's explicit constraints: no invented
credentials, statistics, or years-of-experience claims; treatment language hedged with "may," "can,"
and "depending on suitability" rather than asserting outcomes.

## 3. Landing-page conversion prompt

`/consultation` was deliberately built as a *different* layout, not a re-skinned homepage: its own
minimal header (no nav links, so there's no exit route from the page), the form embedded directly in the
hero rather than requiring a scroll, and every section built around the single conversion goal. The
brief's three-step process, "who this is for" bullets, and short FAQ were implemented as literally
specified, then tightened for length since the brief called for "focused, concise, mobile-first."

## 4. Copywriting prompt

Applied throughout both pages and the ads: every claim was checked against the brief's banned list
(fabricated testimonials, statistics, credentials, guaranteed outcomes, before/after claims, aggressive
sales language). Where a draft sentence read as a guarantee ("will improve your skin"), it was rewritten
as a bounded statement ("may help," "depending on your skin's needs"). The FAQ answers were written to
reduce a specific anxiety each time (Will I be pressured? Do I need to know what I want?) rather than as
generic Q&A filler.

## 5. Automation prompt

The lead follow-up diagram was scoped directly from the brief's required pipeline (webhook → validate →
store → tag → notify → confirm → booking link → status check → follow-up → error handling) and built as
a hand-authored SVG flowchart with a distinct dashed error lane, rather than a generic box-and-arrow
list. Two product decisions were made explicit in the accompanying copy because they weren't spelled out
in the pipeline description: follow-up is capped at one reminder and one recheck (so the automation
doesn't become a drip campaign, which would contradict the "no pressure" brand promise), and errors alert
a human immediately alongside three automatic retries (so a failure is never silent). The diagram was
published as a standalone Artifact for a shareable public URL, plus exported as a static SVG into
`/docs`.

## 6. QA / refinement prompt

After the first build, the working session ran an actual QA pass rather than assuming the code was
correct:

- `next build` and `next lint` were run and their errors fixed (a TypeScript strict-null issue in the
  form, and a `react-hooks/set-state-in-effect` violation in the scroll-reveal component).
- Playwright captured full-page screenshots at nine breakpoints (320–1920px) for both routes. The first
  pass revealed a real bug: scroll-triggered reveal animations left most of the homepage invisible in a
  fullPage screenshot because the `IntersectionObserver` never saw sections below the fold — fixed by
  confirming the behavior was a screenshot-capture artifact (verified via a scroll-through before
  capture) rather than a production bug.
- `@axe-core/playwright` was run against both routes and found a real, non-cosmetic issue: the `stone`
  and `accent` color tokens failed WCAG AA contrast (~3.5–3.8:1) against the ivory background at the
  small text sizes used for eyebrow labels and footer text. Both tokens were darkened until contrast
  cleared 4.5:1, and the audit was re-run to confirm zero violations.
- Interaction states (mobile nav open, form validation errors, form success) were exercised directly
  through Playwright and visually reviewed rather than assumed to work from reading the code.
