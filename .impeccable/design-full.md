---
name: eLearnify360
description: A light, footage-first studio site where real course work leads and calm chrome frames it.
colors:
  action-blue: "#2563eb"
  action-blue-deep: "#1d4ed8"
  action-blue-light: "#60a5fa"
  action-blue-tint: "#eff6ff"
  gradient-indigo: "#4338ca"
  gradient-violet: "#7c3aed"
  gradient-fuchsia: "#c026d3"
  wash-indigo: "#eef2ff"
  wash-violet: "#ede9fe"
  ink-heading: "#0f172a"
  ink-body: "#475569"
  ink-muted: "#64748b"
  line: "#e2e8f0"
  surface: "#ffffff"
  surface-alt: "#f8fafc"
  surface-footer: "#020617"
typography:
  display:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "6rem"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.1em"
rounded:
  chip: "8px"
  media: "12px"
  card: "16px"
  frame: "28px"
  pill: "9999px"
spacing:
  gutter: "24px"
  gutter-lg: "32px"
  section: "80px"
  section-lg: "112px"
  container: "1440px"
components:
  button-primary:
    backgroundColor: "{colors.action-blue}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    padding: "0 32px"
    height: "56px"
  button-primary-hover:
    backgroundColor: "{colors.action-blue-deep}"
  button-outline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.action-blue-deep}"
    rounded: "{rounded.pill}"
    padding: "0 32px"
    height: "56px"
  chip-service:
    backgroundColor: "{colors.action-blue-tint}"
    textColor: "{colors.action-blue-deep}"
    rounded: "{rounded.chip}"
    padding: "8px 16px"
  chip-service-hover:
    backgroundColor: "{colors.action-blue}"
    textColor: "{colors.surface}"
  card-tab-active:
    backgroundColor: "{colors.action-blue-tint}"
    textColor: "{colors.action-blue}"
    rounded: "{rounded.card}"
    padding: "20px"
  card-faq:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-heading}"
    rounded: "{rounded.card}"
    padding: "24px"
---

# Design System: eLearnify360

## Overview

**Creative North Star: "The Studio Reel"**

eLearnify360 presents itself the way a production studio presents its reel: the work plays first and the frame stays quiet. Real course footage, demos and photographs of the industries served carry the persuasion. The chrome around them is light, open and calm: white and near-white surfaces, thin slate lines, generous space. One confident italic voice in the headings says this is a studio with taste, not a template.

Colour does two strictly separate jobs. A single clear blue marks everything a visitor can act on. An indigo-to-violet-to-fuchsia gradient is the studio's signature, kept to display type, soft background washes and the occasional accent mark. Depth is earned: surfaces are flat by default, and only hero media and the primary call to action lift off the page.

Rejected directions (confirmed): dark-gradient section backgrounds (every section stays light, with gradients as accents only), and gradient-filled buttons.

**Key Characteristics:**
- Light surfaces throughout; the footer is the only dark band.
- Large, normal-weight italic headings with tight tracking.
- Blue for action, gradient for identity, never swapped.
- Flat cards with 1px slate borders; tinted shadows only on hero media and the primary CTA.
- Pill-shaped buttons, softly rounded cards, real footage in motion.

## Colors

A calm slate-and-white base with one action blue and one signature gradient.

### Primary
- **Action Blue** (#2563eb): primary buttons, links, active tab borders and text, case-study category labels. The only colour that means "you can click this".
- **Action Blue Deep** (#1d4ed8): hover and pressed state for Action Blue.
- **Action Blue Light** (#60a5fa): Action Blue's stand-in on the dark footer.
- **Action Blue Tint** (#eff6ff, `brand-tint`): fill behind a selected tab or a hovered ghost button.

### Secondary
- **Signature Gradient** (Indigo #4338ca → Violet #7c3aed → Fuchsia #c026d3): the hero headline, one emphasised word in a headline, the testimonial initials tile. Runs top-left to bottom-right (or left to right on inline text). Exposed as `signature-indigo / -violet / -fuchsia` Tailwind colours (CSS variables in `globals.css`); the fuchsia stop is fuchsia-600 so the hero headline holds 3:1 against the washes.
- **Indigo Wash** (#eef2ff) and **Violet Wash** (#ede9fe), as `wash-indigo` / `wash-violet`: hero and demo-section background gradients (white → indigo wash → violet wash) and blurred depth glows.

### Neutral
- **Heading Ink** (#0f172a): headings and high-emphasis text.
- **Body Ink** (#475569): paragraphs and descriptions.
- **Muted Ink** (#64748b): metadata and secondary captions.
- **Line** (#e2e8f0): card borders, dividers, progress tracks.
- **Surface** (#ffffff) and **Surface Alt** (#f8fafc): sections alternate between these two.
- **Footer Surface** (#020617): the footer only.

### Named Rules
**The Blue Acts Rule.** If it is clickable or selected, it is Action Blue (or neutral). The gradient never fills a button, link or control.

**The Light Sections Rule.** Section backgrounds are Surface, Surface Alt or the white→indigo→violet wash. No dark or saturated section fills above the footer.

## Typography

**Display, Body and Label fonts:** Geist, one family for every role. It is self-hosted as a variable font with its true italic (`src/app/(client)/fonts`, loaded through `next/font/local` in `layout.tsx`, with a size-matched Arial fallback), and exposed as Tailwind's `font-sans`. Character comes from style, not family: display and headline sizes are set in normal-weight Geist Italic with tight tracking, which gives the page an editorial studio voice.

### Hierarchy
- **Display** (400 italic, 6rem at lg, 4.5rem at sm, 3.75rem on mobile; line-height 0.98; tracking -0.025em): the hero headline only, filled with the Signature Gradient.
- **Headline** (400 italic, 3rem at sm, 2.25rem on mobile; tracking -0.025em; `text-wrap: balance`): section titles ("What we do", "Case studies", "Testimonials"). Heading Ink, with at most one gradient-emphasised word.
- **Subhead** (500 italic, 1.5–2.25rem; snug leading): detail headings inside a section, such as the active What-We-Do panel.
- **Title** (600, 1.125–1.25rem): card titles, tab labels, FAQ questions, testimonial names.
- **Body** (400, 1rem minimum and 1.125rem for lead paragraphs; line-height 1.75; max ~32rem in the hero, ~36rem elsewhere; `text-wrap: pretty`): paragraphs in Body Ink.
- **Label** (600, 0.75rem, uppercase, tracking 0.1em): the trust-bar caption only. Headings carry no eyebrow labels.

## Layout

- **Container:** max width 1440px with 24px side padding (32px from lg). The max width and the padding sit on the same element, so every section edge lines up with the hero.
- **Section rhythm:** 80px vertical padding (112px from lg) for major sections; 56–80px for lighter bands.
- **Grids:** two-column splits from lg (tabs and detail panel; FAQ in two independent columns), and a three-column case-study row (380px image, then 1.05fr / 0.95fr text).
- **Breakpoints:** Tailwind defaults: sm 640px, md 768px, lg 1024px, xl 1280px. The hero gallery and the desktop nav appear at lg and md respectively.
- **Full-bleed exceptions:** the industries scroller and brand marquee run edge to edge, with 64–112px fade masks at both ends.

## Elevation & Depth

Flat by default. Depth comes from tonal layering (Surface against Surface Alt, washes behind media), with real shadows reserved for the moments that sell.

**Shadow Vocabulary:**
- **CTA glow** (`0 10px 15px -3px rgb(37 99 235 / 0.3)`, growing to `0 20px 25px -5px rgb(37 99 235 / 0.4)` on hover): the primary call-to-action button only.
- **Media lift** (`0 20px 25px -5px rgb(30 27 75 / 0.1)`): hero gallery tiles.
- **Frame lift** (`0 25px 50px -12px rgb(99 102 241 / 0.2)`): the demo video frame.
- **Photo card** (`0 10px 15px -3px rgb(15 23 42 / 0.1)`): industry photo cards.

### Named Rules
**The Earned Lift Rule.** Cards, tabs, chips and FAQ items are flat with a 1px Line border. Only hero media, the demo frame, photo cards and the primary CTA cast a shadow.

## Shapes

- **Pill** (9999px): every button, nav link hover state and icon button.
- **Card** (16px): tabs, FAQ items, photo cards, gallery tiles, hovered case-study rows.
- **Media** (12px): case-study thumbnails.
- **Chip** (8px): service chips and the initials tile.
- **Frame** (28px outer, 24px inner): the demo video's padded gradient frame.
- Borders are 1px Line; an active element swaps its border to Action Blue. Images always clip to their container's radius.

## Components

### Buttons
Confident pills with no hard corners.
- **Primary:** Action Blue fill, white 16px semibold text, 56px tall with 32px side padding in the hero (44px tall in the nav), CTA glow; hover goes to Action Blue Deep with a stronger glow. A leading 20px icon is optional.
- **Secondary (outline):** white (70% opacity with blur over washes), a 1px blue-200 border and Action Blue Deep text; hover adds an Action Blue border and Action Blue Tint fill. This is the shadcn `outline` variant, so every secondary button gets it by default.
- **Icon button:** a 44–56px white circle with a 1px blue-200 border and an Action Blue Deep icon; hover adds an Action Blue border and Tint fill. Disabled state is 40% opacity.
- **Focus:** the shadcn base applies a 3px ring from `--ring`, mapped to Action Blue (shadcn `--primary` is Action Blue too, so default buttons, badges and inputs follow the brand).

### Service chip
Action Blue Tint fill, Action Blue Deep 14px medium text, 8px radius, 8×16px padding. Hover goes to solid Action Blue with white text.

### Tab card (What we do)
A full-width 16px-radius card with 20px padding, a 1px Line border, and a Title label beside a 36px circular icon. The active tab has an Action Blue border, Action Blue Tint fill, Action Blue label, and an Action Blue icon disc with a white arrow.

### FAQ item
A white card with 16px radius, 1px Line border and 24px padding. The question is in Title style; the toggle is a 36px circle: Action Blue Tint with a blue chevron when closed, solid Action Blue with a white chevron when open (the chevron rotates 180°). The answer is 14px Body Ink.

### Industry photo card (signature)
A 4:5 photograph, 300–360px wide, 16px radius, with a bottom-up slate-950 scrim. A 32px icon is stroked with a violet→blue gradient above a white Title and a white/70 blurb. Cards scroll continuously in a full-bleed row.

### Navigation
A sticky bar 80px tall (96px at lg) in white/80 with backdrop blur and a hairline bottom border. Logo on the left, centred pill links (including Contact), and a single Primary \"Book a call\" button on the right; below md the links collapse into a menu with the same one button.

## Do's and Don'ts

### Do:
- **Do** use Action Blue (#2563eb) for every link, button fill and selected state, and Action Blue Deep (#1d4ed8) for its hover.
- **Do** keep sections on Surface (#ffffff), Surface Alt (#f8fafc) or the white→Indigo Wash→Violet Wash gradient.
- **Do** set section titles in normal-weight italic at 3rem (2.25rem on mobile) with -0.025em tracking.
- **Do** let real footage, demos and photographs lead each section; the chrome stays quiet around them.
- **Do** put the 1440px max width and the 24px/32px side padding on the same element.
- **Do** reveal sections once on scroll with a 16–28px rise, a 0.4–0.8s duration and the `[0.22, 1, 0.36, 1]` ease, and honour reduced motion.

### Don't:
- **Don't** use slate or gray fills, borders or hovers on buttons, chips or controls: every interactive element is Action Blue (solid for primary and selected, outline or tint for everything else).
- **Don't** fill buttons, links or controls with the Signature Gradient.
- **Don't** use dark or saturated section backgrounds above the footer.
- **Don't** add shadows to cards, chips, tabs or FAQ items; use the 1px Line (#e2e8f0) border.
- **Don't** emphasise more than one word per headline with gradient text, and keep gradient display text to the hero.
- **Don't** put eyebrow labels or badges above headings, and don't add a second header CTA: the discovery call is the one conversion.
- **Don't** show the I-beam cursor or text selection outside form fields (global `user-select: none` is a deliberate choice).
