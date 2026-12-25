# Material 3 Components Part 2: Inputs, Selection & Pickers (10 Components)

Exact anatomy, dimensions (`px`/`dp`), color/shape/elevation tokens, M3 Expressive updates, and accessibility specs for all 10 Input, Selection & Picker components on `m3.material.io/components`.

---

## 15. Checkbox
Multi-select control supporting **Unselected**, **Selected**, **Indeterminate**, and **Error** states.
- **Anatomy & Exact Dimensions:**
  - Visual box: **`18x18px`**, `2px` corner radius (`--md-sys-measurement-space-25`).
  - Unselected border: `2px solid on-surface-variant` (or `error` in error state).
  - Selected / Indeterminate fill: `primary` fill with `on-primary` checkmark / minus dash (`error` / `on-error` in error state).
  - State layer circle: **`40x40px`** centered behind the box (`full` radius).
  - Touch target: **`48x48px`** minimum.
- **Accessibility:** Native `<input type="checkbox">` (or `role="checkbox"` + `aria-checked="true|false|mixed"`), clickable `<label>` with `8px-16px` gap.

---

## 16. Chips (Assist, Filter, Input, Suggestion)
Compact pills for attributes, filtering, tags, or dynamic quick actions. Always `32px` visible height (`48px` touch target), `8px` (`small`) corner radius, `Label Large` (`14px`), `8px` gap between sibling chips.
- **Padding:** `16px` inline without icons; `8px` on any side containing a leading icon (`18px`), leading avatar (`24px` circular), or trailing close/dropdown icon (`18px`); `8px` gap between icon and label.
- **4 Functional Types:**
  1. **Assist Chip:** Triggers smart/contextual action (e.g., "Add to calendar"). Flat (`1px solid outline-variant`, `surface`) or Elevated (`surface-container-low`, Level 1).
  2. **Filter Chip:** Toggles filter criteria. Unselected: `1px solid outline-variant`, transparent. Selected: **`secondary-container`** fill, **`on-secondary-container`** text, NO border, `18px` leading checkmark icon.
  3. **Input Chip:** Represents user-entered entity (email recipient, tag). Supports `24px` leading avatar + `18px` trailing `close` icon button to remove.
  4. **Suggestion Chip:** Dynamically generated reply or query suggestion. Flat or Elevated.

---

## 17. Date Pickers (Docked, Modal, Modal Input, Date Range)
- **4 Variants:**
  1. **Docked Date Picker (Desktop/Medium+):** Anchored directly below a `56px` Outlined/Filled date Text Field (`360px` width, `16px` radius, `surface-container-high`, Level 3).
  2. **Modal Date Picker:** Dialog container (`360px` width, `28px` radius, `surface-container-high`, Level 3), headline showing selected date (`Headline Large`), calendar/keyboard mode switch icon (`24px`), month-year dropdown + prev/next chevrons.
  3. **Modal Input Picker:** Direct text input field (`MM/DD/YYYY`) inside dialog when user taps the edit pencil icon.
  4. **Date Range Picker:** Full-screen dialog on Compact (`<600px`) or modal dialog on Desktop; highlights start/end dates in `primary` circles (`40x40px`) connected by a continuous `secondary-container` band across in-range days.
- **Calendar Grid Specs:** 7 columns (`40x40px` day cells inside `48x48px` hit targets, `4px` gaps); Today indicator has `1px solid primary` circular outline; Selected day uses `primary` fill + `on-primary` text.
- **Keyboard:** Arrow keys move day-by-day, `PageUp/PageDown` switches months, `Enter` selects.

---

## 18. Radio Button
Single-choice selection from **<= 5 mutually exclusive options** stacked vertically (if >5 options, use a Select Menu instead).
- **Exact Dimensions:**
  - Outer ring: **`20x20px`**, `2px` stroke (`on-surface-variant` unselected, `primary` selected).
  - Inner selected dot: **`10x10px`** circle (`primary`).
  - State layer: **`40x40px`** circular hover/focus/press halo.
  - Touch target: **`48x48px`** minimum.
- **Accessibility:** Group inside `<fieldset>` + `<legend>` (or `role="radiogroup"`), arrow keys move selection within group.

---

## 19. Scroll Fields (M3 Expressive — 2026 Component)
Compact numeric/finite-list selector combining **vertical wheel scrolling** AND **direct keyboard text entry** (ideal for timers, measurements, quantity, years, scores).
- **3 Preset Width Sizes:**
  - **Small:** 1-2 digits (e.g., hours/minutes `00-59`)
  - **Medium:** 3 digits (e.g., weight/angle `000-360`)
  - **Large:** 4 digits (e.g., year `2026`)
- **Anatomy & Specs:**
  - Viewport height: **`120px - 144px`** showing active centered value (`Headline Medium/Large`, `tabular-nums`) with visually cropped adjacent previous/next values above and below to clearly afford vertical scrollability.
  - Container shape: Minimum **`16px` (`large`)** corner radius (never sharp corners); `surface-container-highest` or `primary-container` when active/focused.
  - Dual input modes: Drag/scroll wheel steps smoothly between items with snap; clicking/pressing `Enter` or `Space` switches into direct numeric keyboard entry.
- **Keyboard Accessibility:** Single tab stop (`role="spinbutton"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`); `ArrowUp`/`ArrowDown` step by 1, `PageUp`/`PageDown` jump multiple items, `Enter`/`Space` toggles direct text entry.

---

## 20. Search (Search Bar & Search View)
- **Search Bar:**
  - Height: **`56px`**, `full` pill radius, `surface-container-high` fill, Level 3 elevation (or Level 0 when embedded in a Search App Bar).
  - Padding: `16px` horizontal; `16px` gap between leading search/menu icon (`24px`), `Body Large` (`16px`) placeholder/input (`on-surface-variant` / `on-surface`), and optional trailing avatar (`30px`) or voice/clear icon (`24px`).
- **Search View (Active Results Panel):**
  - **Contained Style (M3 Expressive Recommended):** Persistent pill/rounded container (`28px` radius) expanding smoothly via Container Transform to display suggestions/results list below.
  - **Divided Style (Baseline):** Full-screen on Compact (`<600px`, `0px` radius) or Docked dropdown (`28px` radius, `min-width: 360px`, `max-width: 720px`) on Medium+, separating header input from results with a `1px solid outline` divider.

---

## 21. Sliders (Standard, Centered, Range, Discrete Stops)
Selects continuous or discrete values along a track. Supports **Horizontal** (default) and **Vertical** orientations.
- **5 Expressive Size Tiers:** **XS** (default compact), **S**, **M**, **L**, **XL** (ranging from thin utility sliders up to bold `40px-96px` media/volume bars).
- **Baseline / Default Specs (XS/S):**
  - Active track: `primary` fill, `16px` (or `4px-6px` thin variant) height, rounded outer end.
  - Inactive track: `secondary-container` fill, rounded outer end.
  - **M3 Handle (Thumb):** **`4px` wide** vertical pill bar (`44px` tall, `primary` fill) separated from BOTH active and inactive tracks by a **`6px` gap** on each side (handle narrows slightly to `2px` while dragged).
  - **Stop indicators:** `4px` dots along inactive/active track for discrete steps + end stop dot at track terminus.
  - **Value indicator:** Floating inverse pill (`28px+` height, `full` radius, `inverse-surface` / `inverse-on-surface`, `Label Medium`) appears above the handle while dragging/focused.
  - **Touch target:** `48x48px` minimum hit area on handle; full keyboard arrow/`Home`/`End`/`PageUp`/`PageDown` support (`role="slider"`).

---

## 22. Switch
Toggles a single binary setting ON/OFF immediately (no Save button required).
- **Exact Measurements (from `m3.material.io/components/switch/specs`):**
  - **Track:** **`52px` width × `32px` height**, `full` pill radius, `2px` outline border when unselected (`surface-container-highest` fill + `outline` border); when selected: `primary` fill + no border.
  - **Handle (Thumb) without icon:** `16x16px` unselected (`outline` fill), **`24x24px`** selected (`on-primary` fill), **`28x28px`** pressed.
  - **Handle with icon:** `24x24px` both unselected & selected, containing a **`16x16px`** icon (`close` when off, `check` when on).
  - **State Layer:** `40x40px` circle around handle.
  - **Touch Target:** `48x48px` minimum.
- **Accessibility:** `role="switch"` + `aria-checked="true|false"` (never use a Switch for multi-select lists — use Checkbox).

---

## 23. Text Fields (Filled & Outlined)
Standard text, number, email, password, and multiline `<textarea>` entry.
- **Exact Dimensions:**
  - Minimum container height: **`56px`** (`48px` in `-1` desktop density).
  - Horizontal padding: **`16px`** (or **`12px`** on any edge with a `24px` leading/trailing icon; `16px` gap between icon and text).
  - Input text: `Body Large` (`16px`), `on-surface`. Caret color: `primary` (`error` in error state).
  - Floating label: Rests at `Body Large` (`16px`) when empty; floats smoothly to `Body Small` (`12px`) via `--md-sys-motion-spatial-fast` when focused/populated. **NEVER truncate or wrap labels.**
  - Supporting / Error text & Character counter: `Body Small` (`12px`), `4px` below container, `16px` inline inset (`on-surface-variant`, or `error` + trailing `error` icon on validation failure).
  - Prefix / Suffix: `Body Large` (`16px`, `on-surface-variant`, `2px` gap from value — e.g., `$` or `kg`).
- **Outlined Variant:** `4px` (`extra-small`) all corners, transparent fill, `1px solid outline` at rest -> `1px solid on-surface` on hover -> **`2px solid primary`** on focus -> `2px solid error` on error. Floating label notches cleanly into the top border.
- **Filled Variant:** `4px 4px 0 0` (`extra-small-top`) corners, `surface-container-highest` fill, `1px` bottom active indicator (`on-surface-variant` -> `2px primary` on focus -> `2px error` on error).

---

## 24. Time Pickers (Dial & Keyboard Input)
- **Container:** Dialog (`28px` radius, `24px` padding, `surface-container-high`, Level 3), header `Label Medium` ("Select time").
- **Time Display Cells:** Two `96x80px` (`8px` radius) interactive boxes for Hour and Minute (`Display Medium` / `45px`, `tabular-nums`, `primary-container` when active, `surface-container-highest` when inactive), separated by a `24px` colon.
- **12h AM/PM Selector:** Vertical (portrait) or horizontal (landscape) stacked toggle (`52x80px` total, `8px` radius, `1px solid outline`, `tertiary-container` active fill).
- **Dial Mode:** `256x256px` circular clock face (`surface-container-highest`), `48x48px` active selector circle (`primary` + `on-primary`) linked to center dot by a `2px` hand.
- **Keyboard Toggle:** Bottom-start icon button switches between Dial mode and direct numeric Input mode (`keyboard` / `schedule` icon). Actions right-aligned (`Cancel`, `OK`).
