# Material 3 Components Part 1: Actions & Navigation (14 Components)

Exact anatomy, dimensions (`px`/`dp`), color/shape/elevation tokens, M3 Expressive updates, and accessibility specs for all 14 Action & Navigation components on `m3.material.io/components`.

---

## 1. App Bars (Top App Bar & Search App Bar)
*Note: The legacy M3 Baseline Bottom App Bar is **deprecated** in favor of **Toolbars (Docked / Floating)** — see Section 14.*

- **4 Top App Bar Configurations:**
  1. **Center-aligned:** `64px` height, centered `Title Large` (`22px`), 1 leading nav icon (`24px`), max 1 trailing avatar/icon (`30px` avatar or `24px` icon).
  2. **Small (Default):** `64px` height, start-aligned `Title Large` (`22px`) + optional subtitle (`Body Medium`), 1 leading icon, up to 3 trailing icon actions (overflow remaining into a Menu).
  3. **Medium Flexible (M3 Expressive):** Collapses on scroll from `~112px-136px` (`Headline Small`/`Medium` + optional subtitle/multi-line wrap) down to `64px`.
  4. **Large Flexible (M3 Expressive):** Collapses on scroll from `~152px-184px` (`Headline Medium`/`Large` + optional subtitle/imagery) down to `64px`.
  5. **Search App Bar:** Embeds a `56px` pill Search Bar (`surface-container-high`) directly in the app bar header.
- **Padding & Colors:** `16px` horizontal padding (`4px` outer edge to `48x48px` icon button target), `16px` gap between leading icon and title.
- **Scroll-under behavior:** Resting: `surface` (Level 0). Scrolled under: transitions via `--md-sys-motion-effects-default` to `surface-container` (Level 2). Never place a hard drop shadow at rest.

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

## 10. Navigation Bar
Primary destination switcher for **Compact (`<600px`)** screens (and optionally bottom-aligned on Medium).
- **Specs:** `80px` height (`64px` horizontal-item variant on Medium), `surface-container` fill, Level 2 elevation, **3 to 5** top-level destinations (never <3 or >5).
- **Item Anatomy:** `64x32px` `full`-radius active pill indicator (`secondary-container`), `24px` icon (`FILL: 1` active `on-secondary-container` / `FILL: 0` inactive `on-surface-variant`), `4px` gap to `Label Medium` (`12px`, `Emphasized` when active). Supports Small (`6px`) or Large (`16px`) Badges anchored top-end of icon.
- **Accessibility:** Wrap in `<nav aria-label="Primary">`, mark active link with `aria-current="page"`.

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
