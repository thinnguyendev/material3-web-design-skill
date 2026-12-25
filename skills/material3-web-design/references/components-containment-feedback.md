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
  - **Modal:** Blocks underlying content with true `32%` Light / `48%` Dark scrim (`--md-sys-color-scrim-overlay` in Vanilla CSS; solid `--md-sys-color-scrim: #000000` for `@material/web`), `1px solid outline-variant` top hairline, `role="dialog"`, `aria-modal="true"`, closes on scrim click or `Escape`.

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

## 29. Dialogs / Popups & Alert Boxes (`m3.material.io/components/dialogs`)
Interruptive modal requiring an immediate decision, confirmation, or focused short task. **Use sparingly** — never use a blocking modal for low-priority notices (use Snackbar or Inline Alert Box instead).
- **Basic Dialog (Alert Box / Confirmation Popup):**
  - Width: **`min-width: 280px`**, **`max-width: 560px`** (responsive `min(560px, calc(100vw - 48px))`).
  - Surface, Shape & Crisp Separation: **`28px`** (`extra-large`) radius, **Elevation Level 3 (`--md-sys-elevation-3`)**, **`1px solid var(--md-sys-color-outline-variant)`** edge hairline, and true **`32%` Light / `48%` Dark scrim** (`--md-sys-color-scrim: #000000` solid for `@material/web` & MUI — NEVER set `--md-sys-color-scrim` to `rgba(0,0,0,0.32)` or `@material/web` double-multiplies opacity to `10%`!; use `--md-sys-color-scrim-overlay` for Vanilla `<dialog>::backdrop`). For surface fill: official M3 uses `surface-container-high`, which works well in Dark Mode (`Tone 17`) and over dim canvases; on **Light Mode desktop apps with dense white tables/cards**, prefer `surface-container-lowest` (`#ffffff`) or `surface-container-low` (or pair `surface-container-high` strictly with true `32%` scrim + Level 3 shadow + `1px outline-variant`) so the dialog edge NEVER blends into the dimmed table behind it!
  - Padding & Spacing: **`24px`** padding all around; `16px` gap between optional `24px` hero icon (centered above centered `Headline Small` title) -> **`Headline Small` (`24px/32px`)** title (concise, `<= 4` lines at 200% zoom) -> **`Body Medium` (`14px/20px`, `on-surface-variant`)** supporting text -> `24px` gap above trailing-aligned action row (`8px` gap between buttons).
  - **Destructive / High-Risk Confirmations:** Visually distinguish the destructive action from safe dismissal (e.g., `Text` "Cancel" + `Filled` `error`/`on-error` OR `error`-colored `Text` button with specific verb `"Delete post"`, `"Discard draft"` — NEVER vague `"Yes"` / `"OK"`). Default initial focus on the safe action for irreversible deletions.
  - Scrollable content & zero layout shift: Bound content height (`max-height`), apply `overscroll-behavior: contain;`, insert `1px solid outline-variant` dividers above and below scrolling body area, and rely on `html { scrollbar-gutter: stable; }` so opening the modal NEVER shifts the background page horizontally.
- **Full-Screen Dialog (Compact `<600px` complex forms):** `0px` corner radius, `100vw × 100dvh`, `surface`, `56px–64px` top bar with leading `close` (`X`), `Title Large` (`22px`) title, and trailing `Text` primary verb button (`"Save"`). Swaps to Basic Dialog or Side Sheet on Medium+.
- **Accessibility:** `role="dialog"` (or `role="alertdialog"` for urgent alerts/destructive confirmations), `aria-modal="true"`, `aria-labelledby` (pointing to dialog headline), `aria-describedby` (pointing to supporting text), keyboard focus trap, `Escape` dismissal, and mandatory focus restoration to trigger on close.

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
- **Container & Crisp Web Separation (No Scrim!):** `min-width: 112px`, `max-width: 280px`, **`4px`** (`extra-small`) baseline radius OR **`16px`** (`large`) Expressive rounded menu radius, `8px` vertical padding. Because Menus and Select Dropdowns have **NO scrim**, NEVER rely on flat tonal tint alone — ALWAYS combine **Elevation Level 2 (`--md-sys-elevation-2`)** + **`1px solid var(--md-sys-color-outline-variant)` hairline** + distinct container tone (**Light Mode:** `surface-container-lowest` `#ffffff` or `surface-container` with crisp border+shadow; **Dark Mode:** `surface-container-high` Tone 17, or `surface-container-highest` when opened inside a Dialog; Vibrant M3 Expressive: `tertiary-container` / `secondary-container`). When items overflow vertically, bound height with `max-height`, show a persistent M3 thin scrollbar with `overscroll-behavior: contain`, remove inter-group gaps while scrollable (per M3 desktop spec), and **never lock/hide the page root scrollbar** when opening an anchored Menu.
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
- **Modal:** `surface-container-low` (Light: `surface-container-lowest` or `surface-container-low`; Dark: `surface-container-high`), **`16px` inline-start corners** (`border-start-start-radius` / `border-end-start-radius`), Level 2/3 elevation, `1px solid outline-variant` inline-start hairline, and true `32%`/`48%` scrim (`--md-sys-color-scrim-overlay`).

---

## 36. Snackbar (M3's Official Toast Pattern — `m3.material.io/components/snackbar`)
*Official M3 note:* Material Design 3 has **NO separate "Toast" component** — **Snackbar** is M3's canonical ephemeral notification/toast pattern because raw OS/generic toasts are inaccessible and non-interactive.
- **Strict Frequency Rule:** Display **ONLY ONE snackbar on screen at a time** — NEVER stack 3–5 floating toast cards vertically! Queue or replace cleanly.
- **Specs:**
  - Height: **`48px`** (1-line), **`68px`** (2-line), or up to `80px` with longer action.
  - Margins & Clearance:
    - **Compact Mobile (`<600px`):** Full width (`inset-inline: 16px`, `width: auto` — never a narrow left-aligned box), anchored **invariantly** `16px` ABOVE the Bottom Navigation Bar (`inset-block-end: calc(var(--md-nav-bar-height, 80px) + 16px + env(safe-area-inset-bottom))`).
    - **FAB Coordination (CRITICAL — Official M3 `Scaffold` / `CoordinatorLayout` Rule):** **NEVER** push the Snackbar upward above a FAB (e.g., `body:has(md-fab) output { bottom: 168px }` is an anti-pattern that floats the toast awkwardly in the middle of charts/lists and makes it teleport vertically when switching tabs!). Instead, keep the Snackbar's bottom anchor **100% invariant** across all tabs and smoothly lift the **FAB upward** by `transform: translateY(calc(-1 * (var(--md-snackbar-height, 48px) + 12px)))` (`--md-sys-motion-spatial-fast`) while the Snackbar is open.
    - **Tab / View Switch Lifecycle:** Dismiss non-actionable, view-scoped confirmations (e.g., `"Permission toggled"`, `"Copied"`) cleanly (`150ms` exit) when the user switches to a different top-level Navigation Bar destination. Only global or actionable snackbars (e.g., `"Deleted [Undo]"`, background sync) persist across tab switches — and because the Snackbar bottom anchor never changes while the incoming tab's FAB renders already lifted above it, fast tab switching causes **ZERO vertical jump**.
    - **Desktop (`>=600px`):** `24px` bottom-start (`inset-inline-start: calc(var(--rail) + 24px)`) or bottom-center (`max-width: 560px`).
  - Surface & Shape: **`inverse-surface`** fill, **`inverse-on-surface`** `Body Medium` (`14px`) text (front-load the key fact!), at most **1** **`inverse-primary`** `Label Large` action button (`"Undo"`, `"Retry"`), optional `24px` trailing `close` icon (`48x48px` target), **`4px`** (`extra-small`) radius, Level 3 elevation.
- **Timing & Web Accessibility (CRITICAL M3 Rules):**
  - **Without action:** Auto-dismiss after **`4s – 10s`** (pause timer on hover/focus).
  - **With action (`"Undo"` / `"Retry"`):** **Do NOT auto-dismiss** (or persist until user acts/closes with `close` button) so keyboard and low-vision users can reach and activate the action without racing a timer.
  - **Never put critical errors ONLY in an auto-dismissing snackbar:** On the web, pair transient snackbars with persistent inline status/alert boxes whenever critical information or recovery steps are involved.
  - ARIA: `role="status"` (`aria-live="polite"`) for confirmations; never steal keyboard focus unexpectedly.

---

## Web Extension: Inline Alert Box / Callout Banner & Notification Ladder

*Official M3 note:* Standalone M2 `Banner` was removed from `m3.material.io/components`. On the web, choose the exact feedback component by **interruptiveness** — never confuse toasts, inline alerts, and blocking popups:

| Urgency / Scope | Canonical M3 Pattern | Blocks Page? | Auto-Dismiss? | Typical Use Case |
| :--- | :--- | :---: | :---: | :--- |
| **Low (Transient confirmation)** | **Snackbar** | No | `4–10s` (only if no action) | `"Draft saved"`, `"Link copied"`, `"Item archived [Undo]"` |
| **Medium (Persistent context/warning)** | **Inline Alert Box / Banner** | No | No (optional dismiss `X`) | Form error summary, API degraded notice, quota warning, permission banner |
| **High (Critical choice / destructive)** | **Basic Alert Dialog** (`alertdialog`) | Yes (scrim) | No | `"Delete workspace?"`, `"Discard unsaved changes?"`, session expired |
| **Contextual hover/focus helper** | **Plain / Rich Tooltip** or **Anchored Menu** | No | On blur/Esc | Icon name, short feature tip, contextual action dropdown |

### Inline Alert Box / Callout Banner Anatomy (M3 Tokenized Web Pattern)
- **Container:** `12px` (`medium`) radius, `16px` padding (`12px 16px` compact), `12px` horizontal gap, Level 0 (tonal container — no heavy drop shadow, no loud neon border).
- **Semantic Color Pairings (Always pair container + `on-*` + icon — NEVER color alone!):**
  - **Error / Critical:** `background: var(--md-sys-color-error-container); color: var(--md-sys-color-on-error-container);` + `error` icon + `role="alert"`.
  - **Info / Neutral Notice:** `background: var(--md-sys-color-secondary-container); color: var(--md-sys-color-on-secondary-container);` (or `surface-container-high` + `1px solid outline-variant`) + `info` icon + `role="status"`.
  - **Warning / Success:** Harmonized 4-role custom tokens (`--md-sys-color-warning-container` / `--md-sys-color-on-warning-container`, `--md-sys-color-success-container` / `--md-sys-color-on-success-container`) + `warning` / `check_circle` icon.
- **Typography & Actions:** Optional `Title Small` (`14px/20px`) concise heading + `Body Medium` (`14px/20px`) front-loaded message + max 1–2 `Text`/`Outlined` action buttons (`8px` gap) + optional `48x48px` dismiss `close` icon button.

### Mobile vs. Desktop Placement, Layout & Enter/Exit Animations for All Notifications

| Notification Type | Compact Mobile (`<600px`) Placement | Desktop (`>=600px` / `>=1200px`) Placement | Queueing & Limits | Enter Animation | Exit Animation |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Snackbar (Toast)** | Full width (`inset-inline: 16px`), **invariant** bottom **`16px` above Bottom Nav Bar** (`calc(80px + 16px + env(safe-area-inset-bottom))`). **FAB lifts UP `12px` above Snackbar** (`translateY(-60px)`) — NEVER push Snackbar up to `168px` mid-screen! Non-actionable toasts dismiss on top-level tab switch | Bottom-start (`inset-inline-start: calc(var(--rail) + 24px); inset-block-end: 24px`) OR bottom-center (`max-width: 560px`) — never blocks top-right user menu or trailing FAB | Strictly **1 active** (FIFO queue: `150ms` exit -> `50ms` gap -> enter next) | `translateY(16px) scale(0.96)` -> `none` + `opacity 0->1` (`--md-sys-motion-spatial-fast` 350ms + `--md-sys-motion-effects-fast` 150ms) | `translateY(0) -> translateY(12px)` + `opacity 1->0` (`--md-sys-motion-exit-accelerate` 200ms) |
| **Inline Alert / Banner** | Full width inside affected pane/form (`16px` top/bottom margin); actions wrap cleanly below text | Top of affected pane/form (`100%` of pane width, `16px` margin below header) or full-bleed top system banner | Max **1** top system banner; max **2** inline alerts per form | `translateY(-8px) -> 0` + `opacity 0->1` (`--md-sys-motion-spatial-fast` + `effects-fast`) | `opacity 1->0` + collapse height (`150ms` `--md-sys-motion-exit-accelerate`) |
| **Notification Center (Bell)** | Modal Bottom Sheet (`28px 28px 0 0` top corners, `max-height: 85dvh`) or Full-Screen view | Anchored Popover Menu below bell icon (`width: 360px`, `max-height: 480px`, `16px` radius, Level 2, `overscroll-behavior: contain`) | Grouped by date (`Today` / `Earlier`), `8px` `primary` unread dot, `"Mark all read"` action | Sheet: `translateY(100%) -> 0` (`spatial-default` 500ms); Popover: `scale(0.92) -> 1` from `top end` (`250ms` + `150ms` fade) | Sheet: `translateY(100%)` (`200ms` accelerate); Popover: `opacity 1->0` + `scale(0.96)` (`150ms`) |
| **Alert / Confirm Dialog** | Centered modal (`calc(100vw - 48px)`, `28px` radius) or Full-Screen Dialog (`0px`) for complex forms | Centered modal (`min 280px`, `max 560px`, `28px` radius, Level 3 + `scrim`) | Strictly **1 modal** at a time (never stack dialogs) | `scale(0.92) -> 1` (`spatial-fast` 350ms) + `opacity 0->1` (`150ms`); scrim fade `200ms` | `scale(1) -> 0.96` + `opacity 1->0` (`150ms` accelerate); scrim fade `150ms` |

*Reduced Motion Rule:* Under `@media (prefers-reduced-motion: reduce)`, disable ALL `translate` and `scale` transforms on notifications/dialogs and retain only a crisp `150ms` opacity fade!

---

## 37. Tooltips (Plain & Rich)
Contextual label or short explanation shown on hover, focus, or long-press (never block critical task actions).
- **Plain Tooltip:** Single short line (e.g., naming an icon button). Height **`24px`**, `8px` horizontal padding, **`4px`** (`extra-small`) radius, **`inverse-surface`** fill, **`inverse-on-surface`** `Body Small` (`12px`), Level 0, **no interactive buttons/links**. `4px-8px` offset from anchor.
- **Rich Tooltip:** Multi-line explanation (`max-width: 312px`), `12px` (`medium`) radius, `16px` padding, **`surface-container-lowest` (Light) / `surface-container-high` (Dark)** (or `surface-container`) fill + **Elevation Level 2 (`--md-sys-elevation-2`)** + **`1px solid var(--md-sys-color-outline-variant)` hairline** so it pops crisply without a scrim, optional `Title Small` subhead (`on-surface-variant`), `Body Medium` supporting text, and up to 2 `Text` action buttons (`primary`).
- **Accessibility:** `role="tooltip"` linked via `aria-describedby`; dismissible with `Escape`; remains visible when pointer moves over a Rich Tooltip.

---

## Web Extension: Adaptive Data Tables (Desktop Tables -> Mobile Lists / Cards)

*Official M3 note:* Material Design 3 (`m3.material.io`) does **not** ship a standalone Data Table component — it treats dense multi-column tables as a **Desktop / Expanded+ (`>= 840px`)** pattern (`foundations/desktop`, `grids-spacing/density`) and adapts tabular collections into **Lists or Cards** on **Compact (`< 600px`)** viewports.

### 1. Desktop / Expanded+ (`>= 840px`) Table Anatomy
- **Container:** `surface-container-lowest` (or `surface`), `12px` radius (`--md-sys-shape-corner-medium`), `1px solid outline-variant` outer border, `width: 100%`.
- **Header Row:** `56px` height (`44px` in `-1` desktop density), `surface-container-low`, `Label Medium` / `Title Small` (`on-surface-variant`), **sentence case** (never ALL CAPS), sortable headers with `aria-sort` and subtle sort chevron.
- **Body Rows:** `52px` standard (`40px–44px` compact), `16px` cell inline padding, `1px solid outline-variant` horizontal row dividers only (no noisy vertical column borders), `+8%` hover state layer, `secondary-container` tint on selected rows, **`font-variant-numeric: tabular-nums; text-align: end;`** on numeric columns.
- **Trailing Row Actions:** Keep row actions aligned to the trailing (`end`) column: max **2–3 icon buttons** (`48x48px` target) + `more_vert` overflow Menu for additional actions.

### 2. Mobile / Compact (`< 600px` — and optionally Medium `< 840px`) — Mandatory Adaptive Rules
**NEVER force mobile users to swipe horizontally across a `<table>` to read a single record or reach hidden action buttons.** Choose Pattern A by default; use Pattern B ONLY for true multi-column numerical comparison spreadsheets:

#### Pattern A — Table-to-List / Stacked Card Transformation (DEFAULT for 90% of tables: posts, orders, users, invoices, tasks)
Transform each `<tr>` into a clean, self-contained vertical **M3 List Item** or **Card** (or **Expressive Segmented List** item) with **ZERO horizontal scroll**:
1. **Top Row (Always Visible):** Leading visual (`40px` avatar/thumbnail, optional) + Primary title (`Title Small` / `Body Large`, wraps cleanly up to 2 lines — never clipped sideways) + **Trailing primary/overflow action (`48x48px` hit target, e.g., `more_vert` Menu or `chevron_right`) pinned top-end so actions are ALWAYS visible without scrolling.**
2. **Supporting Metadata & Metrics Grid:** Subtitle (`Body Small`, `on-surface-variant`, e.g., author · date · status chip) + compact wrapped metric grid (`display: grid; grid-template-columns: repeat(auto-fit, minmax(84px, 1fr)); gap: 8px;`) showing explicit label/icon + `tabular-nums` value for every key column.
3. **Explicit Multi-Action Footer (when row has >= 2 actions):** Place a clean action row at the bottom of the card (`display: flex; justify-content: flex-end; gap: 8px;`) with visible Tonal/Outlined/Text buttons (`48px` touch target) or 1 primary button + `more_vert` overflow Menu / Bottom Sheet.
4. **Mobile Sort & Filter Controls (NO Horizontally Scrolling `<thead>`!):** Hide desktop `<thead>` completely on Compact (`< 600px`) and render a clean **Sort Select / Filter Chips** bar above the list/cards (never make users swipe a narrow `<thead>` horizontally to find sort buttons!).

#### Pattern B — Constrained Horizontal Scroll (STRICT EXCEPTION: financial P&L matrices, multi-period comparison grids)
Use horizontal table scroll on mobile **ONLY** when cross-row side-by-side column comparison is the primary task, AND enforce ALL 4 safeguards:
1. **Sticky Leading Identifier Column:** `position: sticky; inset-inline-start: 0; background: var(--md-sys-color-surface-container-lowest); z-index: 2;` so users never lose track of which row they are reading.
2. **Sticky Trailing Action Column (Mandatory if row has actions):** `position: sticky; inset-inline-end: 0; background: var(--md-sys-color-surface-container-lowest); z-index: 2;` so action buttons NEVER disappear off-screen!
3. **Clear Scroll Affordance:** Show a subtle trailing edge gradient/border cue signaling swipeable columns.
4. **Scoped Scroll Container:** Confine `overflow-x: auto` strictly to the table wrapper — never cause document-level horizontal overflow.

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
