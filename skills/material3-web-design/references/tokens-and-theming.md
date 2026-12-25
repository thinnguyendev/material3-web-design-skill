# Material 3 Design Tokens, Color, Elevation & Icons Reference

Covers `m3.material.io/foundations/design-tokens`, `styles/color`, `styles/elevation`, and `styles/icons`.

---

## 1. Three-Tier Design Token Architecture

Material Design 3 strictly decouples visual decisions from component markup using 3 token tiers:

| Tier | Naming Pattern | Example | Rule for Agents |
| :--- | :--- | :--- | :--- |
| **1. Reference (`--md-ref-*`)** | `--md-ref-<category>-<name>` | `--md-ref-palette-primary40`, `--md-ref-typeface-brand` | Raw values (HCT tonal stops, font stacks). **Never reference directly in components.** |
| **2. System (`--md-sys-*`)** | `--md-sys-<category>-<role>` | `--md-sys-color-primary`, `--md-sys-shape-corner-medium` | Semantic roles that switch automatically across Light/Dark, Contrast levels, and Standard/Expressive modes. **Use these across all UI code.** |
| **3. Component (`--md-comp-*`)** | `--md-comp-<component>-<part>-<prop>` | `--md-comp-filled-button-container-color` | Optional component-scoped overrides that point strictly to `--md-sys-*` tokens. |

---

## 2. Color System (HCT, Tonal Palettes, Schemes & Contrast)

### 2.1 HCT Color Space & 5 Key Tonal Palettes
M3 uses Google's perceptual **HCT (Hue, Chroma, Tone)** color space where Tone (`0` = pure black to `100` = pure white) directly predicts WCAG contrast ratio:
- Tone difference **>= 40** guarantees **>= 3:1** contrast (large text, UI icons, borders).
- Tone difference **>= 50** guarantees **>= 4.5:1** contrast (normal body text).
- Tone difference **>= 70** guarantees **>= 7:1** contrast (AAA / High Contrast).

From 1 or more brand seed colors, M3 derives **5 tonal palettes** (each with 13 standard tone stops: `0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 95, 99, 100`, plus surface intermediates `4, 6, 12, 17, 22, 24, 87, 92, 94, 96, 98`) plus a static **Error** palette:
1. **Primary:** Brand key accent.
2. **Secondary:** Less prominent, lower-chroma companion accent.
3. **Tertiary:** Contrasting hue for balance, badges, and complementary highlights.
4. **Neutral:** Page canvases, surface container tiers, primary text.
5. **Neutral Variant:** Outlines, dividers, secondary text, variant surfaces.
6. **Error:** Semantic red (static hue, adapts tone for Light/Dark and contrast).

### 2.2 Choosing a Color Scheme Variant (7 Official Styles)
When generating tokens from a brand seed or dynamic media source (via Material Color Utilities / Material Theme Builder), choose one of the 7 official M3 scheme variants:

| Scheme Variant | Visual Character | Best Use Case |
| :--- | :--- | :--- |
| **Tonal Spot (Default)** | Balanced chroma, subtle hue harmony, high legibility | General apps, dashboards, SaaS, productivity |
| **Vibrant** | Boosted chroma, wide tertiary hue contrast | Consumer, playful, high-energy branded products |
| **Expressive** | Intentional unexpected hue rotations for secondary/tertiary | Editorial, creative tools, M3 Expressive showcases |
| **Fidelity** | Preserves exact seed hue & high chroma in primary | Strict brand-compliance apps where exact brand hex matters |
| **Content** | Extracts exact mood from dynamic media (album art, hero photo) while safeguarding contrast | Media players, readers, photo/gallery apps |
| **Neutral** | Very low chroma, soft muted earthy/gray tones | Reading apps, minimalist utilities, content-first workspaces |
| **Monochrome** | Near-zero chroma grayscale | Pure editorial monochrome, high-focus writing/data tools |

### 2.3 Complete Color Roles Catalog (40+ Semantic Roles)

Always pair every container/fill role with its exact `on-*` counterpart. Never put generic `on-surface` text on a `primary` or `error` fill.

#### Accent Roles (Primary, Secondary, Tertiary, Error)
| Group | Roles | Light Tone (Base / On / Container / On-Container) | Dark Tone (Base / On / Container / On-Container) | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Primary** | `primary`, `on-primary`, `primary-container`, `on-primary-container` | 40 / 100 / 90 / 30 (or 10) | 80 / 20 / 30 / 90 | Highest-emphasis CTAs: Filled buttons, FABs, active toggles/switches, active sliders |
| **Secondary** | `secondary`, `on-secondary`, `secondary-container`, `on-secondary-container` | 40 / 100 / 90 / 30 (or 10) | 80 / 20 / 30 / 90 | Supporting controls: Tonal buttons, filter chips, active nav pill indicators |
| **Tertiary** | `tertiary`, `on-tertiary`, `tertiary-container`, `on-tertiary-container` | 40 / 100 / 90 / 30 (or 10) | 80 / 20 / 30 / 90 | Complementary highlights: badges, accent callouts, split/vibrant toolbar accents |
| **Error** | `error`, `on-error`, `error-container`, `on-error-container` | 40 / 100 / 90 / 30 (or 10) | 80 / 20 / 30 / 90 | Destructive actions, validation errors, notification badges |

#### Fixed Accent Roles (Consistent Tone Across Light & Dark)
Use Fixed roles when a branded element, badge, or colored card must keep the **exact same tonal lightness** in both Light and Dark themes (instead of inverting):
- `primary-fixed` (Tone 90) & `primary-fixed-dim` (Tone 80 — subtle pressed/elevated step)
- `on-primary-fixed` (Tone 10 — highest contrast text/icon) & `on-primary-fixed-variant` (Tone 30 — lower emphasis text/icon)
- Identical sets exist for **Secondary** (`secondary-fixed`, `secondary-fixed-dim`, `on-secondary-fixed`, `on-secondary-fixed-variant`) and **Tertiary** (`tertiary-fixed`, `tertiary-fixed-dim`, `on-tertiary-fixed`, `on-tertiary-fixed-variant`).

#### Surface Hierarchy (Replaces Deprecated M2 Surface Tint Overlays)
Never layer white alpha overlays on dark backgrounds or stack shadows to show hierarchy. Map layout regions to these 8 surface roles consistently across breakpoints:

| Role | Light Tone | Dark Tone | Typical Usage |
| :--- | :---: | :---: | :--- |
| `surface` | 98 | 6 | Main page canvas / viewport backdrop |
| `surface-dim` | 87 | 6 | Dimmest surface in both Light & Dark (recessed panes, secondary backdrops) |
| `surface-bright` | 98 | 24 | Brightest surface in both Light & Dark (highlighted panels in dark mode) |
| `surface-container-lowest` | 100 | 4 | Purest contrast cards on elevated surfaces, recessed input wells |
| `surface-container-low` | 96 | 10 | Elevated cards, elevated buttons, navigation drawer, side sheets |
| `surface-container` | 94 | 12 | Default navigation bar, navigation rail, menus, scrolled top app bar |
| `surface-container-high` | 92 | 17 | Dialogs, search bar, date/time pickers, rich tooltips |
| `surface-container-highest` | 90 | 22 | Filled cards, filled text field containers, unselected switch tracks |
| `on-surface` | 10 | 90 | Primary headings, body text, active icons |
| `on-surface-variant` | 30 | 80 | Secondary text, captions, inactive icons, helper text |

#### Utility, Inverse & Custom Semantic Roles
- **Inverse:** `inverse-surface`, `inverse-on-surface`, `inverse-primary` — high-contrast ephemeral surfaces (Snackbars, plain tooltips, inverted callouts).
- **Outlines:**
  - `outline` (Light Tone 50 / Dark Tone 60): **Functional 3:1 boundaries** (outlined text fields, checkboxes, radio rings, switch borders, outlined buttons).
  - `outline-variant` (Light Tone 80 / Dark Tone 30): **Decorative 1px hairlines** (dividers, outlined card borders). **Never use `outline-variant` for input borders; never use `outline` for dividers.**
- **Scrim & Shadow:**
  - `--md-sys-color-shadow`: solid `#000000` drop-shadow source.
  - `--md-sys-color-scrim`: MUST be **solid `#000000`** (`Tone 0`), NOT `rgba(0, 0, 0, 0.32)`! Official `@material/web` (`<md-dialog>`) and MUI apply `opacity: 0.32` internally on top of `--md-sys-color-scrim`; setting `rgba(0,0,0,0.32)` causes a **double-alpha washout (`0.32 × 0.32 = 10%`)** that makes modals blend flatly into the background! For Vanilla CSS `<dialog>::backdrop` or custom scrim elements that do not set `opacity`, use `--md-sys-color-scrim-overlay` (`rgba(0, 0, 0, 0.32)` in Light / `rgba(0, 0, 0, 0.48)` in Dark).
- **Custom / Extended Semantic Colors (Success, Warning, Info):** When a product needs `success`, `warning`, or `info` roles, define all 4 slots (`--md-sys-color-success`, `--md-sys-color-on-success`, `--md-sys-color-success-container`, `--md-sys-color-on-success-container`) and optionally harmonize their hue subtly toward the primary brand hue so they don't clash.

### 2.4 Contrast Levels, Dynamic Sources & Advanced Color Customizations (`styles/color/dynamic` & `advanced`)
- **3 Contrast Tiers:**
  - **Standard (default):** Meets WCAG AA (`4.5:1` text, `3:1` UI).
  - **Medium:** Tightens tonal separation (`~5.5–6:1`).
  - **High (`data-contrast="high"` / `@media (prefers-contrast: more)`):** Targets WCAG AAA (`7:1+` text, stronger outlines, solid high-contrast pairs).
- **Dynamic Color Sources:**
  - **User-generated source:** Derived from user preference / OS theme accent (with automatic fallback to static brand baseline).
  - **Content-based source:** Derived dynamically from in-app media (album art, book cover, hero photo) using the `Content` scheme variant so foreground controls stay legible over media.
- **Advanced Color Operations:**
  1. **Define Static / Extended Colors:** Generate a complete 4-role set (`--md-sys-color-<name>`, `on-<name>`, `<name>-container`, `on-<name>-container`) for semantic states (`success`, `warning`, `info`) or extra brand accents.
  2. **Harmonize Colors:** Shift custom/third-party accent hues slightly toward `primary` in HCT space so they feel cohesive with the active theme while keeping their semantic identity recognizable.
  3. **Color Fidelity & Combining Schemes:** Enable `Fidelity` when strict brand hex accuracy is legally/visually required; you may combine a **static brand scheme** (app shell/navigation) with a **content-based dynamic scheme** (inside a media detail pane) in the same app.
  4. **Deprecated role:** Never implement legacy M3 `surface-tint` color overlays — use the 5 `surface-container-*` roles + Elevation levels instead.

### 2.5 Runtime Theme Switching (`Light <-> Dark`) — Zero Re-Render & Zero Layout Shift
Because every M3 color, surface, chart, dialog, and elevation token is a CSS Custom Property scoped to `[data-theme="light"]` and `[data-theme="dark"]`:
1. **Pure CSS Attribute Flip (NEVER Re-Render `<main>`):** Toggling Light/Dark theme MUST ONLY flip `document.documentElement.dataset.theme` (plus `localStorage`) and **surgically update ONLY the theme toggle button's own icon glyph, label text, `aria-label`, and `aria-pressed` in place**. **NEVER** call full-page `render()` or overwrite `main.innerHTML` / `footer.innerHTML` on theme toggle — doing so destroys and reloads `<md-outlined-select>` filters, resets dropdowns/forms, flickers charts, and causes Web Component layout flashes.
2. **Zero-Shift Theme Button Geometry (Desktop & Mobile):** The theme button's bounding box (`x`, `y`, `width`, `height`) MUST NOT jump or wrap when switching between Light and Dark!
   - **NEVER** put a dynamic-label text theme button (e.g., `"Giao diện tối"` <-> `"Giao diện sáng"`, `"Dark mode"` <-> `"Light mode"`) next to a tag/badge or logout button inside a narrow `flex-wrap: wrap` sidebar footer (`240–256px` wide) — even a `10–16px` text-width difference triggers row wrapping and shifts the button's position!
   - **Canonical stable patterns:**
     - **Desktop Drawer Footer:** Use `display: flex; flex-direction: column; align-items: stretch; gap: 8px;` so the theme button owns a full-width, fixed-height (`48px`) row (with `justify-content: flex-start`) whose coordinates never shift when its label changes.
     - **Fixed `48x48px` Icon Button (App Bar / Rail / Non-wrapping Footer Row):** Use a `48x48px` icon button toggling `dark_mode` <-> `light_mode` (with dynamic `aria-label` + tooltip) inside a `flex-wrap: nowrap` container — guaranteed `0px` geometry change across Light/Dark toggles.

---

## 3. Elevation System (Tonal + Shadow Depth)

Elevation represents relative z-axis distance between surfaces. M3 combines **surface container tone steps** with **minimal shadows** (Levels 0 to 5).

### 3.1 Elevation Levels & Component Mapping

| Level | Z-Height | Token | Resting Components |
| :---: | :---: | :--- | :--- |
| **Level 0** | `0dp` | `--md-sys-elevation-0` | Default top app bar, filled/tonal/outlined/text buttons, filled & outlined cards, flat chips, lists, nav rail, standard side sheet, tabs, checkboxes, switches |
| **Level 1** | `1dp` | `--md-sys-elevation-1` | Elevated buttons, elevated cards, elevated chips, banners, modal bottom sheet, modal side sheet, modal navigation drawer |
| **Level 2** | `3dp` | `--md-sys-elevation-2` | Scrolled-under top app bar, menus, navigation bar, rich tooltips, docked/floating toolbars |
| **Level 3** | `6dp` | `--md-sys-elevation-3` | Modal dialogs, FAB, Extended FAB, search bar & search view, date & time pickers |
| **Level 4** | `8dp` | `--md-sys-elevation-4` | Hovered state for Level 3 components (FAB / Extended FAB hover) |
| **Level 5** | `12dp` | `--md-sys-elevation-5` | Dragged state for elevated cards/items or highest temporary emphasis (never assigned at rest) |

### 3.2 Depicting Depth & Applying Elevation Rules (`styles/elevation/applying-elevation`)
M3 expresses depth via **3 visual signals** (Surface Edges, Overlap, Distance) using **3 restrained mechanisms**:
1. **Tonal Difference (Primary):** Step up through `surface-container-lowest` -> `surface-container-highest` to establish containment without shadow clutter.
2. **Selective Shadows ("Less is More"):** Use shadows only to express real z-distance or separation over busy/scrolling surfaces — **small, sharp shadows** signal close proximity (Level 1–2); **larger, softer shadows** signal greater distance (Level 3–5). Never alter component resting levels arbitrarily.
3. **Scrims (`--md-sys-color-scrim: #000000` at `32%` Light / `48%` Dark opacity via `--md-sys-color-scrim-overlay`):** Place beneath modal dialogs, modal sheets, and modal drawers to reduce background contrast and focus attention cleanly.
4. **Interactive elevation deltas:** Hovering an elevated component raises it by **+1 level** (e.g., Elevated Card Level 1 -> Level 2; FAB Level 3 -> Level 4). Pressing returns to resting level; dragging raises to Level 4 or 5.
5. **Dark theme & Floating Web Overlays (Dialogs, Menus, Popovers, Rich Tooltips):** Shadows are subtle on dark surfaces and un-scrimmed menus can blend over dense light tables. While resting **Cards** still pick ONE containment mechanism (Elevated, Filled, or Outlined — never stack shadow + border + gradient on a card), **floating overlays** (Dialogs, Menus, Select Dropdowns, Popovers, Rich Tooltips) MUST combine **Level 2/3 elevation shadow + a subtle `1px solid var(--md-sys-color-outline-variant)` edge hairline** (plus true `32%/48%` scrim for modals) so popup edges are unmistakable in both Light and Dark Mode.
6. **Card containment restraint:** Never combine heavy shadow + visible border + tonal fill on the same resting card. Pick ONE containment mechanism (Elevated, Filled, or Outlined).

---

## 4. Iconography (Material Symbols Variable Font)

M3 standardizes on **Material Symbols** (Google Fonts variable icon font) rather than legacy static Material Icons.

### 4.1 Choosing One Icon Style
Pick **ONE** style across the entire product (never mix styles on the same screen):
- **Outlined:** Crisp, versatile, best for dashboards, productivity, and dense web UIs.
- **Rounded:** Softer terminals, pairs naturally with friendly/M3 Expressive rounded typography and shapes.
- **Sharp:** Crisp 90-degree corners, suited for utilitarian, architectural, or editorial designs.

### 4.2 The 4 Variable Font Axes (`font-variation-settings`)

| Axis | Range / Stops | Default | M3 Usage Rule |
| :--- | :--- | :---: | :--- |
| **`FILL`** | `0` (outlined) to `1` (filled) | `0` | Animate `0 -> 1` for active/selected states (active nav bar/rail destination, favorited heart, toggled icon button). |
| **`wght`** | `100` to `700` | `400` | Match icon stroke weight to adjacent typography weight (`300` for light display, `400` standard UI, `500-600` emphasized labels). |
| **`GRAD`** | `-25`, `0`, `200` | `0` | Fine-tunes visual thickness **without shifting bounding box**. Use **`-25`** on dark backgrounds to counter optical halation; use **`200`** for subtle emphasis. |
| **`opsz`** | `20`, `24`, `40`, `48` | `24` | Always match `opsz` to rendered pixel size (`20px` in dense buttons/chips, `24px` standard UI, `40px`/`48px` hero/empty states) so stroke weight stays optically consistent. |

### 4.3 Sizing, Custom Icon Keylines (`styles/icons/designing-icons`) & RTL Mirroring
- **Standard rendered sizes:** `18px` (chips, small badges), `20px` (Small/XS buttons, dense desktop tables), `24px` (default UI, nav items, inputs, Medium buttons), `32px–48px` (Large/XL buttons, empty states, hero callouts).
- **24dp Keyline Grid (When Authoring Custom Brand/Domain SVG Icons):**
  - **Canvas & Live Area:** `24x24px` canvas with `2px` padding on all sides (`20x20px` live area).
  - **Keyline Shapes:** Circle `Ø 20px`, Square `18x18px`, Vertical Rectangle `16x20px`, Horizontal Rectangle `20x16px`.
  - **Stroke & Corners:** **`2px`** default uniform stroke (matching `wght 400`), **`2px` outer corner radius** with sharp inner corners. Apply **optical thinning (`1.5px` stroke)** inside dense multi-line glyphs so counter spaces stay legible. Never stretch aspect ratios.
- **Loading Material Symbols Variable Font (Web):**
  ```html
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" />
  ```
- **RTL Mirroring:** Mirror directional icons when `dir="rtl"` (`arrow_back`, `arrow_forward`, `chevron_right`, `reply`, `redo`, `undo`, `format_list_bulleted`, `send`). **Do NOT mirror** universal/non-directional icons (`check`, `close`, `search`, `schedule`/clocks, `play_arrow` media playback, checkmarks, brand logos).
- **Accessibility:** Decorative icons paired with visible text must have `aria-hidden="true"`. Standalone icon-only controls MUST have an explicit `aria-label` and `48x48px` hit target.
