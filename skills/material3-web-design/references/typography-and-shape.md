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

### 2.4 Applying Type: Title Hierarchy Map, Baseline/Emphasized Pairing & Script Line-Height (`styles/typography/applying-type`)

#### Complete M3 Title & Heading Hierarchy Map
Keep HTML heading tags sequential (`<h1> -> <h2> -> <h3> -> <h4>`, **never skip levels** for visual sizing) and pair each UI region with its exact M3 typography token:

| UI Surface / Slot | M3 Typography Token | Recommended HTML Tag | Subtitle / Supporting Pairing | Spacing Below |
| :--- | :--- | :---: | :--- | :---: |
| **Landing / Editorial Hero** | `Display Large / Medium / Small` (`57 / 45 / 36px`) | `<h1>` | `Body Large` (`16px`, `on-surface-variant`, `8–12px` below) | `24px–32px` |
| **Desktop Page Title** | `Headline Large / Medium` (`32 / 28px`) | `<h1>` | `Body Medium` (`14px`, `on-surface-variant`, `4px` below) | `16px–24px` |
| **Top App Bar Title** | `Title Large` (`22px` Small) / `Headline Medium` (`28px` Med Flex) / `Display Small` (`36px` Large Flex) | `<h1>` (or `<span>` if page has own `<h1>`) | `Label Medium` (`12px`, Small) or `Body Medium` (Flexible) | `0px` (in bar) |
| **Major Section Heading** | `Headline Small` (`24px`) or `Title Large` (`22px`) | `<h2>` | `Body Medium` (`14px`, `on-surface-variant`, `4px` below) | `16px` |
| **Card / Pane / Widget Title** | `Title Medium` (`16px/24px`) | `<h2>` / `<h3>` | `Body Small` (`12px`, `on-surface-variant`, `4px` below) | `12px–16px` |
| **Basic Dialog / Alert Title** | `Headline Small` (`24px/32px`) | `<h2>` (`aria-labelledby`) | `Body Medium` (`14px`, `on-surface-variant`, `16px` below) | `16px` |
| **Full-Screen Dialog / Side Sheet Title** | `Title Large` (`22px/28px`) | `<h2>` | Optional `Body Small` | `16px` |
| **Subsection / List Group / Alert Box / Rich Tooltip Title** | `Title Small` (`14px/20px`) | `<h3>` / `<h4>` | `Body Medium` / `Body Small` (`4px` below) | `8px–12px` |
| **Overline / Eyebrow / Field Label** | `Label Medium` / `Label Small` (`12px / 11px`) | `<span>` / `<label>` | Sentence case (never ALL CAPS!) | `4px` |

- **Title Writing Rules:** Always **sentence case** (no ALL CAPS, no Title Case), front-load the primary topic in the first 2–4 words, omit trailing periods, and keep titles concise (`1–2` lines).
- **Disciplined Baseline + Emphasized Pairing:** Keep body copy, metadata, inactive navigation, and table cells in **Baseline** styles; apply **Emphasized** styles selectively to page/section headlines, primary KPIs, and active/selected navigation or tab labels so hierarchy remains crisp (never bold everything).
- **Language Script Height Support (Vietnamese, CJK, Thai, Arabic):** M3 adapts line heights across tall-script languages (`small`, `medium`, `large`, `extra-large` script height tiers). For **Vietnamese** stacked diacritics (`ệ`, `ổ`, `ữ`) and CJK/Thai/Arabic scripts, choose typefaces with generous diacritic clearance (e.g., `Be Vietnam Pro`, `Roboto Flex`, `Noto Sans`) and allow slightly taller line-heights (`1.5–1.65` on prose) with flexible `min-height` containers so stacked marks never collide or clip.
- **Resizing up to 200%:** Use `rem` or flexible container heights (`min-height` instead of fixed `height`) so text scaled to 200% wraps cleanly without clipping or overlapping sibling controls.
- **Truncation rules:**
  - Prefer wrapping (`2–3` lines) or dynamic container growth over truncation.
  - Truncating with `text-overflow: ellipsis` is **only acceptable** if the full text is reachable (via tooltip, detail view, or expandable row).
  - **Never truncate or wrap text field labels or primary action buttons.**

---

## 3. Shape System (`m3.material.io/styles/shape/overview-principles`, `corner-radius-scale`, `shape-morph`)

### 3.1 The 4 Official M3 Shape Principles
1. **Embrace Tension & Hierarchy (Shape Contrast):** Never flatten an entire screen into identical `8px` or `12px` rectangles (nor turn every card into a giant pill). Establish visual priority through deliberate contrast: pair **pill/round interactive actions** (Buttons, FABs, Switches, Search bar, active Nav pills) against **structured geometric containers** (Cards `12px`, Outlined Text Fields `4px`, Dialogs `28px`), or contrast a Square Button (`12px`/`16px`) beside a Round Pill Button (`full`) to spotlight the primary action.
2. **Shape Morphing Connects Function with Feeling:** Interactive controls (Buttons, Icon Buttons, Split Buttons, Connected Button Groups, Segmented Lists, Loading Indicators) dynamically morph corner radius on press (`:active`) or selection (`aria-pressed="true"` / `aria-selected="true"`) using `--md-sys-motion-spatial-fast` so state changes feel tactile and unmistakable.
3. **Versatility over Semantics:** Shape expresses hierarchy, grouping, and brand mood — NOT standalone status semantics. Never use shape alone to signal Error/Success/Warning without paired color, icon, and text.
4. **Harmony Across Shape, Type & Icons:** Align container roundness with typeface and Material Symbols style (`Rounded` icons + soft variable sans pair naturally with generous pill/expressive corners; `Sharp` icons + structured sans pair with crisper `4px–12px` corners).

### 3.2 The 10-Step Corner Radius Scale & Full Component Assignment Map

| Token | Value | Canonical Component Assignments |
| :--- | :---: | :--- |
| `--md-sys-shape-corner-none` | `0px` | Full-width dividers, full-screen dialogs, docked full-bleed banners, standard docked side sheets |
| `--md-sys-shape-corner-extra-small` | `4px` | Outlined text fields (all corners), Filled text fields (top corners only), plain tooltips, baseline menus, snackbars, inner touching corners of Split buttons (XS–M) & Expressive Segmented Lists |
| `--md-sys-shape-corner-small` | `8px` | Chips (Assist/Filter/Input/Suggestion), pressed morph for XS/Small pill buttons, connected group inner corners (Small/Medium), time picker hour/min cells, compact rich tooltips |
| `--md-sys-shape-corner-medium` | `12px` | Cards (Elevated/Filled/Outlined), Data Table outer container, Small FAB (`40px`), rich tooltips, **Square buttons (XS & Small)**, pressed morph for Medium buttons |
| `--md-sys-shape-corner-large` | `16px` | Standard FAB (`56px`), Extended FAB (`56px`), Navigation Drawer (end corners on Modal), Modal Side Sheet (start corners), Docked Date Picker, Scroll Fields (minimum radius), Expressive rounded menus, **Square buttons (Medium)**, outer corners of Expressive Segmented Lists, pressed morph for Large/XL buttons |
| `--md-sys-shape-corner-large-increased` | `20px` | Medium FAB (`80px`), Expressive featured cards & media tiles, connected group inner corners (XL) |
| `--md-sys-shape-corner-extra-large` | `28px` | Modal Dialogs, Modal Bottom Sheets (top corners only), Large FAB (`96px`), Carousels, Modal Date/Time Pickers, Contained Search View, **Square buttons (Large & XL)** |
| `--md-sys-shape-corner-extra-large-increased` | `32px` | Expressive hero panels, oversized showcase cards |
| `--md-sys-shape-corner-extra-extra-large` | `48px` | Expressive full-bleed editorial showcase frames |
| `--md-sys-shape-corner-full` | `9999px` | **Round Common Buttons (XS–XL)**, Icon Buttons, Segmented Buttons (outer), Connected Button Groups (outer), Split Buttons (outer), Switches, Sliders, Search Bar, Avatars, Badges, Active Nav Bar/Rail/Drawer pills, Floating Toolbars, FAB Menu items & active Close button |

### 3.3 Button & Interactive Control Shape-Morph Matrix (Exact Values)

Always use **pill (`full`)** or **M3 Square (`12px`/`16px`/`28px`)** on buttons — **NEVER legacy M2 `4px` boxy buttons**.

| Component / Size | Default Round | Default Square | Pressed (`:active`) Morph | Selected Toggle Morph | Connected / Inner Edge Corner |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Button XS (`32px`)** | `full` | `12px` (`medium`) | `8px` (`small`) | Round <-> Square (`12px`) | `4px` (`extra-small`) |
| **Button Small (`40px` Default)** | `full` | `12px` (`medium`) | `8px` (`small`) | Round <-> Square (`12px`) | `8px` (`small`) |
| **Button Medium (`56px`)** | `full` | `16px` (`large`) | `12px` (`medium`) | Round <-> Square (`16px`) | `8px` (`small`) |
| **Button Large (`96px`)** | `full` | `28px` (`extra-large`) | `16px` (`large`) | Round <-> Square (`28px`) | `16px` (`large`) |
| **Button XL (`136px`)** | `full` | `28px` (`extra-large`) | `16px` (`large`) | Round <-> Square (`28px`) | `20px` (`large-increased`) |
| **Icon Button (XS–XL)** | `full` (circle/oval) | `12px` / `16px` / `28px` | `8px` / `12px` / `16px` | Round <-> Square + `FILL: 0->1` | `4px` / `8px` / `16px` |
| **Split Button** | Outer `full` | Outer `12px` / `16px` | Trailing morphs `full` + rotates `180deg` | — | `4px` (XS–M) / `8px` (L–XL) facing inner edges (`2px` gap) |
| **Expressive Segmented List** | Outer `16px` | — | — | Active item morphs to `full` or `16px` all corners | `4px` touching inner edges (`2px` gap) |
| **FAB -> FAB Menu Open** | `16px/20px/28px` | — | Subtle press tighten | Main FAB morphs to `full` circular Close button | — |

### 3.4 Asymmetric Corner Overrides (RTL-Safe Logical Properties)
Apply corner tokens selectively per edge when containers dock to a screen edge or couple tightly inside a group — always use **CSS logical corner properties** (`border-start-start-radius`, `border-start-end-radius`, `border-end-start-radius`, `border-end-end-radius`) so RTL mirrors automatically:
- **Top-only (`*-top`):** Filled text fields (`4px 4px 0 0`), Modal bottom sheets (`28px 28px 0 0`).
- **Leading / Trailing edge only (`*-start`, `*-end`):** Modal navigation drawer (`border-start-end-radius: 16px; border-end-end-radius: 16px;`), Modal side sheet (`border-start-start-radius: 16px; border-end-start-radius: 16px;`).
- **Coupled Groups (Connected Button Group, Split Button, Expressive Segmented List):** Large outer corners (`full` or `16px`) on outer ends + small inner corners (`4px` or `8px`) on adjacent touching edges separated by a `2px` gap.

### 3.5 Optical Nested Roundness Formula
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

**Web implementation guidance:** Render Expressive shapes using inline SVG `<clipPath clipPathUnits="objectBoundingBox">` or CSS `mask-image: url(...)`. Keep abstract shapes restrained to **1–2 focal moments per screen** (avatars, Loading Indicator, featured hero media) — NEVER mask text-heavy cards, data tables, or form inputs with jagged organic polygons.

### 4.2 Shape Morphing Rules
- **Always use `--md-sys-motion-spatial-fast`** for button/control corner morphing (never Effects tokens or generic `ease`).
- **Respect reduced motion:** Under `@media (prefers-reduced-motion: reduce)`, skip animated shape morphing and switch color/fill state cleanly (`150ms` opacity/color transition only).
