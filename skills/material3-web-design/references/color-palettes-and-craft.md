# Material 3 Color Craft, Ready-to-Use Templates & Component State Color Matrix

Production color playbook complementing `references/tokens-and-theming.md` and `assets/m3-palettes.css`. Guarantees harmonious backgrounds, Light/Dark adaptation, exact idle/hover/focus/pressed/active/disabled color combinations for every component, and safe derivation even when users supply arbitrary custom brand colors.

---

## 1. Ready-to-Use M3 Color Templates (10 WCAG-Verified Palettes)

Import `assets/m3-palettes.css` immediately after `assets/m3-tokens.css`, then switch palettes anywhere via a single root attribute (`<html data-theme="light|dark" data-palette="...">`). **Every palette below is mathematically verified to pass WCAG AA (`>= 4.5:1` for all text/on-* pairs, `>= 3.0:1` for outlines) in BOTH Light and Dark themes.**

```html
<link rel="stylesheet" href="assets/m3-tokens.css" />
<link rel="stylesheet" href="assets/m3-palettes.css" />
<html lang="en" data-theme="light" data-palette="ocean" data-m3-motion="standard">
```

| `data-palette` | M3 Scheme Style | Light `primary` / `surface` | Dark `primary` / `surface` | Best Industries & Product Moods |
| :--- | :--- | :---: | :---: | :--- |
| **`baseline`** *(default)* | Tonal Spot | `#6750a4` / `#fef7ff` | `#d0bcff` / `#141218` | Official M3 reference, creative tools, prototypes, general apps |
| **`ocean`** | Tonal Spot | `#0f5db5` / `#f9fafa` | `#a3caf8` / `#121315` | Enterprise SaaS, B2B dashboards, cloud platforms, fintech, admin |
| **`emerald`** | Tonal Spot | `#0b6c48` / `#f9f9f9` | `#16e297` / `#111313` | Banking, personal finance, healthcare, wellness, sustainability |
| **`teal`** | Tonal Spot | `#0c696c` / `#f9f9fa` | `#19dce2` / `#111414` | Developer tools, analytics, AI workspaces, clinical/medical apps |
| **`indigo`** | Vibrant | `#364dde` / `#f9fafa` | `#bcc3f4` / `#131316` | Collaboration suites, social/community platforms, modern SaaS |
| **`terracotta`** | Expressive | `#a33d12` / `#faf9f9` | `#f4b9a0` / `#151211` | E-commerce, food/delivery, hospitality, warm consumer & editorial |
| **`amber`** | Tonal Spot | `#7e570a` / `#fafaf9` | `#f2bf59` / `#141311` | Luxury retail, energy, artisan/creator studios, warm earthy UI |
| **`crimson`** | Expressive | `#b52236` / `#faf9fa` | `#f1b8bf` / `#161313` | Entertainment, music/video streaming, fashion, lifestyle, news |
| **`slate`** | Neutral | `#45617c` / `#f9f9fa` | `#b9c9d8` / `#121315` | High-density data terminals, financial tables, legal/docs, reading |
| **`monochrome`** | Monochrome | `#5e5e5e` / `#f9f9f9` | `#c7c7c7` / `#131313` | Focus writing apps, architecture/photo portfolios, editorial minimal |

---

## 2. Background & Surface Layering Discipline (Light & Dark Mode)

### 2.1 The M3 80–15–5 Color Proportion Rule (Anti-Slop Guard)
- **`80–85%` Neutral Surfaces (`surface` + `surface-container-*`):** Calm, low-chroma backdrop tinted subtly (`6–8%`) with the palette's hue so content and data lead.
- **`10–15%` Soft Tonal Containers (`secondary-container`, `primary-container`, `tertiary-container`):** Active navigation pills, tonal buttons, selected filter chips, highlighted KPI hero cards, inline info banners.
- **`<= 5%` High-Saturation Accents (`primary`, `tertiary`, `error`):** Single primary CTA button per region, active switches/checkboxes/sliders, FAB, critical error indicators.

### 2.2 Exact Layer-to-Surface Mapping (Never Flatten Everything to One White/Black)
| Layout Region / Layer | Token | Light Tone | Dark Tone | Purpose |
| :--- | :--- | :---: | :---: | :--- |
| **Page Canvas / Root Body** | `--md-sys-color-surface` | `98` | `6` | Base app canvas (never pure `#000000` in Dark Mode — avoids OLED smear & text halation!) |
| **Recessed Pane / Dim Backdrop** | `--md-sys-color-surface-dim` | `87` | `6` | Secondary background behind elevated sheets/panes |
| **Cards sitting ON `surface-container` / Tables** | `--md-sys-color-surface-container-lowest` | `100` (`#fff`) | `4` | Crispest nested card or data table surface |
| **Nav Drawer / Side Sheet / Elevated Card** | `--md-sys-color-surface-container-low` | `96` | `10` | Subtle separation from main `surface` canvas |
| **Nav Bar / Nav Rail / Menus / Scrolled App Bar** | `--md-sys-color-surface-container` | `94` | `12` | Primary persistent chrome & floating menus |
| **Dialogs / Search Bar / Date & Time Pickers** | `--md-sys-color-surface-container-high` | `92` | `17` | High-focus modal containers & prominent search |
| **Filled Cards / Filled Inputs / Off Switch Track** | `--md-sys-color-surface-container-highest` | `90` | `22` | Highest neutral tonal contrast without accent hue |
| **Snackbars & Plain Tooltips** | `--md-sys-color-inverse-surface` | `20` | `90` | High-contrast temporary floating feedback |

### 2.3 Floating Overlays, Dialogs, Menus & Popups Separation (Light & Dark Web Optimization)
*Why popups blend into web backgrounds:* Official M3 assigns `surface-container-high` (Light Tone 92 ≈ `#ece6f0`) to Dialogs and `surface-container` (Light Tone 94 ≈ `#f3edf7`) to Menus, relying on a **`32%` black scrim** + **Level 3/2 shadows**. On the web, two failures frequently destroy edge separation: (1) setting `--md-sys-color-scrim` to `rgba(0,0,0,0.32)` instead of solid `#000000` causes `@material/web` (`<md-dialog>`) to double-multiply alpha (`0.32 × 0.32 = 10%`), dimming a `#ffffff` table to `#e5e5e5` — virtually identical to `surface-container-high`! And (2) non-modal **Menus, Select Dropdowns, Popovers, and Rich Tooltips** have **no scrim**, so a pale gray menu with a weak or missing shadow blends right into white cards/tables underneath.

**Mandatory 3-Cue Overlay Separation Rule (Both Light & Dark Mode):**
1. **True Scrim Depth (Modals Only):** Keep `--md-sys-color-scrim: #000000` (solid!) so `@material/web` / MUI render a genuine `32%` scrim; for Vanilla CSS `<dialog>::backdrop` or custom `.md-scrim`, use `--md-sys-color-scrim-overlay` (`rgba(0,0,0,0.32)` Light / `rgba(0,0,0,0.48)` Dark).
2. **Real Elevation Shadow + Crisp `1px` Hairline:** Every floating overlay (`dialog`, `menu`, `listbox`, `popover`, `rich tooltip`) MUST have BOTH its M3 elevation shadow (`--md-sys-elevation-3` for Dialogs; `--md-sys-elevation-2` for Menus/Popovers/Rich Tooltips) AND a crisp **`1px solid var(--md-sys-color-outline-variant)`** perimeter hairline (in Dark Mode, shadows alone vanish against `#141218`; in Light Mode, the hairline sharpens popup edges over dense data tables).
3. **High-Clarity Container Surface Pairing:**
   - **Light Mode (Web Optimization over bright white tables/cards):** Use **`--md-sys-color-surface-container-lowest` (`#ffffff`)** (or `surface-container-low`) for crisp high-clarity floating Menus, Dropdowns, Popovers, and Desktop Dialogs so the popup rises **brighter** than the `32%`-dimmed backdrop (`#adadad`) or `surface` canvas — OR if using canonical `surface-container-high` on a Dialog, ALWAYS pair it with true `32%` scrim + `--md-sys-elevation-3` + `1px solid var(--md-sys-color-outline-variant)`.
   - **Dark Mode:** Always step **UP** in lightness relative to the `#141218` canvas: **`surface-container-high` (Tone 17)** for Dialogs/Menus/Popovers (`surface-container-highest` Tone 22 for nested dropdowns inside a Dialog) + **`1px solid var(--md-sys-color-outline-variant)`** + Dark `--md-sys-elevation-2/3` shadow.

---

## 3. Complete Component × State Color Matrix (`Idle / Hover / Focus / Pressed / Active / Disabled / Error`)

**Golden Rule:** Never invent darkened hover hexes (like `#503c85`). Every interactive state mixes a **state layer overlay** tinted with the element's **content (`on-*`) color** on top of the idle fill:
- **Hover:** `+8%` (`--md-sys-state-hover-opacity: 0.08`)
- **Focus:** `+10%` (`0.10`) + visible **`3px` `:focus-visible` ring** (`--md-sys-color-secondary` or `--md-sys-color-primary`, `2px` offset)
- **Pressed (`:active`):** `+10%` (`0.10`) + ripple
- **Dragged:** `+16%` (`0.16`) + Elevation Level 4–5
- **Disabled:** Container `12%` `on-surface` (`color-mix(in srgb, var(--md-sys-color-on-surface) 12%, transparent)`), Text/Icon `38%` `on-surface`, Elevation drops to `Level 0`

### 3.1 Buttons & Actions
| Component | Idle (Bg / Text / Border) | Hover | Focus / Pressed | Selected / Active Toggle | Disabled |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Filled Button** | `primary` / `on-primary` / none | `+8% on-primary` (L1) | `+10% on-primary` | `primary` (round<->square) | `12% on-surface` / `38% on-surface` |
| **Tonal Button** | `secondary-container` / `on-secondary-container` / none | `+8% on-secondary-container` (L1) | `+10% on-secondary-container` | `secondary` / `on-secondary` | `12% on-surface` / `38% on-surface` |
| **Elevated Button** | `surface-container-low` / `primary` / none (L1) | `+8% primary` (L2) | `+10% primary` (L1) | `primary` / `on-primary` | `12% on-surface` / `38% on-surface` (L0) |
| **Outlined Button** | `transparent` / `primary` (or `on-surface-variant`) / `1px outline` | `+8% content` | `+10% content` (`1px primary` on focus) | `inverse-surface` / `inverse-on-surface` | `transparent` / `38% on-surface` / `12% on-surface` border |
| **Text Button** | `transparent` / `primary` / none | `+8% primary` | `+10% primary` | — | `transparent` / `38% on-surface` |
| **Destructive CTA** | `error` / `on-error` (or `transparent` / `error` text) | `+8% on-error` (or `+8% error`) | `+10%` | — | `12% on-surface` / `38% on-surface` |
| **FAB / Extended FAB** | `primary-container` / `on-primary-container` (L3) *(or `secondary-container` / `tertiary-container` / `primary`)* | `+8% content` (L4) | `+10% content` (L3) | FAB Menu open: `primary` / `on-primary` circular Close | — *(never disable FAB; hide if unavailable)* |
| **Icon Button (Standard)** | `transparent` / `on-surface-variant` | `+8% on-surface-variant` | `+10%` | `primary` icon (`FILL: 1`) | `38% on-surface` |
| **Icon Button (Filled)** | `surface-container-highest` (toggle off) or `primary` (default) | `+8% content` | `+10%` | `primary` / `on-primary` (`FILL: 1`) | `12% on-surface` / `38% on-surface` |
| **Icon Button (Tonal)** | `surface-container-highest` (toggle off) or `secondary-container` | `+8% content` | `+10%` | `secondary-container` / `on-secondary-container` (`FILL: 1`) | `12% on-surface` / `38% on-surface` |

### 3.2 Navigation, Tabs & Cards
| Component | Idle | Hover | Active / Selected | Dragged / Disabled |
| :--- | :--- | :--- | :--- | :--- |
| **Nav Bar / Rail / Drawer Item** | `transparent` / `on-surface-variant` (`FILL: 0`) | `+8% on-surface` on pill | `secondary-container` pill / `on-secondary-container` icon (`FILL: 1`) + `on-surface` Emphasized label | Disabled: `38% on-surface` |
| **Primary Tabs** | `surface` / `on-surface-variant` | `+8% on-surface` | `primary` icon, label & `3px` active bar | Disabled: `38% on-surface` |
| **Secondary Tabs** | `surface` / `on-surface-variant` | `+8% on-surface` | `on-surface` label + `primary` `2px` active bar | Disabled: `38% on-surface` |
| **Elevated Card** | `surface-container-low` (L1) | `+8% on-surface` (L2) | `secondary-container` or `2px primary` border | Dragged: `+16%` (L4/L5); Disabled: `38%` content (L0) |
| **Filled Card** | `surface-container-highest` (L0) | `+8% on-surface` (L1) | `secondary-container` / `on-secondary-container` | Dragged: `+16%` (L3); Disabled: `38%` content |
| **Outlined Card** | `surface` / `1px outline-variant` (L0) | `+8% on-surface` | `secondary-container` or `2px primary` border | Disabled: `12% on-surface` border, `38%` content |

### 3.3 Inputs, Selection Controls & Feedback
| Component | Idle / Unselected | Hover / Focus | Selected / Active | Error State | Disabled |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Outlined Text Field** | `transparent` / `1px outline` / `on-surface-variant` label | Hover: `1px on-surface`; Focus: `2px primary` + `primary` label | Caret `primary`, text `on-surface` | `2px error` + `error` label, trailing icon & helper | `12% on-surface` border / `38%` text & label |
| **Filled Text Field** | `surface-container-highest` / `1px on-surface-variant` bottom bar | Hover: `+8% on-surface`; Focus: `2px primary` bar + `primary` label | Text `on-surface` | `2px error` bar + `error` label, icon & helper | `4%` container / `38%` text & label |
| **Switch** | Track `surface-container-highest` + `2px outline`; Handle `outline` | `+8% on-surface` / `+8% primary` on `40px` state halo | Track `primary`; Handle `on-primary` (icon `on-primary-container`) | — | Track `12% on-surface`, Handle `38% on-surface` |
| **Checkbox & Radio** | `2px outline` (`on-surface-variant`) | `+8% on-surface` / `+8% primary` on `40px` halo | `primary` fill / `on-primary` check (Radio: `primary` ring + dot) | `error` border/fill + `on-error` check | `38% on-surface` |
| **Filter Chip** | `transparent` / `1px outline-variant` / `on-surface-variant` | `+8% on-surface-variant` | `secondary-container` / `on-secondary-container` (no border + check) | — | `12% on-surface` / `38% on-surface` |
| **Slider** | Inactive `secondary-container`, Active `primary`, Handle `primary` | `+8% primary` halo | Value pill `inverse-surface` / `inverse-on-surface` | — | Inactive `12% on-surface`, Active/Handle `38% on-surface` |
| **Inline Alert / Status** | Info: `secondary-container`/`on-secondary-container`; Success: `success-container`/`on-success-container`; Warning: `warning-container`/`on-warning-container` | Action buttons `+8% content` | — | Error: `error-container` / `on-error-container` + `error` icon | — |
| **Snackbar / Plain Tooltip** | `inverse-surface` / `inverse-on-surface` (Action: `inverse-primary`) | Action `+8% inverse-primary` | — | Never use bright red toast — keep `inverse-surface` or pair with Inline Error Alert | — |
| **Dialog / Modal Popup** | Light: `surface-container-lowest` (`#fff`) or `surface-container-high` + `1px outline-variant` + L3 + `32%` scrim; Dark: `surface-container-high` + `1px outline-variant` + L3 + `48%` scrim | Actions `+8%` | Focus trap + `3px` ring | Destructive action: `error`/`on-error` (or `error` text) | — |
| **Menu / Dropdown / Popover** | Light: `surface-container-lowest` or `surface-container` + `1px outline-variant` + L2 (no scrim); Dark: `surface-container-high` + `1px outline-variant` + L2 | Item `+8% on-surface` | Selected item: `secondary-container` / `on-secondary-container` | Destructive item: `error` icon & label | Item `38% on-surface` |

---

## 4. Handling User-Chosen / Custom Brand Colors (Guaranteed Contrast & Harmony)

When a user supplies their OWN color(s) (e.g., *"dùng màu xanh lá `#84CC16`"*, *"màu thương hiệu `#FF5A1F`"*, *"màu vàng `#FACC15`"*), **NEVER paste raw user hexes directly into `--md-sys-color-primary` or backgrounds without HCT tonal adaptation!** Follow this 5-step algorithm:

1. **Preserve the User's Hue (`H`), Enforce M3 Tone Stops:**
   - Extract the Hue angle (`H`) of the user's primary color.
   - **Light Mode:** Set `--md-sys-color-primary` to **Tone 40** (`L* ≈ 40`, guaranteeing `>= 4.5:1` contrast with `--md-sys-color-on-primary: #ffffff`), `--md-sys-color-primary-container` to **Tone 90**, and `--md-sys-color-on-primary-container` to **Tone 15–20**.
   - **Dark Mode:** Automatically lighten & soften `--md-sys-color-primary` to **Tone 80**, `--md-sys-color-on-primary` to **Tone 18–20**, `--md-sys-color-primary-container` to **Tone 30**, and `--md-sys-color-on-primary-container` to **Tone 90–92**.
2. **Bright Yellow / Lime / Cyan Brand Colors (Special Rule):**
   - Bright hues (like `#FACC15`, `#84CC16`, `#38BDF8`) have high lightness (`Tone 75–90`) and FAIL WCAG contrast with white text (`1.5:1`!).
   - **Solution:** Put the user's vivid brand color in **`primary-fixed` / `primary-container`** paired with dark **`on-primary-fixed` (Tone 10)** text (`> 10:1` contrast, super vibrant brand presence!), while keeping `--md-sys-color-primary` at darkened **Tone 40** in Light Mode (for text links, outlines, filled buttons with white text) and **Tone 80** in Dark Mode.
3. **Derive Harmonious Secondary, Tertiary & Neutral Surfaces Automatically:**
   - **Secondary:** Same hue `H` (or `+15°`), reduced saturation (`18–25%`) -> calm companion for tonal buttons, chips, and active nav pills.
   - **Tertiary:** Analogous (`+45°`–`+60°`) or complementary balance hue at `32–46%` saturation -> used sparingly for contrasting highlights, badges, and secondary chart series.
   - **Neutral Surfaces:** Same hue `H` at ultra-low saturation (`6–10%`) across Tones `98 / 100 / 96 / 94 / 92 / 90` (Light) and `6 / 4 / 10 / 12 / 17 / 22` (Dark). This subtle brand-tinted neutrality makes both Light and Dark Mode feel custom-crafted rather than sterile generic gray.
4. **If the User Picks 2–3 Specific Colors:**
   - Map Color 1 (dominant brand) -> `Primary` + subtle Neutral surface tint.
   - Map Color 2 -> `Secondary` (soften chroma if too loud) OR `Tertiary` (keep vivid for accent highlights).
   - Keep `Error` (`#b3261e` Light / `#f2b8b5` Dark), `Success` (`#126c38` / `#61de95`), `Warning` (`#84530b` / `#f0bf75`), and `Info` (`#145db2` / `#a5caf4`) semantically distinct from brand roles (or harmonize hues slightly in HCT space).
5. **Mandatory Contrast Self-Check:** Before shipping any custom color combination, verify every foreground/background pair passes `>= 4.5:1` (`>= 3.0:1` for icons/borders/large text) using `material3-web-qc`'s live browser contrast probe (`qc_browser_probe.js`).

---

## 5. Data Visualization & Chart Color Rules

- **Categorical series order (distinct & theme-adaptive):**
  1. `--md-sys-color-primary`
  2. `--md-sys-color-tertiary`
  3. `--md-sys-color-secondary`
  4. `--md-sys-color-info`
  5. `--md-sys-color-success`
  6. `--md-sys-color-warning`
- **Gridlines & Axes:** Always use `--md-sys-color-outline-variant` for subtle `1px` chart gridlines and `--md-sys-color-on-surface-variant` (`Label Small` / `Body Small`, `tabular-nums`) for axis ticks.
- **KPI Deltas & Colorblind Safety:** Pair `--md-sys-color-success` with `trending_up` (`+12.4%`) and `--md-sys-color-error` with `trending_down` (`-4.2%`) — never rely on red/green hue alone without directional icons/signs.
