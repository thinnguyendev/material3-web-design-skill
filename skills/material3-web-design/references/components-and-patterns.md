# Material 3 Components & Anti-Slop Reference

Follow exact M3 anatomy, sizing, and configuration rules so components look unmistakably authentic rather than generic AI-styled UI.

---

## 1. Common Buttons

M3 buttons come in 5 color configurations (ranked from highest to lowest emphasis) and 5 sizes. Always use **sentence case** labels (never ALL CAPS).

| Configuration | Container Fill | Content Color | Border / Elevation | Use Case |
| :--- | :--- | :--- | :--- | :--- |
| **Filled** | `primary` | `on-primary` | None / Level 0 | Single primary CTA per view |
| **Tonal** | `secondary-container` | `on-secondary-container` | None / Level 0 | Secondary high-value actions |
| **Elevated** | `surface-container-low` | `primary` | None / Level 1 | Action needing separation over imagery or busy surface |
| **Outlined** | `transparent` | `primary` (or `on-surface-variant`) | `1px solid outline` / Level 0 | Medium-emphasis secondary actions (Cancel, Filter) |
| **Text** | `transparent` | `primary` | None / Level 0 | Low-emphasis actions inside cards and dialogs |

### Button Sizes (M3 Standard + Expressive)

| Size | Height | Horizontal Padding | Icon Size | Icon-Label Gap | Default Radius |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Extra Small** | `32px` | `12px` | `20px` | `4px` | `full` (or `12px` square) |
| **Small (Default)** | `40px` | `16px` | `20px` | `8px` | `full` (or `12px` square) |
| **Medium** | `56px` | `24px` | `24px` | `8px` | `full` (or `16px` square) |
| **Large** | `96px` | `48px` | `32px` | `12px` | `full` (or `28px` square) |
| **Extra Large** | `136px` | `64px` | `40px` | `16px` | `full` (or `28px` square) |

Rule: Limit to **1 Filled button per visual region**. Pair it with Tonal, Outlined, or Text buttons for secondary actions.

---

## 2. Cards

Cards group related information and actions into a single container.

- **Corner radius:** `12px` (`--md-sys-shape-corner-medium`).
- **Internal padding:** `16px` horizontal and vertical.
- **Gap between cards:** `8px` max for dense stacked lists, `16px` for responsive grids.
- **Variants:**
  - **Elevated:** `surface-container-low`, Level 1 shadow (Level 2 on hover).
  - **Filled:** `surface-container-highest`, Level 0 (no border, no shadow).
  - **Outlined:** `surface`, `1px solid outline-variant`, Level 0.
- **Anti-slop rule:** Do not put a drop shadow AND a visible border AND a background gradient on the same card. Pick one variant and stay consistent across a feed.

---

## 3. Text Fields (Filled & Outlined)

- **Height:** `56px` minimum container height.
- **Padding:** `16px` left/right (`12px` when leading/trailing icon present).
- **Outlined variant:** `4px` (`extra-small`) corners, `1px solid outline` at rest, `2px solid primary` on focus, `2px solid error` on error. Floating label notches cleanly into the top border.
- **Filled variant:** `4px` top corners / `0px` bottom corners, `surface-container-highest` fill, `1px` bottom indicator (`on-surface-variant` -> `2px primary` on focus).
- **Supporting text:** `Body Small` (`12px`), `4px` below container, `16px` horizontal inset, `on-surface-variant` (or `error`).

---

## 4. Navigation (Bar, Rail, Drawer)

- **Navigation Bar (Compact):** `80px` height, `surface-container`, 3 to 5 destinations. Active indicator is a `64x32px` `full`-rounded pill in `secondary-container` with `on-secondary-container` icon (`24px`). Label uses `Label Medium` (`12px`).
- **Navigation Rail (Medium/Expanded):** `80px` width (collapsed), `surface` or `surface-container`, vertical stack with `12px` spacing between items, optional FAB pinned at top (`56x56px`, `16px` radius). Active pill is `56x32px`.
- **Navigation Drawer (Large/XL):** `240px - 360px` width, `surface-container-low`, active item uses `56px` height, `full` pill radius, `secondary-container` fill, `16px` horizontal padding.

---

## 5. Top App Bar & Dialogs

- **Top App Bar:** `64px` height, `16px` horizontal padding, `Title Large` (`22px`) title. At rest: `surface` (Level 0). On scroll: transitions cleanly to `surface-container` (Level 2) via `--md-sys-motion-effects-default`.
- **Basic Dialog:** `min-width: 280px`, `max-width: 560px`, `28px` (`extra-large`) radius, `24px` padding all around, `surface-container-high`, Level 3 elevation, scrim backdrop `rgba(0,0,0,0.32)`. Actions aligned right (`Text` buttons, `8px` gap).

---

## 6. Lists, Chips & Icons

- **List Items:** `56px` (1-line), `72px` (2-line), `88px` (3-line); `16px` horizontal padding; `16px` gap between leading visual (`24px` icon or `40px` avatar) and text. Dividers use `1px solid outline-variant`.
- **Chips:** `32px` height, `8px` (`small`) radius, `16px` horizontal padding (`8px` on icon side), `18px` icon, `Label Large` (`14px`), `8px` gap between chips. Selected filter chip uses `secondary-container` with no border.
- **Icons:** Material Symbols (`24px` default, `20px` in buttons/dense UI, `40px/48px` in hero blocks). Keep icons flat and forward-facing with consistent weight (`400` default) and style (Rounded or Outlined, never mixed).

---

## 7. Anti-Slop Checklist (What to Eliminate Immediately)

| AI Slop Pattern | M3 Replacement |
| :--- | :--- |
| Hardcoded purple/blue SaaS gradients & neon glows | Clean `surface` + `surface-container-*` tonal hierarchy with disciplined `primary` accent |
| Glassmorphism (`backdrop-filter: blur`) over cluttered cards | Solid M3 `surface-container-high` or `surface-container` with crisp elevation |
| Identical heavy drop shadows on every card | Level 0 filled/outlined cards or Level 1 subtle shadow on elevated cards |
| ALL-CAPS buttons with tiny `4px` corners | `40px` full-pill buttons with sentence-case `Label Large` text |
| Random spacing (`5px`, `10px`, `15px`, `18px`, `22px`) | Strict 4px/8px spatial tokens (`8px`, `12px`, `16px`, `24px`, `32px`) |
| Same border-radius on nested containers | Optical roundness: `inner = max(0, outer - padding)` |
| Decorative emoji or icon badge before every heading | Typography scale hierarchy (`Headline` -> `Title` -> `Body`) and negative space |
| Generic `transition: all 0.3s ease` | Specific property transitions using M3 Spatial or Effects motion tokens |
