# Material 3 Motion Physics, Easing, Durations & Transitions Reference

Covers `m3.material.io/styles/motion` (overview/how-it-works, overview/specs, easing-and-duration/tokens-specs, easing-and-duration/applying-easing-duration, transitions/transition-patterns, transitions/applying-transitions) and `m3-expressive-motion-theming`.

---

## 1. Motion Physics System (Springs) & Global Schemes

Material Design 3 uses a **Spring Physics Motion System** with two mutually exclusive global schemes. Set ONE scheme at the document root (`data-m3-motion="standard"` or `data-m3-motion="expressive"`). **Never mix Standard and Expressive springs on the same screen.**

- **Standard Scheme (Default):** Utilitarian, calm, almost zero overshoot (`ζ = 0.9` spatial, `ζ = 1.0` effects). Best for dashboards, SaaS, productivity, and data tools.
- **Expressive Scheme (Opt-In):** Energetic, tactile spatial bounce (`ζ = 0.6 - 0.8` spatial, `ζ = 1.0` effects). Best for consumer apps, media, onboarding, and hero moments.

### 1.1 Spatial vs. Effects Separation (Mandatory)
Every animated property belongs to one of two categories:
1. **Spatial (`*-spatial`):** Position, size, scale, rotation, corner radius (`transform`, `border-radius`, clip-path). May gently overshoot in Expressive mode.
2. **Effects (`*-effects`):** Opacity, color, background, border color, elevation shadow (`opacity`, `color`, `background-color`, `box-shadow`). **MUST NEVER OVERSHOOT (`dampingRatio = 1.0`)** — bouncing opacity or color looks broken.

### 1.2 Complete Spring Physics & Web CSS Fallback Specifications

| Token | Physics Spring (`dampingRatio ζ`, `stiffness k`) | Web CSS Curve & Duration | Typical Components |
| :--- | :---: | :--- | :--- |
| **Standard Fast Spatial** | `ζ = 0.9`, `k = 1400` | `350ms cubic-bezier(0.27, 1.06, 0.18, 1.00)` | Switches, checkboxes, chips, button press morph, small toggles |
| **Standard Default Spatial** | `ζ = 0.9`, `k = 700` | `500ms cubic-bezier(0.27, 1.06, 0.18, 1.00)` | Dialogs, menus, sheets, nav drawer, expanding cards |
| **Standard Slow Spatial** | `ζ = 0.9`, `k = 300` | `750ms cubic-bezier(0.27, 1.06, 0.18, 1.00)` | Full-screen transitions, multi-pane layout shifts |
| **Expressive Fast Spatial** | `ζ = 0.6`, `k = 800` | `350ms cubic-bezier(0.42, 1.67, 0.21, 0.90)` | Expressive buttons, split button chevron, toggle pills, FAB press |
| **Expressive Default Spatial** | `ζ = 0.8`, `k = 380` | `500ms cubic-bezier(0.38, 1.21, 0.22, 1.00)` | Floating toolbars, FAB menu expansion, sheets, hero cards |
| **Expressive Slow Spatial** | `ζ = 0.8`, `k = 200` | `650ms cubic-bezier(0.39, 1.29, 0.35, 0.98)` | Page-level container transforms, large layout choreography |
| **Fast Effects** *(Both)* | `ζ = 1.0`, `k = 3800` | `150ms cubic-bezier(0.31, 0.94, 0.34, 1.00)` | Hover/focus/press state layers, icon fill, tooltips |
| **Default Effects** *(Both)* | `ζ = 1.0`, `k = 1600` | `200ms cubic-bezier(0.34, 0.80, 0.34, 1.00)` | Top app bar scroll tint, scrim fade, tab active color |
| **Slow Effects** *(Both)* | `ζ = 1.0`, `k = 800` | `300ms cubic-bezier(0.34, 0.88, 0.34, 1.00)` | Theme transitions, full-screen backdrop fade |

**Converting M3 Spring (`ζ`, `k`) to JS physics (Motion / Framer Motion / React Spring with `mass = 1`):**
```text
damping = 2 * dampingRatio * sqrt(stiffness * mass)
```
- Expressive Fast Spatial (`ζ=0.6, k=800`): `{ type: "spring", stiffness: 800, damping: 33.9, mass: 1 }`
- Expressive Default Spatial (`ζ=0.8, k=380`): `{ type: "spring", stiffness: 380, damping: 31.2, mass: 1 }`
- Expressive Slow Spatial (`ζ=0.8, k=200`): `{ type: "spring", stiffness: 200, damping: 22.6, mass: 1 }`
- Standard Fast Spatial (`ζ=0.9, k=1400`): `{ type: "spring", stiffness: 1400, damping: 67.3, mass: 1 }`
- Standard Default Spatial (`ζ=0.9, k=700`): `{ type: "spring", stiffness: 700, damping: 47.6, mass: 1 }`
- Standard Slow Spatial (`ζ=0.9, k=300`): `{ type: "spring", stiffness: 300, damping: 31.2, mass: 1 }`

---

## 2. Legacy Easing Curves & All 16 Duration Tokens

Use these when working with legacy M3 codebases, enter/exit accelerations, or CSS keyframes where exact ms timing is needed:

### 2.1 Official Easing Curves
| Token | CSS Value | Usage |
| :--- | :--- | :--- |
| `--md-sys-motion-easing-emphasized` | `cubic-bezier(0.20, 0.00, 0.00, 1.00)` | Primary M3 signature curve: fast start, long calm settle |
| `--md-sys-motion-easing-emphasized-decelerate` | `cubic-bezier(0.05, 0.70, 0.10, 1.00)` | Incoming elements entering the screen |
| `--md-sys-motion-easing-emphasized-accelerate` | `cubic-bezier(0.30, 0.00, 0.80, 0.15)` | Permanent exits (dismissed snackbars, deleted rows) |
| `--md-sys-motion-easing-standard` | `cubic-bezier(0.20, 0.00, 0.00, 1.00)` | Utilitarian small/internal motion |
| `--md-sys-motion-easing-standard-decelerate` | `cubic-bezier(0.00, 0.00, 0.00, 1.00)` | Utility entrance |
| `--md-sys-motion-easing-standard-accelerate` | `cubic-bezier(0.30, 0.00, 1.00, 1.00)` | Utility exit |
| `linear` | `linear` | **ONLY** for continuous spinning loaders or scrubbed scroll/drag progress |

### 2.2 All 16 Duration Tokens (50ms Progressive Steps)
- **Short (50ms-200ms — micro-interactions, exits, state layers):**
  `short1: 50ms` | `short2: 100ms` | `short3: 150ms` | `short4: 200ms`
- **Medium (250ms-400ms — dialogs, menus, sheets, switches, small expansions):**
  `medium1: 250ms` | `medium2: 300ms` | `medium3: 350ms` | `medium4: 400ms`
- **Long (450ms-600ms — large container transforms, full-pane layouts):**
  `long1: 450ms` | `long2: 500ms` | `long3: 550ms` | `long4: 600ms`
- **Extra-long (700ms-1000ms — ambient/background motion only, never block user input):**
  `extra-long1: 700ms` | `extra-long2: 800ms` | `extra-long3: 900ms` | `extra-long4: 1000ms`

---

## 3. The 4 Official Transition Patterns

Choose a transition pattern based on the **navigational relationship** between outgoing and incoming views:

| Pattern | Navigational Relationship | Mechanics | Typical Web Implementation |
| :--- | :--- | :--- | :--- |
| **1. Container Transform** | Persistent parent element morphs into detailed view (Card -> Detail page, FAB -> Compose dialog, Search bar -> Search view) | Outgoing container bounds & corner radius morph continuously into incoming container while inner content cross-fades | CSS View Transitions API (`view-transition-name`), FLIP, or Motion `layoutId` |
| **2. Forward & Backward (Shared Axis)** | Sibling steps or hierarchical drill-down (Onboarding stepper, Settings sub-page, Date month switch) | Both views slide along a shared **X** (horizontal), **Y** (vertical), or **Z** (depth scale `0.92 -> 1.0`) axis (`30px` subtle travel) paired with opacity fade | `translateX(±30px)` + opacity fade using `--md-sys-motion-spatial-default` & `--md-sys-motion-effects-default` |
| **3. Lateral (Fade Through)** | Unrelated top-level destinations without spatial hierarchy (Switching tabs in Bottom Nav Bar or Nav Rail) | Outgoing view fades out cleanly (`100ms`), incoming view fades in (`200ms`) with subtle `0.96 -> 1.0` scale-up | Never slide unrelated top-level destinations horizontally! |
| **4. Top-Level (Fade)** | Entering/exiting elements within screen bounds (Dialogs, Menus, Snackbars, Tooltips, Scrims) | Subtle scale (`0.92 -> 1.0` for dialogs/menus) + fast opacity fade (`150ms-200ms` enter, `75ms-150ms` exit) | `@keyframes` with `--md-sys-motion-effects-fast` |

### 3.1 Element Choreography Categories (`styles/motion/transitions/applying-transitions`)
During any screen or container transition, classify every UI element into one of **3 choreography roles**:
1. **Persistent Elements:** Start and end on screen (shared card/image container, Top App Bar, Navigation Rail, FAB). They morph size/position/shape continuously as visual anchors so users never lose orientation.
2. **Outgoing Elements:** Exit the screen cleanly first (`fade-out` in the first `30–35%` of duration, e.g., `90–150ms` via `--md-sys-motion-exit-accelerate`) to clear visual space.
3. **Incoming Elements:** Enter into the cleared space (`fade-in` across the remaining `65–70%` of duration via `--md-sys-motion-effects-default` + `--md-sys-motion-spatial-default`) using **Fade**, **Cross-Fade**, or **Fade-Through** sequencing.

### 3.2 Enter vs. Exit Choreography & Interruption Rules
1. **Enter longer, Exit shorter:** Entering overlays use `350ms–500ms` spatial; dismissing uses `150ms–200ms` (`--md-sys-motion-exit-accelerate`) so the UI never feels sluggish when closing.
2. **Interruptibility:** Never lock user input during an animation. Transitions must smoothly reverse or redirect mid-flight if the user clicks again.
3. **No staggered waterfall abuse:** Avoid excessive 10-item staggered list delays (`> 250ms` total) on dashboards — keep stagger subtle (`20ms–30ms` cap, max 4–5 visible cards).

---

## 4. Shape Morphing, Performance & Reduced Motion

### 4.1 Expressive Shape Morph CSS Pattern
```css
[data-m3-motion="expressive"] .md-btn {
  border-radius: var(--md-sys-shape-corner-full);
  transition:
    border-radius var(--md-sys-motion-spatial-fast),
    background-color var(--md-sys-motion-effects-fast),
    box-shadow var(--md-sys-motion-effects-fast);
}
[data-m3-motion="expressive"] .md-btn:active {
  border-radius: var(--md-sys-shape-corner-small);
}
```

### 4.2 Strict Performance & Accessibility Rules
- **NEVER write `transition: all ...`:** Always specify exact properties (`transform`, `opacity`, `background-color`, `border-color`, `border-radius`, `box-shadow`).
- **Compositor-friendly properties:** Animate `transform` and `opacity` instead of `top`, `left`, `margin`, or `width`/`height` to stay at 60-120fps.
- **Mandatory Reduced Motion:** Always honor `@media (prefers-reduced-motion: reduce)` — disable spatial translation, bounce, parallax, and shape morphing; fall back to clean `150ms` opacity fades.
