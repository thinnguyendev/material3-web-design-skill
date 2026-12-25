#!/usr/bin/env python3
"""
Material Design 3 (M3) Static UI Quality Control (QC) Auditor.
Companion automated Layer-1 inspector for the `material3-web-qc` skill.
Zero external dependencies (Python 3 standard library only).

Usage:
    python3 scripts/qc_static_audit.py <file_or_directory>
    python3 scripts/qc_static_audit.py src/ --md
    python3 scripts/qc_static_audit.py src/ --json --min-score 90 --fail-on P0
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
from dataclasses import asdict, dataclass
from pathlib import Path

TARGET_EXTS = {".css", ".scss", ".html", ".htm", ".jsx", ".tsx", ".vue", ".svelte"}
TOKEN_FILE_HINTS = ("m3-tokens.css", "m3-palettes.css", "tokens.css", "palettes.css", "theme.css")

VALID_M3_SMALL_SPACES = {0, 1, 2, 4, 6, 8, 10, 12}
VALID_M3_RADII = {0, 2, 4, 8, 12, 16, 20, 28, 32, 48, 9999}
NON_M3_BREAKPOINTS = {640, 768, 1024, 1280, 1536}

PILLAR_MAX_SCORES = {
    "tokens_color": 15,
    "spacing_layout": 15,
    "typography_content": 12,
    "shape_elevation": 12,
    "components": 16,
    "motion_states": 10,
    "a11y_ergonomics": 15,
    "anti_slop": 5,
}

PILLAR_LABELS = {
    "tokens_color": "1. Design Tokens & Color Roles",
    "spacing_layout": "2. Spacing, Layout & Breakpoints",
    "typography_content": "3. Typography & Content Design",
    "shape_elevation": "4. Shape, Optical Roundness & Elevation",
    "components": "5. Component Anatomy & M3 Parity",
    "motion_states": "6. Motion Physics & State Layers",
    "a11y_ergonomics": "7. Accessibility, Contrast & Ergonomics",
    "anti_slop": "8. Anti-Slop & Visual Craft",
}

SEVERITY_DEDUCTION = {"P0": 10, "P1": 4, "P2": 1}

# Compiled regex rules
HEX_RE = re.compile(r"#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b")
RGB_HSL_RE = re.compile(r"\b(?:rgba?|hsla?)\s*\([^)]+\)", re.IGNORECASE)
TW_RAW_COLOR_RE = re.compile(
    r"\b(?:bg|text|border|ring|fill|stroke)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}\b"
)
SPACING_PROP_RE = re.compile(
    r"\b(?:padding|margin|gap|row-gap|column-gap)(?:-(?:top|right|bottom|left|inline|inline-start|inline-end|block|block-start|block-end))?\s*:\s*([^;}\n]+)",
    re.IGNORECASE,
)
PHYSICAL_DIR_RE = re.compile(
    r"\b(?:padding|margin|border)-(?:left|right)\s*:|\btext-align\s*:\s*(?:left|right)\b",
    re.IGNORECASE,
)
MEDIA_BP_RE = re.compile(r"@media[^{]*\b(?:min|max)-width\s*:\s*(\d+)px", re.IGNORECASE)
RADIUS_PROP_RE = re.compile(
    r"\bborder-(?:(?:top|bottom)-(?:left|right)|(?:start|end)-(?:start|end))?-?radius\s*:\s*([^;}\n]+)",
    re.IGNORECASE,
)
BOX_SHADOW_RE = re.compile(r"\bbox-shadow\s*:\s*([^;}\n]+)", re.IGNORECASE)
PX_VAL_RE = re.compile(r"(?<![\w-])(\d+(?:\.\d+)?)px\b")
FONT_SIZE_PX_RE = re.compile(r"\bfont-size\s*:\s*(\d+(?:\.\d+)?)px\b", re.IGNORECASE)
TRANSITION_ALL_RE = re.compile(r"\btransition\s*:\s*all\b", re.IGNORECASE)
GENERIC_EASE_RE = re.compile(
    r"\btransition(?:-timing-function)?\s*:[^;}\n]*\b(ease-in-out|ease-in|ease-out|ease)\b",
    re.IGNORECASE,
)
LONG_DURATION_RE = re.compile(
    r"\b(?:transition|animation)(?:-duration)?\s*:[^;}\n]*\b(\d+(?:\.\d+)?)(ms|s)\b",
    re.IGNORECASE,
)
UPPERCASE_RE = re.compile(r"text-transform\s*:\s*uppercase", re.IGNORECASE)
GLASS_SLOP_RE = re.compile(r"backdrop-filter\s*:\s*blur\(", re.IGNORECASE)
OUTLINE_NONE_RE = re.compile(r"\boutline\s*:\s*(?:none|0)\b", re.IGNORECASE)
IMG_TAG_RE = re.compile(r"<img\b([^>]*)>", re.IGNORECASE)
DIV_CLICK_RE = re.compile(r"<(?:div|span)\b([^>]*\bonClick\b[^>]*)>", re.IGNORECASE)
VAGUE_BTN_RE = re.compile(
    r"<button\b[^>]*>\s*(?:OK|Ok|ok|Click here|Click Here|Submit|Yes|No)\s*</button>",
    re.IGNORECASE,
)
ICON_ONLY_BTN_RE = re.compile(
    r"<button\b(?![^>]*(?:aria-label|aria-labelledby|title)\s*=)[^>]*>\s*<(?:span|svg|i)\b[^>]*>[^<]*</(?:span|svg|i)>\s*</button>",
    re.IGNORECASE,
)
PLACEHOLDER_ONLY_INPUT_RE = re.compile(
    r"<(?:input|textarea|select)\b(?![^>]*(?:type\s*=\s*[\"'](?:hidden|submit|button|reset)[\"']|aria-label|aria-labelledby|\bid\s*=))[^>]*\bplaceholder\s*=",
    re.IGNORECASE,
)
DIALOG_NO_LABEL_RE = re.compile(
    r"<(?:dialog|div|section)\b(?=[^>]*\brole\s*=\s*[\"'](?:alert)?dialog[\"'])(?![^>]*(?:aria-label|aria-labelledby)\s*=)[^>]*>",
    re.IGNORECASE,
)
DIVIDER_OUTLINE_RE = re.compile(
    r"(?:divider|hr|separator)[^{]*\{[^}]*--md-sys-color-outline(?!-variant)",
    re.IGNORECASE | re.DOTALL,
)
MAIN_LEFT_PIN_RE = re.compile(
    r"(?:^|[}\s,])(?:main|\.main|\.main-content|\.content-pane|\.app-main)\s*\{([^}]*)\}",
    re.IGNORECASE | re.DOTALL,
)
THEAD_SCROLL_RE = re.compile(
    r"thead[^{]*\{[^}]*overflow(?:-x)?\s*:\s*(?:auto|scroll)",
    re.IGNORECASE | re.DOTALL,
)
TABLE_SELECTOR_RE = re.compile(r"(?:^|[}\s,])table\b[^{]*\{", re.IGNORECASE)
TABLE_NOWRAP_RE = re.compile(
    r"(?:td|th)[^{]*\{[^}]*white-space\s*:\s*nowrap",
    re.IGNORECASE | re.DOTALL,
)
SCROLL_LOCK_RE = re.compile(
    r"(?:body|html)[^{]*\{[^}]*overflow(?:-y)?\s*:\s*hidden",
    re.IGNORECASE | re.DOTALL,
)
DARK_THEME_RULE_RE = re.compile(r"\[data-theme\s*=\s*[\"']dark[\"']\]\s*\{([^}]*)\}", re.IGNORECASE | re.DOTALL)
SCRIM_ALPHA_RE = re.compile(r"--md-sys-color-scrim\s*:\s*(?:rgba|hsla)\s*\(", re.IGNORECASE)
SNACKBAR_ABOVE_FAB_RE = re.compile(
    r":has\([^)]*fab[^)]*\)[^{]*(?:output|snackbar|toast)[^{]*\{[^}]*(?:bottom|inset-block-end)\s*:",
    re.IGNORECASE | re.DOTALL,
)
THEME_RERENDER_RE = re.compile(
    r"dataset\.theme\s*=[^;]{0,120};\s*(?:[^\n]*\n){0,3}\s*render\s*\(\s*\)",
    re.IGNORECASE,
)


@dataclass
class Finding:
    severity: str
    tag: str
    pillar: str
    file: str
    line: int
    message: str
    fix: str


def is_token_definition_file(path: Path) -> bool:
    name = path.name.lower()
    return any(hint in name for hint in TOKEN_FILE_HINTS)


def is_valid_m3_spacing(val: float) -> bool:
    if val in VALID_M3_SMALL_SPACES:
        return True
    return val > 12 and (val % 4 == 0)


def is_valid_m3_radius(val: float) -> bool:
    return val in VALID_M3_RADII or val >= 999


def audit_file(path: Path) -> list[Finding]:
    findings: list[Finding] = []
    try:
        text = path.read_text(encoding="utf-8", errors="ignore")
    except OSError as exc:
        return [
            Finding(
                severity="P0",
                tag="ERROR",
                pillar="components",
                file=str(path),
                line=1,
                message=f"Cannot read file: {exc}",
                fix="Verify file permissions and UTF-8 encoding.",
            )
        ]

    lines = text.splitlines()
    token_file = is_token_definition_file(path)
    is_markup = path.suffix.lower() in {".html", ".htm", ".jsx", ".tsx", ".vue", ".svelte"}
    is_style = path.suffix.lower() in {".css", ".scss"}
    has_focus_visible = "focus-visible" in text

    for idx, line in enumerate(lines, start=1):
        stripped = line.strip()
        if stripped.startswith(("/*", "*", "//", "<!--")):
            continue

        # 1. Tokens & Color
        if not token_file and "--md-" not in line:
            hexes = HEX_RE.findall(line)
            if hexes:
                findings.append(
                    Finding(
                        "P1",
                        "COLOR-TOKEN",
                        "tokens_color",
                        str(path),
                        idx,
                        f"Hardcoded hex color {hexes} outside token file.",
                        "Replace with semantic --md-sys-color-* and paired --md-sys-color-on-* tokens.",
                    )
                )
            rgb_hsl = RGB_HSL_RE.findall(line)
            if rgb_hsl and "color-mix" not in line:
                findings.append(
                    Finding(
                        "P1",
                        "COLOR-TOKEN",
                        "tokens_color",
                        str(path),
                        idx,
                        f"Hardcoded rgb/hsl color {rgb_hsl} outside token file.",
                        "Use --md-sys-color-* tokens or color-mix() referencing M3 tokens.",
                    )
                )
            tw_colors = TW_RAW_COLOR_RE.findall(line)
            if tw_colors:
                findings.append(
                    Finding(
                        "P1",
                        "TW-RAW-COLOR",
                        "tokens_color",
                        str(path),
                        idx,
                        f"Raw Tailwind palette classes {tw_colors} bypass M3 theming.",
                        "Bind M3 semantic color roles in Tailwind @theme (e.g. bg-surface-container, text-on-surface).",
                    )
                )

        # 2. Spacing, Breakpoints & RTL
        for match in SPACING_PROP_RE.finditer(line):
            for px_match in PX_VAL_RE.finditer(match.group(1)):
                val = float(px_match.group(1))
                if not is_valid_m3_spacing(val):
                    findings.append(
                        Finding(
                            "P1",
                            "SPACING",
                            "spacing_layout",
                            str(path),
                            idx,
                            f"Off-grid spacing '{px_match.group(0)}' violates M3 spacing scale.",
                            "Snap to official --md-sys-measurement-space-* (2, 4, 6, 8, 10, 12, 16, 20, 24, 32...).",
                        )
                    )

        if is_style and not token_file and PHYSICAL_DIR_RE.search(line):
            findings.append(
                Finding(
                    "P2",
                    "RTL-LOGICAL",
                    "spacing_layout",
                    str(path),
                    idx,
                    "Physical directional CSS property (left/right) reduces RTL readiness.",
                    "Use CSS logical properties (padding-inline-start/end, margin-inline, text-align: start/end).",
                )
            )

        for bp_match in MEDIA_BP_RE.finditer(line):
            bp = int(bp_match.group(1))
            if bp in NON_M3_BREAKPOINTS:
                findings.append(
                    Finding(
                        "P2",
                        "BREAKPOINT",
                        "spacing_layout",
                        str(path),
                        idx,
                        f"Non-M3 media breakpoint '{bp}px' detected.",
                        "Align with M3 window size classes: 600px (Medium), 840px (Expanded), 1200px (Large), 1600px (XL).",
                    )
                )

        # 3. Shape & Elevation
        if not token_file and "--md-sys-shape-" not in line:
            for match in RADIUS_PROP_RE.finditer(line):
                for px_match in PX_VAL_RE.finditer(match.group(1)):
                    val = float(px_match.group(1))
                    if not is_valid_m3_radius(val):
                        findings.append(
                            Finding(
                                "P1",
                                "SHAPE",
                                "shape_elevation",
                                str(path),
                                idx,
                                f"Non-M3 border-radius '{px_match.group(0)}'.",
                                "Use M3 10-step shape scale: 0, 4, 8, 12, 16, 20, 28, 32, 48px, or full (9999px).",
                            )
                        )

        if not token_file and "--md-sys-elevation-" not in line:
            shadow_match = BOX_SHADOW_RE.search(line)
            if shadow_match:
                val = shadow_match.group(1).strip().lower()
                if val not in {"none", "inherit", "initial", "unset"}:
                    findings.append(
                        Finding(
                            "P1",
                            "ELEVATION",
                            "shape_elevation",
                            str(path),
                            idx,
                            "Hardcoded box-shadow outside M3 elevation system.",
                            "Use --md-sys-elevation-0..5 or tonal --md-sys-color-surface-container-* tiers.",
                        )
                    )

        # 4. Typography & Content Design
        if UPPERCASE_RE.search(line):
            findings.append(
                Finding(
                    "P1",
                    "M3-TYPOGRAPHY",
                    "typography_content",
                    str(path),
                    idx,
                    "Legacy M2 'text-transform: uppercase' detected.",
                    "M3 uses sentence case across buttons, tabs, headers, and UI labels.",
                )
            )

        for fs_match in FONT_SIZE_PX_RE.finditer(line):
            fs = float(fs_match.group(1))
            if fs < 11:
                findings.append(
                    Finding(
                        "P1",
                        "TYPE-LEGIBILITY",
                        "typography_content",
                        str(path),
                        idx,
                        f"Font size '{fs_match.group(1)}px' is below M3 minimum Label Small (11px).",
                        "Use at least --md-sys-typescale-label-small (11px) or body-small (12px).",
                    )
                )

        if is_markup:
            if VAGUE_BTN_RE.search(line):
                findings.append(
                    Finding(
                        "P2",
                        "CONTENT-UX",
                        "typography_content",
                        str(path),
                        idx,
                        "Vague button label ('OK', 'Click here', 'Submit') violates M3 Content Design.",
                        "Use a specific action verb + noun (e.g., 'Save changes', 'Delete draft').",
                    )
                )

            # 5. Accessibility (P0 blockers)
            for img_m in IMG_TAG_RE.finditer(line):
                attrs = img_m.group(1)
                if not re.search(r"\balt\s*=", attrs, re.IGNORECASE):
                    findings.append(
                        Finding(
                            "P0",
                            "A11Y-ALT",
                            "a11y_ergonomics",
                            str(path),
                            idx,
                            "<img> element missing 'alt' attribute.",
                            "Add concise contextual alt text (<=125 chars) or alt='' if purely decorative.",
                        )
                    )

            for click_m in DIV_CLICK_RE.finditer(line):
                attrs = click_m.group(1)
                if not (
                    re.search(r"\brole\s*=", attrs, re.IGNORECASE)
                    and re.search(r"\btabIndex\b|\btabindex\b", attrs)
                ):
                    findings.append(
                        Finding(
                            "P0",
                            "A11Y-SEMANTIC",
                            "a11y_ergonomics",
                            str(path),
                            idx,
                            "Clickable <div>/<span> missing keyboard semantics.",
                            "Replace with native <button type='button'> or add role='button', tabIndex={0}, and Enter/Space handler.",
                        )
                    )

            if ICON_ONLY_BTN_RE.search(line):
                findings.append(
                    Finding(
                        "P0",
                        "A11Y-LABEL",
                        "a11y_ergonomics",
                        str(path),
                        idx,
                        "Icon-only <button> appears to lack an accessible name.",
                        "Add a descriptive aria-label (e.g., aria-label='Close dialog').",
                    )
                )

            if PLACEHOLDER_ONLY_INPUT_RE.search(line) and "<label" not in line.lower():
                findings.append(
                    Finding(
                        "P0",
                        "INPUT-NO-LABEL",
                        "a11y_ergonomics",
                        str(path),
                        idx,
                        "Form input uses 'placeholder' without an explicit <label for>, id, or aria-label.",
                        "Pair every M3 Text Field/Select with a persistent floating <label for='...'> (never rely on placeholder alone).",
                    )
                )

            if DIALOG_NO_LABEL_RE.search(line):
                findings.append(
                    Finding(
                        "P1",
                        "DIALOG-A11Y",
                        "a11y_ergonomics",
                        str(path),
                        idx,
                        "Dialog/AlertDialog missing 'aria-labelledby' or 'aria-label'.",
                        "Connect aria-labelledby to the dialog's Headline Small title (and aria-describedby to supporting text).",
                    )
                )

        # 6. Motion Physics & Anti-Slop
        if TRANSITION_ALL_RE.search(line):
            findings.append(
                Finding(
                    "P1",
                    "MOTION-ALL",
                    "motion_states",
                    str(path),
                    idx,
                    "'transition: all' animates unintended layout properties.",
                    "List explicit properties (transform, opacity, background-color, border-radius, box-shadow).",
                )
            )

        if GENERIC_EASE_RE.search(line) and "--md-sys-motion-" not in line:
            findings.append(
                Finding(
                    "P1",
                    "MOTION-CURVE",
                    "motion_states",
                    str(path),
                    idx,
                    "Generic CSS easing detected instead of M3 motion physics.",
                    "Use --md-sys-motion-spatial-* (geometry) or --md-sys-motion-effects-* (opacity/color).",
                )
            )

        for dur_m in LONG_DURATION_RE.finditer(line):
            val = float(dur_m.group(1))
            unit = dur_m.group(2).lower()
            ms = val * 1000 if unit == "s" else val
            if ms > 1000 and "infinite" not in line.lower():
                findings.append(
                    Finding(
                        "P2",
                        "MOTION-DURATION",
                        "motion_states",
                        str(path),
                        idx,
                        f"UI transition duration '{dur_m.group(1)}{unit}' exceeds M3 extra-long4 (1000ms).",
                        "Keep interactive UI transitions between 150ms and 650ms using M3 motion tokens.",
                    )
                )

        if GLASS_SLOP_RE.search(line):
            findings.append(
                Finding(
                    "P1",
                    "ANTI-SLOP-GLASS",
                    "anti_slop",
                    str(path),
                    idx,
                    "'backdrop-filter: blur()' glassmorphism detected.",
                    "Prefer solid M3 --md-sys-color-surface-container-* hierarchy with Elevation Levels 1-3.",
                )
            )

        if OUTLINE_NONE_RE.search(line) and not has_focus_visible:
            findings.append(
                Finding(
                    "P0",
                    "A11Y-FOCUS",
                    "a11y_ergonomics",
                    str(path),
                    idx,
                    "'outline: none/0' removes keyboard focus indicator without ':focus-visible' replacement.",
                    "Preserve visible 3px :focus-visible outline using --md-sys-color-secondary.",
                )
            )

    # File-level checks
    if is_style and not token_file:
        if ("transition" in text or "@keyframes" in text) and "prefers-reduced-motion" not in text:
            findings.append(
                Finding(
                    "P1",
                    "A11Y-MOTION",
                    "motion_states",
                    str(path),
                    1,
                    "Stylesheet declares motion without '@media (prefers-reduced-motion: reduce)'.",
                    "Import m3-tokens.css or add a local prefers-reduced-motion block.",
                )
            )
        if DIVIDER_OUTLINE_RE.search(text):
            findings.append(
                Finding(
                    "P2",
                    "OUTLINE-ROLE",
                    "tokens_color",
                    str(path),
                    1,
                    "Divider appears to use '--md-sys-color-outline' instead of '--md-sys-color-outline-variant'.",
                    "Reserve --md-sys-color-outline for functional input borders; use --md-sys-color-outline-variant for dividers.",
                )
            )
        for main_m in MAIN_LEFT_PIN_RE.finditer(text):
            block = main_m.group(1)
            has_rail_offset = bool(re.search(r"\bmargin-(?:inline-start|left)\s*:", block, re.IGNORECASE))
            has_max_w = bool(re.search(r"\bmax-width\s*:", block, re.IGNORECASE))
            has_center = bool(
                re.search(r"\bmargin(?:-inline|-inline-end|-right)?\s*:[^;]*\bauto\b", block, re.IGNORECASE)
            )
            if has_rail_offset and has_max_w and not has_center:
                line_no = text.count("\n", 0, main_m.start()) + 1
                findings.append(
                    Finding(
                        "P1",
                        "LAYOUT-LEFT-PIN",
                        "spacing_layout",
                        str(path),
                        line_no,
                        "Main content combines fixed sidebar margin-inline-start/margin-left with max-width without centering, bunching UI left with empty right space on wide desktops.",
                        "Use a 2-column CSS Grid Scaffold (grid-template-columns: var(--rail) minmax(0, 1fr)) so <main> fills 100% of remaining width fluidly, or center an inner wrapper with margin-inline: auto.",
                    )
                )
        for thead_m in THEAD_SCROLL_RE.finditer(text):
            line_no = text.count("\n", 0, thead_m.start()) + 1
            findings.append(
                Finding(
                    "P1",
                    "TABLE-MOBILE-SCROLL",
                    "components",
                    str(path),
                    line_no,
                    "Horizontally scrolling <thead> detected — forcing mobile users to swipe sideways for table sort headers hurts UX.",
                    "Hide <thead> on Compact (<600px / <840px) and render a dedicated Sort Select/Chip bar above stacked M3 List/Card rows.",
                )
            )
        if TABLE_SELECTOR_RE.search(text) and TABLE_NOWRAP_RE.search(text):
            has_mobile_table_adapt = bool(
                re.search(r"@media[^{]*max-width\s*:\s*(?:599|600|767|839|840)px", text, re.IGNORECASE)
                and re.search(r"\b(?:tbody\s+tr|table\s*,|thead\s*\{\s*display\s*:\s*none)", text, re.IGNORECASE)
            )
            has_sticky_cols = bool(re.search(r"position\s*:\s*sticky", text, re.IGNORECASE))
            if not has_mobile_table_adapt and not has_sticky_cols:
                findings.append(
                    Finding(
                        "P1",
                        "TABLE-MOBILE-SCROLL",
                        "components",
                        str(path),
                        1,
                        "Data table uses 'white-space: nowrap' without mobile List/Card transformation or sticky leading/action columns.",
                        "Transform rows into stacked M3 List/Card items on Compact (<600px) with always-visible actions, or pin leading + trailing action columns with position: sticky.",
                    )
                )
        if SCROLL_LOCK_RE.search(text) and "scrollbar-gutter" not in text:
            findings.append(
                Finding(
                    "P1",
                    "SCROLLBAR-SHIFT",
                    "spacing_layout",
                    str(path),
                    1,
                    "Root/body scroll lock ('overflow: hidden') detected without 'scrollbar-gutter: stable', causing horizontal layout shift (~15-17px jump) when opening modals/dropdowns.",
                    "Add 'html { scrollbar-gutter: stable; }' (included in assets/m3-tokens.css) and avoid locking root scroll for anchored dropdown menus.",
                )
            )
        for sf_m in SNACKBAR_ABOVE_FAB_RE.finditer(text):
            line_no = text.count("\n", 0, sf_m.start()) + 1
            findings.append(
                Finding(
                    "P1",
                    "SNACKBAR-FAB-JUMP",
                    "components",
                    str(path),
                    line_no,
                    "Stylesheet shifts Snackbar/toast upward when a FAB is present (':has(...fab...)'), floating it mid-screen over mobile content and causing abrupt jumps when switching tabs.",
                    "Keep Snackbar anchored full-width (inset-inline: 16px) invariantly 16px above the Bottom Nav Bar, lift the FAB upward via transform: translateY(-60px) while a Snackbar is open, and dismiss non-actionable toasts on top-level tab switches.",
                )
            )
    if THEME_RERENDER_RE.search(text):
        tm = THEME_RERENDER_RE.search(text)
        line_no = text.count("\n", 0, tm.start()) + 1
        findings.append(
            Finding(
                "P1",
                "THEME-RELOAD-DOM",
                "tokens_color",
                str(path),
                line_no,
                "Theme toggle updates 'dataset.theme' and immediately calls full-page 'render()', reloading/resetting filters (<md-outlined-select>), forms, and Web Components.",
                "Flip document.documentElement.dataset.theme via CSS tokens and surgically update ONLY the toggle button's icon/label/ARIA in place.",
            )
        )
    if is_style:
        for scrim_m in SCRIM_ALPHA_RE.finditer(text):
            line_no = text.count("\n", 0, scrim_m.start()) + 1
            findings.append(
                Finding(
                    "P1",
                    "SCRIM-DOUBLE-ALPHA",
                    "tokens_color",
                    str(path),
                    line_no,
                    "'--md-sys-color-scrim' uses translucent rgba/hsla instead of solid '#000000' — @material/web & MUI apply 0.32 opacity internally, compounding to ~10% washed-out scrims where dialogs blend into the background.",
                    "Set '--md-sys-color-scrim: #000000;' (solid) and use '--md-sys-color-scrim-overlay: rgba(0, 0, 0, 0.32);' for Vanilla CSS ::backdrop.",
                )
            )
        dark_m = DARK_THEME_RULE_RE.search(text)
        if dark_m and "color-scheme" not in dark_m.group(1).lower():
            line_no = text.count("\n", 0, dark_m.start()) + 1
            findings.append(
                Finding(
                    "P2",
                    "SCROLLBAR-THEME",
                    "tokens_color",
                    str(path),
                    line_no,
                    "Dark theme block '[data-theme=\"dark\"]' missing 'color-scheme: dark' — native scrollbars and controls may render bright white in Dark Mode.",
                    "Add 'color-scheme: dark;' inside [data-theme=\"dark\"] and style scrollbars with M3 outline-variant/outline tokens.",
                )
            )

    return findings


def collect_files(target: Path) -> list[Path]:
    if target.is_file():
        return [target] if target.suffix.lower() in TARGET_EXTS else []
    files: list[Path] = []
    for root, dirs, filenames in os.walk(target):
        dirs[:] = [d for d in dirs if d not in {"node_modules", ".git", "dist", "build", ".next", "coverage"}]
        for fname in filenames:
            p = Path(root) / fname
            if p.suffix.lower() in TARGET_EXTS:
                files.append(p)
    return sorted(files)


def compute_scores(findings: list[Finding]) -> dict:
    pillar_scores = dict(PILLAR_MAX_SCORES)
    # Deduplicate same (pillar, tag, file) slightly after first 3 occurrences so huge files don't wipe unrelated pillars
    seen_counts: dict[tuple[str, str], int] = {}
    counts_by_sev = {"P0": 0, "P1": 0, "P2": 0}

    for f in findings:
        counts_by_sev[f.severity] = counts_by_sev.get(f.severity, 0) + 1
        key = (f.pillar, f.tag)
        seen_counts[key] = seen_counts.get(key, 0) + 1
        weight = SEVERITY_DEDUCTION.get(f.severity, 0)
        if seen_counts[key] > 2:
            weight = max(1, weight // 2)
        pillar_scores[f.pillar] = max(0, pillar_scores[f.pillar] - weight)

    total = sum(pillar_scores.values())
    if counts_by_sev["P0"] > 0 or total < 75:
        verdict = "FAIL"
    elif total >= 90 and counts_by_sev["P1"] == 0:
        verdict = "PASS"
    else:
        verdict = "CONDITIONAL PASS"

    return {
        "total_score": total,
        "verdict": verdict,
        "counts": counts_by_sev,
        "pillars": {
            k: {"label": PILLAR_LABELS[k], "score": pillar_scores[k], "max": PILLAR_MAX_SCORES[k]}
            for k in PILLAR_MAX_SCORES
        },
    }


def format_markdown(target: str, files_count: int, summary: dict, findings: list[Finding]) -> str:
    lines = [
        "# M3 Static UI QC Report (Layer 1)",
        "",
        f"- **Target:** `{target}` ({files_count} file(s) audited)",
        f"- **Static M3 Compliance Score:** **`{summary['total_score']} / 100`**",
        f"- **Verdict:** **`{summary['verdict']}`** (P0: `{summary['counts']['P0']}`, P1: `{summary['counts']['P1']}`, P2: `{summary['counts']['P2']}`)",
        "",
        "## Pillar Breakdown",
        "",
        "| Pillar | Score | Max |",
        "| :--- | :---: | :---: |",
    ]
    for p in summary["pillars"].values():
        lines.append(f"| {p['label']} | {p['score']} | {p['max']} |")

    lines.extend(["", "## Findings", ""])
    if not findings:
        lines.append("Zero static M3 / anti-slop violations found.")
    else:
        order = {"P0": 0, "P1": 1, "P2": 2}
        for f in sorted(findings, key=lambda x: (order.get(x.severity, 9), x.file, x.line)):
            lines.append(f"- **[{f.severity}] `[{f.tag}]`** `{f.file}:{f.line}` — {f.message} *(Fix: {f.fix})*")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description="M3 Static UI QC Auditor (Layer 1)")
    parser.add_argument("target", help="File or directory to audit")
    parser.add_argument("--json", action="store_true", dest="as_json", help="Output machine-readable JSON")
    parser.add_argument("--md", action="store_true", dest="as_md", help="Output Markdown report")
    parser.add_argument("--min-score", type=int, default=90, help="Minimum passing score (default: 90)")
    parser.add_argument(
        "--fail-on",
        choices=["P0", "P1", "P2", "none"],
        default="P1",
        help="Fail with exit code 1 if findings at or above this severity exist (default: P1)",
    )
    args = parser.parse_args()

    target = Path(args.target)
    if not target.exists():
        print(f"Path not found: {target}", file=sys.stderr)
        return 2

    files = collect_files(target)
    if not files:
        print("No supported UI files found to audit.")
        return 0

    findings: list[Finding] = []
    for f in files:
        findings.extend(audit_file(f))

    summary = compute_scores(findings)

    if args.as_json:
        payload = {
            "target": str(target),
            "files_audited": len(files),
            "summary": summary,
            "findings": [asdict(f) for f in findings],
        }
        print(json.dumps(payload, indent=2))
    elif args.as_md:
        print(format_markdown(str(target), len(files), summary, findings))
    else:
        print(
            f"M3 STATIC QC | Score: {summary['total_score']}/100 | Verdict: {summary['verdict']} | "
            f"Files: {len(files)} | P0: {summary['counts']['P0']} P1: {summary['counts']['P1']} P2: {summary['counts']['P2']}"
        )
        if findings:
            print("")
            order = {"P0": 0, "P1": 1, "P2": 2}
            for f in sorted(findings, key=lambda x: (order.get(x.severity, 9), x.file, x.line)):
                print(f"  [{f.severity}] [{f.tag}] {f.file}:{f.line} - {f.message}")
                print(f"       Fix: {f.fix}")

    # Determine exit code
    sev_rank = {"P0": 0, "P1": 1, "P2": 2}
    failed = summary["total_score"] < args.min_score
    if args.fail_on != "none":
        threshold = sev_rank[args.fail_on]
        if any(sev_rank.get(f.severity, 9) <= threshold for f in findings):
            failed = True
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
