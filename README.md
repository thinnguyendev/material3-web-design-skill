# Material Design 3 Web Design Skill (`material3-web-design`)

**[English](#english) | [Tiếng Việt](#tieng-viet)**

---

<a id="english"></a>

## English

A comprehensive, framework-agnostic **Agent Skill** built for 100% parity with the official **[Material Design 3](https://m3.material.io/) (M3 Baseline + M3 Expressive)** specification to eliminate AI UI slop. It covers **all 7 Styles**, **all Foundations pillars**, and **all 37 official M3 components** with exact token names, spacing math, measurements, accessibility rules, and an automated static QC auditor across **Vanilla HTML/CSS, React, Next.js, Tailwind CSS (v4/v3), and MUI (`@mui/material`)**.

### Full `m3.material.io` Coverage

- **All 7 Styles:**
  - **Color:** HCT tonal palettes, 7 official scheme variants (`Tonal Spot`, `Vibrant`, `Expressive`, `Fidelity`, `Content`, `Neutral`, `Monochrome`), 40+ semantic roles (including Fixed accent roles, `surface-dim`, `surface-bright`, 5 `surface-container-*` tiers), Light/Dark & Standard/Medium/High Contrast (`prefers-contrast: more`).
  - **Spacing:** Official `md.sys.measurement.space*` scale (`space100 = 8px` 1x base, nested `2/4/6/10/12px`, structural multiples up to `space1000 = 80px`), proximity hierarchy math, and text-scaling independence.
  - **Typography:** Complete 30-style type scale (15 Baseline + 15 Emphasized), variable font axes (`wght`, `GRAD`, `wdth`, `opsz`), Editorial Treatments, 200% resizing, and truncation rules.
  - **Shape:** Complete 10-step corner radius scale (`0px` to `full`), asymmetric corner overrides, optical nested roundness (`inner = max(0, outer - padding)`), 35 M3 Expressive predefined shapes, and shape morphing.
  - **Elevation:** Levels 0–5 tonal + shadow depth pairings, interactive elevation deltas (`+1` hover, Level 4–5 drag), dark-mode layering, and scrims.
  - **Icons:** Material Symbols variable font (Outlined, Rounded, Sharp), 4 axes (`FILL`, `wght`, `GRAD`, `opsz`), dark-mode halation compensation (`GRAD -25`), and RTL mirroring.
  - **Motion Physics:** Spring physics tokens (`stiffness` & `dampingRatio`) for Standard vs. Expressive Spatial & Effects, official Web CSS cubic-bezier approximations, all 16 legacy durations (`short1`–`extra-long4`), 6 legacy easings, 4 Transition Patterns (Container Transform, Shared Axis, Fade Through, Fade), and mandatory `prefers-reduced-motion`.
- **All Foundations:** Adaptive Layout & Scaffold (Bars, Rails, Panes), 5 Breakpoints (`Compact` to `Extra-large`) & Component Swap Matrix, 3 Canonical Layouts (List-Detail, Supporting Pane, Feed), Density (`0 / -1 / -2`), Desktop Foundations, Bidirectionality/RTL logical properties, 6 Interaction States & State Layers, Multimodal Inputs/Gestures/Selection, WCAG AA/AAA Accessibility, UX Writing & Content Design, and M3 Expressive Usability discipline.
- **All 37 Official M3 Components:** App bars, Badges, Bottom sheets, Button groups, Buttons, Cards, Carousel, Checkbox, Chips, Date pickers, Dialogs, Divider, Extended FAB, FAB menu, Floating action button, Icon buttons, Lists (Baseline & Expressive Segmented), Loading indicator, Menus, Navigation bar, Navigation drawer, Navigation rail, Progress indicators (Flat & Wavy), Radio button, Scroll fields, Search, Segmented buttons, Side sheets, Sliders, Snackbar, Split button, Switch, Tabs, Text fields, Time pickers, Toolbars (Docked & Floating), Tooltips — plus M3 Web Data Tables.
- **Automated Anti-Slop QC Auditor (`scripts/audit_m3_ui.py`):** Zero-dependency Python 3 auditor flagging raw hex/rgb/hsl colors, raw Tailwind palette classes, off-grid spacing, non-M3 border-radius, hardcoded box-shadows, `transition: all`, generic CSS easing, M2 uppercase text, glassmorphism blur, missing `:focus-visible`, and missing `prefers-reduced-motion`.

### Repository Structure

```text
.
├── README.md
├── LICENSE
└── skills/
    └── material3-web-design/
        ├── SKILL.md                                          # Core workflow & progressive-disclosure router
        ├── assets/
        │   └── m3-tokens.css                                 # Complete Light/Dark/High-Contrast + Standard/Expressive CSS tokens
        ├── references/
        │   ├── tokens-and-theming.md                         # Design tokens, HCT color (40+ roles), elevation, Material Symbols
        │   ├── typography-and-shape.md                       # 30 type styles, editorial treatments, 10-step & 35 Expressive shapes
        │   ├── layout-and-spacing.md                         # Official spacing tokens, 5 breakpoints, scaffold, canonical layouts, desktop, RTL
        │   ├── motion-and-animation.md                       # Spring physics, web CSS curves, 16 durations, 4 transition patterns
        │   ├── foundations-interaction-a11y-content.md       # 6 states, state layers, inputs/gestures, WCAG a11y, UX writing, Expressive usability
        │   ├── components-actions-navigation.md              # Components 1-14: App bars, Buttons, Button groups, FAB/Menu, Split, Nav, Tabs, Toolbars
        │   ├── components-inputs-selection.md                # Components 15-24: Checkbox, Chips, Date/Time pickers, Radio, Scroll fields, Search, Sliders, Switch, Text fields
        │   ├── components-containment-feedback.md            # Components 25-37: Badges, Sheets, Cards, Carousel, Dialogs, Lists, Loading/Progress, Menus, Snackbar, Tooltips, Data Tables, Anti-Slop Matrix
        │   └── web-stack-adapters.md                         # Vanilla CSS, Tailwind v4/v3, React MUI v6/v7, and Motion spring adapters
        └── scripts/
            └── audit_m3_ui.py                                # Zero-dependency Python 3 M3 & Anti-Slop static auditor
```

### Installation

#### Using Agent Skills CLI (`npx skills`)

```bash
npx skills add thinnguyendev/material3-web-design-skill --skill material3-web-design
```

#### Manual Installation (Claude Code, Cursor, Codex, Gemini CLI, Antigravity)

Clone the repository and copy `skills/material3-web-design` into your agent's skills directory:

```bash
# Claude Code (project or global)
cp -r skills/material3-web-design .claude/skills/
# or
cp -r skills/material3-web-design ~/.claude/skills/

# Cursor
cp -r skills/material3-web-design .cursor/skills/

# Gemini CLI / Antigravity / generic agents
cp -r skills/material3-web-design ~/.gemini/skills/
```

### Usage

#### 1. Root Theme, Contrast, Motion & Density Configuration

```html
<!-- Default: calm, utilitarian M3 Standard (dashboards, SaaS, productivity) -->
<html lang="en" dir="ltr" data-theme="light" data-contrast="standard" data-m3-motion="standard" data-m3-density="0">

<!-- Opt-in: M3 Expressive (consumer apps, hero moments, spring spatial overshoot) -->
<html lang="en" dir="ltr" data-theme="dark" data-contrast="standard" data-m3-motion="expressive" data-m3-density="0">
```

#### 2. Example Prompts

- *"Build an order management dashboard in React + Tailwind following Material Design 3 Standard with Light/Dark mode, List-Detail scaffold, desktop density, and run `audit_m3_ui.py` when finished."*
- *"Create an M3 Expressive media workspace with Floating Toolbar, FAB Menu, Segmented Lists, Wavy Progress Indicator, and Loading Indicator."*
- *"Audit and refactor `src/components/` to replace raw hex/Tailwind colors, off-grid spacing, and M2 button habits with full M3 `--md-sys-*` tokens."*

#### 3. Run the Anti-Slop Auditor

```bash
python3 skills/material3-web-design/scripts/audit_m3_ui.py src/
```

Exit code `0` means zero M3 / anti-slop violations; exit code `1` reports exact file, line number, and rule tags (`[TOKEN]`, `[SPACING]`, `[SHAPE]`, `[ELEVATION]`, `[MOTION]`, `[M3-TYPOGRAPHY]`, `[ANTI-SLOP]`, `[A11Y]`, `[A11Y-MOTION]`).

---

<a id="tieng-viet"></a>

## Tiếng Việt

Bộ **Agent Skill** toàn diện, không phụ thuộc framework, được xây dựng bao phủ **100% đặc tả chính thức của [Material Design 3](https://m3.material.io/) (M3 Baseline + M3 Expressive)** nhằm loại bỏ triệt để **AI UI slop**. Bộ skill cung cấp đầy đủ hướng dẫn chi tiết cho **toàn bộ 7 nhóm Styles**, **toàn bộ Foundations** và **tất cả 37 Component chính thức** trên website `m3.material.io`, áp dụng cho **Vanilla HTML/CSS, React, Next.js, Tailwind CSS (v4/v3) và MUI (`@mui/material`)**.

### Phạm vi bao phủ đầy đủ `m3.material.io`

- **Đầy đủ 7 nhóm Styles:**
  - **Color:** Không gian màu HCT & 5 bảng sắc độ (tonal palettes), 7 biến thể scheme (`Tonal Spot`, `Vibrant`, `Expressive`, `Fidelity`, `Content`, `Neutral`, `Monochrome`), hơn 40 vai trò màu ngữ nghĩa (gồm Fixed Accent, `surface-dim`, `surface-bright`, 5 tầng `surface-container-*`), hỗ trợ Light/Dark và mức tương phản Standard/Medium/High (`prefers-contrast: more`).
  - **Spacing:** Thang token khoảng cách chính thức `md.sys.measurement.space*` (đơn vị gốc `space100 = 8px`, các bước lồng nhau `2/4/6/10/12px`, bội số bố cục tới `space1000 = 80px`), công thức phân nhóm gần-xa và quy tắc giữ ổn định khi phóng chữ 200%.
  - **Typography:** Đủ 30 kiểu chữ (15 Baseline + 15 Emphasized), các trục variable font (`wght`, `GRAD`, `wdth`, `opsz`), Editorial Treatments (trình bày kiểu tạp chí M3 Expressive), phóng chữ 200% và quy tắc cắt chữ (truncation).
  - **Shape:** Thang bo góc 10 bậc (`0px` đến `full`), bo góc bất đối xứng (theo cạnh đầu/cuối/trên), công thức bo góc quang học lồng nhau (`inner = max(0, outer - padding)`), thư viện **35 hình khối M3 Expressive** và kỹ thuật biến hình (Shape Morphing).
  - **Elevation:** 6 cấp độ nổi (Level 0–5) kết hợp phân tầng màu surface và đổ bóng nhẹ, quy tắc tăng độ nổi khi hover/kéo thả, xử lý Dark Mode và scrim nền modal.
  - **Icons:** Bộ **Material Symbols** variable font (Outlined, Rounded, Sharp) với 4 trục (`FILL`, `wght`, `GRAD`, `opsz`), bù chói trên nền tối (`GRAD -25`) và quy tắc lật gương RTL.
  - **Motion Physics:** Hệ thống lò xo vật lý (`stiffness` & `dampingRatio`) cho cả 2 chế độ **Standard** và **Expressive** (tách biệt Spatial và Effects), đường cong CSS cubic-bezier chính thức cho web, đủ 16 token thời lượng cũ (`short1`–`extra-long4`), 6 easing cũ, 4 mẫu chuyển cảnh (Container Transform, Shared Axis, Fade Through, Fade) và bắt buộc hỗ trợ `prefers-reduced-motion`.
- **Đầy đủ Foundations:** Bố cục thích ứng & **Scaffold** (Bars, Rails, Panes), 5 Breakpoint (`Compact` đến `Extra-large`) + ma trận hoán đổi component, 3 bố cục chuẩn (List-Detail, Supporting Pane, Feed), mật độ giao diện (`0 / -1 / -2`), **Desktop Foundations** chuyên sâu cho web màn hình lớn, hỗ trợ **RTL / thuộc tính logic CSS**, 6 trạng thái tương tác & State Layers, đa phương thức nhập liệu/cử chỉ/chọn mục, chuẩn tiếp cận WCAG AA/AAA, **UX Writing / Content Design** và kỷ luật dùng M3 Expressive có tiết chế.
- **Đầy đủ toàn bộ 37 Component chính thức của M3:** App bars, Badges, Bottom sheets, Button groups, Buttons, Cards, Carousel, Checkbox, Chips, Date pickers, Dialogs, Divider, Extended FAB, FAB menu, Floating action button, Icon buttons, Lists (Baseline & Expressive Segmented), Loading indicator, Menus, Navigation bar, Navigation drawer, Navigation rail, Progress indicators (Flat & Wavy), Radio button, Scroll fields, Search, Segmented buttons, Side sheets, Sliders, Snackbar, Split button, Switch, Tabs, Text fields, Time pickers, Toolbars (Docked & Floating), Tooltips — kèm hướng dẫn **Data Tables** theo chuẩn Desktop M3.
- **Script kiểm thử tự động Anti-Slop (`scripts/audit_m3_ui.py`):** Chạy bằng Python 3 thuần để phát hiện màu hex/rgb/hsl hoặc class Tailwind màu thô, spacing lệch thang M3, border-radius sai bậc, box-shadow viết tay, `transition: all`, easing CSS chung chung, nút IN HOA kiểu M2, lạm dụng kính mờ, xóa focus outline và thiếu `prefers-reduced-motion`.

### Cấu trúc kho mã nguồn

```text
.
├── README.md
├── LICENSE
└── skills/
    └── material3-web-design/
        ├── SKILL.md                                          # Quy trình cốt lõi & bản đồ điều hướng tài liệu
        ├── assets/
        │   └── m3-tokens.css                                 # Bộ CSS token đầy đủ (Light/Dark/High-Contrast + Standard/Expressive)
        ├── references/
        │   ├── tokens-and-theming.md                         # Design tokens, màu HCT (40+ roles), elevation, Material Symbols
        │   ├── typography-and-shape.md                       # 30 kiểu chữ, editorial treatments, thang bo góc 10 bậc & 35 hình Expressive
        │   ├── layout-and-spacing.md                         # Token spacing chính thức, 5 breakpoint, scaffold, 3 bố cục chuẩn, desktop, RTL
        │   ├── motion-and-animation.md                       # Vật lý lò xo, đường cong web CSS, 16 thời lượng, 4 mẫu chuyển cảnh
        │   ├── foundations-interaction-a11y-content.md       # 6 trạng thái, state layers, tương tác, WCAG a11y, UX writing, M3 Expressive
        │   ├── components-actions-navigation.md              # Component 1-14: App bars, Buttons, Button groups, FAB/Menu, Split, Nav, Tabs, Toolbars
        │   ├── components-inputs-selection.md                # Component 15-24: Checkbox, Chips, Date/Time pickers, Radio, Scroll fields, Search, Sliders, Switch, Text fields
        │   ├── components-containment-feedback.md            # Component 25-37: Badges, Sheets, Cards, Carousel, Dialogs, Lists, Loading/Progress, Menus, Snackbar, Tooltips, Data Tables, bảng Anti-Slop
        │   └── web-stack-adapters.md                         # Adapter cho Vanilla CSS, Tailwind v4/v3, React MUI v6/v7 và Motion
        └── scripts/
            └── audit_m3_ui.py                                # Script Python 3 kiểm thử tự động chuẩn M3 & chống AI slop
```

### Hướng dẫn cài đặt

#### Cài nhanh qua Agent Skills CLI (`npx skills`)

```bash
npx skills add thinnguyendev/material3-web-design-skill --skill material3-web-design
```

#### Cài thủ công cho mọi Agent (Claude Code, Cursor, Codex, Gemini CLI, Antigravity)

Clone repo này và sao chép thư mục `skills/material3-web-design` vào thư mục skills của công cụ bạn dùng:

```bash
# Claude Code (theo dự án hoặc toàn cục)
cp -r skills/material3-web-design .claude/skills/
# hoặc
cp -r skills/material3-web-design ~/.claude/skills/

# Cursor
cp -r skills/material3-web-design .cursor/skills/

# Gemini CLI / Antigravity / các agent hỗ trợ chuẩn Agent Skills
cp -r skills/material3-web-design ~/.gemini/skills/
```

### Cách sử dụng

#### 1. Cấu hình Theme, Độ tương phản, Chuyển động & Mật độ

```html
<!-- Mặc định: M3 Standard gọn gàng, thực dụng (dashboard, SaaS, công cụ công việc) -->
<html lang="vi" dir="ltr" data-theme="light" data-contrast="standard" data-m3-motion="standard" data-m3-density="0">

<!-- Tùy chọn: M3 Expressive giàu biểu cảm (consumer app, landing/hero, vật lý lò xo) -->
<html lang="vi" dir="ltr" data-theme="dark" data-contrast="standard" data-m3-motion="expressive" data-m3-density="0">
```

#### 2. Câu lệnh mẫu để kích hoạt với Agent

- *"Thiết kế trang dashboard quản lý đơn hàng bằng React + Tailwind theo chuẩn Material Design 3 Standard, bố cục List-Detail, đầy đủ Light/Dark mode và chạy `audit_m3_ui.py` sau khi hoàn thành."*
- *"Xây dựng workspace đa phương tiện theo M3 Expressive gồm Floating Toolbar, FAB Menu, Segmented Lists, Wavy Progress và Loading Indicator."*
- *"Kiểm tra và refactor thư mục `src/components/` để thay toàn bộ màu hex/Tailwind thô, spacing lệch lưới và thói quen M2 sang hệ token `--md-sys-*`."*

#### 3. Chạy công cụ kiểm thử Anti-Slop

```bash
python3 skills/material3-web-design/scripts/audit_m3_ui.py src/
```

Mã thoát `0` nghĩa là đạt chuẩn M3 (0 lỗi); mã thoát `1` sẽ liệt kê chi tiết tệp, số dòng và mã lỗi (`[TOKEN]`, `[SPACING]`, `[SHAPE]`, `[ELEVATION]`, `[MOTION]`, `[M3-TYPOGRAPHY]`, `[ANTI-SLOP]`, `[A11Y]`, `[A11Y-MOTION]`).

---

## License

MIT License - see [LICENSE](./LICENSE).
