---
name: "Rabea — Spring Editorial"
description: "An understated, sunlit Arabic editorial fashion design system pairing warm alabaster surfaces with sage green and terracotta accents."
---

## Overview

Rabea (الربيع) is a contemporary Arabic fashion storefront built around calm, breathable editorial layouts, natural linen textures, and right-to-left (`dir="rtl"`) typographic harmony. The design language balances classic serif poise with clean, modern sans-serif legibility, giving products generous breathing room and quiet confidence.

- **Layout Direction:** Strictly `dir="rtl"` with `lang="ar"` on `<html>`.
- **Theme Polarity:** Light-first editorial surfaces (`#FAF9F6` warm alabaster ground with `#FFFFFF` elevated cards), with dark mode tokens defined for completeness.
- **Iconography:** Use Google Material Symbols Outlined (`material-symbols-outlined`) for UI icons, never emojis.

## Colors

The palette pairs a grounded sage green primary with a warm terracotta secondary accent on sunlit alabaster and linen surfaces.

- **Primary (Sage):** Anchors primary actions, active states, and brand highlights.
- **Secondary (Terracotta):** Highlights pricing, cart count badges, and seasonal warmth.
- **Surfaces:** Warm alabaster (`#FAF9F6`) page ground, crisp white (`#FFFFFF`) product cards, and soft linen (`#EFEEEB`) subtle containers.

```yaml
colors:
  light:
    primary: "#325346"
    on-primary: "#FFFFFF"
    primary-container: "#4A6B5D"
    on-primary-container: "#FFFFFF"
    secondary: "#8A4F38"
    on-secondary: "#FFFFFF"
    secondary-container: "#FFDBCE"
    on-secondary-container: "#52220F"
    tertiary: "#694240"
    on-tertiary: "#FFFFFF"
    surface: "#FAF9F6"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F4F3F1"
    surface-container: "#EFEEEB"
    surface-container-high: "#E9E8E5"
    on-surface: "#1A1C1A"
    on-surface-variant: "#414844"
    outline: "#727974"
    outline-variant: "#C1C8C3"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
  dark:
    primary: "#ABCEBE"
    on-primary: "#15362A"
    primary-container: "#4A6B5D"
    on-primary-container: "#C6EAD8"
    secondary: "#FFB59A"
    on-secondary: "#52220F"
    secondary-container: "#713A25"
    on-secondary-container: "#FFDBCE"
    tertiary: "#F0B9B6"
    on-tertiary: "#492725"
    surface: "#121412"
    surface-container-lowest: "#0D0F0D"
    surface-container-low: "#1A1C1A"
    surface-container: "#1F201E"
    surface-container-high: "#292A29"
    on-surface: "#E3E2E0"
    on-surface-variant: "#C1C8C3"
    outline: "#8B928E"
    outline-variant: "#414844"
    error: "#FFB4AB"
    on-error: "#690005"
```

## Typography

A dual-font Arabic pairing: **Amiri** brings editorial serif grace to display and section headings, while **Tajawal** delivers crisp, highly legible geometric sans-serif clarity for navigation, product metadata, prices, and interactive controls.

```yaml
typography:
  display-lg:
    fontFamily: "Amiri"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 58px
    letterSpacing: 0px
  display-lg-mobile:
    fontFamily: "Amiri"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: 0px
  headline-lg:
    fontFamily: "Amiri"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 46px
    letterSpacing: 0px
  headline-lg-mobile:
    fontFamily: "Amiri"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Amiri"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: 0px
  title-md:
    fontFamily: "Tajawal"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Tajawal"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Tajawal"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Tajawal"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Tajawal"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop layouts center within a `1200px` max-width container with generous horizontal padding and a 4px/8px rhythmic scale. Product grids flow from 1 column on mobile (`390px`) to 3 columns on desktop (`1280px`).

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

Cards sit on `surface-container-lowest` (`#FFFFFF`) with subtle `1px` `outline-variant` borders and soft diffused shadows (`0 10px 30px -12px rgba(26, 28, 26, 0.08)`). Interactive hover states lift gently (`-translate-y-1`) without harsh shadow jumps.

## Shapes

Soft, organic curvature complements the natural linen aesthetic: pill-shaped (`full`) buttons and filter chips, `16px` (`md`) product cards and hero imagery, and `24px` (`lg`) hero showcase containers.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 24px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are unhurried and smooth, echoing the drape of natural fabric. Animate only `transform`, `opacity`, and color properties.

```yaml
motion:
  state-change:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  card-hover:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
```

## Voice & Content Strategy

- **Tone:** Warm, refined, and concise Arabic copy focused on fabric feel, drape, and seasonal calm.
- **Action Labels:** Clear Arabic verb phrases such as «تصفح التشكيلة» and «أضف للسلة».
- **Currency & Counts:** Display prices with `tabular-nums` in Egyptian Pounds (`ج.م`) and keep cart counts synchronized across interactions.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
