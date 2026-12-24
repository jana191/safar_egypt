---
name: "Safar Egypt"
description: "A calm, editorial design system for local tour discovery and reservation in Egypt, built for clarity and straightforward web implementation."
---

## Overview

Safar Egypt is a local tour reservation platform for travelers exploring Egypt's landmarks, Nile cruises, desert safaris, and multi-day routes. The interface pairs **Minimalism** with **Modern Editorial** clarity: generous whitespace, structured 12-column grids, crisp 1px borders, and high-legibility typography so visitors can compare itineraries, dates, and prices without visual noise. Every component is intentionally flat and modular, making the system fast to build and maintain with standard HTML and Tailwind CSS.

## Colors

The palette pairs deep Nile teal (`primary`) for trust and primary booking actions with warm terracotta (`secondary`) for highlights, featured badges, and regional accents, set against crisp neutral surfaces (`surface`). Semantic status colors (`success`, `warning`) are reserved strictly for booking availability and confirmation states.

```yaml
colors:
  success: "#1B6B46"
  on-success: "#FFFFFF"
  warning: "#A15C07"
  on-warning: "#FFFFFF"
  light:
    primary: "#003441"
    on-primary: "#FFFFFF"
    primary-container: "#0F4C5C"
    on-primary-container: "#87BBCE"
    secondary: "#974818"
    on-secondary: "#FFFFFF"
    secondary-container: "#FC9761"
    on-secondary-container: "#742E00"
    tertiary: "#482700"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#623D13"
    on-tertiary-container: "#DDA975"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F9F9FA"
    on-background: "#191C1D"
    surface: "#F9F9FA"
    surface-dim: "#D9DADB"
    surface-bright: "#F9F9FA"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F3F4F5"
    surface-container: "#EDEEEF"
    surface-container-high: "#E7E8E9"
    surface-container-highest: "#E1E2E4"
    on-surface: "#191C1D"
    surface-variant: "#DCE4E7"
    on-surface-variant: "#40484B"
    outline: "#70787C"
    outline-variant: "#C0C8CB"
    inverse-surface: "#2E3132"
    inverse-on-surface: "#F0F1F2"
    inverse-primary: "#9ACEE1"
  dark:
    primary: "#9ACEE1"
    on-primary: "#003542"
    primary-container: "#0F4C5C"
    on-primary-container: "#87BBCE"
    secondary: "#FFB692"
    on-secondary: "#552000"
    secondary-container: "#793101"
    on-secondary-container: "#FF9C69"
    tertiary: "#F3BC87"
    on-tertiary: "#492901"
    tertiary-container: "#623D13"
    on-tertiary-container: "#DDA975"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#111415"
    on-background: "#E1E2E4"
    surface: "#111415"
    surface-dim: "#111415"
    surface-bright: "#37393B"
    surface-container-lowest: "#0C0F10"
    surface-container-low: "#191C1D"
    surface-container: "#1D2021"
    surface-container-high: "#282A2B"
    surface-container-highest: "#333536"
    on-surface: "#E1E2E4"
    surface-variant: "#40484B"
    on-surface-variant: "#C0C8CB"
    outline: "#8A9295"
    outline-variant: "#40484B"
    inverse-surface: "#E1E2E4"
    inverse-on-surface: "#2E3132"
    inverse-primary: "#306576"
```

## Typography

**Gelasio** brings editorial warmth to destination titles and section headings, while **Lato** handles all UI controls, tour descriptions, and pricing metadata with clean legibility. **Spline Sans Mono** is used for booking codes, durations, and tabular pricing figures.

```yaml
typography:
  display-lg:
    fontFamily: "Gelasio"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 56px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Gelasio"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Gelasio"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Gelasio"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.15px
  headline-md:
    fontFamily: "Gelasio"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Lato"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Lato"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: "Lato"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Lato"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.3px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

The layout uses a **Fixed-Max-Width Grid** (`1280px` max container width) on desktop with a 12-column grid and `24px` gutters, collapsing to a 4-column **Fluid Grid** with `16px` gutters on mobile (`< 768px`). Spacing is anchored to an `8px` base unit (`4px` half-step for tight icon-text pairs), keeping internal component padding distinct from section-level vertical rhythm (`48px`–`64px`).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **Tonal Layers** and **Low-Contrast Outlines** rather than heavy drop shadows. Cards sit on `surface-container-lowest` (`#FFFFFF`) against a `surface` (`#F9F9FA`) page ground, framed by a crisp `1px` `outline-variant` border. Sticky navigation bars use a solid surface fill with a bottom `outline-variant` hairline—no backdrop blur or glassmorphism.

## Shapes

Corners are approachable and geometric: `8px` (`DEFAULT`) for buttons and form inputs, `12px` (`md`) for tour cards and search bars, and `full` (`9999px`) for category filter pills and availability badges.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp and understated, using only `transform`, `opacity`, and color transitions. Interactive buttons and filter pills respond within `100ms`, while card hover lifts and drawer transitions settle in `200ms` with a decelerating curve. Nothing loops or animates purely for decoration, and `prefers-reduced-motion` is respected.

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, practical, and trustworthy. Write like a knowledgeable local host ("Explore Luxor's West Bank at sunrise") rather than generic travel hype ("Unleash your unforgettable Egyptian odyssey").
- **Capitalisation:** Sentence case for headings, buttons, and filter chips; title case only for proper Egyptian place names (Giza, Luxor, Aswan, Siwa Oasis, Dahab).
- **Button and action labels:** Verb-led and specific (`Search tours`, `Reserve spot`, `View itinerary`).
- **Numbers, dates, and units:** Prices in USD with `tabular-nums` (`$85 / person`), durations in clear units (`4 hours`, `3 days / 2 nights`), and star ratings to one decimal (`4.9 (128)`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
