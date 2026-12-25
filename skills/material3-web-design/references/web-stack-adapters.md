# Web Stack Adapters (Vanilla CSS, Tailwind CSS, React MUI)

Use `assets/m3-tokens.css` as the single source of truth across every web stack so tokens never drift between design, CSS, and JS components.

---

## 1. Vanilla HTML / CSS / React CSS Modules

Import `m3-tokens.css` at the application root and set attributes on `<html>`:

```html
<html lang="en" data-theme="light" data-m3-motion="standard">
```

Example M3 Button with state layer:

```css
.md-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--md-sys-space-2);
  height: 40px;
  padding: 0 var(--md-sys-space-4);
  border: none;
  border-radius: var(--md-sys-shape-corner-full);
  background: var(--md-sys-color-primary);
  color: var(--md-sys-color-on-primary);
  font: var(--md-sys-typescale-label-large);
  letter-spacing: 0.1px;
  cursor: pointer;
  overflow: hidden;
  transition:
    box-shadow var(--md-sys-motion-effects-fast),
    border-radius var(--md-sys-motion-spatial-fast);
}

.md-btn::before {
  content: "";
  position: absolute;
  inset: 0;
  background: currentColor;
  opacity: 0;
  transition: opacity var(--md-sys-motion-effects-fast);
  pointer-events: none;
}

.md-btn:hover::before { opacity: var(--md-sys-state-hover-opacity); }
.md-btn:focus-visible { outline: 2px solid var(--md-sys-color-secondary); outline-offset: 2px; }
.md-btn:focus-visible::before { opacity: var(--md-sys-state-focus-opacity); }
.md-btn:active::before { opacity: var(--md-sys-state-pressed-opacity); }
```

---

## 2. Tailwind CSS (v4 `@theme` or v3 `tailwind.config.js`)

Never use raw Tailwind palette classes (`bg-blue-600`, `text-gray-500`, `rounded-xl`, `shadow-lg`) in components. Map semantic M3 tokens into Tailwind utility names so every class stays M3-compliant.

### Tailwind v4 (`globals.css`)

```css
@import "tailwindcss";
@import "./m3-tokens.css";

@theme {
  /* Color roles */
  --color-primary: var(--md-sys-color-primary);
  --color-on-primary: var(--md-sys-color-on-primary);
  --color-primary-container: var(--md-sys-color-primary-container);
  --color-on-primary-container: var(--md-sys-color-on-primary-container);
  --color-secondary: var(--md-sys-color-secondary);
  --color-on-secondary: var(--md-sys-color-on-secondary);
  --color-secondary-container: var(--md-sys-color-secondary-container);
  --color-on-secondary-container: var(--md-sys-color-on-secondary-container);
  --color-tertiary: var(--md-sys-color-tertiary);
  --color-on-tertiary: var(--md-sys-color-on-tertiary);
  --color-error: var(--md-sys-color-error);
  --color-on-error: var(--md-sys-color-on-error);
  --color-surface: var(--md-sys-color-surface);
  --color-surface-lowest: var(--md-sys-color-surface-container-lowest);
  --color-surface-low: var(--md-sys-color-surface-container-low);
  --color-surface-container: var(--md-sys-color-surface-container);
  --color-surface-high: var(--md-sys-color-surface-container-high);
  --color-surface-highest: var(--md-sys-color-surface-container-highest);
  --color-on-surface: var(--md-sys-color-on-surface);
  --color-on-surface-variant: var(--md-sys-color-on-surface-variant);
  --color-outline: var(--md-sys-color-outline);
  --color-outline-variant: var(--md-sys-color-outline-variant);

  /* Shape tokens */
  --radius-xs: var(--md-sys-shape-corner-extra-small);
  --radius-sm: var(--md-sys-shape-corner-small);
  --radius-md: var(--md-sys-shape-corner-medium);
  --radius-lg: var(--md-sys-shape-corner-large);
  --radius-xl: var(--md-sys-shape-corner-extra-large);
  --radius-full: var(--md-sys-shape-corner-full);

  /* M3 Breakpoints */
  --breakpoint-md: 600px;
  --breakpoint-lg: 840px;
  --breakpoint-xl: 1200px;
  --breakpoint-2xl: 1600px;
}
```

---

## 3. React + MUI (`@mui/material`)

MUI v6/v7 defaults still lean toward Material Design 2 (36px uppercase buttons, 4px corners, heavy elevation). Override the MUI theme to enforce true M3 geometry, typography, surface containers, and motion:

```ts
import { createTheme } from '@mui/material/styles';

export const m3Theme = createTheme({
  cssVariables: true,
  breakpoints: {
    values: { xs: 0, sm: 600, md: 840, lg: 1200, xl: 1600 },
  },
  shape: {
    borderRadius: 12, // M3 medium default for cards
  },
  typography: {
    fontFamily: 'var(--md-ref-typeface-plain)',
    button: {
      textTransform: 'none', // CRITICAL: disable M2 ALL CAPS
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
          transition: 'box-shadow var(--md-sys-motion-effects-fast), border-radius var(--md-sys-motion-spatial-fast)',
        },
        outlined: {
          borderColor: 'var(--md-sys-color-outline)',
        },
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
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 28,
          padding: 24,
          backgroundColor: 'var(--md-sys-color-surface-container-high)',
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: 'var(--md-sys-color-outline-variant)',
        },
      },
    },
  },
});
```
