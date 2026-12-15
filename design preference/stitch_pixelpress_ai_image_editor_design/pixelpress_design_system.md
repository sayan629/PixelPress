---
name: "PixelPress Design System"
description: "Dark-first, precision-crafted AI image editing SaaS design system with obsidian surfaces, electric violet brand accents, and tactile creative studio controls."
---

## Overview

PixelPress is an AI-powered image editing SaaS platform built for content creators, graphic designers, social media managers, freelancers, e-commerce sellers, and marketers. The interface balances the precision of a professional creative studio with the approachable clarity of modern web tools.

The design direction is **dark-first, focused, and luminous**: deep obsidian canvases keep the user's imagery as the undisputed focal point, while crisp hairline borders, restrained violet accents, and subtle elevation tiers organize tools, sliders, and metadata without visual noise.

## Colors

The palette anchors on deep neutral obsidian surfaces (`#0B0B12`, `#12121C`, `#171725`) so edited photos, transparent checkerboards, and color adjustments read accurately without surround-color distortion. Electric violet (`#8B5CF6`, `#A78BFA`, `#C084FC`) signals primary AI actions, active tool states, and brand identity, while semantic green (`#22C55E`) and red (`#EF4444`) are reserved strictly for status, file-size savings, and destructive or error states.

- **Primary (`#8B5CF6`):** Primary CTAs, active navigation indicators, slider fills, and AI processing triggers.
- **Secondary (`#A78BFA`) & Accent (`#C084FC`):** Subtle highlights, Pro plan badges, and interactive focus accents.
- **Surfaces (`#0B0B12` → `#12121C` → `#171725`):** Layered dark neutrals that step outward from canvas background to sidebar/topbar to elevated cards and inspector panels.
- **Borders (`#29293A`):** Crisp 1px structural dividers separating workspace panels, toolbars, and cards.

```yaml
colors:
  primary: "#8B5CF6"
  on-primary: "#0B0B12"
  primary-container: "#3C0091"
  on-primary-container: "#E9DDFF"
  secondary: "#A78BFA"
  on-secondary: "#21005E"
  secondary-container: "#381385"
  on-secondary-container: "#E8DDFF"
  accent: "#C084FC"
  tertiary: "#C084FC"
  on-tertiary: "#2C0051"
  surface: "#0B0B12"
  surface-container-lowest: "#0B0B12"
  surface-container-low: "#12121C"
  surface-container: "#171725"
  surface-container-high: "#1E1E30"
  surface-container-highest: "#26263A"
  on-surface: "#F8FAFC"
  on-surface-variant: "#A1A1AA"
  outline: "#5E5D69"
  outline-variant: "#29293A"
  success: "#22C55E"
  on-success: "#002109"
  success-container: "#003915"
  on-success-container: "#6BFF8F"
  error: "#EF4444"
  on-error: "#410004"
  error-container: "#68000A"
  on-error-container: "#FFDAD7"
  warning: "#F59E0B"
  on-warning: "#261700"
  primary-40: "#6D3BD7"
  primary-80: "#D0BCFF"
  primary-90: "#E9DDFF"
```

## Typography

PixelPress pairs **Sofia Sans Semi Condensed** for display and section headings with **Manrope** for UI controls, body copy, and inspector labels, and **Fira Code** (`tabular-nums`) for pixel dimensions, file sizes, percentages, and credit counters.

```yaml
typography:
  display-lg:
    fontFamily: "Sofia Sans Semi Condensed"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 54px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Sofia Sans Semi Condensed"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Sofia Sans Semi Condensed"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Sofia Sans Semi Condensed"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Sofia Sans Semi Condensed"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.15px
  headline-sm:
    fontFamily: "Sofia Sans Semi Condensed"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Manrope"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Manrope"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Manrope"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Manrope"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Manrope"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Manrope"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Manrope"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Manrope"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-md:
    fontFamily: "Fira Code"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Fira Code"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

The authenticated application uses a fixed-rail studio shell on desktop (`1440px` primary reference): a `240px` persistent left navigation sidebar (`#12121C`), a `64px` top utility bar (`#12121C`), and a fluid main canvas (`#0B0B12`). Image editing workspaces split into a dominant left/center preview stage (at least 65% of workspace width) and a `340px` right-hand inspector panel (`#171725`) for sliders, presets, and export actions. On tablet and mobile breakpoints, the sidebar collapses into a slide-over drawer and the inspector stacks cleanly below the image preview.

Spacing follows a strict `4px` base grid (`4px`, `8px`, `12px`, `16px`, `24px`, `32px`, `48px`).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 32px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is achieved through **tonal layering paired with crisp 1px borders** (`#29293A`), rather than heavy drop shadows. The base canvas sits at `#0B0B12`, navigation rails sit at `#12121C`, and interactive cards or tool inspectors sit at `#171725` with `#29293A` hairline borders. Subtle violet ambient glows (`0 0 24px rgba(139, 92, 246, 0.16)`) are reserved exclusively for primary AI action buttons and active canvas focus frames.

## Shapes

Corners are modern and approachable without feeling toy-like. Interactive controls (buttons, inputs, dropdowns, tabs) use `8px` (`DEFAULT`) or `10px`, cards and inspector panels use `12px` (`md`) or `16px` (`lg`), and status pills, credit badges, and toggles use `full` (`9999px`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel crisp and immediate, matching a precision creative tool. Hover and active state transitions complete in `120ms`, panel reveals and modals enter in `200ms` with smooth deceleration, and nothing loops or bounces purely for decoration. AI processing indicators use a calm, restrained pulse or progress sweep. All animations honor `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 120ms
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

- **Tone of voice:** Clear, capable, and studio-direct. Avoid marketing fluff inside the app workspace.
- **Capitalisation:** Sentence case for body copy, helper text, and navigation items; concise title case for tool names (`AI Background Remover`, `Image Resizer`) and primary action buttons (`Remove Background`, `Download PNG`).
- **Button and action labels:** Always pair a verb with the specific outcome (`Compress Image`, `Convert to WEBP`, `Download PNG`, `Reset Adjustments`).
- **Numbers, dates, and units:** Use `tabular-nums` (`font-mono`) for all dimensions (`1920 × 1080 px`), file sizes (`2.4 MB → 410 KB`), savings (`-83%`), and credit balances (`42 / 100 credits`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Slider** → `@components/slider.html` — `slider-continuous`, `slider-discrete`, `slider-range`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
