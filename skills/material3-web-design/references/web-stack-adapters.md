# Web Stack Adapters (Vanilla CSS, Tailwind CSS v4/v3, React MUI, Motion)

Always treat `assets/m3-tokens.css` as the single source of truth across every web stack so tokens never drift between stylesheets, utility classes, and JS components.

---

## 1. Vanilla HTML / CSS / CSS Modules

Import `m3-tokens.css` once at root and set global attributes on `<html>`:

```html
<html lang="en" dir="ltr" data-theme="light" data-contrast="standard" data-m3-motion="standard" data-m3-density="0">
```

Canonical M3 Button with state layer, logical RTL padding, optical hit target, and optional Expressive press morph:

```css
.md-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--md-sys-measurement-space-100);
  min-height: calc(40px + var(--md-sys-density-step));
  padding-inline: var(--md-sys-measurement-space-200);
  border: none;
  border-radius: var(--md-sys-shape-corner-full);
  background: var(--md-sys-color-primary);
  color: var(--md-sys-color-on-primary);
  font: var(--md-sys-typescale-label-large);
  letter-spacing: var(--md-sys-typescale-label-large-tracking);
  cursor: pointer;
  overflow: hidden;
  transition:
    box-shadow var(--md-sys-motion-effects-fast),
    border-radius var(--md-sys-motion-spatial-fast);
}

/* Extend touch hit area to 48x48px without enlarging visual height */
.md-btn::after {
  content: "";
  position: absolute;
  inset-block: -4px;
  inset-inline: 0;
}

/* State Layer */
.md-btn::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: currentColor;
  opacity: 0;
  pointer-events: none;
  transition: opacity var(--md-sys-motion-effects-fast);
}

.md-btn:hover::before { opacity: var(--md-sys-state-hover-opacity); }
.md-btn:focus-visible {
  outline: var(--md-sys-state-focus-indicator-thickness) solid var(--md-sys-color-secondary);
  outline-offset: var(--md-sys-state-focus-indicator-offset);
}
.md-btn:focus-visible::before { opacity: var(--md-sys-state-focus-opacity); }
.md-btn:active::before { opacity: var(--md-sys-state-pressed-opacity); }

[data-m3-motion="expressive"] .md-btn:active {
  border-radius: var(--md-sys-shape-corner-small);
}

/* Square Button Variant + Toggleable Shape Morph (Round <-> Square) */
.md-btn[data-shape="square"] { border-radius: var(--md-sys-shape-corner-medium); }
.md-btn[data-shape="round"][aria-pressed="true"] { border-radius: var(--md-sys-shape-corner-medium); }
.md-btn[data-shape="square"][aria-pressed="true"] { border-radius: var(--md-sys-shape-corner-full); }

/* Connected Button Group (Asymmetric outer full + inner 8px corners, 2px gap, RTL-safe) */
.md-connected-group {
  display: inline-flex;
  gap: var(--md-sys-measurement-space-25); /* 2px */
}
.md-connected-group > .md-btn {
  border-radius: var(--md-sys-shape-corner-small); /* 8px inner */
}
.md-connected-group > .md-btn:first-child {
  border-start-start-radius: var(--md-sys-shape-corner-full);
  border-end-start-radius: var(--md-sys-shape-corner-full);
}
.md-connected-group > .md-btn:last-child {
  border-start-end-radius: var(--md-sys-shape-corner-full);
  border-end-end-radius: var(--md-sys-shape-corner-full);
}
.md-connected-group > .md-btn[aria-pressed="true"] {
  border-radius: var(--md-sys-shape-corner-full);
  background: var(--md-sys-color-secondary-container);
  color: var(--md-sys-color-on-secondary-container);
}

/* Split Button (Leading action + 2px gap + trailing morphing chevron) */
.md-split-btn {
  display: inline-flex;
  gap: var(--md-sys-measurement-space-25); /* 2px */
}
.md-split-btn__lead {
  border-start-start-radius: var(--md-sys-shape-corner-full);
  border-end-start-radius: var(--md-sys-shape-corner-full);
  border-start-end-radius: var(--md-sys-shape-corner-extra-small); /* 4px facing */
  border-end-end-radius: var(--md-sys-shape-corner-extra-small);
}
.md-split-btn__menu {
  border-start-start-radius: var(--md-sys-shape-corner-extra-small); /* 4px facing */
  border-end-start-radius: var(--md-sys-shape-corner-extra-small);
  border-start-end-radius: var(--md-sys-shape-corner-full);
  border-end-end-radius: var(--md-sys-shape-corner-full);
  transition: border-radius var(--md-sys-motion-spatial-fast);
}
.md-split-btn__menu[aria-expanded="true"] {
  border-radius: var(--md-sys-shape-corner-full);
}
.md-split-btn__menu[aria-expanded="true"] .md-icon {
  transform: rotate(180deg);
  transition: transform var(--md-sys-motion-spatial-fast);
}

/* Expressive Segmented List (16px outer ends, 4px inner touching corners, 2px gap) */
.md-segmented-list {
  display: grid;
  gap: var(--md-sys-measurement-space-25); /* 2px */
}
.md-segmented-list > li {
  background: var(--md-sys-color-surface-container-low);
  border-radius: var(--md-sys-shape-corner-extra-small); /* 4px inner */
  transition: border-radius var(--md-sys-motion-spatial-fast), background-color var(--md-sys-motion-effects-fast);
}
.md-segmented-list > li:first-child {
  border-start-start-radius: var(--md-sys-shape-corner-large); /* 16px */
  border-start-end-radius: var(--md-sys-shape-corner-large);
}
.md-segmented-list > li:last-child {
  border-end-start-radius: var(--md-sys-shape-corner-large);
  border-end-end-radius: var(--md-sys-shape-corner-large);
}
.md-segmented-list > li[aria-selected="true"] {
  border-radius: var(--md-sys-shape-corner-large);
  background: var(--md-sys-color-secondary-container);
  color: var(--md-sys-color-on-secondary-container);
}

/* Canonical Inline Alert Box (Error / Info / Warning) */
.md-alert {
  display: flex;
  align-items: flex-start;
  gap: var(--md-sys-measurement-space-150);
  padding: var(--md-sys-measurement-space-200);
  border-radius: var(--md-sys-shape-corner-medium);
  background: var(--md-sys-color-secondary-container);
  color: var(--md-sys-color-on-secondary-container);
  font: var(--md-sys-typescale-body-medium);
}
.md-alert[data-tone="error"] {
  background: var(--md-sys-color-error-container);
  color: var(--md-sys-color-on-error-container);
}
.md-alert__title {
  margin: 0 0 var(--md-sys-measurement-space-50);
  font: var(--md-sys-typescale-title-small);
}

/* Canonical M3 Snackbar (Single active toast, safe-area + mobile navbar aware) */
.md-snackbar {
  position: fixed;
  inset-block-end: calc(var(--md-sys-measurement-space-300) + env(safe-area-inset-bottom));
  inset-inline-start: var(--md-sys-measurement-space-300);
  z-index: var(--md-sys-z-snackbar);
  display: flex;
  align-items: center;
  gap: var(--md-sys-measurement-space-100);
  min-height: 48px;
  max-width: min(560px, calc(100vw - 32px));
  padding: var(--md-sys-measurement-space-150) var(--md-sys-measurement-space-200);
  border-radius: var(--md-sys-shape-corner-extra-small);
  background: var(--md-sys-color-inverse-surface);
  color: var(--md-sys-color-inverse-on-surface);
  box-shadow: var(--md-sys-elevation-3);
  font: var(--md-sys-typescale-body-medium);
}
.md-snackbar__action {
  color: var(--md-sys-color-inverse-primary);
  font: var(--md-sys-typescale-label-large);
}
@media (max-width: 599px) {
  /* Invariant full-width anchor 16px above Bottom Nav Bar — NEVER push snackbar to 168px above FAB! */
  .md-snackbar {
    inset-inline: var(--md-sys-measurement-space-200);
    inset-block-end: calc(var(--md-nav-bar-height, 80px) + var(--md-sys-measurement-space-200) + env(safe-area-inset-bottom));
    max-width: none;
  }
  /* Official M3 Scaffold coordination: FAB smoothly lifts UP 12px above an active Snackbar (zero tab-switch jump!) */
  .md-fab,
  md-fab {
    position: fixed;
    inset-inline-end: var(--md-sys-measurement-space-200);
    inset-block-end: calc(var(--md-nav-bar-height, 80px) + var(--md-sys-measurement-space-200) + env(safe-area-inset-bottom));
    transition: transform var(--md-sys-motion-spatial-fast);
  }
  body:has(.md-snackbar[data-state="open"]) .md-fab,
  body:has(.md-snackbar[data-state="open"]) md-fab,
  body:has(output.md-snackbar:not([hidden])) md-fab {
    transform: translateY(calc(-1 * (var(--md-snackbar-height, 48px) + 12px)));
  }
  /* Note: On top-level Navigation Bar tab switch, dismiss non-actionable view-scoped snackbars cleanly (150ms). */
}

/* M3 Notification & Overlay Enter / Exit Keyframes */
@keyframes md-snackbar-enter {
  from { opacity: 0; transform: translateY(16px) scale(0.96); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes md-snackbar-exit {
  from { opacity: 1; transform: translateY(0); }
  to   { opacity: 0; transform: translateY(12px); }
}
@keyframes md-dialog-enter {
  from { opacity: 0; transform: scale(0.92); }
  to   { opacity: 1; transform: scale(1); }
}
@keyframes md-dialog-exit {
  from { opacity: 1; transform: scale(1); }
  to   { opacity: 0; transform: scale(0.96); }
}
.md-snackbar[data-state="open"] {
  animation: md-snackbar-enter var(--md-sys-motion-spatial-fast) both;
}
.md-snackbar[data-state="closing"] {
  animation: md-snackbar-exit var(--md-sys-motion-exit-accelerate) forwards;
}
.md-dialog[data-state="open"] {
  animation: md-dialog-enter var(--md-sys-motion-spatial-fast) both;
}
.md-dialog[data-state="closing"] {
  animation: md-dialog-exit 150ms var(--md-sys-motion-easing-emphasized-accelerate) forwards;
}

/* Crisp Popup / Dialog / Menu Separation (Light & Dark — Zero Blending!) */
dialog.md-dialog {
  width: min(560px, calc(100vw - 48px));
  padding: var(--md-sys-measurement-space-300);
  border: 1px solid var(--md-sys-color-outline-variant);
  border-radius: var(--md-sys-shape-corner-extra-large);
  background: var(--md-sys-color-surface-container-lowest); /* Crisp bright modal over dimmed Light tables */
  color: var(--md-sys-color-on-surface);
  box-shadow: var(--md-sys-elevation-3);
  overscroll-behavior: contain;
}
[data-theme="dark"] dialog.md-dialog {
  background: var(--md-sys-color-surface-container-high); /* Elevated Tone 17 above Dark canvas */
}
dialog.md-dialog::backdrop {
  background: var(--md-sys-color-scrim-overlay); /* True 32% Light / 48% Dark scrim */
}

.md-menu,
.md-popover {
  min-width: 112px;
  max-width: 280px;
  padding-block: var(--md-sys-measurement-space-100);
  border: 1px solid var(--md-sys-color-outline-variant);
  border-radius: var(--md-sys-shape-corner-extra-small); /* or 16px Expressive */
  background: var(--md-sys-color-surface-container-lowest);
  color: var(--md-sys-color-on-surface);
  box-shadow: var(--md-sys-elevation-2);
  overscroll-behavior: contain;
}
[data-theme="dark"] .md-menu,
[data-theme="dark"] .md-popover {
  background: var(--md-sys-color-surface-container-high);
}

/* @material/web (<md-dialog>, <md-menu>, <md-outlined-select>) Crisp Separation Override */
/* CRITICAL: keep --md-sys-color-scrim: #000000 (solid!) in m3-tokens.css so md-dialog renders full 32% scrim */
/* Note: never apply CSS filter/transform directly on <md-dialog> host (breaks fixed backdrop containment) */
md-dialog {
  --md-dialog-container-color: var(--md-sys-color-surface-container-lowest);
  --md-dialog-container-shape: var(--md-sys-shape-corner-extra-large);
  --md-sys-color-scrim: #000000;
}
[data-theme="dark"] md-dialog {
  --md-dialog-container-color: var(--md-sys-color-surface-container-high);
}
md-menu,
md-outlined-select::part(menu),
md-filled-select::part(menu) {
  --md-menu-container-color: var(--md-sys-color-surface-container-lowest);
  --md-elevation-level: 2;
}
[data-theme="dark"] md-menu,
[data-theme="dark"] md-outlined-select::part(menu),
[data-theme="dark"] md-filled-select::part(menu) {
  --md-menu-container-color: var(--md-sys-color-surface-container-high);
}
@media (prefers-reduced-motion: reduce) {
  @keyframes md-snackbar-enter { from { opacity: 0; } to { opacity: 1; } }
  @keyframes md-snackbar-exit  { from { opacity: 1; } to { opacity: 0; } }
  @keyframes md-dialog-enter   { from { opacity: 0; } to { opacity: 1; } }
  @keyframes md-dialog-exit    { from { opacity: 1; } to { opacity: 0; } }
}

.md-btn:disabled {
  background: color-mix(in srgb, var(--md-sys-color-on-surface) 12%, transparent);
  color: color-mix(in srgb, var(--md-sys-color-on-surface) 38%, transparent);
  box-shadow: var(--md-sys-elevation-0);
  pointer-events: none;
}

/* Desktop Navigation Drawer Footer: Zero-Wrap, Zero-Shift Theme Toggle Slot */
.md-drawer-footer {
  margin-block-start: auto;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: var(--md-sys-measurement-space-100);
  padding-inline: var(--md-sys-measurement-space-100);
}
.md-drawer-footer > [data-action="theme"] {
  width: 100%;
  min-height: 48px;
  justify-content: flex-start;
}
```

#### Zero-Re-Render Theme Toggle Pattern (Never Reload `<main>` or Filters!)

```js
// Flip data-theme in place — CSS tokens update the entire app instantly with ZERO DOM teardown!
function toggleTheme(btn) {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try { localStorage.setItem("m3-theme", next); } catch {}
  // Surgically update ONLY the toggle button's own icon/label/ARIA (never call render()!)
  const isDark = next === "dark";
  const label = isDark ? "Light mode" : "Dark mode";
  btn.setAttribute("aria-pressed", String(isDark));
  btn.setAttribute("aria-label", label);
  const iconEl = btn.querySelector(".md-icon");
  if (iconEl) iconEl.textContent = isDark ? "light_mode" : "dark_mode";
  const textEl = btn.querySelector("[data-theme-label]");
  if (textEl) textEl.textContent = label;
}
```

### Canonical Adaptive Scaffold (Nav Rail / Drawer + Balanced Main Content)

Use a CSS Grid Scaffold so `<main>` always fills 100% of remaining space beside navigation (never pin a `max-width` `<main>` to the left with `margin-inline-start` leaving empty space on the right):

```css
.md-scaffold {
  display: grid;
  grid-template-columns: minmax(0, 1fr); /* Compact (<600px): single pane + bottom nav */
  min-height: 100dvh;
  background: var(--md-sys-color-surface);
}

.md-main {
  min-width: 0;
  padding: var(--md-sys-measurement-space-200);
  padding-block-end: calc(88px + env(safe-area-inset-bottom)); /* Mandatory clearance for fixed mobile Navigation Bar */
}

/* Canonical Mobile Top App Bar (Single 64px sticky bar, zero double-header clutter) */
.md-top-app-bar {
  position: sticky;
  top: 0;
  z-index: var(--md-sys-z-appbar);
  display: flex;
  align-items: center;
  gap: var(--md-sys-measurement-space-50);
  min-height: calc(64px + env(safe-area-inset-top));
  padding-block-start: env(safe-area-inset-top);
  padding-inline: var(--md-sys-measurement-space-50);
  background: var(--md-sys-color-surface);
  color: var(--md-sys-color-on-surface);
  transition: background-color var(--md-sys-motion-effects-default);
}

.md-top-app-bar[data-scrolled="true"] {
  background: var(--md-sys-color-surface-container);
  box-shadow: var(--md-sys-elevation-2);
}

.md-top-app-bar__title {
  flex: 1;
  min-width: 0; /* Never pushes trailing icons off-screen on 320-375px phones */
  padding-inline: var(--md-sys-measurement-space-150);
  font: var(--md-sys-typescale-title-large);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.md-top-app-bar__actions {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
}

/* Canonical Mobile Bottom Navigation Bar (3-5 items, safe-area aware) */
.md-nav-bar {
  position: fixed;
  inset-block-end: 0;
  inset-inline: 0;
  z-index: var(--md-sys-z-nav);
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  min-height: calc(64px + env(safe-area-inset-bottom));
  padding-block: var(--md-sys-measurement-space-100) calc(var(--md-sys-measurement-space-100) + env(safe-area-inset-bottom));
  background: var(--md-sys-color-surface-container);
  box-shadow: var(--md-sys-elevation-2);
}

.md-nav-bar__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--md-sys-measurement-space-50);
  min-height: 48px;
  color: var(--md-sys-color-on-surface-variant);
  font: var(--md-sys-typescale-label-medium);
  text-decoration: none;
}

.md-nav-bar__pill {
  display: grid;
  place-items: center;
  width: 56px;
  height: 32px;
  border-radius: var(--md-sys-shape-corner-full);
  transition: background-color var(--md-sys-motion-effects-fast);
}

.md-nav-bar__item[aria-current="page"] {
  color: var(--md-sys-color-on-surface);
  font: var(--md-sys-typescale-label-medium-emphasized);
}

.md-nav-bar__item[aria-current="page"] .md-nav-bar__pill {
  background: var(--md-sys-color-secondary-container);
  color: var(--md-sys-color-on-secondary-container);
}

/* Dashboard / multi-pane: fills 100% fluidly; single-pane forms/reading: add max-width: 840px */
.md-main-inner {
  width: 100%;
  margin-inline: auto;
}

@media (min-width: 600px) {
  .md-scaffold {
    grid-template-columns: 88px minmax(0, 1fr); /* Medium/Expanded: Collapsed Navigation Rail */
  }
  .md-nav-rail {
    position: sticky;
    top: 0;
    height: 100dvh;
    background: var(--md-sys-color-surface-container-low);
  }
  .md-main {
    padding: var(--md-sys-measurement-space-300);
  }
}

@media (min-width: 1200px) {
  .md-scaffold {
    grid-template-columns: 256px minmax(0, 1fr); /* Large/XL: Expanded Rail / Standard Drawer */
  }
  .md-main {
    padding: var(--md-sys-measurement-space-300) var(--md-sys-measurement-space-400);
  }
}
```

### Canonical Adaptive Data Table (Desktop Table -> Mobile Card/List with Always-Visible Actions)

Never force horizontal scrolling on Compact (`<600px`) for record tables (posts, orders, users). Render a clean semantic `<table>` on Expanded+ (`>=840px`) and automatically transform rows into zero-overflow stacked M3 cards with visible actions + a dedicated mobile Sort control below `840px`:

```css
.md-table-wrap {
  width: 100%;
  border-radius: var(--md-sys-shape-corner-medium);
  border: 1px solid var(--md-sys-color-outline-variant);
  background: var(--md-sys-color-surface-container-lowest);
  overflow: hidden;
}

.md-table-mobile-sort { display: none; }

.md-table {
  width: 100%;
  border-collapse: collapse;
  font-variant-numeric: tabular-nums;
}

.md-table th {
  height: 56px;
  padding-inline: var(--md-sys-measurement-space-200);
  background: var(--md-sys-color-surface-container-low);
  color: var(--md-sys-color-on-surface-variant);
  font: var(--md-sys-typescale-label-medium);
  text-align: start;
}

.md-table td {
  min-height: 52px;
  padding: var(--md-sys-measurement-space-150) var(--md-sys-measurement-space-200);
  border-top: 1px solid var(--md-sys-color-outline-variant);
}

.md-table :is(th, td)[data-numeric="true"] { text-align: end; }
.md-table :is(th, td)[data-actions="true"] { text-align: end; width: 1%; white-space: nowrap; }

/* Compact & Medium (<840px): Transform to stacked M3 list cards — ZERO horizontal scroll */
@media (max-width: 839px) {
  .md-table-mobile-sort {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--md-sys-measurement-space-100);
    margin-block-end: var(--md-sys-measurement-space-150);
  }
  .md-table-wrap { border: 0; background: transparent; overflow: visible; }
  .md-table, .md-table tbody { display: grid; gap: var(--md-sys-measurement-space-100); }
  .md-table thead { display: none; } /* Replaced by .md-table-mobile-sort */
  .md-table tbody tr {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: var(--md-sys-measurement-space-100) var(--md-sys-measurement-space-150);
    padding: var(--md-sys-measurement-space-200);
    border-radius: var(--md-sys-shape-corner-medium);
    background: var(--md-sys-color-surface-container-lowest);
    border: 1px solid var(--md-sys-color-outline-variant);
  }
  .md-table td { border: 0; padding: 0; min-height: auto; text-align: start !important; }
  .md-table td[data-primary="true"] { grid-column: 1; min-width: 0; }
  /* Action buttons pinned top-end (or full-width bottom row) — ALWAYS visible on mobile */
  .md-table td[data-actions="true"] { grid-column: 2; grid-row: 1; align-self: start; }
  .md-table td[data-metric="true"] {
    display: inline-flex;
    align-items: center;
    gap: var(--md-sys-measurement-space-50);
    font: var(--md-sys-typescale-body-small);
    color: var(--md-sys-color-on-surface-variant);
  }
  .md-table td[data-metric="true"]::before {
    content: attr(data-label);
    color: var(--md-sys-color-on-surface-variant);
  }
}
```

---

## 2. Tailwind CSS (v4 `@theme` & v3 `tailwind.config.js`)

**Never use raw Tailwind palette utilities** (`bg-blue-600`, `text-gray-500`, `border-slate-200`, `rounded-xl`, `shadow-lg`) inside components. Bind every M3 semantic token into Tailwind so utility classes remain 100% M3-compliant.

### Tailwind v4 (`globals.css`)

```css
@import "tailwindcss";
@import "./m3-tokens.css";

@theme {
  /* Accent & Fixed Color Roles */
  --color-primary: var(--md-sys-color-primary);
  --color-on-primary: var(--md-sys-color-on-primary);
  --color-primary-container: var(--md-sys-color-primary-container);
  --color-on-primary-container: var(--md-sys-color-on-primary-container);
  --color-primary-fixed: var(--md-sys-color-primary-fixed);
  --color-on-primary-fixed: var(--md-sys-color-on-primary-fixed);

  --color-secondary: var(--md-sys-color-secondary);
  --color-on-secondary: var(--md-sys-color-on-secondary);
  --color-secondary-container: var(--md-sys-color-secondary-container);
  --color-on-secondary-container: var(--md-sys-color-on-secondary-container);

  --color-tertiary: var(--md-sys-color-tertiary);
  --color-on-tertiary: var(--md-sys-color-on-tertiary);
  --color-tertiary-container: var(--md-sys-color-tertiary-container);
  --color-on-tertiary-container: var(--md-sys-color-on-tertiary-container);

  --color-error: var(--md-sys-color-error);
  --color-on-error: var(--md-sys-color-on-error);
  --color-error-container: var(--md-sys-color-error-container);
  --color-on-error-container: var(--md-sys-color-on-error-container);

  /* Extended Semantic Status Roles */
  --color-success: var(--md-sys-color-success);
  --color-on-success: var(--md-sys-color-on-success);
  --color-success-container: var(--md-sys-color-success-container);
  --color-on-success-container: var(--md-sys-color-on-success-container);
  --color-warning: var(--md-sys-color-warning);
  --color-on-warning: var(--md-sys-color-on-warning);
  --color-warning-container: var(--md-sys-color-warning-container);
  --color-on-warning-container: var(--md-sys-color-on-warning-container);
  --color-info: var(--md-sys-color-info);
  --color-on-info: var(--md-sys-color-on-info);
  --color-info-container: var(--md-sys-color-info-container);
  --color-on-info-container: var(--md-sys-color-on-info-container);

  /* Surface Hierarchy & Utilities */
  --color-surface: var(--md-sys-color-surface);
  --color-surface-dim: var(--md-sys-color-surface-dim);
  --color-surface-bright: var(--md-sys-color-surface-bright);
  --color-surface-lowest: var(--md-sys-color-surface-container-lowest);
  --color-surface-low: var(--md-sys-color-surface-container-low);
  --color-surface-container: var(--md-sys-color-surface-container);
  --color-surface-high: var(--md-sys-color-surface-container-high);
  --color-surface-highest: var(--md-sys-color-surface-container-highest);
  --color-on-surface: var(--md-sys-color-on-surface);
  --color-on-surface-variant: var(--md-sys-color-on-surface-variant);
  --color-outline: var(--md-sys-color-outline);
  --color-outline-variant: var(--md-sys-color-outline-variant);
  --color-inverse-surface: var(--md-sys-color-inverse-surface);
  --color-inverse-on-surface: var(--md-sys-color-inverse-on-surface);
  --color-inverse-primary: var(--md-sys-color-inverse-primary);

  /* Complete 10-Step Shape Tokens */
  --radius-none: var(--md-sys-shape-corner-none);
  --radius-xs: var(--md-sys-shape-corner-extra-small);
  --radius-sm: var(--md-sys-shape-corner-small);
  --radius-md: var(--md-sys-shape-corner-medium);
  --radius-lg: var(--md-sys-shape-corner-large);
  --radius-lg-inc: var(--md-sys-shape-corner-large-increased);
  --radius-xl: var(--md-sys-shape-corner-extra-large);
  --radius-xl-inc: var(--md-sys-shape-corner-extra-large-increased);
  --radius-2xl: var(--md-sys-shape-corner-extra-extra-large);
  --radius-full: var(--md-sys-shape-corner-full);

  /* Elevation Shadows */
  --shadow-m3-0: var(--md-sys-elevation-0);
  --shadow-m3-1: var(--md-sys-elevation-1);
  --shadow-m3-2: var(--md-sys-elevation-2);
  --shadow-m3-3: var(--md-sys-elevation-3);
  --shadow-m3-4: var(--md-sys-elevation-4);
  --shadow-m3-5: var(--md-sys-elevation-5);

  /* Official 5 M3 Window Breakpoints */
  --breakpoint-md: 600px;
  --breakpoint-lg: 840px;
  --breakpoint-xl: 1200px;
  --breakpoint-2xl: 1600px;
}
```

### Tailwind v3 (`tailwind.config.js`)
Map the exact same CSS variables under `theme.extend.colors`, `theme.extend.borderRadius`, `theme.extend.boxShadow`, and `theme.screens: { md: '600px', lg: '840px', xl: '1200px', '2xl': '1600px' }`.

---

## 3. React + MUI (`@mui/material` v6 / v7)

MUI defaults still carry Material Design 2 geometry (`36px` ALL-CAPS buttons, `4px` corners, heavy paper shadows). Override `createTheme` to enforce authentic M3 tokens, breakpoints, and anatomy:

```ts
import { createTheme } from '@mui/material/styles';

export const m3Theme = createTheme({
  cssVariables: true,
  breakpoints: {
    values: { xs: 0, sm: 600, md: 840, lg: 1200, xl: 1600 },
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: 'var(--md-ref-typeface-plain)',
    h1: { font: 'var(--md-sys-typescale-display-large)', letterSpacing: '-0.25px' },
    h2: { font: 'var(--md-sys-typescale-headline-large)' },
    h3: { font: 'var(--md-sys-typescale-headline-medium)' },
    h4: { font: 'var(--md-sys-typescale-headline-small)' },
    h5: { font: 'var(--md-sys-typescale-title-large)' },
    h6: { font: 'var(--md-sys-typescale-title-medium)', letterSpacing: '0.15px' },
    body1: { font: 'var(--md-sys-typescale-body-large)', letterSpacing: '0.5px' },
    body2: { font: 'var(--md-sys-typescale-body-medium)', letterSpacing: '0.25px' },
    caption: { font: 'var(--md-sys-typescale-body-small)', letterSpacing: '0.4px' },
    button: {
      textTransform: 'none', // CRITICAL: disable legacy M2 ALL CAPS
      fontWeight: 500,
      fontSize: '0.875rem',
      lineHeight: '20px',
      letterSpacing: '0.1px',
    },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          minHeight: 40,
          borderRadius: 9999,
          paddingInline: 16,
          gap: 8,
          transition:
            'box-shadow var(--md-sys-motion-effects-fast), border-radius var(--md-sys-motion-spatial-fast)',
        },
        outlined: {
          borderColor: 'var(--md-sys-color-outline)',
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: { minWidth: 48, minHeight: 48 },
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          borderRadius: 12,
          backgroundColor: 'var(--md-sys-color-surface-container-low)',
          border: '1px solid var(--md-sys-color-outline-variant)',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { height: 32, borderRadius: 8 },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 28,
          padding: 24,
          backgroundColor: 'var(--md-sys-color-surface-container-lowest)',
          border: '1px solid var(--md-sys-color-outline-variant)',
          boxShadow: 'var(--md-sys-elevation-3)',
          '[data-theme="dark"] &': {
            backgroundColor: 'var(--md-sys-color-surface-container-high)',
          },
        },
      },
    },
    MuiBackdrop: {
      styleOverrides: {
        root: {
          backgroundColor: 'var(--md-sys-color-scrim-overlay)',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: 'var(--md-sys-color-surface-container-low)',
          borderColor: 'var(--md-sys-color-outline-variant)',
        },
      },
    },
    MuiMenu: {
      defaultProps: { disableScrollLock: true }, // Prevent background layout jump when opening dropdown menus
      styleOverrides: {
        paper: {
          borderRadius: 4,
          backgroundColor: 'var(--md-sys-color-surface-container-lowest)',
          border: '1px solid var(--md-sys-color-outline-variant)',
          boxShadow: 'var(--md-sys-elevation-2)',
          overscrollBehavior: 'contain',
          '[data-theme="dark"] &': {
            backgroundColor: 'var(--md-sys-color-surface-container-high)',
          },
        },
      },
    },
    MuiSelect: {
      defaultProps: { MenuProps: { disableScrollLock: true } },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          minHeight: 56,
          borderRadius: 4,
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: 'var(--md-sys-color-outline)',
          },
        },
      },
    },
    MuiSwitch: {
      styleOverrides: {
        root: { width: 52, height: 32, padding: 0 },
        track: {
          borderRadius: 9999,
          backgroundColor: 'var(--md-sys-color-surface-container-highest)',
          border: '2px solid var(--md-sys-color-outline)',
          opacity: 1,
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          borderRadius: 4,
          backgroundColor: 'var(--md-sys-color-inverse-surface)',
          color: 'var(--md-sys-color-inverse-on-surface)',
          font: 'var(--md-sys-typescale-body-small)',
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: { borderColor: 'var(--md-sys-color-outline-variant)' },
      },
    },
  },
});
```

---

## 4. Motion / Framer Motion (React Spring Physics Presets)

Map official M3 Spring Physics directly into `motion/react` (or `framer-motion`) transitions:

```ts
export const m3Springs = {
  standard: {
    fastSpatial:    { type: 'spring' as const, stiffness: 1400, damping: 67.3, mass: 1 },
    defaultSpatial: { type: 'spring' as const, stiffness: 700,  damping: 47.6, mass: 1 },
    slowSpatial:    { type: 'spring' as const, stiffness: 300,  damping: 31.2, mass: 1 },
    fastEffects:    { type: 'spring' as const, stiffness: 3800, damping: 123.3, mass: 1 },
    defaultEffects: { type: 'spring' as const, stiffness: 1600, damping: 80.0, mass: 1 },
    slowEffects:    { type: 'spring' as const, stiffness: 800,  damping: 56.6, mass: 1 },
  },
  expressive: {
    fastSpatial:    { type: 'spring' as const, stiffness: 800,  damping: 33.9, mass: 1 },
    defaultSpatial: { type: 'spring' as const, stiffness: 380,  damping: 31.2, mass: 1 },
    slowSpatial:    { type: 'spring' as const, stiffness: 200,  damping: 22.6, mass: 1 },
    fastEffects:    { type: 'spring' as const, stiffness: 3800, damping: 123.3, mass: 1 },
    defaultEffects: { type: 'spring' as const, stiffness: 1600, damping: 80.0, mass: 1 },
    slowEffects:    { type: 'spring' as const, stiffness: 800,  damping: 56.6, mass: 1 },
  },
};
```
