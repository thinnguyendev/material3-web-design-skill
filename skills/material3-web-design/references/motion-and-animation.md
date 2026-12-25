# Material 3 Motion & Animation Reference

Material Design 3 uses a **Motion Physics System** (introduced in May 2025 with M3 Expressive) with two global schemes: **Standard** (default, functional, minimal bounce) and **Expressive** (opt-in, springy overshoot for spatial movement).

Set the scheme once at the document root (`data-m3-motion="standard"` or `data-m3-motion="expressive"`). Components always reference semantic motion tokens, never hardcoded curves.

---

## 1. Spatial vs. Effects Tokens

Every animation falls into one of two categories:

- **Spatial (`*-spatial`):** Animates geometry or position (`transform`, `translate`, `scale`, `rotate`, `width`, `height`, `border-radius`). Allowed to overshoot slightly in Expressive mode.
- **Effects (`*-effects`):** Animates non-spatial visual attributes (`opacity`, `color`, `background-color`, `border-color`, `box-shadow`). **Must NEVER overshoot** (damping = 1.0).

---

## 2. Official Web CSS Curves & Durations (from m3.material.io)

### Standard Scheme (Default - Utilitarian / Dashboards / Productivity)

| Token | CSS `cubic-bezier(...)` | Duration | Use Case |
| :--- | :--- | :--- | :--- |
| `--md-sys-motion-spatial-fast` | `cubic-bezier(0.27, 1.06, 0.18, 1.00)` | `350ms` | Switches, checkboxes, chips, button press morph, small toggles |
| `--md-sys-motion-spatial-default` | `cubic-bezier(0.27, 1.06, 0.18, 1.00)` | `500ms` | Dialogs, menus, bottom sheets, nav drawer, cards expanding |
| `--md-sys-motion-spatial-slow` | `cubic-bezier(0.27, 1.06, 0.18, 1.00)` | `750ms` | Full-screen transitions, multi-pane layout shifts |
| `--md-sys-motion-effects-fast` | `cubic-bezier(0.31, 0.94, 0.34, 1.00)` | `150ms` | Hover state layers, icon color/fill, focus rings, tooltips |
| `--md-sys-motion-effects-default` | `cubic-bezier(0.34, 0.80, 0.34, 1.00)` | `200ms` | Top app bar scroll tint, scrim fade, tab underline color |
| `--md-sys-motion-effects-slow` | `cubic-bezier(0.34, 0.88, 0.34, 1.00)` | `300ms` | Theme switch, full-screen backdrop fade |

### Expressive Scheme (Opt-In - Hero / Consumer / Editorial)

| Token | CSS `cubic-bezier(...)` | Duration | Use Case |
| :--- | :--- | :--- | :--- |
| `--md-sys-motion-spatial-fast` | `cubic-bezier(0.42, 1.67, 0.21, 0.90)` | `350ms` | Playful buttons, toggle pills, chip selection, FAB press |
| `--md-sys-motion-spatial-default` | `cubic-bezier(0.38, 1.21, 0.22, 1.00)` | `500ms` | Sheets, modals, expandable cards, floating toolbars |
| `--md-sys-motion-spatial-slow` | `cubic-bezier(0.39, 1.29, 0.35, 0.98)` | `650ms` | Page-level container transforms, large layout choreography |
| `--md-sys-motion-effects-fast` | `cubic-bezier(0.31, 0.94, 0.34, 1.00)` | `150ms` | Hover/focus state layers (identical to Standard; no bounce) |
| `--md-sys-motion-effects-default` | `cubic-bezier(0.34, 0.80, 0.34, 1.00)` | `200ms` | Color/opacity transitions (no bounce) |
| `--md-sys-motion-effects-slow` | `cubic-bezier(0.34, 0.88, 0.34, 1.00)` | `300ms` | Large opacity fades (no bounce) |

---

## 3. Enter vs. Exit Choreography & Legacy Transition Curves

When elements enter or exit the viewport (dialogs, snackbars, bottom sheets, drawers):

- **Enter is longer** (`350ms-500ms`) so users notice what arrived.
- **Exit is shorter** (`150ms-200ms`) so dismissing feels crisp and never blocks the next task.
- **Permanent exit** (dismissing a toast or deleting an item) accelerates off-screen: `cubic-bezier(0.3, 0.0, 0.8, 0.15)` (`200ms`).
- **Temporary exit** (collapsing a drawer that can be recalled) eases to rest off-screen using the default spatial token.

---

## 4. M3 Expressive Shape Morphing

In Expressive mode, interactive controls (buttons, icon buttons, toggle buttons) can subtly morph corner radius on press or selection:

```css
[data-m3-motion="expressive"] .md-button {
  border-radius: var(--md-sys-shape-corner-full);
  transition:
    border-radius var(--md-sys-motion-spatial-fast),
    background-color var(--md-sys-motion-effects-fast),
    box-shadow var(--md-sys-motion-effects-fast);
}

[data-m3-motion="expressive"] .md-button:active {
  border-radius: var(--md-sys-shape-corner-small);
}
```

---

## 5. Performance & Accessibility Rules

1. **Never use `transition: all ...`:** Always list explicit properties (`transform`, `opacity`, `background-color`, `border-radius`, `box-shadow`).
2. **GPU-only layout motion:** Animate `transform` and `opacity` instead of `top`, `left`, `margin`, or `width` whenever possible.
3. **Reduced motion is mandatory:** Always include:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 150ms !important;
    transition-timing-function: cubic-bezier(0.31, 0.94, 0.34, 1.00) !important;
    scroll-behavior: auto !important;
  }
}
```

4. **Framer Motion / Motion library springs (React):** When using JS spring physics instead of CSS bezier approximations, map Expressive spatial tokens to spring configs (`stiffness: 800, damping: 32` for fast; `stiffness: 380, damping: 28` for default) and Standard spatial tokens to critically damped springs (`dampingRatio: 0.9-1.0`).
