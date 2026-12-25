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

## 23. Text Fields, Select Dropdowns & Form Inputs (`m3.material.io/components/text-fields`)
Standard text, number, email, password, search, exposed dropdown select, and multiline `<textarea>` entry.

### 23.1 Choosing Filled vs. Outlined (Never Mix in the Same Form!)
- **Filled Text Fields:** Higher visual emphasis (`surface-container-highest` fill, `4px 4px 0 0` top corners, `1px` bottom indicator -> `2px primary` focus -> `2px error`). Best for **short forms, dialogs, and quick standalone entry**.
- **Outlined Text Fields:** Lighter visual weight (transparent fill, `4px` all corners, `1px solid outline` rest -> `1px on-surface` hover -> `2px primary` focus -> `2px error`, floating label notches into top border). Best for **long, multi-field forms (settings, registration, checkout)**.
- **Strict Consistency Rule:** Pick **ONE** variant (Filled OR Outlined) across a form/screen — never mix Filled and Outlined fields side-by-side.

### 23.2 Complete 10-Part Anatomy & Exact Dimensions
1. **Container:** Minimum height **`56px`** (`48px` in `-1` desktop density); `16px` inline padding (`12px` on any side with a `24px` icon).
2. **Floating Label:** Rests at `Body Large` (`16px`) when empty; floats smoothly to `Body Small` (`12px`) via `--md-sys-motion-spatial-fast` when focused/populated. **NEVER truncate or wrap labels; NEVER use `placeholder` alone as a replacement for a real `<label>`!**
3. **Input Text & Caret:** `Body Large` (`16px/24px`, `on-surface`, `>= 4.5:1` contrast); caret `primary` (`error` on error).
4. **Leading Icon (Optional):** `24px` (`on-surface-variant`, `>= 3:1` contrast), `12px` inline-start inset, `16px` gap to text.
5. **Trailing Icon (Optional):** `24px` (`48x48px` interactive hit target if clickable — e.g., password visibility toggle, clear `close`, `arrow_drop_down` for Select, or `error` icon in error state).
6. **Prefix & Suffix (Optional):** `Body Large` (`16px`, `on-surface-variant`, `2px` gap from value — e.g., `$`, `https://`, `kg`, `.com`).
7. **Supporting / Helper Text:** `Body Small` (`12px/16px`, `on-surface-variant`), `4px` below container, `16px` inline inset.
8. **Error Text:** Replaces supporting text in `--md-sys-color-error` (paired with trailing `error` icon and `2px solid error` outline/indicator). Must state **(1) what went wrong + (2) how to fix it** concisely.
9. **Character Counter (Optional):** `Body Small` (`12px`, `tabular-nums`, `on-surface-variant` / `error` when exceeded), bottom-end aligned `4px` below container (`16px` inline-end inset, e.g., `42/60`).
10. **Active Indicator / Outline Stroke:** `1px` rest -> `2px` focus/error (never shrink border contrast below `3:1`).

### 23.3 Exposed Dropdown Menu (Select), Multiline, Read-Only vs. Disabled & Form Layout
- **Exposed Dropdown Menu (Select / Autocomplete):** Styled identically to a Filled/Outlined Text Field with a trailing `arrow_drop_down` icon (`rotate(180deg)` when expanded) opening an anchored M3 Menu (`min-width: 100%` of trigger, `overscroll-behavior: contain`, **never locks root scroll**).
- **Multiline `<textarea>`:** Same Filled/Outlined shell, `min-height: 88px–120px`, `16px` top/bottom padding, vertical resize (`resize: vertical`) or auto-grow with `max-height`.
- **Read-Only vs. Disabled:**
  - **Read-only (`readonly`):** Full `on-surface` contrast, focusable & copyable, no edit caret.
  - **Disabled (`disabled`):** `12%` `on-surface` container/border, `38%` `on-surface` text/label. Avoid silently disabling form Submit buttons without telling users which fields are incomplete — prefer clear inline validation on submit.
- **Form Layout & Accessibility:** `16px` vertical gap between stacked fields (`24px` between logical sections), cap desktop single-column form width to `560px–840px` centered (`margin-inline: auto`). Always link `<label for>`, `aria-invalid="true"`, and `aria-describedby` (pointing to supporting/error text ID); keep tab order sequential (leading icon button -> input -> trailing icon button).

---

## 24. Time Pickers (Dial & Keyboard Input)
- **Container:** Dialog (`28px` radius, `24px` padding, `surface-container-high`, Level 3), header `Label Medium` ("Select time").
- **Time Display Cells:** Two `96x80px` (`8px` radius) interactive boxes for Hour and Minute (`Display Medium` / `45px`, `tabular-nums`, `primary-container` when active, `surface-container-highest` when inactive), separated by a `24px` colon.
- **12h AM/PM Selector:** Vertical (portrait) or horizontal (landscape) stacked toggle (`52x80px` total, `8px` radius, `1px solid outline`, `tertiary-container` active fill).
- **Dial Mode:** `256x256px` circular clock face (`surface-container-highest`), `48x48px` active selector circle (`primary` + `on-primary`) linked to center dot by a `2px` hand.
- **Keyboard Toggle:** Bottom-start icon button switches between Dial mode and direct numeric Input mode (`keyboard` / `schedule` icon). Actions right-aligned (`Cancel`, `OK`).
