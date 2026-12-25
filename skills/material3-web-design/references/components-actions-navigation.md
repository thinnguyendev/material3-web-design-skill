# Material 3 Components Part 1: Actions & Navigation (14 Components)

Exact anatomy, dimensions (`px`/`dp`), color/shape/elevation tokens, M3 Expressive updates, and accessibility specs for all 14 Action & Navigation components on `m3.material.io/components`.

---

## 1. App Bars (Top App Bar & Search App Bar — `m3.material.io/components/app-bars`)
*Note: Legacy M3 Baseline **Bottom App Bar** is deprecated -> use **Docked / Floating Toolbars** (Section 14). Legacy Baseline **Medium & Large Top App Bars** are deprecated -> use **Medium Flexible & Large Flexible App Bars**.*

### 4 Official App Bar Variants
| Variant | Resting Height | Scrolled Height | Headline Typography | Subtitle / Multi-Line | Best Use Case |
| :--- | :---: | :---: | :--- | :--- | :--- |
| **Search App Bar** | `64px` (`56px` pill) | `64px` | `Body Large` (`16px` placeholder) | No | Search-first apps (maps, drive, catalog) |
| **Small App Bar** *(Start or Center-aligned)* | `64px` | `64px` | `Title Large` (`22px/28px`) | Optional 1-line `Label Medium` (`12px`) | Standard mobile headers, subpages, dashboards |
| **Medium Flexible** *(M3 Expressive)* | `112px` *(dynamic)* | `64px` | `Headline Medium` (`28px/36px`) | Yes (wraps cleanly + optional imagery) | Primary mobile views needing context/subtitle |
| **Large Flexible** *(M3 Expressive)* | `152px+` *(dynamic)* | `64px` | `Display Small` (`36px/44px`) | Yes (wraps cleanly + optional imagery) | Editorial/featured mobile landing screens |

### Exact Mobile & Responsive Anatomy Rules
- **Container & Safe Area:** Pin with `position: sticky; top: 0; z-index: var(--md-sys-z-appbar);`, `padding-block-start: env(safe-area-inset-top);`, `padding-inline: 4px` (when edge `48x48px` icon buttons are present -> `16px` optical inset to `24px` glyph) or `16px` (without leading/trailing icon).
- **Leading Slot:** **0 or 1** control (`menu`, `arrow_back`, or `close` — `48x48px` target, `24px` icon). Never stuff brand logo + status badge + controls into the leading slot on Compact (`<600px`).
- **Title Slot:** `flex: 1; min-width: 0;` (`16px` gap from leading icon) so long titles NEVER push trailing actions off-screen on `320px–375px` phones. Keep Small bar titles concise (single line); allow multi-line wrapping inside Medium/Large Flexible bars.
- **Trailing Action Limit (CRITICAL on Mobile):**
  - **Compact (`< 600px`):** Max **1–2** essential icon buttons (`48x48px` targets) — overflow all extra actions (filters, settings, theme toggle, exports, secondary buttons) into a single trailing **`more_vert` Menu** (or Modal Bottom Sheet).
  - **Center-aligned Small bar:** Max **1** trailing icon or `30px` avatar (keeps headline truly centered).
  - **Medium+ (`>= 600px`):** Up to **3** trailing icon actions + overflow Menu.
- **Anti-Clutter Rule (No Double Stacked Headers on Mobile):** Never convert a desktop `<aside>` brand bar into a top row AND render a second tall `<header>` full of selects/buttons beneath it on `<600px`. Consolidate into **ONE** `64px` M3 Top App Bar + optional single-row Filter Chips strip below, and move the primary Create/Add CTA to a **FAB** (`56x56px`)!
- **On-Scroll Transition (No Resting Drop Shadow):**
  - At rest (`scrollY === 0`): `background: var(--md-sys-color-surface); box-shadow: var(--md-sys-elevation-0);`.
  - Scrolled under (`scrollY > 0`): Transition smoothly via `--md-sys-motion-effects-default` to `background: var(--md-sys-color-surface-container);` (Level 2).
- **Accessibility:** Landmark `<header>`, title announced before trailing action buttons, `48x48px` hit targets, supports `200%` text scaling without clipping.

---

## 2. Buttons (Common Buttons)
5 color configurations × 5 sizes × 2 default shapes (Round pill or Square) + Toggleable selection state. Always use **sentence case** labels.

### Color Configurations (Highest to Lowest Emphasis)
| Style | Fill | Text / Icon | Border | Resting Elevation | Usage |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **Filled** | `primary` | `on-primary` | None | Level 0 | Single primary CTA per visual region (max 1) |
| **Tonal** | `secondary-container` | `on-secondary-container` | None | Level 0 | High-value secondary actions ("Next", "Add to cart") |
| **Elevated** | `surface-container-low` | `primary` | None | Level 1 (Hover L2) | Action needing separation over photos/busy surfaces |
| **Outlined** | `transparent` | `on-surface-variant` or `primary` | `1px solid outline` | Level 0 | Medium-emphasis secondary actions ("Cancel", "Filter") |
| **Text** | `transparent` | `primary` | None | Level 0 | Low-emphasis actions inside cards, dialogs, toolbars |

### All 5 Sizes (M3 Standard + Expressive)
| Size | Height | Padding Inline | Icon Size | Icon-Label Gap | Round Radius | Square Radius | Pressed Morph Radius | Typography |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **Extra Small (XS)** | `32px` | `12px` | `20px` | `4px` | `full` | `12px` | `8px` | `Label Large` (`14px`) |
| **Small (Default)** | `40px` | `16px` | `20px` | `8px` | `full` | `12px` | `8px` | `Label Large` (`14px`) |
| **Medium** | `56px` | `24px` | `24px` | `8px` | `full` | `16px` | `12px` | `Title Medium` (`16px`) |
| **Large** | `96px` | `48px` | `32px` | `12px` | `full` | `28px` | `16px` | `Headline Small` (`24px`) |
| **Extra Large (XL)** | `136px` | `64px` | `40px` | `16px` | `full` | `28px` | `16px` | `Headline Large` (`32px`) |

- **Toggleable Buttons:** Unselected round button morphs to square radius when selected (and vice versa) using `--md-sys-motion-spatial-fast`, with `aria-pressed="true"`.
- **Touch Target:** XS (`32px`) and Small (`40px`) buttons MUST preserve a `48px` vertical touch hit target on touch viewports.

---

## 3. Button Groups (M3 Expressive)
Organizes 2 to 5 related actions with coordinated spring motion.
- **Standard Button Group:** Individual buttons separated by `8px` (`12px` for L/XL) gap. In Expressive mode, pressing a button temporarily widens it (`+15%`) while adjacent buttons compress slightly (`--md-sys-motion-spatial-fast`).
- **Connected Button Group:** Joined buttons with **`2px` gap**, large outer corners (`full` or `16px`) on the first/last items, and small inner corners (`8px` for S/M, `4px` for XS). **Replaces deprecated baseline Segmented Buttons in M3 Expressive.** Supports single-select (`role="radiogroup"`) or multi-select toggle (`aria-pressed`).
- **Consistency rule:** Match button size and style across the group; support horizontal arrow-key navigation.

---

## 4. Floating Action Button (FAB)
Single most important primary creation/action on a screen (max 1 FAB per screen).

| Size | Dimensions | Corner Radius | Icon Size | Resting Elevation |
| :--- | :---: | :---: | :---: | :---: |
| **Small** *(legacy/compact)* | `40x40px` | `12px` (`medium`) | `24px` | Level 3 (Hover L4) |
| **Standard / Baseline** | `56x56px` | `16px` (`large`) | `24px` | Level 3 (Hover L4) |
| **Medium (M3 Expressive rec.)** | `80x80px` | `20px` (`large-increased`) | `28px` | Level 3 (Hover L4) |
| **Large** | `96x96px` | `28px` (`extra-large`) | `36px` | Level 3 (Hover L4) |

- **Color mappings (3 Tonal + Surface):** Primary Container (`primary-container` / `on-primary-container`), Secondary Container, Tertiary Container, or Primary (`primary` / `on-primary` for vibrant high emphasis).
- **Placement:** `16px` inset from bottom and inline-end edge on Compact (`24px` on Medium+), OR pinned at the top of the Navigation Rail.

---

## 5. Extended FAB
Wider FAB pairing a `24px` leading icon + `12px` gap + concise `Label Large` (`14px`) text (1-2 words).
- **Sizes:** Standard height `56px` (`16px` horizontal padding, `16px` radius), plus Medium (`80px`, `20px` radius) and Large (`96px`, `28px` radius) in M3 Expressive.
- **Scroll behavior:** May smoothly collapse into a standard icon-only FAB on scroll down and re-expand on scroll up (`--md-sys-motion-spatial-default`).

---

## 6. FAB Menu (M3 Expressive)
Replaces old unofficial "speed dials" and stacks of mini-FABs.
- **Count:** **2 to 6** related actions (never 1, never >6).
- **Behavior:** Expands vertically above/aligned to the originating FAB's trailing edge. While open, the main FAB morphs into a contrasting circular **Close (`X`) button** (`56x56px`, `full` radius).
- **Menu Items:** Pill-shaped containers (`56px` height, `full` radius, `16px-24px` horizontal padding, `8px` icon-label gap, `4px-8px` vertical spacing between items) using matching Primary, Secondary, or Tertiary tonal containers.
- **Restriction:** Never attach a FAB Menu to an Extended FAB or inside a Floating Toolbar.

---

## 7. Icon Buttons
Compact single-tap actions (`48x48px` minimum touch target!).
- **4 Color Styles:** **Standard** (transparent fill, `on-surface-variant` unselected / `primary` selected), **Filled** (`primary` / `on-primary`), **Filled Tonal** (`secondary-container` / `on-secondary-container`), **Outlined** (`1px solid outline` unselected / `inverse-surface` selected).
- **5 Sizes × 3 Width Variants (M3 Expressive):**
  - **Sizes:** XS (`32px`, `20px` icon), Small/Default (`40px`, `24px` icon), Medium (`56px`, `24px` icon), Large (`96px`, `32px` icon), XL (`136px`, `40px` icon).
  - **Width variants:** Narrow (condensed oval/pill), Default (`1:1` circle/square), Wide (elongated horizontal pill).
- **Toggleable state:** Animate icon `FILL: 0 -> 1` and morph corner radius (`full <-> square`) on selection; ALWAYS provide `aria-label` and `aria-pressed` (when toggleable).

---

## 8. Segmented Buttons (Baseline)
*Note: In M3 Expressive, prefer **Connected Button Groups** (Section 3).*
- **Count:** 2 to 5 segments (keep labels short, 1 word, never wrap).
- **Specs:** `40px` height (`48px` touch target), `full` outer pill radius, `1px solid outline` border, `12px` horizontal padding per segment.
- **Selected state:** `secondary-container` fill, `on-secondary-container` text, `18px` leading checkmark icon (replaces segment icon when selected). Supports single-select (`role="radiogroup"`) or multi-select (`checkbox`).

---

## 9. Split Button (M3 Expressive)
Pairs a primary direct action (leading button) with a trailing dropdown menu trigger separated by a **`2px` inner gap**.
- **Anatomy:** Leading common button (label, icon, or both) + Trailing chevron (`keyboard_arrow_down`) icon button.
- **Sizes & Styles:** Supports all 5 sizes (XS `32px` to XL `136px`) and 4 styles (Filled, Tonal, Elevated, Outlined — no Text variant).
- **Outer vs. Inner Corners:** Outer corners use `full` pill radius; inner adjacent edges use `4px` (XS/S/M) or `8px` (L/XL).
- **Expressive Behavior:** When the trailing button opens the menu (`aria-expanded="true"`), the chevron smoothly rotates `180deg` and the trailing button morphs toward a circle (`full` radius).

---

## 10. Navigation Bar (`m3.material.io/components/navigation-bar` — Mobile Bottom Navbar)
Primary top-level destination switcher for **Compact (`< 600px`)** screens (and optional horizontal variant on Medium `600–839px`). M3 Expressive introduces the shorter **Flexible Navigation Bar** replacing the legacy baseline bar.

- **Strict Destination Count:** **3 to 5** equal-importance destinations ONLY (`< 3` -> use **Tabs**; `> 5` -> use **Modal Navigation Drawer**). Keep destinations persistent and identical across top-level screens.
- **Compact Vertical Item Specs (`< 600px`):**
  - Container: `position: fixed; inset-block-end: 0; inset-inline: 0; z-index: var(--md-sys-z-nav);`, `min-height: 64px` (Flexible Expressive) to `80px` (Baseline), `padding-block-end: env(safe-area-inset-bottom);`, `background: var(--md-sys-color-surface-container);`, Level 2 elevation (`1px solid var(--md-sys-color-outline-variant)` top hairline optional in High Contrast).
  - Active Indicator Pill: **`56x32px`** (Flexible) or **`64x32px`** (Baseline), `full` radius, `var(--md-sys-color-secondary-container)` fill.
  - Icon: `24px`, `FILL: 0` (`on-surface-variant`) inactive -> **`FILL: 1`** (`on-secondary-container`) active.
  - Label: `Label Medium` (`12px/16px`, tracking `0.5px`, weight `500` inactive / `600` active), `4px` gap below pill. Use concise 1-word labels; bar MUST grow vertically for `200%` text scaling (**no truncation up to 2x text size**).
  - Badges: Small `6x6px` dot or Large `16px` pill (`999+` max 4 chars) anchored top-end of icon inside pill.
- **Medium Horizontal Item Specs (`600–839px` if Navigation Bar used instead of Rail):**
  - `64px` bar height, icon inline-start + label inline-end inside pill (`80px–168px` item width).
- **Mandatory Bottom Clearance & Overlay Coordination (Zero Occlusion):**
  - `<main>` MUST reserve `padding-block-end: calc(88px + env(safe-area-inset-bottom))` on Compact so the last card/table row/button is NEVER trapped behind the fixed bottom bar.
  - FABs and Snackbars MUST offset **`16px` ABOVE** the Navigation Bar (`inset-block-end: calc(80px + 16px + env(safe-area-inset-bottom))`) — never overlap nav items. When a Snackbar opens on a tab containing a FAB, keep the Snackbar anchored full-width (`inset-inline: 16px`) right above the Navigation Bar and **lift the FAB upward** (`translateY(-60px)`) — NEVER push the Snackbar up to `168px` mid-screen (which breaks layout and teleports vertically on fast tab switches!).
- **Accessibility:** Wrap in `<nav aria-label="Primary">`, mark current view with `aria-current="page"`, initial focus lands on first destination, every destination item meets `>= 48x48px` hit target.

---

## 11. Navigation Rail
Persistent vertical navigation along the inline-start edge for **Medium (`600-839px`)** and **Expanded+ (`>=840px`)** screens.
- **Collapsed Rail:** `80px - 96px` width, `surface` or `surface-container` fill, Level 0. Optional menu button + FAB (`56x56px`) pinned at top. Destinations stacked vertically with `12px` gap; active pill `56x32px` (`full`), `24px` icon, `Label Medium` below.
- **Expanded Rail (M3 Expressive — `>=840px` / Large):** Smoothly expands to `220px - 360px` wide; items switch to horizontal rows (`56px` height, `full` pill, `16px` padding, `12px` icon-label gap, `Label Large`) and FAB expands to Extended FAB.
- **Vertical Alignment:** Top-aligned (default for productivity/desktop), Center-aligned, or Bottom-aligned.

---

## 12. Navigation Drawer
For apps with **5+ top-level destinations** or deep nested sections (`>=1200px` Standard permanent/dismissible, or Modal on Compact/Medium).
- **Specs:** `240px - 360px` max width (`surface-container-low`), Modal variant has `16px` end corners (`border-start-end-radius` / `border-end-end-radius`), Level 1 elevation, and scrim backdrop.
- **Drawer Footer & Theme Toggle Stability (Desktop):** Use a vertical stack (`display: flex; flex-direction: column; align-items: stretch; gap: 8px;`) or a non-wrapping `flex-wrap: nowrap` row with a fixed `48x48px` theme icon button — NEVER put a variable-width theme label button beside a tag/logout button in a `flex-wrap: wrap` row where switching `"Dark"` <-> `"Light"` labels causes line wrapping or button position jumps! When toggling `data-theme`, update ONLY the toggle button's icon/label in place without re-rendering `<main>` or `<footer>`.
- **Destination Items:** `56px` height, `12px` horizontal outer margin, `16px` internal inline padding, `full` pill radius, `12px` gap between `24px` icon and `Label Large`, optional trailing badge count. Active item uses `secondary-container` fill.
- **Sections:** Group with `Title Small` section headers (`18px` vertical padding, `28px` inline-start inset) separated by `1px solid outline-variant` inset dividers (`16px` horizontal inset).

---

## 13. Tabs (Primary & Secondary)
Switches between sibling views within the same content region (2 to 5 fixed tabs, or horizontally scrollable for 5+).
- **Primary Tabs:** Placed directly below a Top App Bar. Height `48px` (text-only or icon-only) or `64px` (icon stacked above label, `24px` icon). Active indicator is a **`3px` tall** rounded-top bar (`primary`) sized to the label width (`min-width: 24px`). Active text/icon uses `primary`; inactive uses `on-surface-variant`.
- **Secondary Tabs:** Nested inside a pane/card. Height `48px` (text-only or inline icon + `8px` gap + text). Active indicator is a **`2px` tall** full-tab-width bar (`primary`). Active text uses `on-surface`.
- **Base divider:** `1px solid outline-variant` along the bottom edge of the tab bar.
- **Accessibility:** `role="tablist"`, `role="tab"`, `aria-selected`, `role="tabpanel"`, Left/Right arrow navigation.

---

## 14. Toolbars (M3 Expressive — Docked & Floating)
Hosts contextual actions for the current page or selection. **Docked Toolbar replaces the deprecated Bottom App Bar.**
- **Docked Toolbar:** Full-width bar anchored to the bottom edge, `64px` height, `surface-container` (Standard) or `primary-container` (Vibrant), `16px` inline padding, evenly spaced icon buttons/buttons/search controls (`48x48px` targets).
- **Floating Toolbar:** Pill-shaped container (`full` radius, `64px` height horizontal or `64px` width vertical, `8px` internal padding, `4px` gap between controls, Level 3 elevation) floating `16px` above the bottom or side edge of a pane.
  - **Styles:** **Standard** (`surface-container` / `on-surface`) or **Vibrant** (`primary-container` / `on-primary-container` for bold contextual tools like rich text or media editors).
  - **FAB Pairing:** May sit adjacent (`8px` gap) to a matching FAB on its trailing edge — never put a FAB inside the floating pill itself.
