---
name: MediConnect Malaysia
description: KLIA-inspired international patient wayfinding system separating hospital clinical decisions from Bangladesh-based travel coordination.
colors:
  primary: "#0a6b7c"
  primary-hover: "#085563"
  primary-soft: "#e3f2f5"
  primary-ink: "#ffffff"
  signal: "#b86b14"
  signal-soft: "#fdf3e6"
  porcelain-bg: "#f6f8f9"
  surface: "#ffffff"
  surface-subtle: "#edf2f5"
  surface-band: "#e6eef2"
  ink: "#102331"
  ink-secondary: "#395162"
  ink-muted: "#526a7b"
  border: "#d2dee5"
  border-strong: "#b4c6d1"
  danger: "#a63228"
  danger-soft: "#fceeed"
  success: "#0d6e52"
  success-soft: "#e6f5f0"
typography:
  display:
    fontFamily: "Schibsted Grotesk, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "clamp(2.35rem, 4.4vw, 3.85rem)"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Schibsted Grotesk, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "clamp(1.75rem, 3vw, 2.65rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Schibsted Grotesk, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "clamp(1.18rem, 1.5vw, 1.38rem)"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Source Sans 3, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Source Sans 3, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "0.84rem"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  control: "8px"
  inner: "8px"
  card: "12px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  section: "88px"
  header: "68px"
  container: "1240px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-ink}"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.primary-ink}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
    height: "44px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.pill}"
    padding: "10px 12px"
    height: "44px"
  triage-pill:
    backgroundColor: "{colors.porcelain-bg}"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.control}"
    padding: "8px 13px"
  triage-pill-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.porcelain-bg}"
    rounded: "{rounded.control}"
    padding: "8px 13px"
  card-panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "28px"
  input-field:
    backgroundColor: "{colors.porcelain-bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "10px 14px"
    height: "44px"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.control}"
    padding: "8px 12px"
  nav-link-active:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.primary}"
    rounded: "{rounded.control}"
    padding: "8px 12px"
---

# Design System: MediConnect Malaysia

## Overview

**Creative North Star: "KLIA Transit & Patient Wayfinding"**

MediConnect Malaysia borrows the calm spatial legibility of international terminal signage to guide Bangladeshi patients and accompanying family members through cross-border medical travel to Malaysia. The interface is daylight-first, structured around crisp porcelain grounds, architectural mist section bands, and high-contrast slate-navy ink so anxious families can scan hospital roles, journey stages, and cost buckets without visual noise.

Every surface separates what MediConnect coordinates from what Malaysian hospitals decide. Decorative frosted-glass panels, marketing eyebrows above headings, decorative status dots, and generic icon-card grids are rejected in favor of hairline-divided ledgers, connected route strips, and plain-English controls. A full dark mode is supported via system preference and manual toggle, shifting grounds to deep nocturnal slate while preserving WCAG AA contrast.

**Key Characteristics:**
- Daylight terminal porcelain ground paired with deep slate-navy ink for calm, high-legibility reading.
- Single primary mineral teal accent for actions and links, with warm signal amber reserved strictly for keyboard focus and active wayfinding states.
- Concentric radius geometry (`12px` outer cards, `8px` nested media/controls, `999px` pill actions) with navy-tinted layered shadows.
- Crisp `@phosphor-icons/react` (`1.5px` stroke, `regular` weight) iconography and tabular numerals for journey stages and counts.

## Colors

The palette pairs cool architectural neutrals with a single directional mineral teal accent and a restrained warm amber wayfinding signal, with full light and dark mode parity.

### Primary
- **Directional Mineral Teal** (`primary`): Primary buttons, active navigation states, inline links, active journey step badges, and form focus borders. Darkens to **Deep Mineral Teal** (`primary-hover`) on hover and tints to **Mineral Mist** (`primary-soft`) for soft callouts and focus halos.

### Secondary
- **Warm Signal Amber** (`signal`): Reserved strictly for `:focus-visible` keyboard outlines (`2px solid`), the active departure node on the Dhaka-to-KL route strip, and the clinical-decision icon tile (`signal-soft` background) to distinguish hospital authority from MediConnect coordination.

### Neutral
- **Daylight Terminal Porcelain** (`porcelain-bg`): Default page ground and resting input background.
- **Pure Surface White** (`surface`): Sticky header, primary cards, form cards, hospital cards, and footer.
- **Architectural Mist** (`surface-subtle`): Alternating banded sections (`.section-band`), area tags, and hover backgrounds for neutral controls.
- **Terminal Slate-Navy** (`ink`): Primary headings, active triage pills, preview bar, and the high-contrast closing band.
- **Secondary Slate** (`ink-secondary`): Body paragraphs, navigation links, and checklist items.
- **Muted Slate** (`ink-muted`): Captions, illustrative-image disclosures, helper text, and footer metadata.
- **Hairline Slate** (`border` / `border-strong`): Structural 1px dividers on cards, ledgers, route stops, and interactive inputs.

### Semantic
- **Clinical Alert Red** (`danger` / `danger-soft`): Form validation errors.
- **Confirmed Green** (`success` / `success-soft`): Completed planner steps and form confirmation banners.

### Named Rules
**The Signal Discipline Rule.** Warm Signal Amber (`signal`) appears only on keyboard focus outlines, the active departure wayfinding stop, and the clinical-authority indicator. Never use it for generic CTAs or decorative badges.

**The Single-Accent Rule.** Directional Mineral Teal (`primary`) is the sole interactive brand accent. Hospital banner tones (`teal`, `sage`, `sand`, `slate`) are low-saturation architectural tints used exclusively to differentiate the four hospital profile monograms.

## Typography

**Display Font:** Schibsted Grotesk (with `-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` fallback)
**Body Font:** Source Sans 3 (with `-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` fallback)

**Character:** Schibsted Grotesk provides crisp, slightly condensed wayfinding authority for headings, navigation, buttons, and hospital monograms, while Source Sans 3 delivers warm, open humanist legibility for multi-paragraph medical travel guidance on phone and desktop screens.

### Hierarchy
- **Display** (`600`, `clamp(2.35rem, 4.4vw, 3.85rem)`, `1.06` line-height, `-0.035em` tracking): Page `<h1>` titles (`clamp(2.05rem, 3.2vw, 3.05rem)` on the homepage two-line hero so the first viewport fits cleanly).
- **Headline** (`600`, `clamp(1.75rem, 3vw, 2.65rem)`, `1.1` line-height, `-0.03em` tracking): Section `<h2>` headings with `text-wrap: balance`.
- **Title** (`600`, `clamp(1.18rem, 1.5vw, 1.38rem)`, `1.25` line-height, `-0.02em` tracking): Card titles, clarity panels, cost rows, and FAQ triggers.
- **Body** (`400`, `16px`, `1.65` line-height): Default copy constrained to `62ch–70ch` in section heads, leads, and FAQ answers.
- **Label** (`600`, `0.84rem`, `1.4` line-height): Form labels, location tags, and metadata; stage numbers and counters apply `font-variant-numeric: tabular-nums`.

### Named Rules
**The Zero-Eyebrow Rule.** Section headings stand directly on their own without uppercase kicker labels or decorative category pills above `<h2>`.

**The Tabular Wayfinding Rule.** Journey stage numbers, step badges, and checklist counters always use `tabular-nums` so numeric alignment never jitters during tab switches.

## Layout

Pages center inside a `1240px` maximum container (`.container`, `840px` for `.container-narrow`) with `24px` horizontal gutters on desktop (`16px` below `768px`). Vertical cadence alternates porcelain ground sections and subtle mist bands (`.section-band`) with `88px` vertical padding on desktop and `60px` below `768px`.

The sticky header locks at `68px` height above a `1px` bottom border. Responsive breakpoints collapse multi-column grids cleanly at `1024px` (single-column hero, planner, and split sections; mobile menu drawer replaces inline nav), `768px` (single-column hospital bento, clarity panels, filter bar, and compact mobile hero), and `520px` (single-column journey tabs and footer).

## Elevation & Depth

Surfaces rely on hairline `1px` slate borders (`border`) paired with subtle navy-tinted layered shadows (`rgba(16, 35, 49, ...)` in light mode, never pure black). Resting cards sit at low elevation (`shadow-sm`), while interactive containers such as the hero triage box, journey stage panel, and form cards sit at medium elevation (`shadow-md`). Floating overlays (preview chat FAB, chat drawer, and native contact dialog) use `shadow-lg`.

### Shadow Vocabulary
- **Resting Card (`shadow-sm`)** (`0 1px 2px rgba(16, 35, 49, 0.05), 0 2px 6px rgba(16, 35, 49, 0.04)`): Clarity panels, hospital cards, route strip, and media cards at rest.
- **Elevated Panel (`shadow-md`)** (`0 2px 4px rgba(16, 35, 49, 0.04), 0 10px 24px -4px rgba(16, 35, 49, 0.08)`): Hero triage selector, hero media frame, active journey stage panel, form cards, and hovered primary buttons/hospital cards.
- **Floating Overlay (`shadow-lg`)** (`0 4px 10px rgba(16, 35, 49, 0.06), 0 22px 48px -8px rgba(16, 35, 49, 0.14)`): Preview chat FAB, chat drawer, and modal dialog.

### Named Rules
**The Tinted-Shadow Rule.** Light-mode shadows are always tinted with Terminal Slate-Navy (`rgba(16, 35, 49, ...)`) rather than neutral black so cards feel grounded on porcelain.

**The Press-Feedback Rule.** Buttons, icon buttons, triage pills, and the chat FAB confirm clicks with `transform: scale(0.96)` on `:active` using `--ease-ui` (`cubic-bezier(0.2, 0, 0, 1)`), and honor `prefers-reduced-motion: reduce`.

## Shapes

The system enforces a strict concentric radius lock: outer cards, media frames, and dialogs use `12px` (`card`), nested images, tabs, inputs, and triage pills use `8px` (`inner` / `control`), and primary/secondary action buttons and step badges use full pills (`999px`). Framed photography applies a `1px` inset outline (`oklch(0 0 0 / 0.1)` in light mode, `oklch(1 0 0 / 0.12)` in dark mode) to prevent light edges from bleeding into white card padding.

## Components

Controls are tactile, plain-spoken, and sized for reliable touch targets (`min-height: 44px` on buttons and form fields).

### Buttons
- **Shape:** Full pill (`999px` radius), `44px` minimum height, `Schibsted Grotesk` `600` at `0.92rem`.
- **Primary:** Directional Mineral Teal (`primary`) fill with white ink (`primary-ink`), `10px 20px` padding, `shadow-sm`.
- **Hover / Focus:** Primary shifts to `primary-hover` with `shadow-md`; `:focus-visible` shows a `2px` Warm Signal Amber outline offset `3px`.
- **Secondary / Ghost:** Secondary uses white `surface`, `border-strong` stroke, and shifts to `accent-soft` fill with `primary` border/ink on hover. Ghost is transparent with `ink-secondary` text, revealing `surface-subtle` on hover.

### Chips & Triage Pills
- **Style:** Triage selector pills use `8px` radius (`control`), `8px 13px` padding, porcelain ground (`porcelain-bg`), and `1px` `border`. Hospital care-area tags use `8px` radius, `4px 10px` padding, and `surface-subtle`.
- **State:** Selected triage pills (`aria-pressed="true"`) invert to Terminal Slate-Navy (`ink`) background with porcelain text (`porcelain-bg`).

### Cards / Containers
- **Corner Style:** `12px` outer radius (`card`), `8px` inner radius (`inner`) for nested photography.
- **Background:** Pure Surface White (`surface`) on porcelain or mist bands.
- **Shadow Strategy:** `shadow-sm` at rest; interactive hospital cards lift `-2px` to `shadow-md` on hover (`200ms`, `--ease-out`).
- **Border:** `1px solid` hairline slate (`border`).
- **Internal Padding:** `28px` on clarity panels and journey stage panels; `32px` on form cards (`22px` below `768px`); `8px` frame padding on media cards.

### Inputs / Fields
- **Style:** `44px` minimum height, `10px 14px` padding, `8px` radius (`control`), `porcelain-bg` fill, `1px solid` `border-strong`.
- **Focus:** Shifts to `surface` background, `primary` border, and a `3px` `primary-soft` focus ring.
- **Error / Disabled:** Validation errors render in a `danger-soft` block with `danger` text (`10px 14px`, `8px` radius).

### Navigation
- **Style:** Single-line `68px` sticky bar (`surface` background, `1px` bottom `border`) beneath the slim `#102331` design-preview notice bar. Holds the `/assets/logo.webp` mark, 5 links (`0.92rem`, `500`), a `40px` square theme toggle, and the primary `Plan My Visit` pill CTA.
- **States:** Active route (`aria-current="page"`) highlights in `primary-soft` with `primary` `600` ink. Below `1024px`, inline links collapse into a full-height `.mobile-drawer` with `1px` row dividers.

### Signature Component: Dhaka-to-KL Wayfinding Route Strip & 4-Stage Journey Switcher
- **Route Strip (`.route-strip`):** A single `12px`-radius card divided by `1px` vertical hairlines into 4 equal stops (`2x2` below `768px`), each showing a connected node-and-rail track, tabular stage number, title, and city. The active departure stop highlights its node, rail, and stage number in Warm Signal Amber (`signal`).
- **Journey Switcher (`.journey-tabs`):** A 4-column segmented tab bar (`12px` outer container, `8px` inner animated `motion` pill in `primary-soft`) paired with a 2-column stage panel featuring framed photography and a verified task checklist.

## Do's and Don'ts

### Do:
- **Do** preserve the concentric radius lock (`12px` cards, `8px` controls and nested images, `999px` pill buttons) across every new surface.
- **Do** use hairline-divided ledgers (`.cost-ledger`, `.office-ledger`, `.service-table`) for structured multi-row comparisons instead of repeating boxed cards.
- **Do** label all AI-created illustrative scenes clearly in captions (`0.76rem–0.84rem`, `ink-muted`) and never present them as real hospital photography.
- **Do** support both light and dark themes via CSS custom properties and respect `prefers-reduced-motion: reduce`.

### Don't:
- **Don't** place uppercase eyebrows or kicker pills above section `<h2>` headings.
- **Don't** use frosted glass (`backdrop-filter: blur(...)`), pure-black drop shadows, or decorative status dots.
- **Don't** use Warm Signal Amber (`#b86b14`) for primary buttons or general marketing accents; reserve it for focus rings, active departure wayfinding, and clinical-authority differentiation.
- **Don't** fabricate hospital partnerships, numeric cost calculators, or medical-report upload fields.
