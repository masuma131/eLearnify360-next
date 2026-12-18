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

<!-- impeccable:design-map -->
Name: eLearnify360
Colors: primary: action-blue #2563eb; secondary: gradient-indigo #4338ca; neutral: ink-heading #0f172a; primary: action-blue-deep #1d4ed8; primary: action-blue-light #60a5fa (+11 more in the sidecar)
Fonts: ui-sans-serif (display, headline, title, body, label)
Type sizes: display 6rem, headline 3rem, title 1.25rem, body 1.125rem, label 0.75rem
Spacing: gutter 24px, gutter-lg 32px, section 80px, section-lg 112px, container 1440px
Radius: chip 8px, media 12px, card 16px, frame 28px, pill 9999px
North Star: "The Studio Reel"
Rules:
- The Blue Acts Rule. If it is clickable or selected, it is Action Blue (or neutral).
- The Light Sections Rule. Section backgrounds are Surface, Surface Alt or the white→indigo→violet wash.
- The Earned Lift Rule. Cards, tabs, chips and FAQ items are flat with a 1px Line border.
Elevation:
- CTA glow: 0 10px 15px -3px rgb(37 99 235 / 0.3)
- Media lift: 0 20px 25px -5px rgb(30 27 75 / 0.1)
- Frame lift: 0 25px 50px -12px rgb(99 102 241 / 0.2)
- Photo card: 0 10px 15px -3px rgb(15 23 42 / 0.1)
Don't:
- Don't use slate or gray fills, borders or hovers on buttons, chips or controls: every interactive element is Action Blue (solid for primary and selected, outline or tint for everything else).
- Don't fill buttons, links or controls with the Signature Gradient.
- Don't use dark or saturated section backgrounds above the footer.
- Don't add shadows to cards, chips, tabs or FAQ items; use the 1px Line (#e2e8f0) border.
- Don't emphasise more than one word per headline with gradient text, and keep gradient display text to the hero.
- Don't put eyebrow labels or badges above headings, and don't add a second header CTA: the discovery call is the one conversion.
- Don't show the I-beam cursor or text selection outside form fields (global `user-select: none` is a deliberate choice).
Do:
- Do use Action Blue (#2563eb) for every link, button fill and selected state, and Action Blue Deep (#1d4ed8) for its hover.
- Do keep sections on Surface (#ffffff), Surface Alt (#f8fafc) or the white→Indigo Wash→Violet Wash gradient.
- Do set section titles in normal-weight italic at 3rem (2.25rem on mobile) with -0.025em tracking.
- Do let real footage, demos and photographs lead each section; the chrome stays quiet around them.
- Do put the 1440px max width and the 24px/32px side padding on the same element.
- Do reveal sections once on scroll with a 16–28px rise, a 0.4–0.8s duration and the `[0.22, 1, 0.36, 1]` ease, and honour reduced motion.
Components (11): Buttons, Service chip, FAQ item, Navigation, Primary Button, Outline Button, Service Chip, Tab Card, FAQ Item, Icon Button, Industry Photo Card
Full: .impeccable/design-full.md (read a section when you need its detail)
