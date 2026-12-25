# Material Design 3 Web Design Skill (`material3-web-design`)

**[English](#english) | [Tiếng Việt](#tieng-viet)**

---

<a id="english"></a>

## English

A portable, framework-agnostic **Agent Skill** built strictly on the official [Material Design 3](https://m3.material.io/) specification to eliminate AI UI slop. It enforces authentic M3 design tokens, 4px/8px layout and spacing math across 5 breakpoints, canonical component anatomy, and M3 Standard / Expressive motion physics across **Vanilla HTML/CSS, React, Next.js, Tailwind CSS, and MUI (`@mui/material`)**.

### Why This Skill Exists

Without explicit constraints, coding agents frequently produce "AI slop" UIs: arbitrary hex colors, off-grid padding (`13px`, `18px`, `22px`), purple-blue SaaS gradients, glassmorphism blur over busy cards, legacy Material Design 2 habits (36px ALL-CAPS buttons, heavy drop shadows on every card), and generic `transition: all 0.3s ease` animations.

This skill gives any AI agent:

- **Single-source-of-truth CSS tokens (`--md-sys-*`)** for Light/Dark themes, 26+ color roles, 5 surface container tiers, 15+15 typography scale, 10-step shape scale, elevation 0-5, and state layers.
- **Deterministic layout and spacing math** across M3's 5 breakpoints (`Compact`, `Medium`, `Expanded`, `Large`, `Extra-large`), canonical multi-pane layouts, 48x48px touch targets, and optical nested corner roundness (`inner = max(0, outer - padding)`).
- **Dual M3 Motion Physics modes:** **M3 Standard** (default, calm and utilitarian) and **M3 Expressive** (opt-in spring physics with subtle spatial overshoot and shape morphing), with mandatory `prefers-reduced-motion` support.
- **Automated Anti-Slop QC script (`scripts/audit_m3_ui.py`):** A zero-dependency Python 3 static auditor that flags raw hex colors, off-grid spacing, generic CSS easing, `transition: all`, M2 uppercase buttons, and glassmorphism slop.

### Repository Structure

```text
.
├── README.md
├── LICENSE
└── skills/
    └── material3-web-design/
        ├── SKILL.md                              # Core agent workflow & mode rules
        ├── assets/
        │   └── m3-tokens.css                     # Production Light/Dark + Standard/Expressive CSS tokens
        ├── references/
        │   ├── tokens-and-theming.md             # 3-tier tokens, color roles, typography, shape, elevation, state layers
        │   ├── layout-and-spacing.md             # 5 breakpoints, canonical panes, 4px/8px grid, ergonomics
        │   ├── components-and-patterns.md        # Exact M3 specs for buttons, cards, inputs, nav, dialogs, lists + Anti-Slop table
        │   ├── motion-and-animation.md           # M3 Standard & Expressive cubic-bezier curves, spatial vs. effects
        │   └── web-stack-adapters.md             # Wiring --md-sys-* into Vanilla CSS, Tailwind v4/v3, and React MUI
        └── scripts/
            └── audit_m3_ui.py                    # Zero-dependency Python 3 M3 & Anti-Slop static auditor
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

# Gemini CLI / generic agents
cp -r skills/material3-web-design ~/.gemini/skills/
```

### Usage

#### 1. Mode Selection (Standard vs. Expressive)

Set the theme and motion scheme at the document root:

```html
<!-- Default: calm, utilitarian M3 Standard (dashboards, SaaS, productivity) -->
<html lang="en" data-theme="light" data-m3-motion="standard">

<!-- Opt-in: M3 Expressive (consumer apps, hero moments, spring spatial overshoot) -->
<html lang="en" data-theme="dark" data-m3-motion="expressive">
```

#### 2. Example Prompts

- *"Build an order management dashboard in React + Tailwind following Material Design 3 Standard with Light/Dark mode, and run the M3 anti-slop audit when finished."*
- *"Refactor `src/components/` to replace hardcoded hex values and off-grid spacing with `--md-sys-*` tokens and M3 surface container hierarchy."*
- *"Create an M3 Expressive onboarding flow in MUI (`@mui/material`) with proper optical nested radii and spring motion tokens."*

#### 3. Run the Anti-Slop Auditor

```bash
python3 skills/material3-web-design/scripts/audit_m3_ui.py src/
```

Exit code `0` means zero M3 / anti-slop violations; exit code `1` prints exact file, line number, and rule violations (`[TOKEN]`, `[SPACING]`, `[MOTION]`, `[M3-TYPOGRAPHY]`, `[ANTI-SLOP]`, `[A11Y-MOTION]`).

---

<a id="tieng-viet"></a>

## Tiếng Việt

Bộ **Agent Skill** đa nền tảng, không phụ thuộc framework, được xây dựng bám sát đặc tả chính thức của [Material Design 3](https://m3.material.io/) nhằm loại bỏ hoàn toàn **AI UI slop**. Bộ skill chuẩn hóa hệ thống design token, toán học tính khoảng cách và bố cục trên lưới 4px/8px qua 5 breakpoint, cấu trúc component chuẩn mực và vật lý chuyển động M3 Standard / Expressive cho **Vanilla HTML/CSS, React, Next.js, Tailwind CSS và MUI (`@mui/material`)**.

### Tại sao cần bộ skill này?

Khi không có ràng buộc thiết kế rõ ràng, các coding agent rất dễ sinh ra giao diện "AI slop": mã màu hex tùy tiện, khoảng cách lệch lưới (`13px`, `18px`, `22px`), gradient tím-xanh rập khuôn, lạm dụng kính mờ (`backdrop-filter: blur`) trên nền rối, giữ thói quen cũ của Material Design 2 (nút cao 36px chữ IN HOA, đổ bóng nặng trên mọi card) và animation chung chung `transition: all 0.3s ease`.

Bộ skill này trang bị cho mọi AI agent:

- **Nguồn chân lý CSS Token duy nhất (`--md-sys-*`):** Đầy đủ Light/Dark mode, hơn 26 vai trò màu (color roles), 5 tầng surface container thay thế đổ bóng thừa, thang chữ 15 Baseline + 15 Emphasized, thang bo góc 10 bậc, elevation cấp 0-5 và state layers (`+8%` hover, `+10%` focus/press, `+16%` drag).
- **Toán học Layout & Spacing chuẩn xác:** 5 breakpoint chính thức của M3 (`Compact`, `Medium`, `Expanded`, `Large`, `Extra-large`), 3 bố cục đa khung chuẩn (List-Detail, Supporting Pane, Feed), vùng chạm tối thiểu 48x48px và công thức bo góc quang học lồng nhau (`inner = max(0, outer - padding)`).
- **Hỗ trợ cả 2 chế độ chuyển động M3:** Mặc định **M3 Standard** (gọn gàng, thực dụng cho dashboard/ứng dụng công việc) và tùy chọn **M3 Expressive** (vật lý lò xo có độ nảy tinh tế ở chuyển động không gian và biến hình bo góc khi nhấn), luôn kèm `prefers-reduced-motion`.
- **Script kiểm thử tự động Anti-Slop (`scripts/audit_m3_ui.py`):** Chạy bằng Python 3 thuần (không cần cài thư viện ngoài) để quét và báo lỗi màu hardcode, spacing lệch lưới 4px, easing sai chuẩn, `transition: all`, nút viết hoa kiểu M2 và lạm dụng glassmorphism.

### Cấu trúc kho mã nguồn

```text
.
├── README.md
├── LICENSE
└── skills/
    └── material3-web-design/
        ├── SKILL.md                              # Quy trình cốt lõi cho agent & chế độ Standard/Expressive
        ├── assets/
        │   └── m3-tokens.css                     # Tệp CSS token hoàn chỉnh (Light/Dark + Motion + Shape + Type)
        ├── references/
        │   ├── tokens-and-theming.md             # Hệ token 3 tầng, color roles, typography, shape, elevation, state layers
        │   ├── layout-and-spacing.md             # 5 breakpoint, bố cục đa khung, lưới 4px/8px, công thái học
        │   ├── components-and-patterns.md        # Thông số chuẩn nút, card, input, nav, dialog, list + bảng Anti-Slop
        │   ├── motion-and-animation.md           # Đường cong cubic-bezier M3 Standard & Expressive (Spatial vs. Effects)
        │   └── web-stack-adapters.md             # Cách nối --md-sys-* vào Vanilla CSS, Tailwind v4/v3 và React MUI
        └── scripts/
            └── audit_m3_ui.py                    # Script Python 3 kiểm thử tự động chuẩn M3 & chống AI slop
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

# Gemini CLI / các agent hỗ trợ chuẩn Agent Skills
cp -r skills/material3-web-design ~/.gemini/skills/
```

### Cách sử dụng

#### 1. Chuyển đổi chế độ Standard và Expressive

Khai báo theme và chế độ chuyển động ngay tại thẻ gốc `<html>`:

```html
<!-- Mặc định: M3 Standard gọn gàng, thực dụng (dashboard, SaaS, app công việc) -->
<html lang="vi" data-theme="light" data-m3-motion="standard">

<!-- Tùy chọn: M3 Expressive giàu biểu cảm (consumer app, landing/hero, spring physics) -->
<html lang="vi" data-theme="dark" data-m3-motion="expressive">
```

#### 2. Câu lệnh mẫu để kích hoạt với Agent

- *"Thiết kế trang dashboard quản lý đơn hàng bằng React + Tailwind theo chuẩn Material Design 3 Standard, đầy đủ Light/Dark mode và chạy script audit anti-slop sau khi code xong."*
- *"Refactor thư mục `src/components/` để thay toàn bộ mã màu hex và khoảng cách lệch lưới sang `--md-sys-*` tokens và phân cấp surface container của M3."*
- *"Xây dựng luồng onboarding phong cách M3 Expressive bằng MUI (`@mui/material`), đảm bảo bo góc lồng nhau chuẩn quang học và dùng đúng motion token."*

#### 3. Chạy công cụ kiểm thử Anti-Slop

```bash
python3 skills/material3-web-design/scripts/audit_m3_ui.py src/
```

Mã thoát `0` nghĩa là đạt chuẩn M3 (0 lỗi); mã thoát `1` sẽ liệt kê chi tiết tệp, số dòng và mã lỗi (`[TOKEN]`, `[SPACING]`, `[MOTION]`, `[M3-TYPOGRAPHY]`, `[ANTI-SLOP]`, `[A11Y-MOTION]`).

---

## License

MIT License - see [LICENSE](./LICENSE).
