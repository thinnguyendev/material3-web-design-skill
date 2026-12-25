#!/usr/bin/env python3
"""
Static Material Design 3 (M3) & Anti-Slop Auditor for Web UI files.
Zero external dependencies (Python 3 standard library only).

Usage:
    python3 scripts/audit_m3_ui.py <file_or_directory>
"""

import os
import re
import sys
from pathlib import Path

TARGET_EXTS = {".css", ".scss", ".html", ".htm", ".jsx", ".tsx", ".vue", ".svelte"}
TOKEN_FILE_HINTS = ("m3-tokens.css", "tokens.css", "theme.css")

HEX_RE = re.compile(r"#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b")
SPACING_PROP_RE = re.compile(
    r"\b(?:padding|margin|gap|row-gap|column-gap)(?:-(?:top|right|bottom|left|inline|block))?\s*:\s*([^;}\n]+)",
    re.IGNORECASE,
)
PX_VAL_RE = re.compile(r"(?<![\w-])(\d+(?:\.\d+)?)px\b")
TRANSITION_ALL_RE = re.compile(r"\btransition\s*:\s*all\b", re.IGNORECASE)
GENERIC_EASE_RE = re.compile(
    r"\btransition(?:-timing-function)?\s*:[^;}\n]*\b(ease-in-out|ease-in|ease-out|ease)\b",
    re.IGNORECASE,
)
UPPERCASE_BTN_RE = re.compile(r"text-transform\s*:\s*uppercase", re.IGNORECASE)
GLASS_SLOP_RE = re.compile(r"backdrop-filter\s*:\s*blur\(", re.IGNORECASE)


def is_token_definition_file(path: Path) -> bool:
    name = path.name.lower()
    return any(hint in name for hint in TOKEN_FILE_HINTS)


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
        if stripped.startswith(("/*", "*", "//")):
            continue

        # 1. Hardcoded hex colors outside token definition files
        if not token_file and "--md-" not in line:
            hexes = HEX_RE.findall(line)
            if hexes:
                findings.append(
                    f"[TOKEN] {path}:{idx} Hardcoded hex color {hexes} - use --md-sys-color-* tokens."
                )

        # 2. Off-grid spacing values (not divisible by 4px, ignoring 0, 1, 2px hairlines)
        for match in SPACING_PROP_RE.finditer(line):
            val_expr = match.group(1)
            for px_match in PX_VAL_RE.finditer(val_expr):
                val = float(px_match.group(1))
                if val > 2 and (val % 4 != 0):
                    findings.append(
                        f"[SPACING] {path}:{idx} Off-grid spacing '{px_match.group(0)}' - snap to 4px/8px M3 grid."
                    )

        # 3. transition: all anti-pattern
        if TRANSITION_ALL_RE.search(line):
            findings.append(
                f"[MOTION] {path}:{idx} Avoid 'transition: all' - animate explicit properties with M3 motion tokens."
            )

        # 4. Generic CSS easing instead of M3 motion tokens
        if GENERIC_EASE_RE.search(line) and "--md-sys-motion-" not in line:
            findings.append(
                f"[MOTION] {path}:{idx} Generic CSS easing detected - use --md-sys-motion-spatial-* or --md-sys-motion-effects-*."
            )

        # 5. M2 legacy uppercase button text
        if UPPERCASE_BTN_RE.search(line):
            findings.append(
                f"[M3-TYPOGRAPHY] {path}:{idx} 'text-transform: uppercase' detected - M3 uses sentence case for buttons and labels."
            )

        # 6. Glassmorphism slop warning
        if GLASS_SLOP_RE.search(line):
            findings.append(
                f"[ANTI-SLOP] {path}:{idx} 'backdrop-filter: blur()' detected - prefer solid M3 surface-container roles unless explicitly requested."
            )

    # 7. Check prefers-reduced-motion in stylesheets that declare transitions/animations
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
