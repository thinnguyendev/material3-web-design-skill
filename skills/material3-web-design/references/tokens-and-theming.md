# Material 3 Design Tokens & Theming Reference

Material Design 3 uses a 3-tier token architecture so visual style stays decoupled from component logic:

1. **Reference tokens (`--md-ref-*`):** Raw palette tones, font families, and base measurements. Never use directly in components.
2. **System tokens (`--md-sys-*`):** Semantic roles for color, typography, shape, elevation, motion, and state. This is where light/dark theming and Standard/Expressive switching happen.
3. **Component tokens (`--md-comp-*`):** Optional component-level overrides that point to `--md-sys-*` tokens.

---

## 1. Color Roles (26 Standard + Key Add-ons)

Always pair background/container roles with their exact `on-*` counterpart to guarantee accessible contrast (minimum 3:1 for UI/large text, 4.5:1 for normal text).

### Accent Roles

| Group | Roles | Usage |
| :--- | :--- | :--- |
| **Primary** | `primary`, `on-primary`, `primary-container`, `on-primary-container` | Highest-emphasis actions: Filled buttons, FABs, active switches, key indicators. |
| **Secondary** | `secondary`, `on-secondary`, `secondary-container`, `on-secondary-container` | Less prominent controls: Tonal buttons, filter chips, active nav indicators. |
| **Tertiary** | `tertiary`, `on-tertiary`, `tertiary-container`, `on-tertiary-container` | Contrasting accents for balance or special callouts: badges, complementary highlights. |
| **Error** | `error`, `on-error`, `error-container`, `on-error-container` | Static semantic alert role (does not shift with dynamic brand hue). Adapts to light/dark. |

### Surface Hierarchy (Replaces Deprecated M2 Surface Tint)

Use the 5 surface container levels to express depth and nesting without heavy shadows. Keep region-to-surface mappings consistent across breakpoints.

| Role | Light Theme Intent | Dark Theme Intent | Typical Usage |
| :--- | :--- | :--- | :--- |
| `surface` | Default page canvas | Default dark canvas | Main body background |
| `surface-container-lowest` | Purest / lightest container | Deepest dark container | Cards on elevated surfaces, recessed inputs |
| `surface-container-low` | Subtle lift | Subtle lift | Elevated cards, elevated buttons, side sheets |
| `surface-container` | Default component surface | Default component surface | Navigation bar, navigation rail, menus |
| `surface-container-high` | Emphasized container | Emphasized container | Dialogs, search bars, date pickers |
| `surface-container-highest` | Highest neutral emphasis | Highest neutral emphasis | Filled cards, active input containers, switch tracks |
| `on-surface` | Primary text & icons | Primary text & icons | Headings, body copy, active icons |
| `on-surface-variant` | Secondary text & icons | Secondary text & icons | Supporting text, inactive nav icons, captions |

Optional add-on surface roles: `surface-dim` (dimmest surface in both light and dark) and `surface-bright` (brightest surface in both light and dark).

### Inverse, Outline & Scrim

- `inverse-surface` / `inverse-on-surface` / `inverse-primary`: High-contrast temporary feedback surfaces such as Snackbars and plain tooltips.
- `outline`: Functional 3:1 boundaries (outlined text fields, checkboxes, radio rings, interactive borders).
- `outline-variant`: Decorative 1px hairlines (dividers, outlined card borders where inner text already meets 4.5:1 contrast). Never use `outline` for dividers.
- `scrim`: Modal backdrop overlay (`rgba(0, 0, 0, 0.32)`).

---

## 2. Typography Scale (15 Baseline + 15 Emphasized)

M3 provides 5 semantic roles across 3 sizes (Large, Medium, Small). Use **Baseline** for standard reading and UI chrome; use **Emphasized** (heavier weight, tighter editorial presence) for M3 Expressive headlines, selected tabs/items, and hero callouts.

| Role | Size | Line Height | Weight (Baseline) | Weight (Emphasized) | Tracking | Typical Use |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Display Large** | 57px | 64px | 400 | 500 | -0.25px | Hero numbers, landing display |
| **Display Medium** | 45px | 52px | 400 | 500 | 0px | Major section display |
| **Display Small** | 36px | 44px | 400 | 500 | 0px | Feature hero titles |
| **Headline Large** | 32px | 40px | 400 | 500 | 0px | Page titles (desktop) |
| **Headline Medium** | 28px | 36px | 400 | 500 | 0px | Section headers, modal titles |
| **Headline Small** | 24px | 32px | 400 | 500 | 0px | Dialog titles, compact page headers |
| **Title Large** | 22px | 28px | 400 | 500 | 0px | Top app bar title |
| **Title Medium** | 16px | 24px | 500 | 600 | +0.15px | Card titles, pane headers |
| **Title Small** | 14px | 20px | 500 | 600 | +0.1px | Subheaders, list section labels |
| **Body Large** | 16px | 24px | 400 | 500 | +0.5px | Primary long-form body copy |
| **Body Medium** | 14px | 20px | 400 | 500 | +0.25px | Default UI body text, table cells |
| **Body Small** | 12px | 16px | 400 | 500 | +0.4px | Captions, timestamps, helper text |
| **Label Large** | 14px | 20px | 500 | 600 | +0.1px | Buttons, tabs, chips |
| **Label Medium** | 12px | 16px | 500 | 600 | +0.5px | Navigation labels, badges |
| **Label Small** | 11px | 16px | 500 | 600 | +0.5px | Micro badges, keyboard hints |

Font stack rules:
- Use a clean variable geometric or humanist sans-serif for `--md-ref-typeface-brand` (Display/Headline) and `--md-ref-typeface-plain` (Body/Label), such as `Roboto Flex`, `Inter`, `Plus Jakarta Sans`, or `Be Vietnam Pro` (strong Vietnamese diacritics support).
- Always include `font-variant-numeric: tabular-nums;` on KPI numbers, prices, and data tables.

---

## 3. Shape Scale (10-Step Corner Radius)

| Token | Value | Typical Components |
| :--- | :--- | :--- |
| `--md-sys-shape-corner-none` | `0px` | Full-width dividers, full-screen dialogs |
| `--md-sys-shape-corner-extra-small` | `4px` | Text fields (top corners), tooltips, menus, autocomplete |
| `--md-sys-shape-corner-small` | `8px` | Chips, small badges, rich tooltips, snackbars |
| `--md-sys-shape-corner-medium` | `12px` | Cards, small FABs, navigation drawer items (square variant) |
| `--md-sys-shape-corner-large` | `16px` | Standard FABs, navigation drawers, search views |
| `--md-sys-shape-corner-large-increased` | `20px` | Expressive medium containers, media tiles |
| `--md-sys-shape-corner-extra-large` | `28px` | Dialogs, bottom sheets (top corners), large FABs |
| `--md-sys-shape-corner-extra-large-increased` | `32px` | Expressive hero panels |
| `--md-sys-shape-corner-extra-extra-large` | `48px` | Expressive showcase frames |
| `--md-sys-shape-corner-full` | `9999px` | Pill buttons, icon buttons, switches, sliders, avatars, active nav pills |

### Optical Roundness Formula

When nesting rounded containers with padding between them, never reuse the exact same corner radius:

```text
inner_radius = max(0, outer_radius - padding)
```

Example: A `28px` outer sheet with `16px` padding should contain `12px` (`--md-sys-shape-corner-medium`) inner cards.

---

## 4. Elevation Levels (0 to 5)

Avoid arbitrary multi-layer shadows. M3 uses subtle shadows only when separation from scrolling content or interaction feedback is required. Hovering an elevated control raises it by **+1 level**.

| Level | Z-Height | Resting Components |
| :--- | :--- | :--- |
| **Level 0** | `0dp` | Default app bar, filled/tonal/outlined buttons, filled/outlined cards, chips, lists, nav rail, tabs |
| **Level 1** | `1dp` | Elevated buttons, elevated cards, elevated chips, banners, modal bottom/side sheets, modal nav drawer |
| **Level 2** | `3dp` | Scrolled top app bar, menus, navigation bar, rich tooltips, toolbars |
| **Level 3** | `6dp` | Modal dialogs, FAB, Extended FAB, search bar, date/time pickers |
| **Level 4** | `8dp` | Hover state for Level 3 components (such as hovered FAB) |
| **Level 5** | `12dp` | Dragged or highest temporary emphasis state (not assigned at rest) |

---

## 5. Interaction States & State Layers

Interactive states apply a translucent overlay (state layer) tinted with the component's **content color** (`on-primary`, `on-surface`, etc.) on top of the container fill.

| State | State Layer Opacity | Notes |
| :--- | :--- | :--- |
| **Hover** | `0.08` (8%) | Also elevate +1 level on elevated buttons/cards/FABs |
| **Focus** | `0.10` (10%) | Pair with a visible `2px` or `3px` focus ring (`outline` or `secondary`) for keyboard accessibility (`:focus-visible`) |
| **Pressed** | `0.10` (10%) | Triggers ripple (or subtle shape morph in M3 Expressive) |
| **Dragged** | `0.16` (16%) | Raise elevation to Level 4 or 5 |
| **Disabled** | Container `0.12` (12%), Content `0.38` (38%) | Both use `on-surface` at reduced alpha; disable pointer events and elevation |
