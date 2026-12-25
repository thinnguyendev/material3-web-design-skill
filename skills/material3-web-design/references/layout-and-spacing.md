# Material 3 Layout, Spacing, Breakpoints, Scaffold, Desktop & RTL Reference

Covers `m3.material.io/styles/spacing`, `foundations/layout` (overview, adaptive-design, parts-of-layout, breakpoints, canonical-examples, grids-spacing, density, scaffold, bidirectionality-rtl), and `foundations/desktop`.

---

## 1. Official M3 Spacing System (`md.sys.measurement.space*`)

Material Design 3's official spacing scale is built on an **8px (`8dp`) base unit (`space100 = 1x`)**, with fractional nested units for tight component alignment and linear multiples for structural layout rhythm.

### 1.1 Complete System Spacing Token Table

| Official Token | CSS Variable | Multiplier | Value | Canonical Usage |
| :--- | :--- | :---: | :---: | :--- |
| `space0` | `--md-sys-measurement-space-0` | `0x` | `0px` | Flush elements, docked hairlines |
| `space25` | `--md-sys-measurement-space-25` | `0.25x` | `2px` | Tight nested gaps (Expressive segmented list item gap, focus outline offset, slider stop gap) |
| `space50` | `--md-sys-measurement-space-50` | `0.5x` | `4px` | Micro-gap: label-to-supporting text, icon-to-badge, XS button icon gap, dense chip/badge padding |
| `space75` | `--md-sys-measurement-space-75` | `0.75x` | `6px` | Fine-tuned internal optical gap (rare; e.g., tight icon/label alignment or slider active track) |
| **`space100`** | **`--md-sys-measurement-space-100`** | **`1x` (BASE)** | **`8px`** | **Core baseline unit:** icon-to-label gap in buttons, gap between adjacent buttons/chips, min interactive target separation, dense card stack gap |
| `space125` | `--md-sys-measurement-space-125` | `1.25x` | `10px` | Component-specific optical inset (only where explicitly specified in M3 component specs) |
| `space150` | `--md-sys-measurement-space-150` | `1.5x` | `12px` | Compact container padding, nav rail vertical item gap, XS button horizontal padding, leading icon inset in text fields |
| **`space200`** | **`--md-sys-measurement-space-200`** | **`2x`** | **`16px`** | **Standard container padding:** card padding, Compact screen outer margin, Small button horizontal padding, form field vertical spacing, list horizontal padding |
| `space250` | `--md-sys-measurement-space-250` | `2.5x` | `20px` | Comfortable internal content separation |
| **`space300`** | **`--md-sys-measurement-space-300`** | **`3x`** | **`24px`** | **Structural rhythm:** Medium+ screen outer margin, pane-to-pane spacer, dialog padding, side sheet padding, Medium button horizontal padding |
| **`space400`** | **`--md-sys-measurement-space-400`** | **`4x`** | **`32px`** | Major vertical section breaks inside pages/panes |
| `space500` | `--md-sys-measurement-space-500` | `5x` | `40px` | Default Small button height, state layer diameter for switches/radios/checkboxes |
| `space600` | `--md-sys-measurement-space-600` | `6x` | `48px` | Minimum touch target (`48x48px`), Large button horizontal padding, desktop section breathing room |
| `space700` | `--md-sys-measurement-space-700` | `7x` | `56px` | Text field height, Search bar height, Standard FAB, 1-line List item, Medium button height |
| `space800` | `--md-sys-measurement-space-800` | `8x` | `64px` | Top app bar height, Docked/Floating toolbar height, XL button horizontal padding |
| `space900` | `--md-sys-measurement-space-900` | `9x` | `72px` | 2-line List item height |
| `space1000` | `--md-sys-measurement-space-1000` | `10x` | `80px` | Navigation bar height, Collapsed navigation rail width, Medium FAB |

### 1.2 Spacing Naming & Proximity Rules
- **Explicit directional attributes:** Always separate `padding` (internal inset), `margin` (outer boundary), and `gap` (distance between siblings), using CSS logical sides (`inline-start`, `inline-end`, `block-start`, `block-end`) for automatic RTL support.
- **Proximity Hierarchy Formula (`internal <= related < unrelated`):**
  - Inside an atomic control (icon + text): `4px - 8px`
  - Between tightly related siblings (footer buttons, filter chips): `8px`
  - Inside a card or form group: `16px`
  - Between distinct cards or form sections: `16px - 24px` (dense list stacks cap at `8px`; Expressive segmented lists use `2px - 4px`)
  - Between major page sections: `24px - 32px` (up to `48px - 64px` on editorial/landing heroes)
- **Text scaling independence:** Preserve spacing tokens when user font size scales up to `200%` — do NOT scale padding linearly with `em` unless intentionally designing proportional editorial spacing.

---

## 2. The 5 Material 3 Window Breakpoints

Design layouts by **window width class**, never hardcoded device assumptions (a desktop window can be resized to Compact!).

| Breakpoint | Viewport Width | Grid Columns | Outer Margin | Pane Gap | Visible Panes | Primary Navigation |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| **Compact** | `< 600px` | `4` | `16px` | N/A | `1` | Bottom Navigation Bar (or Modal Drawer) |
| **Medium** | `600px - 839px` | `8` | `24px` | `24px` | `1` (rec.) or `2` (low density) | Collapsed Navigation Rail (`80px-96px`) |
| **Expanded** | `840px - 1199px` | `12` | `24px` | `24px` | `1` or `2` (rec.) | Collapsed or Expanded Navigation Rail |
| **Large** | `1200px - 1599px` | `12` | `24px` | `24px` | `1` or `2` (rec.) | Expanded Navigation Rail / Standard Drawer (`220px-360px`) |
| **Extra-large** | `>= 1600px` | `12` | `24px` | `24px` | `1` to `3` (rec.) | Expanded Navigation Rail / Standard Drawer |

### 2.1 Ergonomic Component Swap Matrix
Only swap functionally equivalent components across breakpoints (never turn a Button into a Chip or Menu):

| Purpose | Compact (`<600px`) | Medium (`600-839px`) | Expanded / Large / XL (`>=840px`) |
| :--- | :--- | :--- | :--- |
| **Top-level navigation** | Bottom Navigation Bar | Collapsed Navigation Rail | Collapsed or Expanded Navigation Rail / Drawer |
| **Complex forms / create flows** | Full-screen Dialog | Basic Modal Dialog | Basic Modal Dialog or Supporting Side Pane |
| **Contextual actions / filters** | Modal Bottom Sheet | Anchored Menu or Modal Side Sheet | Anchored Menu or Standard Docked Side Sheet |
| **Search experience** | Full-screen Search View | Docked Search View | Docked Search View in Top Bar |
| **Page-level actions** | Docked Toolbar / FAB | Floating Toolbar / Rail FAB | Floating Toolbar / Top App Bar Actions / Rail FAB |
| **Tabular data / lists** | Stacked M3 List Items / Cards + Sort Chip/Select (0 horizontal scroll; actions visible) | Condensed Table (low-priority columns moved to detail) or List/Cards | Full M3 Data Table (sortable headers, trailing actions, density `0/-1/-2`) |

---

## 3. Layout Scaffold Architecture (Bars, Rails, Panes)

M3 formalizes app structure into a **Scaffold** composed of 3 modular zones:

1. **Bars:** Frame the top or bottom of the viewport or an individual pane (`Top App Bar`, `Bottom Navigation Bar`, `Docked Toolbar`).
2. **Rails:** Occupy the perimeter alongside panes (`Navigation Rail`, `Vertical Floating Toolbar`, `FAB` anchored in rail). Keep rail surfaces distinct via `surface` or `surface-container` without heavy drop shadows.
3. **Panes:** Hold primary and supporting content (1 to 3 panes separated by `24px` pane spacers). Four pane behaviors:
   - **Fixed pane:** Constant width (e.g., `320px-412px` master list or `300px-360px` inspector).
   - **Flexible pane:** Expands/contracts (`1fr`) with viewport width.
   - **Floating pane:** Temporarily overlaps content (dialogs, modal sheets, floating toolbars).
   - **Semi-permanent pane:** Toggleable docked panel (standard side sheet, collapsible inspector) that persists while open without a blocking scrim.

### 3.1 The 3 Canonical Multi-Pane Layouts

1. **List-Detail:**
   - **Structure:** Fixed primary list pane (`320px - 412px`) + `24px` gap + flexible detail pane (`1fr`).
   - **Adaptation:** Collapses to single-pane drill-down on Compact (`<600px`); shows both side-by-side at Expanded (`>=840px`).
   - **Use cases:** Inbox/email, chat, order manager, settings, documentation reader.
2. **Supporting Pane:**
   - **Structure:** Primary workspace (`~65-70%` / `1fr`) + `24px` gap + contextual supporting pane (`300px - 360px` fixed on inline-end).
   - **Adaptation:** Supporting pane moves to a Modal Bottom Sheet on Compact (`<600px`) or toggleable Modal Side Sheet on Medium (`600-839px`).
   - **Use cases:** Document editor + comments/outline, design canvas + properties inspector, dashboard + activity/filter drawer.
3. **Feed:**
   - **Structure:** Responsive CSS Grid (`grid-template-columns: repeat(auto-fill, minmax(280px, 1fr))`) with `16px` gutter on Compact and `16px - 24px` gutter on Medium+. Mix hero cards (`grid-column: span 2`) sparingly for visual rhythm.
   - **Use cases:** News, analytics overview, media/product galleries, notification feeds.

---

## 4. Density, Ergonomics & Desktop Foundations

### 4.1 Density Scale
Adjust density ONLY for information-heavy desktop tools (tables, IDEs, financial dashboards) — never crush touch targets on mobile/tablet:

| Density Step | Target Environment | Button Height | List Item (1-line) | Text Field | Table Row |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **`0` Standard (Default)** | All viewports, touch-first, consumer apps | `40px` | `56px` | `56px` | `52px` |
| **`-1` Comfortable** | Standard desktop SaaS & admin | `36px` | `48px` | `48px` | `44px` |
| **`-2` Compact** | High-density desktop data grids / tools | `32px` | `44px` | `44px` | `36px-40px` |

### 4.2 Touch & Pointer Target Ergonomics
- **Touch devices:** Minimum **`48x48px`** interactive hit area (even when the visible visual control is smaller, e.g., `18px` checkbox, `24px` icon, `32px` chip, or `40px` button — extend hit area using padding or `::after` pseudo-element).
- **Pointer-only desktop:** Minimum **`44x44px`** (allow `32px-36px` only inside explicitly compact desktop tables/toolbars).
- **Target spacing:** Maintain at least **`8px`** clear gap between adjacent interactive hit targets so users never mis-click.

### 4.3 Desktop Foundation Rules (`m3.material.io/foundations/desktop`)
Web apps on laptops and monitors MUST feel desktop-native — never like a stretched mobile app, and **never bunched to the left next to the navigation menu with dead empty space on the right**:

1. **Navigation + Main Content Scaffold Geometry (CRITICAL — Anti-Left-Bunching Rule):**
   - Per M3 Scaffold (`m3.material.io/foundations/layout/scaffold/panes`), **every layout MUST have at least one Flexible Pane (`minmax(0, 1fr)` / `flex: 1`)** that claims **100% of the remaining viewport width** beside the Navigation Rail (`80–96px` collapsed / `220–304px` expanded) or Standard Drawer.
   - **NEVER** combine `position: fixed` sidebar with `main { margin-inline-start: var(--rail); max-width: ...; }`! Because `margin-inline-start` is fixed while `margin-inline-end` defaults to `0`, CSS pins `<main>` hard against the left sidebar and dumps all leftover monitor width onto the right edge as awkward empty space.
   - Instead, ALWAYS build the desktop shell as a **2-column CSS Grid/Flex Scaffold** (`grid-template-columns: var(--rail) minmax(0, 1fr)`), and choose ONE of M3's two official body-width behaviors inside the flexible `<main>` region:
     - **Option A — Multi-Pane / Dashboard / Feed / Data Workspace (Fluid Fill — Recommended):** Let `<main>` and its multi-column grid or 2–3 panes **fill 100% of the remaining flexible pane width** with symmetric `24px–32px` horizontal padding (no arbitrary `max-width` cutting off the right side on 1440px–2560px monitors). If an ultra-wide cap (`>= 1600px`) is explicitly desired, apply it to an **inner wrapper** with **`margin-inline: auto`** so extra space splits evenly on both sides of `<main>`, never solely on the right.
     - **Option B — Single-Pane Reading / Settings / Forms (Cap AND Center):** Per `m3.material.io/foundations/desktop/layout`, cap single-pane forms/settings (`max-width: 840px`) or prose (`60ch–65ch`) **AND center the inner container horizontally (`margin-inline: auto`)** inside the full-width flexible `<main>` pane.

   ```css
   /* ✅ CORRECT M3 Desktop Scaffold (Zero left-bunching at any monitor width) */
   .md-scaffold {
     display: grid;
     grid-template-columns: var(--md-nav-width) minmax(0, 1fr);
     min-height: 100dvh;
   }
   .md-main {
     min-width: 0; /* Flexible pane: always owns 100% of space beside nav */
     padding: 24px 32px;
   }
   /* For dashboards/multi-pane: omit max-width to fill fluidly, OR center an inner cap */
   .md-main-inner {
     width: 100%;
     margin-inline: auto; /* Symmetrical centering — NEVER left-pinned */
     /* max-width: 840px;  <-- ONLY for single-pane forms/settings/articles */
   }
   ```

2. **Use multi-pane efficiency:** At `>= 840px` (Expanded/Large/XL), reveal List-Detail, Supporting Pane, or responsive multi-column grids (`auto-fit` / 2–3 panes) to use horizontal real estate productively instead of leaving empty margins.
3. **Precision pointer & hover states:** Every clickable row, button, card, and link MUST show a subtle `+8%` hover state layer (`cursor: pointer`) and crisp `:focus-visible` focus ring.
4. **Desktop component adaptations:**
   - Add hover-revealed Previous/Next chevron arrows and an explicit "Show all" button on **Carousels** (don't rely on touch swipe alone).
   - Support `Shift + Mouse Wheel` and trackpad horizontal swipes on horizontal carousels/tabs.
   - Support **Right-click context menus**, `Escape` to close overlays, arrow-key roving focus in menus/tabs/toolbars, and keyboard shortcuts shown in trailing menu slots.
5. **Scrollbars & Zero-Layout-Shift Stability (Web Extension — Mandatory for Desktop):**
   - *Official M3 note:* `m3.material.io` does not define a standalone custom scrollbar widget (it only notes persistent scrollbars on overflowing desktop Menus and bounded scrolling in Dialogs). On the web, unstyled OS scrollbars + modal scroll-locking cause ugly `~15–17px` horizontal layout jumps whenever a dialog, drawer, or dropdown opens.
   - **Prevent layout shift (`scrollbar-gutter: stable`):** Always set `html { scrollbar-gutter: stable; }` so the browser reserves the scrollbar lane consistently even when a modal locks background scrolling (use `scrollbar-gutter: stable;` — NOT `both-edges` — when a Navigation Rail/Drawer docks flush to the leading edge; use `stable both-edges` only on centered single-pane pages with no edge sidebar).
   - **Never lock root scroll for anchored dropdowns/menus/tooltips:** Only modal Dialogs, Modal Bottom Sheets, and Modal Side Sheets should lock background scroll; anchored Menus and Selects (e.g., MUI `Menu`/`Select` -> `disableScrollLock` or Popover positioning) MUST NOT hide the root scrollbar.
   - **Contain nested scroll:** Apply `overscroll-behavior: contain;` (and `scrollbar-gutter: stable;` where appropriate) on scrollable Dialog bodies, Menus, Side Sheets, and Navigation Drawers so wheel scrolling inside overlays never leaks to the page behind.
   - **M3 Tokenized Scrollbar Styling:** Always set `color-scheme: light` / `color-scheme: dark` matching `[data-theme]` AND style scrollbars via M3 tokens (`assets/m3-tokens.css` includes `scrollbar-width: thin`, `10px` pill thumb in `outline-variant` -> `outline` on hover -> `on-surface-variant` on active, transparent track — never shrink thumb below `8px` hit width and never hide functional scrollbars with `display: none`).

---

## 5. Bidirectionality & RTL (Right-to-Left) Rules

Build layouts RTL-ready by default using **CSS Logical Properties**:
- Replace `margin-left/right`, `padding-left/right`, `left/right`, `border-left/right`, `text-align: left/right` with:
  - `margin-inline-start` / `margin-inline-end` / `margin-inline`
  - `padding-inline-start` / `padding-inline-end` / `padding-inline`
  - `inset-inline-start` / `inset-inline-end`
  - `border-start-start-radius`, `border-start-end-radius`, `border-end-start-radius`, `border-end-end-radius`
  - `text-align: start` / `end`
- **Mirrors in RTL (`dir="rtl"`):** Navigation rails/drawers move to the right edge, back/forward arrows flip horizontally, horizontal sliders and progress bars fill right-to-left, card/list reading order flows right-to-left.
- **Does NOT mirror in RTL:** Clocks & circular time dials, media play/pause/progress timelines, checkmarks, numbers/dates, brand logos, code blocks.
