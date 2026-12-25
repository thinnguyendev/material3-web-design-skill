---
name: material3-web-qc
description: Audit, score, and quality-check (QC) web UIs strictly against the Material Design 3 design skill (material3-web-design / https://m3.material.io/). Runs a 3-layer inspection pipeline — (1) automated static code audit with 0-100 scoring, (2) live browser DOM/computed-style contrast, target-size, optical-radius, and overflow probing across all 5 M3 breakpoints and Light/Dark themes, and (3) visual/UX component anatomy & anti-slop review — producing a structured P0/P1/P2 QC report with concrete M3 fixes and optional fix-and-reverify loop. Use whenever asked to QC, QA, audit, review, inspect, score, or verify a web UI, page, component library, or PR against Material Design 3 standards.
---

# Material 3 Web UI QC (`material3-web-qc`)

A rigorous, objective **UI Quality Control (QC) Skill** engineered as the companion auditor to `material3-web-design` (full `https://m3.material.io/` Baseline + M3 Expressive specification). Instead of vague subjective design feedback, it enforces **3 verifiable inspection layers**, exact severity levels (**P0 Blocker / P1 Major / P2 Minor**), a **100-point M3 Compliance Score**, and an evidence-backed remediation report.

## When to Use

- Running formal UI QC / QA on a newly built or refactored web app, page, dashboard, or component library
- Auditing a PR or existing frontend codebase against Material Design 3 (`m3.material.io`) rules
- Catching subtle visual bugs static linters miss: WCAG contrast failures, `< 48x48px` touch targets, pinched nested border radii, horizontal overflow across M3 breakpoints, or M2/AI-slop regressions
- Executing a **QC -> Fix -> Re-QC** verification loop until the UI passes release gates (`Score >= 90` and `0 P0 Blockers`)

## Companion Reference & Mode Alignment

1. Determine the project's declared M3 posture first (inspect `<html>` attributes or theme config):
   - **Motion Scheme:** `standard` (default) vs. `expressive` — flag an immediate **P1** if both schemes are mixed on the same screen.
   - **Theme & Contrast:** `light` / `dark` and `standard` / `high` contrast.
   - **Density:** `0` (Standard) vs. `-1 / -2` (Desktop-only compact tools).
2. Cross-reference exact specifications from `material3-web-design` (`../material3-web-design/references/`) when proposing fixes so every remediation snippet uses authentic `--md-sys-*` tokens and official M3 dimensions.

---

## Reference & Script Routing Map

| QC Phase | File | Purpose |
| :--- | :--- | :--- |
| **Scoring & Gates** | `references/qc-scoring-rubric.md` | 100-point weighted scoring across 8 M3 pillars, P0/P1/P2 severity rules, Pass/Fail gates, and 5-breakpoint visual matrix |
| **37-Component Checks** | `references/qc-component-checklist.md` | Exact pass/fail anatomy, sizing, state, and deprecation assertions for all 37 official M3 components + Web Data Tables |
| **Report Output Format** | `references/qc-report-template.md` | Standardized Markdown QC Report structure (Scorecard, Issue Log, Exact Fix Diffs, Responsive/Theme Sign-off) |
| **Layer 1: Static Audit** | `scripts/qc_static_audit.py` | Zero-dependency Python 3 code auditor (`--json`, `--md`, `--min-score`, `--fail-on`) covering tokens, spacing, shape, elevation, motion, typography, RTL, a11y, content, and anti-slop |
| **Layer 2: Live Browser Probe** | `scripts/qc_browser_probe.js` | Runtime DOM & computed-style inspector for Playwright/Puppeteer/DevTools/Browser MCP: live WCAG contrast math, touch target rects & sibling gaps, optical nested radius math, overflow/clipping, and line length |

---

## Mandatory 4-Step QC Execution Protocol

### Step 1: Run Layer 1 — Automated Static Code Audit
Always start with the static analyzer across the target source directory or files:

```bash
python3 scripts/qc_static_audit.py <path-to-src-or-file>
# Optional structured outputs & CI gate:
python3 scripts/qc_static_audit.py <path> --md > qc-static.md
python3 scripts/qc_static_audit.py <path> --json --min-score 90 --fail-on P0
```

Record the static score, issue count by severity (`P0`, `P1`, `P2`), and exact `file:line` findings. Do **not** skip this step even if the code looks clean at a glance.

### Step 2: Run Layer 2 — Live Browser DOM & Responsive Probe (When App Is Runnable)
Whenever a dev server, preview URL, or HTML file is available, open the page in a real browser (using Browser MCP, Playwright, or DevTools) and execute `scripts/qc_browser_probe.js` across:
- **Viewports (M3 5 Breakpoints):**
  - Compact: `375x812` (`<600px`)
  - Medium: `720x1024` (`600-839px`)
  - Expanded: `1024x900` (`840-1199px`)
  - Large: `1440x900` (`1200-1599px`)
  - Extra-large: `1680x1050` (`>=1600px`)
- **Themes & States:** Both `light` and `dark` themes (also run `await window.__m3QcTestThemeToggle()` on Desktop to verify zero filter/DOM reload `[THEME-RELOAD-DOM]` and zero theme-button position shift `[THEME-BTN-SHIFT]` / `[THEME-BTN-WRAP]`), plus interactive keyboard `Tab` focus traversal and `prefers-reduced-motion: reduce` emulation.

Inspect the JSON returned by `window.__m3QcProbe()`:
- Every WCAG contrast failure (`< 4.5:1` body, `< 3.0:1` large text), horizontal page overflow (`scrollWidth > clientWidth`), placeholder-only form input missing `<label>`/`aria-label` (`[INPUT-NO-LABEL]`), or **table row action button clipped/hidden off-screen on mobile (`[TABLE-HIDDEN-ACTION]`)** -> **P0 Blocker**
- Interactive targets `< 48x48px` on Compact (or `< 44x44px` on Desktop), `< 8px` target separation, horizontally scrolling mobile table / `<thead>` (`[TABLE-MOBILE-SCROLL]`), stacked floating snackbars/toasts (`[SNACKBAR-STACK]`), mobile snackbar shoved mid-screen above FAB or overlapping FAB (`[SNACKBAR-FAB-JUMP]`, `[SNACKBAR-FAB-OVERLAP]`), or overcrowded mobile Top App Bar / invalid 3–5 Bottom Nav Bar / occluded main bottom padding (`[APPBAR-CROWDED]`, `[NAVBAR-DEST-COUNT]`, `[NAVBAR-OCCLUSION]`) -> **P1 Major**
- Pinched nested border radii (`childRadius > max(0, parentRadius - padding) + 4`), left-pinned desktop `<main>` leaving asymmetric dead space on the right (`[LAYOUT-LEFT-PIN]`), missing `scrollbar-gutter: stable` causing modal/dropdown horizontal jumps (`[SCROLLBAR-SHIFT]`), or washed-out double-alpha scrims / flat blending popups (`[SCRIM-DOUBLE-ALPHA]`, `[OVERLAY-SEPARATION]`) -> **P1 Major**
- Clipped text, `< 11px` font size, prose lines `> 65ch`, or ALL-CAPS buttons -> **P1 / P2**

*If no live runtime is available (code-only review), explicitly mark Layer 2 as `SKIPPED (Static-only review)` in the report so coverage gaps are transparent.*

### Step 3: Run Layer 3 — Component Anatomy, UX & Anti-Slop Review
Load `references/qc-component-checklist.md` and `references/qc-scoring-rubric.md` to audit what automation cannot fully judge:
1. **Color & Surface Discipline:** Verify exact `container` + `on-*` pairings, 5-tier `surface-container-*` hierarchy (no stacked drop shadows), `outline` vs. `outline-variant` role separation, and Fixed accent usage.
2. **Component Fidelity (All 37 Components):** Verify exact M3 anatomy, heights, icon sizes, states, and check that deprecated legacy components are not used in M3 Expressive mode (e.g., Bottom App Bar -> Docked/Floating Toolbars; Speed Dial -> FAB Menu; Baseline Segmented -> Connected Button Groups).
3. **Desktop & Adaptive Ergonomics:** Verify component swaps across breakpoints (Bottom Nav -> Rail -> Drawer; Bottom Sheet -> Menu/Side Sheet), balanced Nav + Main Content scaffold (zero left-bunching / asymmetric right-side dead space on Large/XL monitors; dashboards fill `1fr` fluidly or capped inner wrappers center symmetrically with `margin-inline: auto`), hover states, and RTL logical properties.
4. **Content Design & Anti-Slop:** Verify sentence case, specific verb CTAs (no vague `OK`/`Click here`), helpful error formulas, contextual alt text, and zero AI-slop tropes (neon glows, purple-blue SaaS gradients, glassmorphism blur soup, decorative emoji badges on headings).

### Step 4: Deliver the QC Report (and Optional Fix -> Re-QC Loop)
1. Format the final output using `references/qc-report-template.md` with:
   - Overall **M3 Compliance Score (`0-100`)** and verdict (**PASS** / **CONDITIONAL PASS** / **FAIL**)
   - **8-Pillar Score Breakdown**
   - Prioritized **Issue Log (`P0` -> `P1` -> `P2`)** citing exact `file:line` or DOM selector + concrete M3 replacement code
   - **Responsive & Theme Matrix**
2. **If the user asks to fix issues (or run full QC & polish):**
   - Fix all `P0` and `P1` defects first, then `P2` polish items.
   - **Mandatory Re-QC:** Re-run `scripts/qc_static_audit.py` (and `qc_browser_probe.js` if runnable) after edits and report the **Before -> After score delta** proving zero remaining Blockers.

---

## Strict QC Rules for Agents

- **Never rubber-stamp:** Every PASS verdict MUST be backed by actual tool output from Step 1 (and Step 2 when runnable).
- **Evidence over opinion:** Every reported defect MUST cite an exact `file:line` or CSS selector, the violated M3 rule/measurement, and the exact fix token or value.
- **No false positives on token files:** Do not flag hex colors or shadow definitions inside `m3-tokens.css` / `tokens.css` / `theme.css` — those are the single source of truth.
- **Separate blockers from polish:** Never bury a WCAG contrast failure or keyboard focus trap inside minor spacing notes; escalate it to **P0 Blocker**.
