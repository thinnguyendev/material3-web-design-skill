# Material 3 UI QC Scoring Rubric & Release Gates

Use this standardized 100-point rubric to score every UI consistently against `material3-web-design` and `https://m3.material.io/`.

---

## 1. Severity Classification

| Severity | Definition | Point Deduction (per distinct pattern) | Gate Impact |
| :--- | :--- | :---: | :--- |
| **P0 — Blocker** | Accessibility failure (WCAG contrast < 4.5:1 text / < 3:1 UI, removed focus ring, unreachable keyboard control, broken horizontal overflow/clipped primary content), broken dark mode unreadability, or missing core interactive state | `-10` to `-15` | **Automatic FAIL** regardless of total score |
| **P1 — Major** | Clear M3 spec violation: hardcoded hex/Tailwind palette colors outside token file, off-grid spacing across layouts, wrong component anatomy/height, `< 48x48px` touch targets, pinched nested radii, `transition: all` / generic CSS easing, mixing Standard & Expressive motion, ALL-CAPS M2 buttons, unadapted mobile layout stretched on desktop | `-4` to `-7` | Blocks clean PASS; must be fixed before ship |
| **P2 — Minor** | Polish or secondary compliance gap: missing RTL logical property on isolated rule, minor content-design punctuation, `outline` used on a decorative divider, missing `tabular-nums` on numbers, minor elevation mismatch | `-1` to `-3` | Recommended fix; allowed in Conditional Pass |
| **Info** | Advisory note or optional M3 Expressive enhancement | `0` | No penalty |

---

## 2. 100-Point Weighted Scoring Matrix (8 Pillars)

| # | M3 QC Pillar | Max Points | What Earns Full Marks |
| :---: | :--- | :---: | :--- |
| **1** | **Design Tokens & Color Roles** | **15** | Zero hardcoded hex/rgb/hsl or raw Tailwind palette classes; strict container + `on-*` pairing; 5-tier `surface-container-*` hierarchy; `outline` vs. `outline-variant` separated; Light + Dark (and High Contrast) clean |
| **2** | **Spacing, Layout & Adaptive Breakpoints** | **15** | Official `md.sys.measurement.space*` scale (`space100 = 8px`, nested `2/4/6/10/12`, structural `16/24/32...`); `internal <= related < unrelated`; 5 M3 breakpoints (`600/840/1200/1600px`); proper 2-column Grid/Flex Scaffold (`nav` + `minmax(0, 1fr)` flexible `<main>`, zero left-bunching/asymmetric dead right space); dashboards fill fluidly or single-pane caps center symmetrically (`margin-inline: auto`); RTL logical properties |
| **3** | **Typography & Content Design** | **12** | Authentic 15 Baseline / 15 Emphasized type scale; readable `40–65ch` prose; `tabular-nums` on KPIs/tables; 200% text resize safe; sentence-case UI labels; action-verb CTAs; helpful error messages; contextual alt text |
| **4** | **Shape, Optical Roundness & Elevation** | **12** | Strict 10-step corner scale (`0, 4, 8, 12, 16, 20, 28, 32, 48, full`); intentional shape hierarchy & contrast (pill/square M3 buttons vs. `12px` cards & `4px` inputs — zero M2 `4px` boxy buttons); asymmetric logical inner corners on Connected Groups/Split Buttons/Segmented Lists; Expressive press/toggle shape morphing (`--md-sys-motion-spatial-fast`); optical nested roundness (`inner = max(0, outer - padding)`); Elevation Levels 0–5 via tokens; single containment style per card |
| **5** | **Component Anatomy & M3 Expressive Parity** | **16** | Exact heights, paddings, icon sizes, and slots across all used M3 components; correct breakpoint swaps; Expressive mode uses modern components (Docked/Floating Toolbars, FAB Menu, Connected Button Groups, Loading Indicator, Segmented Lists) without deprecated legacy drift |
| **6** | **Motion Physics & State Layers** | **10** | Single consistent scheme (`standard` OR `expressive`); Spatial vs. Effects separated (Effects never bounce); zero `transition: all` or generic `ease`; shorter exits than enters; all 6 states via content-tinted state layers (`8%/10%/10%/16%`); mandatory `prefers-reduced-motion` |
| **7** | **Accessibility, Contrast & Ergonomics** | **15** | 4.5:1 text & 3:1 UI contrast in Light & Dark; visible `3px` `:focus-visible` rings; full keyboard/roving-tabindex/Escape support; `48x48px` touch targets (`44x44px` desktop) separated by `>= 8px`; semantic landmarks & ARIA roles; never color-only status |
| **8** | **Anti-Slop & Visual Craft** | **5** | Zero AI-slop clichés (no unrequested purple-blue SaaS gradients, neon glows, glassmorphism blur over busy cards, decorative emoji headings, or cramped/floating visual rhythm); disciplined negative space and optical alignment |
| | **TOTAL** | **100** | |

---

## 3. Release Gate Verdicts

| Verdict | Criteria | Required Action |
| :--- | :--- | :--- |
| **PASS** | `Score >= 90` AND `0 P0 Blockers` AND `0 P1 Majors` | Ready to merge / ship |
| **CONDITIONAL PASS** | `Score >= 75` AND `0 P0 Blockers` *(has P1 Majors or Score 75–89)* | Fix listed P1 issues before production release |
| **FAIL** | `Score < 75` OR `>= 1 P0 Blocker` | Do NOT ship; resolve all P0 and P1 violations and re-run QC |

---

## 4. 5-Breakpoint + Theme Visual Verification Matrix

When Layer 2 (Live Browser QC) is executed, inspect and check off every cell:

| Viewport / Class | Dimensions | Check Focus |
| :--- | :---: | :--- |
| **Compact** | `375 x 812` | `16px` margin, 1 pane, single sticky `64px` Top App Bar (max 1–2 trailing icons, no double stacked header), Bottom Nav Bar (3–5 destinations, safe-area inset, `<main>` bottom clearance, FAB/Snackbar `16px` above), Full-screen Dialogs, Bottom Sheets, `48x48px` touch targets, tables transformed to zero-scroll Cards/Lists with always-visible row actions, zero horizontal overflow |
| **Medium** | `720 x 1024` | `24px` margin, Collapsed Nav Rail (`80px`), Anchored Menus / Side Sheets, 1–2 panes (`24px` gap) |
| **Expanded** | `1024 x 900` | `24px` margin, List-Detail / Supporting Pane side-by-side (`24px` gap), docked Search View |
| **Large** | `1440 x 900` | Expanded Nav Rail / Standard Drawer (`220–360px`), balanced `<main>` filling remaining `1fr` (zero dead right space; single-pane capped `<= 840px` & centered), **`scrollbar-gutter: stable` (zero jump when opening dialogs/dropdowns) & M3 tokenized thin scrollbar**, Desktop hover states, carousel arrows & "Show all" |
| **Extra-large** | `1680 x 1050` / `1920+` | 2–3 panes or fluid multi-column grid filling available width (or symmetrically centered inner wrapper); **zero left-bunched `<main>` leaving empty right chasm**; prose `<= 65ch` |
| **Dark Mode** | Any (`data-theme="dark"`) | Distinct `surface-container-lowest..highest` steps, zero harsh white glare, `GRAD -25` on icons, `>= 4.5:1` contrast preserved |
| **Reduced Motion** | `prefers-reduced-motion: reduce` | Spatial bounce/slide/morph disabled; instant or `150ms` opacity fade only |
