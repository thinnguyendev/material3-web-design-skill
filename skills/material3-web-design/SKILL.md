---
name: material3-web-design
description: Build, style, refactor, and audit web UIs strictly following Material Design 3 (https://m3.material.io/) to eliminate AI slop. Enforces M3 design tokens (color roles, surface containers, typography, 10-step shape scale, elevation, state layers), 4px/8px layout and spacing math across 5 breakpoints, canonical components, and M3 Standard or Expressive motion physics. Use whenever creating or reviewing web apps, dashboards, landing pages, components, themes, or animations in Vanilla HTML/CSS, React, Next.js, Tailwind CSS, or MUI (@mui/material), or when the user mentions Material Design 3, M3, Material UI, design tokens, spacing precision, or reducing UI slop.
---

# Material 3 Web Design

A portable, framework-agnostic Material Design 3 (M3) engineering skill for web apps. It uses CSS Custom Properties (`--md-sys-*`) as a single source of truth so agents produce cohesive, accessible, zero-slop interfaces across Vanilla CSS, Tailwind CSS, React, and MUI (`@mui/material`).

## When to Use

- Building a new web app, page, dashboard, or component library with Material Design 3 or Material UI
- Auditing or refactoring an existing UI to fix visual slop, inconsistent spacing, broken contrast, or generic animations
- Setting up a light/dark design token system, responsive multi-pane layout, or M3 motion scheme
- Mapping M3 specifications (`m3.material.io`) into Vanilla CSS, Tailwind CSS, or React MUI themes

## Mode Selection (Standard vs. Expressive)

Default to **M3 Standard** unless the user asks for an expressive, playful, consumer-facing, or hero/editorial UI.

- **M3 Standard (default):** Calm, utilitarian, minimal overshoot in motion, baseline typography, restrained surfaces. Best for dashboards, SaaS, admin tools, productivity apps, and data-heavy workflows.
- **M3 Expressive (opt-in):** Spring physics with subtle overshoot on spatial movement, emphasized type styles for headings/selections, bolder shape contrast and press/select shape morphing. Best for consumer apps, media, onboarding, and hero moments.

Never mix Standard and Expressive motion schemes on the same screen. Set the scheme once at the root (`data-m3-motion="standard"` or `"expressive"`).

## Core Workflow

### Step 1: Initialize the Token Foundation

Never write raw hex colors, arbitrary pixel radii, or ad-hoc `box-shadow` values inside components.

1. Load `references/tokens-and-theming.md` for the complete M3 token rules and `assets/m3-tokens.css` as the canonical starter stylesheet.
2. Load `references/web-stack-adapters.md` to bind `--md-sys-*` tokens to the project's stack (Vanilla CSS, Tailwind v4/v3, or MUI `createTheme`).
3. Enforce strict color role pairing: every fill must pair with its matching `on-*` token (for example, `--md-sys-color-primary-container` with `--md-sys-color-on-primary-container`). Never pair an accent fill with generic `--md-sys-color-on-surface`.
4. Build visual hierarchy with the 5 surface container tiers (`surface-container-lowest` through `surface-container-highest`) instead of stacking drop shadows or deprecated M2 surface tint overlays.

### Step 2: Calculate Layout, Breakpoints, and Spacing

Load `references/layout-and-spacing.md` before laying out any page or container.

1. Target M3's 5 breakpoints: **Compact** (`<600px`, 1 pane, 16px margin), **Medium** (`600-839px`, 1-2 panes, 24px margin), **Expanded** (`840-1199px`, 1-2 panes, 24px margin), **Large** (`1200-1599px`, 1-2 panes, 24px margin), and **Extra-large** (`>=1600px`, 1-3 panes, 24px margin).
2. Snap all spacing, padding, gaps, and component dimensions to the **4px base grid** (preferring multiples of **8px** for structural rhythm: 8, 12, 16, 24, 32, 48). Separate layout panes by **24px**.
3. Swap navigation and overlay components ergonomically across breakpoints (for example, bottom Navigation Bar on Compact -> Collapsed Navigation Rail on Medium/Expanded -> Expanded Navigation Rail on Large/Extra-large; Bottom Sheet on Compact -> Menu on Medium+).
4. Enforce interactive hit targets: at least **48x48px** for touch (minimum **44x44px** for pointer-only desktop), separated by at least **8px**.
5. Keep body prose readable at **40-60ch** (max 65ch) per line.

### Step 3: Build Canonical Components and Shape Optical Roundness

Load `references/components-and-patterns.md` when implementing buttons, cards, inputs, navigation, dialogs, lists, chips, or FABs.

1. Preserve exact M3 anatomy and measurements (for example, default Small Button is 40px tall with 16px horizontal padding, 20px icon, 8px icon-label gap, full radius, and sentence-case label; Cards use 12px radius and 16px padding).
2. Calculate nested corner radii using **optical roundness**: `inner_radius = max(0, outer_radius - padding)`. Never apply the same radius to both a parent container and its padded child.
3. Implement interactive feedback via **state layers** (`+8%` hover, `+10%` focus, `+10%` press, `+16%` drag) using the element's content (`on-*`) color, not by arbitrarily darkening hex colors.
4. Use `--md-sys-color-outline` for functional boundaries (text fields, interactive borders) and `--md-sys-color-outline-variant` for decorative dividers and card outlines.

### Step 4: Apply M3 Motion Physics

Load `references/motion-and-animation.md` before writing any transition, keyframe, or JS animation.

1. Split animations into **Spatial** (position, size, scale, rotation, corner radius) and **Effects** (opacity, color, elevation shadow). Effects tokens must NEVER overshoot.
2. Pick speed by element footprint: **fast** (small controls/micro-interactions), **default** (most UI elements), **slow** (full-screen or large-pane transitions).
3. Keep exit/dismiss transitions shorter than enter transitions so users are never blocked waiting to move on.
4. Respect `@media (prefers-reduced-motion: reduce)` by disabling spatial bounce/translation and falling back to short opacity fades (`150ms`).

### Step 5: Run the Anti-Slop Quality Gate

Before finishing any UI task, run the bundled static auditor against generated or modified files:

```bash
python3 scripts/audit_m3_ui.py <path-to-src-or-file>
```

Fix every reported error and verify these visual checks:

- Zero raw hex/rgb colors outside the token definition file
- Zero arbitrary off-grid spacing values (such as 5px, 7px, 10px, 13px, 15px, 18px, 22px)
- Zero generic CSS `ease`, `linear`, or `ease-in-out` on UI transitions (except continuous spinners)
- Zero AI slop clichés: no unrequested neon glows, no rainbow/purple-blue SaaS gradients, no glassmorphism blur soup over busy backgrounds, no ALL-CAPS button labels, no heavy shadows on flat cards, and no decorative icons slapped next to every heading

## Gotchas

- **M2 vs. M3 drift:** Many models default to Material Design 2 habits (36px buttons with 4px corners, ALL-CAPS button text, `surface` tint overlays, heavy shadows on every card). M3 uses 40px pill buttons with sentence case, tonal surface containers, and minimal shadows.
- **Outline vs. Outline Variant:** Using `outline` for dividers makes UIs look harsh and cluttered; using `outline-variant` for text field borders fails 3:1 contrast. Keep their roles strictly separated.
- **Expressive overuse:** Expressive motion and large shapes (`28px-48px`) create hierarchy only when contrasted against calm, structured content. Never apply `extra-large` or `full` corners to dense data cards or tables.
- **Nested radius math:** Putting a `12px` card inside a `12px` container with `16px` padding creates awkward pinch gaps. Always apply `outer - padding = inner` (or snap to the nearest M3 shape token).
