# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Patients and accompanying family members in Bangladesh (primarily Dhaka — Banani, Kalabagan — and Chattogram) who are researching, comparing, or planning medical treatment, specialist consultations, second opinions, or health screenings in Malaysia.

## Product Purpose
Help Bangladeshi patients and families move from uncertainty to a clear, calm, well-coordinated medical visit in Malaysia. MediConnect coordinates hospital enquiries, appointment requests, hospital-issued treatment estimates, visa document preparation, airport pickup, nearby family accommodation, and post-return follow-up enquiries.

Success means visitors immediately understand what MediConnect coordinates versus what the hospital decides, can explore Malaysian hospitals without hype or fabricated claims, understand how costs break down before confirming anything, and can start a short guided visit enquiry or callback request with confidence.

## Positioning
Clear-role, family-inclusive medical travel coordination rooted in Bangladesh. MediConnect separates hospital clinical decisions and hospital-issued estimates from practical travel, stay, and coordination support—giving families honest expectations before they commit to travel rather than inflated claims, fake discounts, or unverified hospital rankings.

## Operating Context
- Multi-page Next.js 16 (App Router, React 19, TypeScript) web application with 14 routes: `/`, `/why-malaysia`, `/hospitals`, `/sunway`, `/gleneagles`, `/pantai`, `/prince-court`, `/services`, `/journey`, `/about`, `/costs`, `/plan`, `/contact`, and `/preview-notes`.
- Currently operates as a clearly labelled **design preview**: enquiries, callbacks, and chat are interactive client-side demonstrations that do not transmit or store user data yet.
- Future backend hooks are anticipated via `NEXT_PUBLIC_API_BASE_URL` and official Call/WhatsApp channels once live.
- Simple English copy today; Bengali (`বাংলা`) is planned for a later phase (do not add a fake working language switch yet).

## Capabilities and Constraints
- **Preserve all 14 route slugs and information architecture** (`/`, `/why-malaysia`, `/hospitals`, `/sunway`, `/gleneagles`, `/pantai`, `/prince-court`, `/services`, `/journey`, `/about`, `/costs`, `/plan`, `/contact`, `/preview-notes`) and query-param prefill links (`/plan?help=...`, `/plan?hospital=...`).
- **Keep interactive client behaviors working**: guided 4-step visit planner with validation and review screen, callback form with validation, hospital directory search and city filter, 4-stage interactive journey switcher, pre-departure interactive checklist with live counter, accessible FAQs, preview chat panel, and contact preview dialog.
- **No fabricated claims**: do not invent hospital partnerships, endorsements, rankings, success rates, patient reviews, staff portraits, or numerical treatment cost calculators.
- **No medical report uploads** in initial enquiry or callback forms.
- **Keep illustrative imagery clearly labelled** where applicable (AI-created care/stay/arrival scenes are illustrative, not photographs of named hospitals or real patients).
- **Redesign scope**: direct visual overhaul — build a brand-new visual identity while keeping the MediConnect logo (`/assets/logo.webp`), real content, routes, and interactive capabilities.

## Brand Commitments
- Name: **MediConnect Malaysia** (MediConnect).
- Existing stacked logo asset: `/assets/logo.webp` (preserve).
- Offices in Bangladesh: Banani (Dhaka), Kalabagan (Dhaka, visits by prior arrangement), and Chattogram.
- Voice: calm, direct, transparent, respectful of families, plain English without clinical exaggeration or marketing fluff.

## Evidence on Hand
- Existing assets in `public/assets/`: `logo.webp`, `favicon.svg`, `care.webp`, `clinical.webp`, `technology.webp`, `recovery.webp`, `stay.webp`, `arrival.webp`, `glass-skyline.webp`, `glass-city.webp`.
- Confirmed content and editorial rules in `revision-plan.txt` and `src/content/pages.ts`.
- Absences that must not be fabricated: real team portraits, exact street addresses/phone numbers/WhatsApp numbers, verified hospital photography, confirmed hospital partnership badges, and real patient testimonials.

## Product Principles
1. **Clarity over persuasion**: State what MediConnect coordinates and what the hospital decides in plain language.
2. **Design for the family, not just the patient**: Accompanying relatives manage logistics, stay, transport, and reassurance.
3. **Calm structure under stress**: Visitors may be anxious about a diagnosis or travelling abroad; navigation, forms, and hierarchy must reduce cognitive load.
4. **Honest preview boundaries**: Interactive flows should feel complete and responsive while transparently indicating preview status until live channels connect.
5. **Accessible and fast on phone and desktop**: Many visitors browse on mobile in Bangladesh; layouts, touch targets, contrast, and image loading must work reliably across devices.

## Accessibility & Inclusion
- WCAG AA contrast minimum across all text, buttons, and form controls.
- Full keyboard accessibility, visible focus indicators, semantic landmarks, skip-to-content link, and `prefers-reduced-motion` support.
- Clear touch targets and uncluttered mobile contact controls that never obscure page content.
