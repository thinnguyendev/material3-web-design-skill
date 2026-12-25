# Material 3 37-Component QC Audit Checklist

Verify every component present on the screen against its exact `m3.material.io` pass/fail criteria. Flag deviations as **P1 Major** (or **P0 Blocker** if accessibility/usability breaks).

---

## Group A: Actions & Navigation (1–14)

1. **App bars (Top / Search — `m3.material.io/components/app-bars`):**
   - [ ] Single clean sticky App Bar (`64px` Small/Center, `112px -> 64px` Medium Flexible, `152px -> 64px` Large Flexible, or `64px` Search App Bar) — **NO double stacked mobile headers** or bloated `> 176px` control bars on Compact (`<600px`)
   - [ ] Leading slot: 0–1 control (`48x48px`); Title slot uses `flex: 1; min-width: 0` (never pushes trailing icons off-screen); Trailing slot: **max 1–2 icons on Compact** (up to 3 on wider screens; overflow extras into `more_vert` Menu; primary create CTA in FAB)
   - [ ] Resting `surface` (Level 0, no resting drop shadow) -> scrolled `surface-container` (Level 2) via `--md-sys-motion-effects-default`; safe-area top inset respected
   - [ ] **Deprecation check:** No legacy Baseline Bottom App Bar (use **Toolbars**) or legacy fixed Baseline Medium/Large App Bars (use **Medium/Large Flexible**)
2. **Buttons (Common):**
   - [ ] Sentence-case `Label Large` (ZERO ALL CAPS — P1 if uppercase!)
   - [ ] Exact size & shape geometry: Default Small `40px` height (`16px` pad, `20px` icon, `8px` gap), **`full` pill** OR **M3 Square (`12px` XS/S, `16px` M, `28px` L/XL)** — **P1 if legacy M2 `4px` boxy button!**
   - [ ] Expressive press (`full -> 8px/12px/16px`) & toggle (`Round <-> Square`) shape morph uses `--md-sys-motion-spatial-fast` (and disables morph under `prefers-reduced-motion`)
   - [ ] Max **1 Filled button** per visual region; secondary actions use Tonal, Outlined (`1px outline`), or Text
   - [ ] `48px` vertical touch hit target preserved on XS (`32px`) & Small (`40px`) buttons
3. **Button groups:**
   - [ ] Consistent size/style across group; `8px` gap (Standard) or `2px` gap with outer pill + inner `4px/8px` corners (Connected)
   - [ ] Arrow-key keyboard traversal supported
4. **FAB:**
   - [ ] Max 1 FAB per screen; standard `56x56px` (`16px` radius) / Medium `80x80px` (`20px`) / Large `96x96px` (`28px`); Level 3 rest -> Level 4 hover
5. **Extended FAB:**
   - [ ] `56px` height (`16px` radius), `24px` icon + `12px` gap + 1–2 word label; collapses smoothly on scroll if configured
6. **FAB Menu (M3 Expressive):**
   - [ ] Holds **2–6** labeled pill items (`56px` height); main FAB morphs into circular Close button while open
   - [ ] **Deprecation check:** No legacy stacked mini-FAB "speed dials"; never attached to Extended FAB
7. **Icon buttons:**
   - [ ] `48x48px` minimum hit target; `24px` default icon (`20px` XS); explicit `aria-label` (P0 if missing!)
   - [ ] Toggleable icon button animates `FILL 0 -> 1` and sets `aria-pressed`
8. **Segmented buttons:**
   - [ ] 2–5 short 1-word labels (never wrapped), `40px` height, `full` outer radius, `1px outline`, leading checkmark on selected (`secondary-container`)
   - [ ] In M3 Expressive apps, recommend migrating to **Connected Button Group**
9. **Split button:**
   - [ ] Leading action + `2px` gap + trailing chevron trigger (`aria-expanded`); chevron rotates `180deg` on open
10. **Navigation bar (Compact `<600px` — `m3.material.io/components/navigation-bar`):**
    - [ ] `64px` (Flexible Expressive) to `80px` (Baseline) min-height, `surface-container` (Level 2), `padding-block-end: env(safe-area-inset-bottom)`, strictly **3–5** destinations only (`<3` Tabs; `>5` Modal Drawer)
    - [ ] Active indicator pill `56x32px` (Flexible) / `64x32px` (Baseline) `full` (`secondary-container`), `FILL: 1` active icon, concise 1-word `Label Medium` (no truncation up to 200% text scaling), `aria-current="page"`
    - [ ] `<main>` reserves bottom clearance `>= navbar height + 8px` and FAB/Snackbar sit `16px` ABOVE navbar (zero occlusion!). When both appear on mobile, **Snackbar stays full-width right above navbar and FAB lifts upward** (never push Snackbar mid-screen!)
11. **Navigation rail (Medium/Expanded+):**
    - [ ] Collapsed `80–96px` wide (`56x32px` active pill, `12px` item gap) or Expanded `220–360px` (`56px` horizontal pill rows)
12. **Navigation drawer:**
    - [ ] `240–360px` max width, `surface-container-low`, `56px` pill items (`12px` outer margin, `16px` inner pad), Modal uses `16px` end corners + scrim
    - [ ] Drawer footer uses stable `flex-direction: column; align-items: stretch` (or fixed `48x48px` icon button in a `nowrap` row) so toggling Light/Dark theme NEVER wraps rows, shifts the button's `x/y` coordinates, or destroys/reloads `<main>` filter controls (**P1** if `[THEME-BTN-WRAP]`, `[THEME-BTN-SHIFT]`, or `[THEME-RELOAD-DOM]`!)
13. **Tabs:**
    - [ ] Primary (`48px` or `64px` stacked icon+label, **`3px`** rounded label-width active bar) vs. Secondary (`48px`, **`2px`** full-width bar)
    - [ ] `1px solid outline-variant` bottom hairline; full `tablist`/`tab`/`tabpanel` ARIA + arrow keys
14. **Toolbars (Docked & Floating):**
    - [ ] `64px` height, `16px` edge padding (Docked) or `full` pill floating `16px` off edge at Level 3 (Floating); Standard (`surface-container`) or Vibrant (`primary-container`); FAB sits adjacent (`8px` gap), never inside pill

---

## Group B: Inputs, Selection & Pickers (15–24)

15. **Checkbox:**
    - [ ] `18x18px` box, `2px` radius, `2px` border unselected (`on-surface-variant`), `40px` state layer, `48x48px` target; supports `indeterminate` & `error`
16. **Chips (Assist, Filter, Input, Suggestion):**
    - [ ] `32px` height (`48px` touch target), `8px` radius, `8px` sibling gap; selected Filter Chip uses `secondary-container` with checkmark and **no border**
17. **Date pickers:**
    - [ ] `360px` width, `28px` modal / `16px` docked radius, `surface-container-high`, `40px` day cells (`48px` hit targets), keyboard arrow + `PageUp/Down` + text input toggle
18. **Radio button:**
    - [ ] `20x20px` outer ring (`2px` stroke), `10x10px` inner dot, `40px` state layer, `48x48px` target; <= 5 vertical options inside `radiogroup`
19. **Scroll fields:**
    - [ ] `120–144px` cropped wheel viewport showing adjacent values, `>= 16px` corner radius, supports BOTH wheel/drag AND direct keyboard text input (`Enter`/`Space`), `role="spinbutton"`
20. **Search (Bar & View):**
    - [ ] `56px` height pill (`surface-container-high`), `16px` inline padding; Contained (`28px` radius) or Divided view; Full-screen on Compact, Docked on Medium+
21. **Sliders:**
    - [ ] `4px` vertical pill handle with `6px` gap from active (`primary`) & inactive (`secondary-container`) tracks, end stop dot, floating `inverse-surface` value pill, `48x48px` handle target, `role="slider"`
22. **Switch:**
    - [ ] Exact `52x32px` track, `2px` outline unselected; handle `16px` off / `24px` on / `28px` pressed (`24px` with `16px` icon); `40px` state layer; `48px` target; `role="switch"`
23. **Text fields, Select Dropdowns & Form Inputs:**
    - [ ] `>= 56px` height (`48px` desktop `-1`), `4px` corners (`4px 4px 0 0` Filled), `1px outline` rest -> `2px primary` focus -> `2px error` error; **ONE variant (Filled OR Outlined) per form — never mixed!**
    - [ ] Persistent `<label>` (`for`/`aria-labelledby` — **P0 if placeholder-only input!**); floating label **NEVER truncated or wrapped**; error state uses `2px error` border + trailing `error` icon + actionable fix message + `aria-invalid="true"` + `aria-describedby`
    - [ ] Exposed Dropdown Select (`arrow_drop_down` rotating `180deg`) opens anchored Menu without locking root scroll, and stays mounted intact (zero reload/reset!) when switching Light/Dark theme
24. **Time pickers:**
    - [ ] `28px` dialog radius, `96x80px` hour/minute display cells (`tabular-nums`), `256px` dial + keyboard input toggle

---

## Group C: Containment, Overlays, Feedback & Tables (25–37+)

25. **Badges:**
    - [ ] Small `6x6px` dot or Large `16px` pill (max 4 chars / `999+`), `error` / `on-error`; count included in parent `aria-label`
26. **Bottom sheets:**
    - [ ] Used on Compact (`<600px`) only; `28px 28px 0 0` top corners, `32x4px` centered drag handle, `surface-container-low`, Level 1, `max-width: 640px`
27. **Cards:**
    - [ ] `12px` radius (`16–20px` Expressive featured), `16px` padding, ONE clean variant per feed (Elevated L1 / Filled `surface-container-highest` / Outlined `1px outline-variant`); **P1 if shadow + border + gradient combined**
28. **Carousel:**
    - [ ] `28px` item radius, `8px` gap; Desktop (`>=840px`) MUST include hover Prev/Next arrows, "Show all" control, and `Shift+Wheel` / keyboard arrow support
29. **Dialogs / Popups & Alert Boxes:**
    - [ ] Basic: `280–560px` width, `28px` radius, `24px` padding, **3-cue visual separation** (true `32%` Light / `48%` Dark scrim with solid `--md-sys-color-scrim: #000000` — **P1 if `rgba(...)` causes 10% double-alpha washout!** + Level 3 `--md-sys-elevation-3` shadow + crisp `1px outline-variant` hairline + clear Light/Dark surface contrast `surface-container-lowest`/`surface-container-high`), `Headline Small` (`24px`) title, trailing `Text` actions (`8px` gap), destructive actions clearly styled (`error` + specific verb, never `"Yes"`/`"OK"`), `aria-labelledby`, focus trap + restore on close (P0 if no focus trap/Escape!)
    - [ ] Full-screen Dialog used for complex forms on Compact (`<600px`)
    - [ ] Opening/closing dialog causes **ZERO horizontal layout shift** (`html { scrollbar-gutter: stable; }`) and scrollable dialog body uses `overscroll-behavior: contain`
30. **Divider:**
    - [ ] `1px solid outline-variant` ONLY (P2 if harsh `outline` used)
31. **Lists:**
    - [ ] Baseline (`56/72/88px` height, `16px` inline pad) OR M3 Expressive Segmented (`16px` outer / `4px` inner corners, `2px` item gaps, no dividers)
32. **Loading indicator:**
    - [ ] `48x48px` shape-morphing loader (Default or Contained) used for 200ms–5s waits in Expressive mode; respects `prefers-reduced-motion`
33. **Menus:**
    - [ ] `112–280px` width, **crisp un-scrimmed separation** (Level 2 `--md-sys-elevation-2` shadow + `1px solid outline-variant` hairline + distinct Light `surface-container-lowest`/`surface-container` or Dark `surface-container-high` fill — **P1 if flatly blending with zero shadow & border!**), `48px` touch / `32–36px` desktop row height, `role="menu"` + arrow keys + `Escape`
    - [ ] Opening an anchored Menu/Dropdown MUST **NOT** hide the page scrollbar or shift background layout; scrollable menus use `overscroll-behavior: contain` and M3 thin scrollbar styling
34. **Progress indicators:**
    - [ ] `4px` (or `8px` Expressive) track, `4px` gap between active `primary` & inactive `secondary-container`, stop dot; Wavy track flattens on pause/100%; `role="progressbar"` + `aria-valuenow`
35. **Side sheets:**
    - [ ] Medium+ (`>=600px`), `256–400px` width, `24px` padding; Modal uses `16px` inline-start corners + scrim; Standard uses `1px outline-variant` edge
36. **Snackbar (M3 Toast) & Inline Alert Boxes:**
    - [ ] **Snackbar:** `48px` (1-line) / `68px` (2-line), `4px` radius, `inverse-surface` / `inverse-on-surface` / `inverse-primary`, **strictly 1 on screen (NEVER stacked — P1!)**, non-actionable auto-dismisses `4–10s` (paused on hover/focus) AND **dismisses on top-level Navigation Bar tab switch**, **actionable snackbars (`Undo`/`Retry`) do NOT auto-dismiss**, `role="status"`, full-width (`inset-inline: 16px`) anchored invariantly `16px` above mobile navbar while **FAB shifts UP `12px` above Snackbar** (**P1 if Snackbar is shoved up to `168px` mid-screen or overlaps FAB!**)
    - [ ] **Inline Alert Box / Banner:** Uses paired tonal containers (`error-container`/`on-error-container`, `secondary-container`, harmonized warning/success) + leading `24px` icon + front-loaded copy + `role="alert"`/`role="status"` (never color-only!)
37. **Tooltips:**
    - [ ] Plain (`24px`, `4px` radius, `inverse-surface`, no links/buttons) vs. Rich (`12px` radius, Light `surface-container-lowest` / Dark `surface-container-high`, Level 2 + `1px outline-variant` hairline, `max-width: 312px`); `role="tooltip"` + `aria-describedby` + `Escape`
38. **Web Data Tables (Adaptive Desktop Table -> Mobile Lists/Cards):**
    - [ ] **Desktop (`>= 840px`):** `12px` outer container (`1px outline-variant`), sentence-case headers (`surface-container-low`), horizontal row dividers only, `tabular-nums` end-aligned numbers, `+8%` row hover state layer, trailing row actions visible
    - [ ] **Mobile (`< 600px`):** **ZERO horizontal scroll** for record tables (posts, orders, users) — rows transform into stacked M3 List Items/Cards with **action buttons ALWAYS visible** (top-end `48x48px` trigger or bottom action row) and a dedicated Sort Select/Chip bar replacing `<thead>` (**P0 if row action buttons are clipped off-screen!**; **P1** if users must swipe sideways to read a row or sort headers). If a financial comparison matrix truly requires horizontal scroll, BOTH leading identifier AND trailing action columns MUST be `position: sticky`.
39. **M3 Data Visualization & Charts (Google Charts / MUI3 / SVG Web Components):**
    - [ ] Wrapped in clean M3 Card (`12px` radius, `16–24px` padding, `Title Medium` + `Body Small` subtitle + optional `tabular-nums` Hero KPI with trend pill vertically **centered** via `align-items: center`, `8px` gap — NEVER sinking below baseline!)
    - [ ] Chart custom elements use `display: flex/block; width: 100%` so radial Gauges/Donuts center symmetrically inside cards (never drifting left), with `>= 12px` clearance between Gauge inner caption text and arc stroke
    - [ ] Uses M3 semantic series palette (`primary`, `tertiary`, `secondary`, `info`, `success`, `warning`), horizontal `outline-variant` gridlines only (no noisy vertical box grid), rounded top bar caps (`6–8px`), zero baseline on bar/column charts, max 5 slices on Donut charts
    - [ ] Interactive hover M3 Rich Tooltip (`surface-container-high`, `12px` radius, Level 2, `tabular-nums`), responsive legend wrap on `<600px`, `role="img"` + takeaway `aria-label`, and `prefers-reduced-motion` respected
