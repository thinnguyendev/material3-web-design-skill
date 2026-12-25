# Material 3 Components Part 3: Containment, Overlays, Feedback & Anti-Slop (13 Components)

Exact anatomy, dimensions (`px`/`dp`), color/shape/elevation tokens, M3 Expressive updates, and accessibility specs for the remaining 13 components on `m3.material.io/components`, plus M3 Web Data Tables and the Anti-Slop Elimination Checklist.

---

## 25. Badges
Small status dot or count pill anchored to a navigation icon, tab, or button.
- **Small Badge (Dot):** **`6x6px`** circle (`full` radius), `error` fill, no text. Anchored top-end of a `24px` icon (`offset: 0px`).
- **Large Badge (Count):** **`16px` height**, `min-width: 16px`, `full` pill radius, `4px` horizontal padding, `error` fill, `on-error` `Label Small` (`11px`, `tabular-nums`). Maximum **4 characters** (truncate counts above 999 to **`999+`**). Anchored `6px` inline-end / `-4px` block-start from icon center.
- **Accessibility:** Include count in parent accessible label (e.g., `aria-label="Notifications, 12 unread"`).

---

## 26. Bottom Sheets (Standard & Modal)
Anchored to the bottom edge for **Compact (`<600px`)** screens (swap to Anchored Menu or Side Sheet on Medium+ `>=600px`).
- **Container:** `28px 28px 0 0` (`extra-large-top`) corner radius, `surface-container-low` fill, Level 1 elevation, `max-width: 640px` (centered if viewport > 640px).
- **Drag Handle:** **`32px` width × `4px` height**, `full` radius, `on-surface-variant` at `40%` opacity, `22px` top/bottom vertical padding (`48px` touch hit area).
- **Standard vs. Modal:**
  - **Standard:** Coexists with primary content (no scrim), allows interacting with both regions.
  - **Modal:** Blocks underlying content with `--md-sys-color-scrim`, `role="dialog"`, `aria-modal="true"`, closes on scrim click or `Escape`.

---

## 27. Cards (Elevated, Filled, Outlined)
Groups related content and actions about a single subject.
- **Geometry:** **`12px`** (`medium`) corner radius (up to `16px-20px` for Expressive featured cards), **`16px`** internal padding.
- **Spacing between cards:** `8px` max for dense vertical card lists; `16px` (`24px` on Large+) for responsive Feed grids.
- **3 Official Variants (Pick ONE per feed — never stack shadow + border + gradient):**
  1. **Elevated:** `surface-container-low`, Level 1 (Hover Level 2, Dragged Level 4-5), no border.
  2. **Filled:** `surface-container-highest`, Level 0, no border, no shadow.
  3. **Outlined:** `surface`, `1px solid outline-variant`, Level 0, no shadow.
- **Optical Media Rounding:** Full-bleed top card media inherits the card's `12px` top corners; inset media inside `16px` padding uses `max(0, outer - padding)` or `8px` (`small`) radius.

---

## 28. Carousel
Horizontally scrollable visual gallery where items smoothly scale into focal slots.
- **5 Official Layouts:**
  1. **Multi-browse (Default):** Large focal items + medium preview + small edge peek (`8px` gap between items).
  2. **Uncontained:** Equal-width cards scrolling cleanly to viewport edge (`8px` gap).
  3. **Hero:** One dominant hero item + small trailing peek.
  4. **Center-aligned Hero:** Focal hero centered with symmetric small peeks on both sides.
  5. **Full-screen:** Edge-to-edge vertical/horizontal media pager.
- **Specs & Desktop Ergonomics:** Item corner radius **`28px`** (`extra-large`), `8px` item gap. On Desktop (`>=840px`), ALWAYS provide hover-revealed Previous/Next circular Icon Buttons, an explicit **"Show all"** Text/Tonal button, and `Shift + Mouse Wheel` / keyboard arrow support.

---

## 29. Dialogs (Basic & Full-Screen)
Interruptive modal requiring a decision or confirming critical tasks.
- **Basic Dialog:**
  - Width: **`min-width: 280px`**, **`max-width: 560px`**.
  - Surface & Shape: `surface-container-high`, **`28px`** (`extra-large`) radius, Level 3 elevation, `--md-sys-color-scrim` backdrop.
  - Padding: **`24px`** all around; `16px` gap between optional `24px` hero icon (centered with centered `Headline Small` title) -> title -> `Body Medium` supporting text -> `24px` gap above right-aligned action row (`Text` buttons, `8px` gap; confirming action on trailing edge).
  - Scrollable content: Insert `1px solid outline-variant` dividers above and below scrolling body area.
- **Full-Screen Dialog (Compact `<600px` complex forms):** `0px` corner radius, `100vw × 100dvh`, `surface`, `56px-64px` header with leading `close` (`X`), `Title Large` title, and trailing `Text` save button (`"Save"`). Swaps to Basic Dialog or Side Sheet on Medium+.
- **Accessibility:** `role="dialog"` (or `alertdialog` for destructive confirmations), `aria-modal="true"`, `aria-labelledby`, focus trap, restore focus on close.

---

## 30. Divider
Subtle `1px` visual separator (`--md-sys-color-outline-variant` — NEVER use `--md-sys-color-outline`).
- **4 Variants:**
  - **Full-bleed:** Spans `100%` of container width (separates distinct sections like app bar/tabs or scrollable dialog footer).
  - **Inset:** Indented `16px` (or `72px` aligned with list text past `40px` avatar) on inline-start edge.
  - **Middle-inset:** `16px` indent on both inline-start and inline-end edges.
  - **Vertical:** `1px` wide vertical rule between adjacent panes or toolbar groups.
- **Anti-clutter rule:** Prefer whitespace (`16px-24px` gaps) or M3 Expressive Segmented Lists over putting dividers between every single row.

---

## 31. Lists (Baseline & M3 Expressive Segmented)
Continuous vertical index of text, visuals, and metadata.
- **Baseline List Item Specs:**
  - Heights: **`56px`** (1-line), **`72px`** (2-line), **`88px`** (3-line or thumbnail).
  - Padding: `16px` inline (`8px` top/bottom for 1-2 lines, `12px` top/bottom for 3-line).
  - Slots: Leading slot (`24px` icon, `40px` avatar, `56x56px` image, or `18px` checkbox) + `16px` gap + Headline (`Body Large`) & Supporting text (`Body Medium`, `on-surface-variant`) + optional Overline (`Label Small`) + Trailing slot (`Label Small` metadata, icon, switch, or checkbox).
- **M3 Expressive Segmented Lists:**
  - Replaces continuous flat rows + dividers with distinct tonal cards (`surface-container-low` or `surface-container`) separated by **`2px` (`--md-sys-measurement-space-25`) gaps** inside a group (and `12px-16px` between groups).
  - **Corner Radii:** First item top corners & last item bottom corners use **`16px` (`large`)**; all touching inner corners use **`4px` (`extra-small`)**. Single standalone item uses `16px` on all 4 corners. Selected/active item may morph to `full` or `16px` with `secondary-container` fill.

---

## 32. Loading Indicator (M3 Expressive)
Shape-morphing animated loader for short waits (**200ms to 5 seconds**). **Recommended replacement for most indeterminate circular progress spinners.**
- **Size:** **`48x48px`** standard container (active morphing shape fills `~38px-40px` optically inside).
- **2 Configurations:**
  - **Default (Uncontained):** `primary` morphing shape directly over surface.
  - **Contained:** `primary` (or `on-primary-container`) morphing shape centered inside a `48x48px` circular `primary-container` backdrop for high contrast over photos/pull-to-refresh.
- **Motion:** Continuously rotates and morphs smoothly through 5-7 M3 Expressive library shapes (`Soft Burst` -> `9-sided Cookie` -> `Pentagon` -> `Pill` -> `Very Sunny` -> `Circle`). Under `prefers-reduced-motion: reduce`, display a calm pulsing opacity or static progress icon.
- **Accessibility:** `role="progressbar"`, `aria-label="Loading"`.

---

## 33. Menus (Standard & Vibrant/Expressive)
Temporary anchored list of choices opened from a button, icon button, split button, or right-click.
- **Container:** `min-width: 112px`, `max-width: 280px`, `surface-container` (Standard) or `tertiary-container` / `secondary-container` (Vibrant M3 Expressive), Level 2 elevation, `4px` (`extra-small`) baseline radius OR `16px` (`large`) Expressive rounded menu radius, `8px` vertical padding.
- **Menu Items:** `48px` height (`32px-36px` in compact desktop density), `12px` inline padding, `12px` gap between leading icon (`24px`), `Label Large` label, and trailing keyboard shortcut (`Body Medium`, `on-surface-variant`) or submenu chevron (`arrow_right`).
- **Grouping:** Separate logical menu groups with `1px solid outline-variant` dividers (`8px` vertical margin) or Expressive segmented container gaps (`4px`).
- **Accessibility:** `role="menu"`, `role="menuitem"`, `ArrowUp/Down` roving focus, `ArrowRight/Left` opens/closes cascading submenus, `Escape` closes and restores focus to trigger.

---

## 34. Progress Indicators (Linear & Circular — Flat & Wavy)
Communicates duration of ongoing operations (**> 5 seconds** or known percentage completion).
- **Linear Progress:**
  - Track height: **`4px`** baseline (up to **`8px`** thick M3 Expressive), `full` rounded ends.
  - Colors: Active indicator `primary`; Inactive track `secondary-container`, separated by a **`4px` gap** between active bar and inactive track + **`4px` stop dot** at the end of the inactive track.
  - **M3 Expressive Wavy Variant:** Active track renders as a gentle traveling sine wave (amplitude `3px-4px`, wavelength `24px-40px`) while actively progressing, flattening smoothly to a straight line when paused or complete (`100%`).
- **Circular Progress:**
  - Diameter: **`40px - 48px`**, **`4px`** stroke width (`primary` active arc, `secondary-container` inactive track with `4px` arc gaps, rounded linecaps). Also supports **Wavy** circular stroke in M3 Expressive.
- **Accessibility:** `role="progressbar"`, `aria-valuenow` (when determinate), `aria-valuemin="0"`, `aria-valuemax="100"`, `aria-label`.

---

## 35. Side Sheets (Standard & Modal)
Anchored to the inline-end edge for **Medium+ (`>=600px`)** screens (replaces Bottom Sheet on larger viewports).
- **Width:** **`256px - 400px`** (`max-width: 400px`).
- **Padding & Anatomy:** `24px` inline padding (`16px` top header inset), `Title Large` header + trailing `close` icon button, optional `1px` divider, scrollable body, optional sticky footer (`1px` top divider + `16px-24px` padding + `Filled` & `Outlined` buttons, `8px` gap).
- **Standard (Docked):** `surface`, `0px` corners, Level 0, `1px solid outline-variant` inline-start border, pushes main pane smoothly.
- **Modal:** `surface-container-low`, **`16px` inline-start corners** (`border-start-start-radius` / `border-end-start-radius`), Level 1 elevation, `--md-sys-color-scrim` backdrop.

---

## 36. Snackbar
Brief, non-interruptive feedback toast at the bottom of the screen (never stack multiple snackbars simultaneously!).
- **Specs:**
  - Height: **`48px`** (1-line), **`68px`** (2-line), or up to `80px` with longer action.
  - Margins: `16px` from bottom/edges on Compact (or above bottom nav/FAB); `24px` bottom-start (or centered) on Desktop (`max-width: 560px`).
  - Surface & Shape: **`inverse-surface`** fill, **`inverse-on-surface`** `Body Medium` text, **`inverse-primary`** `Label Large` single action button, optional `24px` trailing `close` icon, **`4px`** (`extra-small`) radius, Level 3 elevation.
- **Timing & A11y:** Auto-dismiss after **`4s - 10s`** (persist longer if it contains an interactive Undo/Retry action; pause timer on hover/focus); `role="status"` (`aria-live="polite"`).

---

## 37. Tooltips (Plain & Rich)
Contextual label or short explanation shown on hover, focus, or long-press (never block critical task actions).
- **Plain Tooltip:** Single short line (e.g., naming an icon button). Height **`24px`**, `8px` horizontal padding, **`4px`** (`extra-small`) radius, **`inverse-surface`** fill, **`inverse-on-surface`** `Body Small` (`12px`), Level 0, **no interactive buttons/links**. `4px-8px` offset from anchor.
- **Rich Tooltip:** Multi-line explanation (`max-width: 312px`), `12px` (`medium`) radius, `16px` padding, **`surface-container`** fill, Level 2 elevation, optional `Title Small` subhead (`on-surface-variant`), `Body Medium` supporting text, and up to 2 `Text` action buttons (`primary`).
- **Accessibility:** `role="tooltip"` linked via `aria-describedby`; dismissible with `Escape`; remains visible when pointer moves over a Rich Tooltip.

---

## Web Extension: Data Tables (Following M3 Desktop, Lists & Density Specs)
For web dashboards and admin tools needing structured tabular grids:
- **Container:** `surface-container-lowest` (or `surface`), `12px` radius, `1px solid outline-variant` outer border.
- **Header Row:** `56px` height (`44px` in `-1` desktop density), `surface-container-low`, `Label Medium` / `Title Small` (`on-surface-variant`), sentence case (no ALL CAPS), sortable chevron indicator.
- **Body Rows:** `52px` standard (`40px-44px` compact), `16px` cell horizontal padding, `1px solid outline-variant` horizontal row dividers (avoid noisy vertical column gridlines), `+8%` hover state layer, `secondary-container` tint on selected rows, **`font-variant-numeric: tabular-nums; text-align: end;`** on all numeric columns.

---

## Complete Anti-Slop Elimination Matrix

| Generic AI Slop Pattern | Authentic Material Design 3 Replacement |
| :--- | :--- |
| Purple/blue SaaS gradients, glowing neon cards, rainbow borders | Disciplined `surface` -> `surface-container-*` tonal steps + semantic `primary` / `secondary` / `tertiary` accents |
| `backdrop-filter: blur()` glassmorphism over busy content | Solid `surface-container` / `surface-container-high` with subtle M3 Elevation Levels 1-3 |
| Heavy `box-shadow` + visible `border` + gradient on every card | Pick ONE card style: Elevated (Level 1), Filled (`surface-container-highest`), or Outlined (`1px outline-variant`) |
| Legacy M2 `36px` ALL-CAPS buttons with `4px` corners | `40px` full-pill buttons, sentence-case `Label Large` (`14px`), `16px` inline padding, `8px` icon gap |
| Deprecated Bottom App Bar / old speed-dial FAB stacks / baseline Segmented Buttons in Expressive | Modern **Docked/Floating Toolbars**, **FAB Menu**, and **Connected Button Groups** |
| Hardcoded hex colors (`#3b82f6`, `#64748b`) or Tailwind raw palette (`bg-blue-600`) | `--md-sys-color-*` tokens paired strictly with matching `--md-sys-color-on-*` roles |
| Off-grid spacing (`5px`, `7px`, `13px`, `15px`, `18px`, `22px`, `30px`) | Official M3 spacing scale (`2, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 56, 64px`) |
| Identical `border-radius` on outer card and padded inner box | Optical roundness math: `inner_radius = max(0, outer_radius - padding)` |
| Using `outline` for dividers or `outline-variant` for input borders | `outline` (3:1) for functional interactive borders; `outline-variant` for decorative dividers & card outlines |
| `transition: all 0.3s ease` / arbitrary CSS curves | Explicit property lists using `--md-sys-motion-spatial-*` (geometry) & `--md-sys-motion-effects-*` (opacity/color) |
| Stretched single-column mobile UI on 1600px desktop monitor | Adaptive multi-pane Scaffold (List-Detail, Supporting Pane, Feed) or capped `840px` centered single pane |
| Missing focus rings, `< 44px` hit targets, color-only error states | `3px` `:focus-visible` ring, `48x48px` touch targets (`8px` apart), icon + text + `2px error` border |
