#!/usr/bin/env python3
"""
Static Material Design 3 (M3) & Anti-Slop Auditor for Web UI files.
Zero external dependencies (Python 3 standard library only).

Checks:
  [TOKEN]         Hardcoded hex/rgb/hsl colors or raw Tailwind palette classes outside token files
  [SPACING]       Off-grid spacing values outside the official M3 spacing scale
  [SHAPE]         Arbitrary border-radius values outside M3's 10-step corner radius scale
  [ELEVATION]     Hardcoded box-shadow declarations instead of --md-sys-elevation-* tokens
  [MOTION]        'transition: all' or generic CSS easing instead of M3 motion tokens
  [M3-TYPOGRAPHY] Legacy M2 'text-transform: uppercase' on controls/labels
  [ANTI-SLOP]     Glassmorphism 'backdrop-filter: blur()' or raw Tailwind default radii/shadows
  [A11Y]          Outline removal ('outline: none' / 'outline: 0') without focus-visible replacement
  [A11Y-MOTION]   Stylesheets declaring motion without '@media (prefers-reduced-motion: reduce)'

Usage:
    python3 scripts/audit_m3_ui.py <file_or_directory>
"""

import os
import re
import sys
from pathlib import Path

TARGET_EXTS = {".css", ".scss", ".html", ".htm", ".jsx", ".tsx", ".vue", ".svelte"}
TOKEN_FILE_HINTS = ("m3-tokens.css", "m3-palettes.css", "tokens.css", "palettes.css", "theme.css")

# Official M3 spacing scale values in px (including nested 2/4/6/10/12 and 8px multiples)
VALID_M3_SMALL_SPACES = {0, 1, 2, 4, 6, 8, 10, 12}

# Official M3 10-step corner radius scale (+ 2px checkbox exception)
VALID_M3_RADII = {0, 2, 4, 8, 12, 16, 20, 28, 32, 48, 9999}

HEX_RE = re.compile(r"#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b")
RGB_HSL_RE = re.compile(r"\b(?:rgba?|hsla?)\s*\([^)]+\)", re.IGNORECASE)
TW_RAW_COLOR_RE = re.compile(
    r"\b(?:bg|text|border|ring|fill|stroke)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}\b"
)
SPACING_PROP_RE = re.compile(
    r"\b(?:padding|margin|gap|row-gap|column-gap)(?:-(?:top|right|bottom|left|inline|inline-start|inline-end|block|block-start|block-end))?\s*:\s*([^;}\n]+)",
    re.IGNORECASE,
)
RADIUS_PROP_RE = re.compile(
    r"\bborder-(?:(?:top|bottom)-(?:left|right)|(?:start|end)-(?:start|end))?-?radius\s*:\s*([^;}\n]+)",
    re.IGNORECASE,
)
BOX_SHADOW_RE = re.compile(r"\bbox-shadow\s*:\s*([^;}\n]+)", re.IGNORECASE)
PX_VAL_RE = re.compile(r"(?<![\w-])(\d+(?:\.\d+)?)px\b")
TRANSITION_ALL_RE = re.compile(r"\btransition\s*:\s*all\b", re.IGNORECASE)
GENERIC_EASE_RE = re.compile(
    r"\btransition(?:-timing-function)?\s*:[^;}\n]*\b(ease-in-out|ease-in|ease-out|ease)\b",
    re.IGNORECASE,
)
UPPERCASE_BTN_RE = re.compile(r"text-transform\s*:\s*uppercase", re.IGNORECASE)
GLASS_SLOP_RE = re.compile(r"backdrop-filter\s*:\s*blur\(", re.IGNORECASE)
OUTLINE_NONE_RE = re.compile(r"\boutline\s*:\s*(?:none|0)\b", re.IGNORECASE)


def is_token_definition_file(path: Path) -> bool:
    name = path.name.lower()
    return any(hint in name for hint in TOKEN_FILE_HINTS)


def is_valid_m3_spacing(val: float) -> bool:
    if val in VALID_M3_SMALL_SPACES:
        return True
    # Above 12px, snap to 4px grid (preferring 8px multiples: 16, 20, 24, 28, 32, 40, 48...)
    return val > 12 and (val % 4 == 0)


def is_valid_m3_radius(val: float) -> bool:
    return val in VALID_M3_RADII or val >= 999


def audit_file(path: Path) -> list[str]:
    findings: list[str] = []
    try:
        text = path.read_text(encoding="utf-8", errors="ignore")
    except OSError as exc:
        return [f"[ERROR] Cannot read {path}: {exc}"]

    lines = text.splitlines()
    token_file = is_token_definition_file(path)

    for idx, line in enumerate(lines, start=1):
        stripped = line.strip()
        if stripped.startswith(("/*", "*", "//", "<!--")):
            continue

        # 1. Hardcoded hex / rgb / hsl colors & raw Tailwind palette utilities outside token files
        if not token_file and "--md-" not in line:
            hexes = HEX_RE.findall(line)
            if hexes:
                findings.append(
                    f"[TOKEN] {path}:{idx} Hardcoded hex color {hexes} - use --md-sys-color-* tokens."
                )
            rgb_hsl = RGB_HSL_RE.findall(line)
            if rgb_hsl and "color-mix" not in line:
                findings.append(
                    f"[TOKEN] {path}:{idx} Hardcoded rgb/hsl color {rgb_hsl} - use --md-sys-color-* or color-mix() with M3 tokens."
                )
            tw_colors = TW_RAW_COLOR_RE.findall(line)
            if tw_colors:
                findings.append(
                    f"[TOKEN] {path}:{idx} Raw Tailwind palette class {tw_colors} - bind semantic M3 color tokens via @theme."
                )

        # 2. Off-grid spacing values
        for match in SPACING_PROP_RE.finditer(line):
            val_expr = match.group(1)
            for px_match in PX_VAL_RE.finditer(val_expr):
                val = float(px_match.group(1))
                if not is_valid_m3_spacing(val):
                    findings.append(
                        f"[SPACING] {path}:{idx} Off-grid spacing '{px_match.group(0)}' - snap to official M3 spacing scale (2, 4, 6, 8, 10, 12, 16, 20, 24, 32...)."
                    )

        # 3. Non-M3 border-radius values
        if not token_file and "--md-sys-shape-" not in line:
            for match in RADIUS_PROP_RE.finditer(line):
                val_expr = match.group(1)
                for px_match in PX_VAL_RE.finditer(val_expr):
                    val = float(px_match.group(1))
                    if not is_valid_m3_radius(val):
                        findings.append(
                            f"[SHAPE] {path}:{idx} Non-M3 border-radius '{px_match.group(0)}' - use M3 10-step scale (0, 4, 8, 12, 16, 20, 28, 32, 48, full)."
                        )

        # 4. Hardcoded box-shadow instead of M3 elevation tokens
        if not token_file and "--md-sys-elevation-" not in line:
            shadow_match = BOX_SHADOW_RE.search(line)
            if shadow_match:
                val = shadow_match.group(1).strip().lower()
                if val not in {"none", "inherit", "initial", "unset"}:
                    findings.append(
                        f"[ELEVATION] {path}:{idx} Hardcoded box-shadow detected - use --md-sys-elevation-0..5 tokens."
                    )

        # 5. transition: all anti-pattern
        if TRANSITION_ALL_RE.search(line):
            findings.append(
                f"[MOTION] {path}:{idx} Avoid 'transition: all' - animate explicit properties with M3 motion tokens."
            )

        # 6. Generic CSS easing instead of M3 motion tokens
        if GENERIC_EASE_RE.search(line) and "--md-sys-motion-" not in line:
            findings.append(
                f"[MOTION] {path}:{idx} Generic CSS easing detected - use --md-sys-motion-spatial-* or --md-sys-motion-effects-*."
            )

        # 7. M2 legacy uppercase button/label text
        if UPPERCASE_BTN_RE.search(line):
            findings.append(
                f"[M3-TYPOGRAPHY] {path}:{idx} 'text-transform: uppercase' detected - M3 uses sentence case for UI controls and labels."
            )

        # 8. Glassmorphism slop warning
        if GLASS_SLOP_RE.search(line):
            findings.append(
                f"[ANTI-SLOP] {path}:{idx} 'backdrop-filter: blur()' detected - prefer solid M3 surface-container roles unless explicitly requested."
            )

        # 9. Removing focus outline
        if OUTLINE_NONE_RE.search(line) and "focus-visible" not in text:
            findings.append(
                f"[A11Y] {path}:{idx} 'outline: none/0' without ':focus-visible' replacement - preserve 3px keyboard focus indicator."
            )

    # 10. Check prefers-reduced-motion in stylesheets that declare transitions/animations
    if path.suffix in {".css", ".scss"} and not token_file:
        if ("transition" in text or "@keyframes" in text) and "prefers-reduced-motion" not in text:
            findings.append(
                f"[A11Y-MOTION] {path} Declares motion without '@media (prefers-reduced-motion: reduce)' (ensure it is included via m3-tokens.css or locally)."
            )

    return findings


def collect_files(target: Path) -> list[Path]:
    if target.is_file():
        return [target] if target.suffix.lower() in TARGET_EXTS else []
    files: list[Path] = []
    for root, dirs, filenames in os.walk(target):
        dirs[:] = [d for d in dirs if d not in {"node_modules", ".git", "dist", "build", ".next"}]
        for fname in filenames:
            p = Path(root) / fname
            if p.suffix.lower() in TARGET_EXTS:
                files.append(p)
    return sorted(files)


def main() -> int:
    if len(sys.argv) < 2:
        print("Usage: python3 scripts/audit_m3_ui.py <file_or_directory>")
        return 2

    target = Path(sys.argv[1])
    if not target.exists():
        print(f"Path not found: {target}")
        return 2

    files = collect_files(target)
    if not files:
        print("No supported UI files found to audit.")
        return 0

    all_findings: list[str] = []
    for f in files:
        all_findings.extend(audit_file(f))

    if not all_findings:
        print(f"PASS: {len(files)} file(s) audited. Zero M3 / anti-slop issues found.")
        return 0

    print(f"FOUND {len(all_findings)} M3 / Anti-Slop issue(s) across {len(files)} file(s):\n")
    for item in all_findings:
        print(f"  - {item}")
    return 1


if __name__ == "__main__":
    sys.exit(main())
