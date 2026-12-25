# Material 3 Layout, Breakpoints & Spacing Reference

Material Design 3 layouts adapt by **window breakpoints**, not hardcoded device models, and enforce mathematical spacing rhythm to eliminate cramped or floating AI-generated layouts.

---

## 1. The 5 Material 3 Breakpoints

| Breakpoint | Viewport Width | Recommended Panes | Outer Margin | Pane Gap | Primary Navigation |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Compact** | `< 600px` | 1 pane | `16px` | N/A | Bottom Navigation Bar (or Modal Drawer) |
| **Medium** | `600px - 839px` | 1 (rec.) or 2 (low density) | `24px` | `24px` | Collapsed Navigation Rail (`80px`) |
| **Expanded** | `840px - 1199px` | 1 or 2 (rec.) | `24px` | `24px` | Collapsed or Standard Expanded Navigation Rail |
| **Large** | `1200px - 1599px` | 1 or 2 (rec.) | `24px` | `24px` | Standard Expanded Navigation Rail / Drawer (`240px-300px`) |
| **Extra-large** | `>= 1600px` | 1 to 3 (rec.) | `24px` | `24px` | Standard Expanded Navigation Rail / Drawer |

### Component Swap Matrix Across Breakpoints

Swap functionally equivalent components when crossing breakpoints. Never swap unrelated components (for example, do not turn a Button into a Chip or Menu).

| Function | Compact (`<600px`) | Medium (`600-839px`) | Expanded / Large / XL (`>=840px`) |
| :--- | :--- | :--- | :--- |
| **Top-level navigation** | Navigation Bar (bottom) | Collapsed Navigation Rail (left) | Collapsed or Expanded Navigation Rail (left) |
| **Complex forms / flows** | Full-screen Dialog | Basic Modal Dialog | Basic Modal Dialog or Supporting Side Pane |
| **Supplemental actions** | Modal Bottom Sheet | Anchored Menu | Anchored Menu or Docked Side Sheet |

---

## 2. Canonical Multi-Pane Layouts

Choose one of M3's 3 canonical layouts instead of inventing arbitrary grids:

1. **List-Detail:** Primary pane (fixed `320px-412px` list) + flexible detail pane (`1fr`) separated by `24px` pane gap. Collapses to single-pane drill-down on Compact.
2. **Supporting Pane:** Primary workspace (`~65-70%` width) + contextual supporting pane (`300px-360px` on right) for inspector, comments, or filters. Moves to Bottom Sheet on Compact.
3. **Feed:** Responsive CSS Grid of cards (`repeat(auto-fill, minmax(280px, 1fr))`) with consistent horizontal and vertical gutters (`16px` on Compact, `16px-24px` on Medium+).

---

## 3. Spatial Grid & Spacing Math (4px / 8px System)

All dimensions, paddings, margins, and gaps must snap to the **4px baseline grid**. Use **8px multiples** for layout and section rhythm, reserving **4px** and **12px** for micro-spacing inside components.

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--md-sys-space-1` | `4px` | Micro-gap: icon-to-badge, dense label-to-helper text |
| `--md-sys-space-2` | `8px` | Tight component gap: icon-to-label inside buttons, gap between adjacent buttons/chips, min target separation |
| `--md-sys-space-3` | `12px` | Compact container padding, inner list item gap, tight card grid gap |
| `--md-sys-space-4` | `16px` | Standard card padding, Compact screen margin, form field vertical gap |
| `--md-sys-space-5` | `20px` | Comfortable internal section gap |
| `--md-sys-space-6` | `24px` | Medium+ screen margin, pane-to-pane spacing, dialog padding, card section separation |
| `--md-sys-space-8` | `32px` | Major section breaks within a page |
| `--md-sys-space-12` | `48px` | Hero breathing room, minimum touch target size |

### Proximity & Grouping Formula (Anti-Clutter Rule)

To make hierarchy readable without plastering borders around everything, enforce **internal <= related < unrelated**:

- **Inside an atomic element** (icon + text): `4px - 8px`
- **Between tightly related siblings** (action buttons in a footer, chips in a filter row): `8px`
- **Inside a card / container** (padding and stacked content blocks): `16px`
- **Between distinct cards or form groups**: `16px - 24px` (note: tight list cards cap at `8px` gap)
- **Between major page sections**: `24px - 32px` (up to `48px` on desktop landing pages)

---

## 4. Ergonomics, Density & Readability

- **Touch targets:** Minimum `48x48px` interactive hit area (even if the visible icon is `24px` or the button height is `40px`, extend hit area via padding or `::after` pseudo-element).
- **Pointer-only desktop targets:** Minimum `44x44px` (`36px-40px` only in explicitly high-density desktop tables).
- **Target spacing:** Minimum `8px` clear gap between adjacent interactive targets.
- **Line length:** Constrain body text containers to `40ch - 60ch` (never exceed `65ch` for paragraphs).
- **Optical alignment:** Align leading edges of avatars, icons, and text baselines vertically across list rows and cards.
- **Density modes:**
  - `Standard (0)`: Default comfortable spacing (`40px` buttons, `56px` single-line list items, `56px` text fields).
  - `Compact (-1 / -2)`: Desktop data tools only (`32px-36px` buttons, `44px-48px` list rows). Never reduce touch targets below `44px` on touch devices.
