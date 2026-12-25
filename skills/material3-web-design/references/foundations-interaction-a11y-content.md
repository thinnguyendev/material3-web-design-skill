# Material 3 Interaction, Accessibility, Usability & Content Design Foundations

Covers `m3.material.io/foundations/interaction` (states, state-layers, applying-states, selection, gestures, inputs), `foundations/designing` (color-contrast, elements, flow, structure), `foundations/overview` (principles, assistive-technology), `foundations/content-design` (style-guide, ux-writing, grammar, word-choice, alt-text, notifications, global-writing), and `foundations/usability` (applying-m3-expressive).

---

## 1. Interaction States & State Layers

M3 communicates interaction consistently across ALL components via **State Layers** — a translucent overlay tinted with the component's **content color** (`currentColor` / `on-*`) rendered above the container fill and below the label/icon. Never hardcode darkened/lightened hover hex colors.

### 1.1 The 6 Official Interactive States

| State | State Layer Opacity | Elevation Change | Additional Visual Cue |
| :--- | :---: | :---: | :--- |
| **Enabled** | `0` | Resting level | Default resting tokens |
| **Hover** | `0.08` (8%) | `+1 level` (elevated components only) | Pointer cursor; subtle state layer fade (`--md-sys-motion-effects-fast`) |
| **Focus** | `0.10` (10%) | Resting | **Visible focus ring (`:focus-visible`):** `3px solid var(--md-sys-color-secondary)` (or `outline`) with `2px` offset. Never remove focus outlines! |
| **Pressed** | `0.10` (10%) | Resting | Ripple effect (and optional corner-radius morph in M3 Expressive) |
| **Dragged** | `0.16` (16%) | Raise to Level 4 or 5 | Clear drop-zone indicator; subtle lift shadow |
| **Disabled** | Container `0.12` (12%) `on-surface`; Content `0.38` (38%) `on-surface` | Drop to Level 0 | `pointer-events: none` (or `aria-disabled="true"` if tooltip needed); no hover/focus ripple |

### 1.2 Reusable CSS State Layer Pattern
```css
.md-interactive {
  position: relative;
  overflow: hidden;
}
.md-interactive::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background-color: currentColor;
  opacity: 0;
  pointer-events: none;
  transition: opacity var(--md-sys-motion-effects-fast);
}
.md-interactive:hover::before { opacity: var(--md-sys-state-hover-opacity); }
.md-interactive:focus-visible::before { opacity: var(--md-sys-state-focus-opacity); }
.md-interactive:active::before { opacity: var(--md-sys-state-pressed-opacity); }
.md-interactive:focus-visible {
  outline: var(--md-sys-state-focus-indicator-thickness) solid var(--md-sys-color-secondary);
  outline-offset: var(--md-sys-state-focus-indicator-offset);
}
```

---

## 2. Inputs, Gestures & Selection

### 2.1 Multimodal Input Parity
Every interactive workflow MUST work cleanly across **Mouse/Trackpad**, **Touch**, **Keyboard**, and **Screen Readers**:
- **Keyboard traversal:** Logical DOM reading order matching visual flow; roving `tabindex` (`ArrowUp/Down/Left/Right`, `Home`, `End`) inside composite widgets (Tabs, Menus, Radio Groups, Toolbars, Button Groups, Scroll Fields); `Escape` closes dialogs, menus, sheets, and tooltips; `Enter`/`Space` activates controls.
- **Gestures (Touch & Trackpad):** Never hide an essential action behind a touch-only gesture (like swipe-to-delete or long-press). Always provide a visible button, icon button, or menu alternative for pointer/keyboard users.
- **Hover-only traps:** Never hide critical information exclusively inside hover tooltips on touch devices without an accessible tap/focus equivalent.

### 2.2 Selection Patterns
Communicate selected state unmistakably using at least TWO visual cues (never color alone for accessibility):
- **Tonal fill + icon/check:** Selected Filter Chips, Segmented Buttons, Connected Button Groups (`secondary-container` fill + checkmark icon).
- **Active pill + filled icon:** Navigation Bar / Rail (`secondary-container` pill + `FILL: 1` icon + `Emphasized` label).
- **Checkboxes / Radio / Switch:** Dedicated selection controls in Lists and Tables (`surface-container-highest` or `primary-container` tint on selected rows).
- **Bulk / Contextual selection:** When 1+ items are selected in a list/table, transition the Top App Bar into a **Contextual Action Bar** showing count (`"3 selected"`), clear-selection close button, and bulk action icon buttons.

---

## 3. Accessibility Foundations (WCAG AA/AAA & Assistive Technology)

### 3.1 Color & Contrast Rules
- **Normal text (`< 18px` or `< 14px bold`):** Minimum **`4.5:1`** contrast ratio.
- **Large text (`>= 24px` or `>= 19px bold`) & UI components (icons, outlines, focus rings, sliders, switches):** Minimum **`3:1`** contrast ratio.
- **Never rely on color alone:** Pair error/success/status colors with icons, text labels, or border weight changes (`1px -> 2px`).
- **Support High Contrast & Forced Colors:** Respect `@media (prefers-contrast: more)` and `@media (forced-colors: active)` (use real `border` instead of shadow-only boundaries so Windows High Contrast Mode preserves outlines).

### 3.2 Structure, Flow & Assistive Technology
- **Semantic HTML & Landmarks:** Use `<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`, `<button>`, `<dialog>`, and sequential heading hierarchy (`<h1>` -> `<h2>` -> `<h3>`, never skip levels for visual sizing — use M3 typography classes instead).
- **Focus management:**
  - Opening a Modal Dialog, Modal Sheet, or Menu moves focus inside it and traps `Tab` within the overlay.
  - Closing the overlay MUST restore focus to the exact trigger element.
- **Live regions:**
  - Snackbars / status updates: `role="status"` (`aria-live="polite"`).
  - Urgent form errors / destructive alerts: `role="alert"` (`aria-live="assertive"`).
- **Touch & Pointer ergonomics:** Minimum `48x48px` touch targets (`44x44px` pointer-only desktop), minimum `8px` spacing between adjacent targets.

---

## 4. Content Design & UX Writing (`m3.material.io/foundations/content-design`)

Authentic Material UIs read as clearly as they look. Follow M3's official content style guide:

### 4.1 Voice, Capitalization & Punctuation
- **Sentence case EVERYWHERE:** Headings, top app bars, buttons, tabs, chips, labels, menu items, dialogs. Never use ALL CAPS (M2 legacy) or Title Case on UI controls.
- **Action-oriented button labels:** Use concise `Verb` or `Verb + Noun` (`"Save"`, `"Create project"`, `"Delete draft"`). Never use vague `"OK"`, `"Yes"`, `"Click here"`, or `"Submit"` when a specific verb fits.
- **Punctuation:**
  - Omit trailing periods on single-sentence labels, headings, button text, chips, menu items, tooltips, and snackbars.
  - Use periods in multi-sentence descriptions or dialog body paragraphs.
  - Avoid exclamation marks in functional UI errors/confirmations.
- **Scannable hierarchy:** Put the primary takeaway or user benefit in the first 2-4 words of headings and list rows.

### 4.2 Error Messages, Empty States & Notifications (`foundations/content-design/notifications`)
- **Validation & Error copy:** Always state **(1) what went wrong** + **(2) how to fix it** concisely in polite, blame-free language (e.g., `"Enter a valid email address, like name@example.com"` — never `"Invalid input!"`).
- **Empty states:** Include a clean icon/illustration (optional), concise explanation of what belongs here, and 1 clear primary action (`Filled` or `Tonal` button) to get started.
- **Notifications & Snackbars (Official M3 Content Rules):**
  - **Front-load critical info:** Place the primary subject/outcome in the first 3–5 words so mobile truncation or quick scanning never hides the point.
  - **Avoid redundant role words:** Never say `"Click the Save button"` or `"Search button"` — screen readers announce roles automatically; just write `"Save"` / `"Search"`.
  - **Keep snackbars concise:** 1–2 short lines (`<= 80` chars) with at most 1 short action (`"Undo"`, `"Retry"`); actionable snackbars must NOT auto-dismiss.
  - **Prevent notification fatigue:** Group repetitive updates, match interruptiveness to urgency (Snackbar -> Inline Alert Box -> Alert Dialog), and never stack multiple snackbars.

### 4.3 Alt Text & Global Localization
- **Alt Text rules:**
  - Describe meaning **in context** (same photo needs different alt text in a profile vs. an article).
  - Keep short descriptions concise (`<= 125` characters); avoid redundant `"Image of..."` or raw filenames (`IMG_4021.jpg`).
  - For charts/visualizations, summarize the **key insight/trend** rather than reading every raw tick.
  - Mark purely decorative images/icons with `alt=""` or `aria-hidden="true"`.
- **Global Writing & Localization:**
  - Avoid idioms, slang, and culture-specific puns.
  - Design flexible containers (`min-width`, wrapping text) to absorb **+30-40% string length expansion** for languages like German, Vietnamese, or French.

---

## 5. Usability & Applying M3 Expressive (`m3.material.io/foundations/usability`)

Google's M3 Expressive usability research proves that **controlled contrast** — not visual chaos — improves task speed and memorability:
1. **Reserve Expressive emphasis for key moments:** Use larger shapes (`20px-48px`), spring spatial overshoot, vibrant toolbars, and Emphasized/Editorial typography on **1-2 hero actions or focal elements per screen**.
2. **Maintain a calm neutral baseline:** Surround focal expressive elements with clean `surface` / `surface-container` backgrounds, Baseline body typography, and strict 4px/8px spacing so hierarchy pops immediately.
3. **Never compromise legibility or ergonomics for flair:** Expressive shapes must never clip text, obscure touch targets below `48x48px`, or violate 4.5:1 text contrast.
4. **Match product mood:** Use **M3 Standard** for analytical/B2B/productivity screens where speed and scan density dominate; opt into **M3 Expressive** for consumer, media, creative, or onboarding experiences.
