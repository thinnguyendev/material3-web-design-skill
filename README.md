# Material Design 3 Web Design & QC Skills

**[English](#english) | [Tiếng Việt](#tieng-viet)**

---

<a id="english"></a>

## English

Two companion, framework-agnostic **Agent Skills** built for 100% parity with the official **[Material Design 3](https://m3.material.io/) (M3 Baseline + M3 Expressive)** specification across **Vanilla HTML/CSS, React, Next.js, Tailwind CSS (v4/v3), and MUI (`@mui/material`)**:

1. **`material3-web-design`** — Build, style, and refactor zero-slop web UIs covering **all 7 Styles**, **all Foundations**, and **all 37 official M3 components**.
2. **`material3-web-qc`** — Formally audit, score (`0–100`), and quality-check (QC) web UIs against `material3-web-design` using a **3-layer inspection pipeline** (automated static code audit + live browser DOM/contrast/geometry probe + 37-component UX & anti-slop review).

### Included Skills

#### 1. `material3-web-design` (Design & Build Skill)
- **All 7 Styles + 10 Ready-to-Use Color Templates:** Color (HCT, 7 scheme variants, 50+ roles incl. Fixed/Dim/Bright, High Contrast, and WCAG-verified `success`/`warning`/`info` + **10 drop-in Light/Dark palettes** `baseline`, `ocean`, `emerald`, `teal`, `indigo`, `terracotta`, `amber`, `crimson`, `slate`, `monochrome` + complete Component × State color matrix & custom brand derivation algorithm), Spacing (`md.sys.measurement.space*`, `space100 = 8px`), Typography (15 Baseline + 15 Emphasized, variable axes, Editorial Treatments, full Title hierarchy), Shape (10-step scale, button Round/Square morph matrix, optical nested roundness, 35 M3 Expressive shapes), Elevation (Levels 0–5), Icons (Material Symbols 4 axes, 24dp keylines & RTL), and Motion Physics (Standard & Expressive springs, 16 legacy durations, 4 transition patterns).
- **All Foundations:** Adaptive Scaffold (Bars, Rails, Panes), 5 Breakpoints (`Compact` to `Extra-large`), 3 Canonical Layouts (List-Detail, Supporting Pane, Feed), Density (`0/-1/-2`), Desktop Foundations, Bidirectionality/RTL, 6 Interaction States & State Layers, WCAG AA/AAA Accessibility, Content Design / UX Writing, and M3 Expressive Usability.
- **All 37 Official M3 Components + M3 Chart Components:** App bars, Badges, Bottom sheets, Button groups, Buttons, Cards, Carousel, Checkbox, Chips, Date pickers, Dialogs, Divider, Extended FAB, FAB menu, FAB, Icon buttons, Lists (Baseline & Expressive Segmented), Loading indicator, Menus, Navigation bar/drawer/rail, Progress indicators (Flat & Wavy), Radio button, Scroll fields, Search, Segmented buttons, Side sheets, Sliders, Snackbar (with Mobile/Desktop placement & enter/exit animations), Split button, Switch, Tabs, Text fields, Time pickers, Toolbars (Docked & Floating), Tooltips — plus **Adaptive Data Tables**, **Inline Alert Boxes**, and **6 zero-dependency M3 Chart Web Components** (`<m3-area-chart>`, `<m3-bar-chart>`, `<m3-donut-chart>`, `<m3-combo-chart>`, `<m3-gauge-chart>`, `<m3-heatmap-chart>`) aligned with [Google Charts](https://developers.google.com/chart) & React `@mui/x-charts`.

### M3 Chart Components Preview (`examples/m3-charts-showcase.html`)

#### Light Mode (`data-palette="ocean"`)
![Material Design 3 Charts Showcase — Light Mode (Ocean Palette)](./docs/images/m3-charts-light.png)

#### Dark Mode (`data-palette="teal"` + M3 Snackbar)
![Material Design 3 Charts Showcase — Dark Mode (Teal Palette)](./docs/images/m3-charts-dark.png)

#### 2. `material3-web-qc` (UI Quality Control & Audit Skill)
- **Layer 1 — Static Code Auditor (`scripts/qc_static_audit.py`):** Zero-dependency Python 3 CLI (`--json`, `--md`, `--min-score`, `--fail-on`) scoring UI code `0–100` across 8 weighted M3 pillars with `P0` / `P1` / `P2` severities (tokens, raw Tailwind colors, spacing, RTL logical properties, breakpoints, shape, elevation, typography, content UX, motion physics, a11y, glassmorphism).
- **Layer 2 — Live Browser DOM Probe (`scripts/qc_browser_probe.js`):** Injectable runtime probe (Playwright, Puppeteer, Chrome DevTools, Browser MCP) checking live WCAG 2.1 contrast ratios, `48x48px` / `44x44px` hit targets & `>= 8px` target separation, optical nested corner roundness, horizontal overflow, text clipping, prose line measure, and Material Symbols consistency across all 5 breakpoints and Light/Dark themes.
- **Layer 3 — 37-Component & Visual Heuristic Rubric (`references/`):** Weighted 100-point scoring rubric, Pass/Conditional-Pass/Fail release gates, per-component QC checklist, and standardized Markdown QC Report template supporting a **QC -> Fix -> Re-QC** loop.

### Repository Structure

```text
.
├── README.md
├── LICENSE
├── docs/
│   └── images/
│       ├── m3-charts-light.png                               # Live rendered M3 Chart Showcase (Light / Ocean)
│       └── m3-charts-dark.png                                # Live rendered M3 Chart Showcase (Dark / Teal + Snackbar)
├── examples/
│   └── m3-charts-showcase.html                               # Interactive M3 Chart & Notification Showcase
└── skills/
    ├── material3-web-design/
    │   ├── SKILL.md                                          # Core design workflow & progressive-disclosure router
    │   ├── assets/
    │   │   ├── m3-tokens.css                                 # Complete Light/Dark/High-Contrast + Semantic Status + M3 Scrollbar CSS tokens
    │   │   ├── m3-palettes.css                               # 10 drop-in WCAG-verified Light/Dark M3 color templates (data-palette="...")
    │   │   ├── m3-charts.css                                 # Token-driven M3 Chart Card, Gridline, Legend & Rich Tooltip styles
    │   │   └── m3-charts.js                                  # 6 zero-dependency M3 SVG Chart Web Components (Area, Bar, Donut, Combo, Gauge, Heatmap)
    │   ├── references/
    │   │   ├── tokens-and-theming.md                         # Design tokens, HCT color (40+ roles), elevation, Material Symbols 24dp keylines
    │   │   ├── color-palettes-and-craft.md                   # 10-palette selector, 80-15-5 budget, Component x State color matrix, custom brand HCT rules
    │   │   ├── charts-and-data-viz.md                        # Google Charts selection matrix, M3 Chart Card anatomy, Google Charts & MUI3 adapters
    │   │   ├── typography-and-shape.md                       # 30 type styles, editorial treatments, 10-step & 35 Expressive shapes
    │   │   ├── layout-and-spacing.md                         # Official spacing tokens, 5 breakpoints, scaffold, canonical layouts, desktop, RTL
    │   │   ├── motion-and-animation.md                       # Spring physics, web CSS curves, 16 durations, 4 transition patterns
    │   │   ├── foundations-interaction-a11y-content.md       # 6 states, state layers, inputs/gestures, WCAG a11y, UX writing, Expressive usability
    │   │   ├── components-actions-navigation.md              # Components 1-14: App bars, Buttons, Button groups, FAB/Menu, Split, Nav, Tabs, Toolbars
    │   │   ├── components-inputs-selection.md                # Components 15-24: Checkbox, Chips, Date/Time pickers, Radio, Scroll fields, Search, Sliders, Switch, Text fields
    │   │   ├── components-containment-feedback.md            # Components 25-37: Badges, Sheets, Cards, Carousel, Dialogs, Lists, Loading/Progress, Menus, Snackbar, Tooltips, Data Tables, Anti-Slop Matrix
    │   │   └── web-stack-adapters.md                         # Vanilla CSS, Tailwind v4/v3, React MUI v6/v7, and Motion spring adapters
    │   └── scripts/
    │       └── audit_m3_ui.py                                # Quick static M3 & Anti-Slop checker
    └── material3-web-qc/
        ├── SKILL.md                                          # 3-layer UI QC protocol & Fix -> Re-QC loop
        ├── references/
        │   ├── qc-scoring-rubric.md                          # 100-point 8-pillar scoring matrix, P0/P1/P2 severities & release gates
        │   ├── qc-component-checklist.md                     # Exact pass/fail QC assertions for all 37 M3 components + Data Tables
        │   └── qc-report-template.md                         # Standardized Markdown QC audit report template
        └── scripts/
            ├── qc_static_audit.py                            # Layer 1: Scored static QC CLI (--json, --md, --min-score, --fail-on)
            └── qc_browser_probe.js                           # Layer 2: Live DOM contrast, hit-target, optical-radius & overflow probe
```

### Installation

#### Using Agent Skills CLI (`npx skills`)

```bash
# Install BOTH skills (Design + QC)
npx skills add thinnguyendev/material3-web-design-skill

# Or install individually
npx skills add thinnguyendev/material3-web-design-skill --skill material3-web-design
npx skills add thinnguyendev/material3-web-design-skill --skill material3-web-qc
```

#### Manual Installation (Claude Code, Cursor, Codex, Gemini CLI, Antigravity)

```bash
# Claude Code (project or global)
cp -r skills/material3-web-design skills/material3-web-qc .claude/skills/
# or
cp -r skills/material3-web-design skills/material3-web-qc ~/.claude/skills/

# Cursor
cp -r skills/material3-web-design skills/material3-web-qc .cursor/skills/

# Gemini CLI / Antigravity
cp -r skills/material3-web-design skills/material3-web-qc ~/.gemini/skills/
```

### Usage

#### 1. Run Static QC CLI Directly

```bash
# Terminal summary + prioritized P0/P1/P2 findings
python3 skills/material3-web-qc/scripts/qc_static_audit.py src/

# Generate Markdown report or CI JSON gate (fail if score < 90 or any P0 blocker)
python3 skills/material3-web-qc/scripts/qc_static_audit.py src/ --md > qc-report.md
python3 skills/material3-web-qc/scripts/qc_static_audit.py src/ --json --min-score 90 --fail-on P0
```

#### 2. Example Prompts

- **Design (`material3-web-design`):** *"Build an order management dashboard in React + Tailwind following Material Design 3 Standard with Light/Dark mode and List-Detail scaffold."*
- **QC (`material3-web-qc`):** *"Run full M3 UI QC on `src/` and `http://localhost:3000` across all 5 breakpoints and Light/Dark mode, produce the 100-point scorecard, then fix all P0/P1 issues and re-verify."*

---

<a id="tieng-viet"></a>

## Tiếng Việt

Bộ đôi **Agent Skill** đa nền tảng, bám sát **100% đặc tả chính thức của [Material Design 3](https://m3.material.io/) (M3 Baseline + M3 Expressive)** cho **Vanilla HTML/CSS, React, Next.js, Tailwind CSS (v4/v3) và MUI (`@mui/material`)**:

1. **`material3-web-design`** — Thiết kế, xây dựng và refactor giao diện web chuẩn M3, bao phủ **đủ 7 nhóm Styles**, **đầy đủ Foundations** và **tất cả 37 Component chính thức**.
2. **`material3-web-qc`** — Kiểm thử chất lượng giao diện (**UI QC**) bài bản theo đúng skill thiết kế qua **quy trình 3 lớp** (quét mã nguồn tĩnh kèm chấm điểm `0–100` + probe DOM thực tế trên trình duyệt đo độ tương phản/vùng chạm/bo góc quang học/tràn khung + đối chiếu checklist 37 component & chống AI slop).

### Hai bộ Skill đi kèm

#### 1. `material3-web-design` (Skill Thiết kế & Xây dựng UI)
- **Đầy đủ 7 nhóm Styles + 10 Template màu sẵn dùng:** Color (HCT, 7 biến thể scheme, 50+ roles gồm Fixed/Dim/Bright, High Contrast, `success`/`warning`/`info` + **10 bộ màu Light/Dark đạt chuẩn WCAG AA** `baseline`, `ocean`, `emerald`, `teal`, `indigo`, `terracotta`, `amber`, `crimson`, `slate`, `monochrome` + ma trận màu đầy đủ theo trạng thái `Idle/Hover/Focus/Pressed/Active/Disabled/Error` & thuật toán dẫn xuất từ màu thương hiệu người dùng tự chọn), Spacing (`md.sys.measurement.space*`, `space100 = 8px`), Typography (15 Baseline + 15 Emphasized, Editorial Treatments, bảng phân cấp Title), Shape (thang 10 bậc, ma trận morph Button Round/Square, bo góc quang học, 35 hình khối Expressive), Elevation (Level 0–5), Icons (Material Symbols 4 trục, keyline 24dp & RTL), Motion Physics (lò xo Standard & Expressive, 16 thời lượng, 4 mẫu chuyển cảnh).
- **Đầy đủ Foundations:** Scaffold thích ứng (Bars, Rails, Panes), 5 Breakpoints (`Compact` đến `Extra-large`), 3 bố cục chuẩn (List-Detail, Supporting Pane, Feed), Density (`0/-1/-2`), Desktop Foundations, RTL/thuộc tính logic CSS, 6 trạng thái tương tác & State Layers, WCAG AA/AAA, UX Writing / Content Design và kỷ luật M3 Expressive.
- **Đủ 37 Component chính thức của M3 + Bộ Biểu đồ chuẩn M3:** App bars, Badges, Bottom sheets, Button groups, Buttons, Cards, Carousel, Checkbox, Chips, Date pickers, Dialogs, Divider, Extended FAB, FAB menu, FAB, Icon buttons, Lists (Baseline & Expressive Segmented), Loading indicator, Menus, Navigation bar/drawer/rail, Progress indicators (Flat & Wavy), Radio button, Scroll fields, Search, Segmented buttons, Side sheets, Sliders, Snackbar (đủ quy tắc vị trí Mobile/Desktop & animation vào/ra), Split button, Switch, Tabs, Text fields, Time pickers, Toolbars (Docked & Floating), Tooltips — kèm **Adaptive Data Tables**, **Inline Alert Boxes** và **6 Component Biểu đồ M3 Web Components** (`<m3-area-chart>`, `<m3-bar-chart>`, `<m3-donut-chart>`, `<m3-combo-chart>`, `<m3-gauge-chart>`, `<m3-heatmap-chart>`) theo [Google Charts](https://developers.google.com/chart?hl=vi) & React `@mui/x-charts`.

### Ảnh chụp mẫu Biểu đồ chuẩn Material Design 3 (`examples/m3-charts-showcase.html`)

| Light Mode (`data-palette="ocean"`) | Dark Mode (`data-palette="teal"` + Snackbar) |
| :---: | :---: |
| ![M3 Charts Light](./docs/images/m3-charts-light.png) | ![M3 Charts Dark](./docs/images/m3-charts-dark.png) |

#### 2. `material3-web-qc` (Skill QC / Kiểm thử Giao diện theo chuẩn M3)
- **Lớp 1 — Quét mã nguồn tĩnh (`scripts/qc_static_audit.py`):** CLI Python 3 thuần (`--json`, `--md`, `--min-score`, `--fail-on`) chấm điểm `0–100` theo 8 trụ cột M3 và phân mức `P0` / `P1` / `P2` (màu hardcode, class Tailwind thô, spacing lệch thang, RTL, breakpoint, bo góc, elevation, chữ IN HOA M2, copy nút mơ hồ, motion, a11y, glassmorphism).
- **Lớp 2 — Probe DOM thực tế trên trình duyệt (`scripts/qc_browser_probe.js`):** Script chạy trực tiếp qua Playwright, Puppeteer, Chrome DevTools hoặc Browser MCP để đo **tỷ lệ tương phản WCAG 2.1 thực tế**, kích thước vùng chạm `48x48px`/`44x44px` và khoảng cách nút `>= 8px`, kiểm tra toán học bo góc lồng nhau, tràn ngang (`overflow-x`), cắt chữ, độ dài dòng văn bản và tính đồng nhất của Material Symbols trên đủ 5 breakpoint + Light/Dark mode.
- **Lớp 3 — Thang chấm điểm & Checklist 37 Component (`references/`):** Rubic 100 điểm theo 8 trụ cột, ngưỡng duyệt **PASS / CONDITIONAL PASS / FAIL**, checklist từng component và mẫu báo cáo QC chuẩn hỗ trợ vòng lặp **QC -> Sửa lỗi -> QC lại**.

### Cài đặt

```bash
# Cài cả 2 skill (Thiết kế + QC)
npx skills add thinnguyendev/material3-web-design-skill

# Hoặc cài riêng từng skill
npx skills add thinnguyendev/material3-web-design-skill --skill material3-web-design
npx skills add thinnguyendev/material3-web-design-skill --skill material3-web-qc
```

### Sử dụng nhanh QC CLI

```bash
# Xem kết quả chấm điểm & danh sách lỗi P0/P1/P2
python3 skills/material3-web-qc/scripts/qc_static_audit.py src/

# Xuất báo cáo Markdown hoặc chạy cổng kiểm duyệt CI (fail nếu < 90 điểm hoặc có lỗi P0)
python3 skills/material3-web-qc/scripts/qc_static_audit.py src/ --md > qc-report.md
python3 skills/material3-web-qc/scripts/qc_static_audit.py src/ --json --min-score 90 --fail-on P0
```

### Câu lệnh mẫu với Agent

- **Thiết kế:** *"Thiết kế trang dashboard quản lý đơn hàng bằng React + Tailwind theo chuẩn Material Design 3 Standard, bố cục List-Detail và hỗ trợ Light/Dark mode."*
- **QC UI:** *"Chạy QC giao diện toàn diện cho thư mục `src/` và trang `http://localhost:3000` theo skill `material3-web-qc` trên đủ 5 breakpoint + Light/Dark mode, xuất bảng điểm 100 điểm rồi tự sửa toàn bộ lỗi P0/P1 và kiểm tra lại."*

---

## License

MIT License - see [LICENSE](./LICENSE).
