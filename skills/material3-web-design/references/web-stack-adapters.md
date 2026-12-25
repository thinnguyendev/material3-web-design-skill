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

.md-btn:disabled {
  background: color-mix(in srgb, var(--md-sys-color-on-surface) 12%, transparent);
  color: color-mix(in srgb, var(--md-sys-color-on-surface) 38%, transparent);
  box-shadow: var(--md-sys-elevation-0);
  pointer-events: none;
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
  padding-block-end: 96px; /* Clearance for 80px bottom Navigation Bar */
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
          backgroundColor: 'var(--md-sys-color-surface-container-high)',
          boxShadow: 'var(--md-sys-elevation-3)',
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
      styleOverrides: {
        paper: {
          borderRadius: 4,
          backgroundColor: 'var(--md-sys-color-surface-container)',
          boxShadow: 'var(--md-sys-elevation-2)',
        },
      },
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
