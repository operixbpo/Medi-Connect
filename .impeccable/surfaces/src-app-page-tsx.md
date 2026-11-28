---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: ["src/components/SiteShell.tsx","src/styles/mediconnect.css"]
---

# Surface Brief: MediConnect Malaysia

- **Scope**: Full multi-page redesign across all 14 Next.js App Router routes (`/` primary Persuade surface, plus `/why-malaysia`, `/hospitals`, `/sunway`, `/gleneagles`, `/pantai`, `/prince-court`, `/services`, `/journey`, `/about`, `/costs`, `/plan`, `/contact`, `/preview-notes`).
- **Visitor Mode**: Persuade (homepage & destination overview) with Operate-grade clarity on `/hospitals`, `/plan`, `/contact`, and `/journey`.
- **Audience & Job**: Bangladeshi patients and accompanying family members comparing Malaysian hospitals, clarifying cost buckets, and starting a short guided visit enquiry or callback request.
- **Constraints**: Preserve `/assets/logo.webp`, all 14 routes, query-param prefill (`/plan?help=...`, `/plan?hospital=...`), honest preview-only boundaries, illustrative image disclosures, zero em-dashes (`—`), zero eyebrows above section headings, zero decorative status dots, zero fabricated partnerships or testimonials.

## Direction contract

- **THESIS**: Replace the generic frosted-glass medical-tourism brochure with a KLIA-inspired international patient wayfinding system that separates hospital clinical decisions from MediConnect practical coordination at first glance, refusing decorative glass, section eyebrows, and equal 3-card icon grids.
- **OWN-WORLD**: Deep terminal slate-navy (`#102331`), crisp porcelain ground (`#F6F8F9`), tinted architectural mist surfaces (`#EDF2F5`), directional mineral teal (`#0A6B7C`) as the single primary accent, and restrained warm signal amber (`#B86B14`) reserved strictly for active route/focus wayfinding states; set in `Schibsted Grotesk` display/UI headings paired with `Source Sans 3` body and `@phosphor-icons/react` (`1.5px` stroke) icons; crisp `12px` card / `8px` control / `999px` pill radius lock with layered tinted elevation shadows.
- **STORY**: Within five seconds a family understands MediConnect coordinates appointments, estimates, visas, airport pickup, and nearby stays from Bangladesh while Malaysian hospitals make clinical decisions; they verify four real hospital profiles, inspect the 4-stage Dhaka-to-KL-and-back route, see the three transparent cost buckets, and start a guided visit plan or callback.
- **FIRST VIEWPORT**: Single-line 68px navigation bar (logo, 5 links, primary `Plan My Visit` button) above an asymmetric two-column daylight opening fitting cleanly inside `min-h-[100dvh]`: left column holds a concise two-line headline (`Medical care in Malaysia. Support from Bangladesh.`), a <=20-word subtext, and an immediate working "Start your visit" interactive selector (`Hospital appointment`, `Second opinion`, `Treatment planning`, `Health check-up`, `Not sure yet`) that routes directly into `/plan?help=...` alongside `Explore Hospitals`; right column frames the calm care scene (`care.webp`) with a subtle Kuala Lumpur skyline backdrop and an anchored Dhaka-to-KL route strip showing the four journey checkpoints.
- **FORM**: KLIA Transit & Patient Wayfinding (Candidate 1, `IMPECCABLE'S PICK`, seed key `1da6db8c`), code-led build path.
- **FINISH**: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
