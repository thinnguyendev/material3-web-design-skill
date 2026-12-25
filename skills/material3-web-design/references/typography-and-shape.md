# Material 3 Typography & Shape Reference

Covers `m3.material.io/styles/typography` (overview, fonts, type-scale-tokens, applying-type, editorial-treatments) and `m3.material.io/styles/shape` (overview-principles, corner-radius-scale, shape-morph).

---

## 1. Complete Typography Scale (15 Baseline + 15 Emphasized)

M3 defines **30 semantic type styles**: 15 **Baseline** styles for standard reading/UI chrome, plus 15 **Emphasized** styles (introduced with M3 Expressive) featuring heavier weights for headings, active/selected states, key metrics, and focal moments.

| Role | Size | Line Height | Weight (Baseline) | Weight (Emphasized) | Tracking | Typeface Token | Canonical Usage |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| **Display Large** | `57px` | `64px` | `400` | `500` | `-0.25px` | `--md-ref-typeface-brand` | Hero headlines, editorial numbers, landing showcase |
| **Display Medium** | `45px` | `52px` | `400` | `500` | `0px` | `--md-ref-typeface-brand` | Major section display titles, hero KPIs |
| **Display Small** | `36px` | `44px` | `400` | `500` | `0px` | `--md-ref-typeface-brand` | Feature display headers, onboarding headlines |
| **Headline Large** | `32px` | `40px` | `400` | `500` | `0px` | `--md-ref-typeface-brand` | Desktop page titles, primary view headers |
| **Headline Medium** | `28px` | `36px` | `400` | `500` | `0px` | `--md-ref-typeface-brand` | Section titles, large modal/sheet headers |
| **Headline Small** | `24px` | `32px` | `400` | `500` | `0px` | `--md-ref-typeface-brand` | Dialog titles, compact page titles, empty states |
| **Title Large** | `22px` | `28px` | `400` | `500` | `0px` | `--md-ref-typeface-plain` | Top app bar title, major panel title |
| **Title Medium** | `16px` | `24px` | `500` | `600` | `+0.15px` | `--md-ref-typeface-plain` | Card titles, pane headers, list group headers |
| **Title Small** | `14px` | `20px` | `500` | `600` | `+0.1px` | `--md-ref-typeface-plain` | Subheaders, dense section headings, rich tooltip titles |
| **Body Large** | `16px` | `24px` | `400` | `500` | `+0.5px` | `--md-ref-typeface-plain` | Primary prose, article body, search input, list primary text |
| **Body Medium** | `14px` | `20px` | `400` | `500` | `+0.25px` | `--md-ref-typeface-plain` | Default UI body copy, card descriptions, table cells, snackbars |
| **Body Small** | `12px` | `16px` | `400` | `500` | `+0.4px` | `--md-ref-typeface-plain` | Captions, helper/supporting text, timestamps, metadata |
| **Label Large** | `14px` | `20px` | `500` | `600` | `+0.1px` | `--md-ref-typeface-plain` | Buttons, tabs, chips, nav drawer labels, menu items |
| **Label Medium** | `12px` | `16px` | `500` | `600` | `+0.5px` | `--md-ref-typeface-plain` | Navigation bar/rail labels, table column headers, tags |
| **Label Small** | `11px` | `16px` | `500` | `600` | `+0.5px` | `--md-ref-typeface-plain` | Large badges (`99+`), keyboard shortcut hints, overlines |

---

## 2. Fonts, Variable Axes & Editorial Treatments

### 2.1 Typeface Pairing & Language Support
- **`--md-ref-typeface-brand`:** Used for `Display` and `Headline` roles to convey brand personality (e.g., `Roboto Flex`, `Plus Jakarta Sans`, `Instrument Sans`, `Roboto Serif` for editorial).
- **`--md-ref-typeface-plain`:** Used for `Title`, `Body`, and `Label` roles to maximize legibility at small sizes (e.g., `Roboto Flex`, `Inter`, `Be Vietnam Pro` for crisp Vietnamese diacritics, `Noto Sans` for multilingual).
- **Numeric alignment:** Always apply `font-variant-numeric: tabular-nums;` on KPI counters, prices, timestamps, timers, and data table numeric columns so digits never jitter.
- **Line length:** Constrain reading prose to `40ch - 60ch` (hard max `65ch`).

### 2.2 Variable Font Axes (`font-variation-settings`)
When using variable fonts like `Roboto Flex`, M3 leverages 4 key axes:
- **Weight (`wght` 100-1000):** Overall stroke thickness; powers smooth transitions between Baseline and Emphasized states.
- **Grade (`GRAD` -200 to +150):** Adjusts perceived weight **without changing glyph width or causing line-wrap reflow** — ideal for hover/selected tab labels or dark-mode halation reduction.
- **Width (`wdth` 25-151):** Condenses or expands horizontal proportions for expressive hero titles or tight narrow cards.
- **Optical Size (`opsz` 8-144):** Automatically refines stroke contrast and counters at Display sizes vs. tiny Label sizes (`font-optical-sizing: auto;`).

### 2.3 Editorial Treatments (M3 Expressive)
Editorial treatments break free from standard utilitarian UI type to create standalone **hero moments**:
- **When to use:** Celebrating user milestones/memories, amplifying user voice (quotes, highlights), onboarding splash moments, hero marketing banners.
- **How to execute:** Combine exaggerated Display sizes (`45px-96px`), tight leading (`1.05-1.15`), high contrast variable axes (`wdth` + `wght`), and generous negative space.
- **Where NOT to use:** Never apply editorial treatments to dense dashboards, form labels, navigation chrome, or recurring list rows.

### 2.4 Text Resizing & Truncation (Accessibility)
- **Resizing up to 200%:** Use `rem` or flexible container heights (`min-height` instead of fixed `height`) so text scaled to 200% wraps cleanly without clipping or overlapping sibling controls.
- **Truncation rules:**
  - Prefer wrapping (`2-3` lines) or dynamic container growth over truncation.
  - Truncating with `text-overflow: ellipsis` is **only acceptable** if the full text is reachable (via tooltip, detail view, or expandable row).
  - **Never truncate or wrap text field labels or primary action buttons.**

---

## 3. Shape System (10-Step Corner Scale & Optical Roundness)

### 3.1 The 10-Step Corner Radius Scale

| Token | Value | Primary Component Assignments |
| :--- | :---: | :--- |
| `--md-sys-shape-corner-none` | `0px` | Full-width dividers, full-screen dialogs, docked full-bleed banners |
| `--md-sys-shape-corner-extra-small` | `4px` | Text fields (all corners on Outlined; top corners on Filled), plain tooltips, menus, snackbars, inner touching corners of Expressive segmented lists |
| `--md-sys-shape-corner-small` | `8px` | Chips, rich tooltips (compact), pressed state morph for small pill buttons, small square icon buttons |
| `--md-sys-shape-corner-medium` | `12px` | Cards (Elevated/Filled/Outlined), small FABs, rich tooltips, small square buttons, active pressed medium buttons |
| `--md-sys-shape-corner-large` | `16px` | Standard FAB (`56px`), Extended FAB, navigation drawer, search view (docked), scroll fields (minimum radius), outer corners of Expressive segmented lists, medium square buttons |
| `--md-sys-shape-corner-large-increased` | `20px` | Medium FAB (`80px`), Expressive media tiles & medium containers |
| `--md-sys-shape-corner-extra-large` | `28px` | Modal dialogs, bottom sheets (top corners), large FAB (`96px`), carousels, date/time picker dialogs, large/XL square buttons |
| `--md-sys-shape-corner-extra-large-increased` | `32px` | Expressive hero panels, large featured cards |
| `--md-sys-shape-corner-extra-extra-large` | `48px` | Expressive showcase frames, full-bleed feature heroes |
| `--md-sys-shape-corner-full` | `9999px` | Pill common buttons, icon buttons, switches, sliders, search bar, avatars, badges, active nav pills, floating toolbars |

### 3.2 Asymmetric Corner Overrides
Apply corner tokens selectively per side when containers dock to an edge or group tightly:
- **Top-only (`*-top`):** Filled text fields (`4px 4px 0 0`), Modal bottom sheets (`28px 28px 0 0`).
- **Start/End-only (`*-start`, `*-end`):** Modal navigation drawer (`0 16px 16px 0` in LTR — use CSS logical properties `border-start-end-radius` / `border-end-end-radius` for RTL!), Modal side sheet (`16px 0 0 16px` in LTR).
- **Segmented Groups (Connected Button Group / Expressive Segmented List):** Large outer radius (`16px` or `full`) on the first/last item's outer edge + small inner radius (`4px` or `8px`) on adjacent touching edges.

### 3.3 Optical Nested Roundness Formula
Never apply the same corner radius to both an outer container and its padded inner child (creates uneven "pinched" corners):

```text
inner_radius = max(0, outer_radius - padding)
```

| Outer Container | Outer Radius | Padding | Exact Math | Nearest M3 Inner Token |
| :--- | :---: | :---: | :---: | :--- |
| Dialog / Sheet | `28px` | `16px` | `28 - 16 = 12px` | `--md-sys-shape-corner-medium` (`12px`) |
| Card | `12px` | `8px` | `12 - 8 = 4px` | `--md-sys-shape-corner-extra-small` (`4px`) |
| Hero Frame | `32px` | `16px` | `32 - 16 = 16px` | `--md-sys-shape-corner-large` (`16px`) |
| Expressive Card | `20px` | `12px` | `20 - 12 = 8px` | `--md-sys-shape-corner-small` (`8px`) |

---

## 4. M3 Expressive Shape Library (35 Predefined Shapes) & Morphing

### 4.1 The 35 Predefined Shapes
M3 Expressive expands beyond rounded rectangles with **35 organic and geometric shapes** designed for avatars, media crops, loading indicators, badges, and decorative hero containers:
- **Basic & Soft Geometrics (10):** Circle, Square, Slanted, Arch, Semicircle, Oval, Pill, Triangle, Arrow, Fan.
- **Polygons & Facets (5):** Diamond, Clamshell, Pentagon, Gem, Bun.
- **Cookies & Scallops (5):** 4-sided Cookie, 6-sided Cookie, 7-sided Cookie, 9-sided Cookie, 12-sided Cookie.
- **Floral & Organic (8):** 4-leaf Clover, 8-leaf Clover, Flower, Sunny, Very Sunny, Puffy, Puffy Diamond, Heart.
- **Bursts & Dynamic (5):** Burst, Soft Burst, Boom, Soft Boom, Ghost-ish.
- **Pixel / Playful (2):** Pixel Circle, Pixel Triangle.

**Web implementation guidance:** Render Expressive shapes using inline SVG `<clipPath>` / `<path>` masks or CSS `clip-path: path(...)` / `mask-image`. Keep them restrained to 1-2 focal moments per screen (avatars, loading indicator, featured media) — never put complex polygon masks on text-heavy cards or inputs.

### 4.2 Shape Morphing Rules
Shape morphing communicates tactile state change using `--md-sys-motion-spatial-fast`:
- **Press morph:** Round pill buttons (`full`) subtly square off on `:active` (e.g., `full -> 8px` for XS/S, `full -> 12px` for M, `full -> 16px` for L/XL).
- **Toggle / Selection morph:** Unselected round toggle button (`full`) morphs to rounded square (`12px` or `16px`) when selected — OR unselected square morphs to round (`full`) when selected.
- **Loading Indicator morph:** Loops seamlessly across 4-7 library shapes (e.g., Soft Burst -> 9-sided Cookie -> Pentagon -> Pill -> Very Sunny -> Circle) inside a `48x48px` container.
- **Respect reduced motion:** Under `@media (prefers-reduced-motion: reduce)`, swap instant state color/border changes without animated morphing.
