# Material 3 UI QC Report Template

Use this exact structure when reporting QC findings to the user or team.

```markdown
# M3 UI Quality Control Report

- **Target:** `<App / Page / Component / Directory>`
- **M3 Posture:** `<Standard | Expressive>` · Themes Checked: `<Light / Dark>` · Contrast: `<Standard / High>`
- **QC Coverage:** Layer 1 Static (`PASS / FAIL`) · Layer 2 Live Browser (`PASS / FAIL / SKIPPED`) · Layer 3 Heuristic (`DONE`)
- **Overall M3 Compliance Score:** **`<XX> / 100`**
- **Release Gate Verdict:** **`PASS`** | **`CONDITIONAL PASS`** | **`FAIL`** *(P0 Blockers: `<N>`, P1 Major: `<N>`, P2 Minor: `<N>`)*

---

## 1. 8-Pillar Score Breakdown

| Pillar | Score | Max | Status | Key Findings |
| :--- | :---: | :---: | :---: | :--- |
| 1. Design Tokens & Color Roles | `XX` | 15 | ✅ / ⚠️ / ❌ | |
| 2. Spacing, Layout & Breakpoints | `XX` | 15 | ✅ / ⚠️ / ❌ | |
| 3. Typography & Content Design | `XX` | 12 | ✅ / ⚠️ / ❌ | |
| 4. Shape, Optical Roundness & Elevation | `XX` | 12 | ✅ / ⚠️ / ❌ | |
| 5. Component Anatomy & M3 Parity | `XX` | 16 | ✅ / ⚠️ / ❌ | |
| 6. Motion Physics & State Layers | `XX` | 10 | ✅ / ⚠️ / ❌ | |
| 7. Accessibility, Contrast & Ergonomics | `XX` | 15 | ✅ / ⚠️ / ❌ | |
| 8. Anti-Slop & Visual Craft | `XX` | 5 | ✅ / ⚠️ / ❌ | |
| **Total** | **`XX`** | **100** | | |

---

## 2. Prioritized Issue Log

### P0 — Blockers (Must Fix Before Merge/Ship)
> *(List each P0 with exact location, M3 rule violated, measured value vs. required spec, and concrete fix snippet. Write "None." if 0.)*

- **[P0-01] `[A11Y-CONTRAST]` Low text contrast on secondary button (`3.12:1 < 4.5:1`)**
  - **Location:** `src/components/ActionBar.css:42` / Selector `.action-bar .btn-muted`
  - **Violation:** Pairs `--md-sys-color-on-surface-variant` on `--md-sys-color-primary-container` instead of its paired `on-primary-container`.
  - **Fix:** Replace `color: var(--md-sys-color-on-surface-variant);` with `color: var(--md-sys-color-on-primary-container);`.

### P1 — Major Violations
- **[P1-01] ...**

### P2 — Minor Polish
- **[P2-01] ...**

---

## 3. Responsive & Theme Matrix (Layer 2)

| Check | Compact (`375px`) | Medium (`720px`) | Expanded (`1024px`) | Large (`1440px`) | XL (`1680px`) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Horizontal overflow (`0px`) | ✅/❌ | ✅/❌ | ✅/❌ | ✅/❌ | ✅/❌ |
| Breakpoint nav/component swap | ✅/❌ | ✅/❌ | ✅/❌ | ✅/❌ | ✅/❌ |
| Touch/pointer hit targets | ✅/❌ | ✅/❌ | ✅/❌ | ✅/❌ | ✅/❌ |
| Light & Dark contrast | ✅/❌ | ✅/❌ | ✅/❌ | ✅/❌ | ✅/❌ |
| Reduced motion respected | ✅/❌ | ✅/❌ | ✅/❌ | ✅/❌ | ✅/❌ |

---

## 4. Re-QC Verification (After Fixes)
*(Fill in if Fix -> Re-QC loop was executed)*
- **Score Delta:** `<Before> / 100` -> **`<After> / 100`** (`+<Delta>`)
- **Remaining Blockers:** `0 P0`
- **Final Sign-off:** `APPROVED` / `NEEDS FOLLOW-UP`
```
