---
name: material3-web-design
description: Build, style, refactor, and audit web UIs with 100% Material Design 3 (https://m3.material.io/) parity — covering all 7 Styles (Color, Elevation, Icons, Motion Physics, Shape, Spacing, Typography), all Foundations (Adaptive Layout, Breakpoints, Scaffold, Density, Desktop, RTL, Interaction States, Accessibility, Usability, Content Design), and all 37 official M3 Baseline & M3 Expressive components. Use whenever creating or reviewing web apps, dashboards, landing pages, design systems, themes, or animations in Vanilla HTML/CSS, React, Next.js, Tailwind CSS, or MUI (@mui/material), or when the user mentions Material Design 3, M3, M3 Expressive, Material UI, design tokens, spacing precision, or eliminating AI UI slop.
---

# Material 3 Web Design (Full `m3.material.io` Specification)

A comprehensive, framework-agnostic **Material Design 3 (M3 Baseline + M3 Expressive)** engineering skill for the web. It uses CSS Custom Properties (`--md-sys-*`) as a single source of truth so agents build cohesive, accessible, zero-slop UIs across Vanilla CSS, Tailwind CSS (v4/v3), React, Next.js, and MUI (`@mui/material`).

## Global Mode Selection (Standard vs. Expressive)

Set the global motion/visual posture ONCE at the document root (`<html data-theme="light|dark" data-contrast="standard|high" data-m3-motion="standard|expressive" data-m3-density="0|-1|-2">`). **Never mix Standard and Expressive motion schemes on the same screen.**

- **M3 Standard (default):** Calm, functional, minimal spatial overshoot (`ζ = 0.9`), Baseline typography, restrained containers. Best for dashboards, SaaS, admin panels, and productivity tools.
- **M3 Expressive (opt-in):** Spring physics with tactile spatial overshoot (`ζ = 0.6–0.8`), Emphasized & Editorial typography, bolder shape contrast (35 predefined shapes, shape morphing), Segmented Lists, Connected Button Groups, Split Buttons, FAB Menus, Docked/Floating Toolbars, Loading Indicators, Wavy Progress, and Scroll Fields. Best for consumer apps, media, onboarding, and hero moments.

---

## Reference Routing Map (Progressive Disclosure)

Load ONLY the reference files relevant to the current task — every section of `https://m3.material.io/` is mapped below:

| Domain on `m3.material.io` | Reference File to Load | Covers |
| :--- | :--- | :--- |
| **Starter Tokens Stylesheet** | `assets/m3-tokens.css` | Light/Dark + High Contrast + 50+ Color Roles (incl. Fixed/Dim/Bright & Success/Warning/Info), Official Spacing (`space0`–`space1000`), 10-Step Shape, Elevation 0–5, 30 Type Styles, Standard/Expressive Motion, Legacy Durations, Material Symbols, M3 Scrollbars, Reduced Motion |
| **10 Ready-to-Use Palette Templates** | `assets/m3-palettes.css` | Drop-in WCAG-verified Light/Dark M3 themes (`baseline`, `ocean`, `emerald`, `teal`, `indigo`, `terracotta`, `amber`, `crimson`, `slate`, `monochrome`) activated via `<html data-palette="...">` |
| **M3 Chart Components (SVG Web Components)** | `assets/m3-charts.css` & `assets/m3-charts.js` | Zero-dependency theme-adaptive M3 charts (`<m3-area-chart>`, `<m3-bar-chart>`, `<m3-donut-chart>`, `<m3-combo-chart>`, `<m3-gauge-chart>`, `<m3-heatmap-chart>`) with interactive M3 Rich Tooltips & ARIA |
| **Design Tokens, Color, Elevation, Icons** | `references/tokens-and-theming.md` | 3-tier tokens (`ref`/`sys`/`comp`), HCT tonal palettes, 7 Scheme Variants (`Tonal Spot` to `Monochrome`), 40+ Color Roles, Contrast tiers, Elevation 0–5 matrix, Material Symbols (`FILL`/`wght`/`GRAD`/`opsz`, RTL) |
| **Color Craft, Palettes & State Matrix** | `references/color-palettes-and-craft.md` | 10-palette domain selector, 80–15–5 color budget, Light/Dark background layering, complete **Component × State (`Idle/Hover/Focus/Pressed/Active/Disabled/Error`) color matrix**, custom user-chosen brand color HCT derivation algorithm, and accessible chart colors |
| **Charts & Data Visualization (Google Charts + MUI3)** | `references/charts-and-data-viz.md` | Full Google Charts gallery selection matrix, canonical M3 Chart Card anatomy, Google Charts live M3 theme adapter, React `@mui/x-charts` MUI3 adapter, and mobile/a11y chart rules |
| **Typography & Shape** | `references/typography-and-shape.md` | 15 Baseline + 15 Emphasized type styles, variable font axes, Editorial Treatments, 200% text resizing & truncation, 10-step corner scale, Asymmetric corners, Optical roundness (`outer - padding`), 35 Expressive shapes & morphing |
| **Spacing, Layout, Desktop & RTL** | `references/layout-and-spacing.md` | Official `md.sys.measurement.space*` (`space100 = 8px` 1x base), proximity math, 5 Breakpoints & swap matrix, Scaffold (Bars/Rails/Panes), 3 Canonical Layouts (List-Detail, Supporting Pane, Feed), Density (`0/-1/-2`), Desktop Foundations, Bidirectionality/RTL logical properties |
| **Motion Physics & Transitions** | `references/motion-and-animation.md` | Spring physics (`stiffness`/`dampingRatio`) for Standard & Expressive Spatial/Effects, Web CSS cubic-bezier fallbacks, all 16 Legacy Durations & 6 Easings, 4 Transition Patterns (Container Transform, Shared Axis, Fade Through, Fade), choreography & `prefers-reduced-motion` |
| **Interaction, A11y, Content, Usability** | `references/foundations-interaction-a11y-content.md` | All 6 States & State Layers (`8%/10%/10%/16%`), multimodal inputs/gestures/selection, WCAG contrast/focus/ARIA, UX Writing & Content Design (sentence case, action verbs, errors, alt text, localization), applying M3 Expressive with restraint |
| **Components 1–14: Actions & Navigation** | `references/components-actions-navigation.md` | App bars (Small/Center/Medium/Large/Search), Common buttons (5 styles × 5 sizes), Button groups (Standard/Connected), FAB, Extended FAB, FAB Menu, Icon buttons (5 sizes × 3 widths), Segmented buttons, Split button, Navigation bar, Navigation rail, Navigation drawer, Tabs, Toolbars (Docked/Floating) |
| **Components 15–24: Inputs & Pickers** | `references/components-inputs-selection.md` | Checkbox, Chips (Assist/Filter/Input/Suggestion), Date pickers (Docked/Modal/Range), Radio button, Scroll fields, Search (Bar & View), Sliders (XS–XL, Centered/Range/Vertical), Switch, Text fields (Filled/Outlined), Time pickers (Dial/Input) |
| **Components 25–37: Containment, Feedback & Anti-Slop** | `references/components-containment-feedback.md` | Badges, Bottom sheets, Cards, Carousel (5 layouts), Dialogs (Basic/Full-screen), Divider, Lists (Baseline & Expressive Segmented), Loading indicator, Menus (Standard/Vibrant), Progress indicators (Linear/Circular, Flat/Wavy), Side sheets, Snackbar, Tooltips (Plain/Rich), Data Tables, Anti-Slop Matrix |
| **Framework Wiring** | `references/web-stack-adapters.md` | Vanilla CSS + logical RTL + state layer mixin, Tailwind v4 `@theme` & v3 config, React + MUI (`@mui/material`) v6/v7 theme overrides, Motion/Framer Motion spring map |

---

## Core Execution Workflow

### Step 1: Establish Tokens, Color Palette, State Colors & Icons
1. Copy or import `assets/m3-tokens.css` (and `assets/m3-palettes.css` to activate one of the 10 WCAG-verified templates via `data-palette="ocean|emerald|teal|indigo|terracotta|amber|crimson|slate|monochrome"`), then adapt the stack using `references/web-stack-adapters.md`.
2. Load `references/color-palettes-and-craft.md` whenever choosing a palette, deriving a user-specified brand color (never paste raw bright yellow/lime hexes into `primary` without HCT tone-40/tone-80 adaptation!), or wiring exact component `Idle / Hover / Focus / Pressed / Active / Disabled / Error` colors.
3. Pair every container color with its exact `on-*` counterpart (`primary-container` + `on-primary-container`, `success-container` + `on-success-container`). Use Fixed roles (`*-fixed`) only when tonal lightness must remain identical in Light and Dark themes.
4. Build depth via the 5 `surface-container-*` tiers rather than stacking shadows or legacy M2 surface tint overlays, enforcing the 80–15–5 neutral-to-accent proportion rule.
5. Use ONE Material Symbols style (Outlined, Rounded, or Sharp) with matched `opsz`, `FILL: 0 -> 1` on active states, and `GRAD: -25` in Dark mode.

### Step 2: Architect Scaffold, Breakpoints, Spacing & Desktop/RTL Ergonomics
1. Build with the M3 **Scaffold** (Bars, Rails, Panes) across all 5 breakpoints: **Compact** (`<600px`, 16px margin), **Medium** (`600–839px`, 24px margin), **Expanded** (`840–1199px`), **Large** (`1200–1599px`), **Extra-large** (`>=1600px`). Separate panes by `24px`.
2. Snap all padding, margin, and gap values to the official spacing scale (`space100 = 8px` base; nested `2, 4, 6, 10, 12px`; structural `16, 20, 24, 32, 40, 48, 56, 64px`) and enforce `internal <= related < unrelated`.
3. Follow Desktop rules on wide screens: ALWAYS use a 2-column CSS Grid/Flex Scaffold (`nav` + `minmax(0, 1fr)` flexible `<main>`). Let multi-pane/dashboard workspaces fill the remaining width fluidly (or center any inner `max-width` wrapper with `margin-inline: auto`; cap single-pane forms/settings at `840px` centered and prose at `40–65ch`). **Never** pin a `max-width` `<main>` to the left rail via `margin-inline-start` leaving asymmetric empty space on the right. Use CSS logical properties (`padding-inline`, `inset-inline-start`) for RTL readiness.
4. Enforce `48x48px` touch targets (`44x44px` pointer-only desktop) spaced at least `8px` apart.

### Step 3: Implement Canonical Components, Typography, Shape & Content
1. Consult the matching component manual (`components-actions-navigation.md`, `components-inputs-selection.md`, or `components-containment-feedback.md`) and `references/typography-and-shape.md` for exact measurements and component default shapes — never eyeball heights, radii, or padding.
2. Apply M3 Shape Principles: build clear visual hierarchy via shape contrast (pill/square buttons vs. structured `12px` cards and `4px` text fields), use asymmetric logical inner corners (`4px`/`8px`) on Connected Button Groups, Split Buttons, and Expressive Segmented Lists, morph button corners (`--md-sys-motion-spatial-fast`) on press/toggle, and calculate nested corner radii using **optical roundness**: `inner_radius = max(0, outer_radius - padding)`.
3. Implement all 6 interaction states via content-colored state layers (`+8%` hover, `+10%` focus/press, `+16%` drag) and a visible `3px` `:focus-visible` ring.
4. Follow M3 Content Design: sentence case everywhere (never ALL CAPS), specific verb button labels, error copy stating what went wrong + how to fix it, and contextual alt text.

### Step 4: Apply Motion Physics & Transitions
1. Separate **Spatial** (transform, scale, border-radius — spring curves) from **Effects** (opacity, color, shadow — NEVER overshoot, `ζ = 1.0`).
2. Match transition patterns to navigation hierarchy: Container Transform, Shared Axis (forward/back), Fade Through (top-level tabs/nav), Fade (dialogs/menus/snackbars). Keep exits shorter (`150–200ms`) than enters (`350–500ms`).
3. Never use `transition: all` or generic CSS `ease`/`ease-in-out`; always support `@media (prefers-reduced-motion: reduce)`.

### Step 5: Run the Mandatory Anti-Slop Quality Gate
Run the static auditor against every generated or edited UI file before finishing:

```bash
python3 scripts/audit_m3_ui.py <path-to-src-or-file>
```

Fix every `[TOKEN]`, `[SPACING]`, `[SHAPE]`, `[ELEVATION]`, `[MOTION]`, `[M3-TYPOGRAPHY]`, `[ANTI-SLOP]`, `[A11Y]`, and `[A11Y-MOTION]` violation before delivering.

---

## High-Impact Gotchas

- **Legacy M2 drift:** Avoid `36px` ALL-CAPS `4px`-radius buttons, surface-tint overlays, and heavy shadows on flat cards. M3 uses `40px` pill buttons in sentence case, tonal surface containers, and minimal elevation.
- **Deprecated baseline components in M3 Expressive:** Replace **Bottom App Bar** -> **Docked/Floating Toolbars**; speed-dial FAB stacks -> **FAB Menu**; baseline **Segmented Buttons** -> **Connected Button Groups**; indeterminate circular spinners -> **Loading Indicator** (for 200ms–5s waits).
- **Outline vs. Outline Variant:** `--md-sys-color-outline` (3:1) is ONLY for functional interactive borders (text fields, checkboxes, outlined buttons); `--md-sys-color-outline-variant` is ONLY for decorative dividers and outlined card hairlines.
- **Left-bunched desktop `<main>` next to sidebar:** Setting `main { margin-inline-start: var(--rail); max-width: ...; }` without `margin-inline: auto` inside a flexible grid track shoves the UI left and leaves an empty chasm on the right on wide monitors. Always use a Grid/Flex Scaffold (`grid-template-columns: var(--rail) minmax(0, 1fr)`) where dashboards fill fluidly (`100%`) and any capped container centers symmetrically via `.md-main-inner { margin-inline: auto; }`.
- **Horizontally scrolling tables on mobile:** M3 does not use wide swipeable tables for standard lists/records on Compact (`<600px`) because scrolling sideways hides row context and pushes action buttons off-screen. Transform record tables into zero-scroll stacked M3 List Items/Cards + a mobile Sort chip/select (or if a numerical spreadsheet genuinely requires horizontal scroll, pin BOTH the leading identifier column and trailing action column with `position: sticky`).
- **Scrollbar layout shift on dialogs/dropdowns:** Never let opening a modal or dropdown hide the browser scrollbar and jump the page horizontally by `15–17px`. Always include `html { scrollbar-gutter: stable; }`, `color-scheme: light|dark`, M3 tokenized thin scrollbars (built into `assets/m3-tokens.css`), `overscroll-behavior: contain` on scrollable overlays, and never lock root scroll for anchored dropdown menus.
- **Popups / Dialogs / Menus blending into background:** `--md-sys-color-scrim` MUST be **solid `#000000`** (NEVER `rgba(0,0,0,0.32)` — `@material/web` applies `opacity: 0.32` itself, turning `rgba` into `0.32 × 0.32 = 10%` washed-out gray that matches `surface-container-high`!). Use `--md-sys-color-scrim-overlay` (`32%` Light / `48%` Dark) for Vanilla `<dialog>::backdrop`, and ALWAYS separate floating Dialogs, Menus, Dropdowns, and Rich Tooltips with **3 cues**: elevation shadow (`--md-sys-elevation-2/3`) + crisp **`1px solid var(--md-sys-color-outline-variant)`** hairline + high-contrast surface (`surface-container-lowest` `#ffffff` over busy Light tables; `surface-container-high` Tone 17 in Dark Mode).
- **Cluttered mobile headers / occluded bottom navbar:** On Compact (`<600px`), use ONE sticky `64px` Small App Bar (or Medium/Large Flexible bar collapsing to `64px`) with max 1 leading icon + 1–2 trailing icons (overflow extras into `more_vert` Menu, primary action to FAB) — never stack two full headers on top of each other. Bottom Navigation Bar MUST hold 3–5 destinations (`56x32px`/`64x32px` pill, `FILL: 1` active icon, `env(safe-area-inset-bottom)`), with `<main>` bottom padding and FAB/Snackbar offsets clearing the bar cleanly.
- **Mobile Snackbar pushed mid-screen by FAB / jumping on tab switch:** NEVER write `body:has(md-fab) .snackbar { bottom: 168px }`! Pushing a Snackbar above a `56px` FAB on top of an `80px` Bottom Nav floats it awkwardly across mobile charts/cards and makes it teleport vertically when switching tabs. Per official M3 `Scaffold`/`CoordinatorLayout`, keep the Snackbar **full-width (`inset-inline: 16px`) and invariantly anchored `16px` above the Bottom Nav Bar**, lift the **FAB upward** (`translateY(-60px)`) while a Snackbar is open, and dismiss non-actionable view-scoped snackbars cleanly on top-level tab switch.
- **Theme toggle reloading filters / jumping desktop button:** All M3 themes switch purely via CSS tokens (`document.documentElement.dataset.theme = "light" | "dark"`). NEVER call full-page `render()` or overwrite `main.innerHTML` / `footer.innerHTML` on theme toggle (which destroys & reloads `<md-outlined-select>` filters and flickers UI), and NEVER place a variable-width theme label button beside badges in a `flex-wrap: wrap` sidebar footer (use `flex-direction: column; align-items: stretch` or a fixed `48x48px` icon button so the toggle never shifts `x/y` position on desktop).
- **Expressive restraint:** Expressive shapes (`20px–48px`, 35 organic shapes), editorial type, and spring overshoot work ONLY when contrasted against calm neutral surfaces and disciplined grids. Never apply them to dense data tables or every card on screen.
