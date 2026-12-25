/**
 * Material Design 3 (M3) Live Browser DOM & Computed-Style QC Probe (Layer 2)
 * Zero dependencies. Paste into DevTools Console or execute via Playwright /
 * Puppeteer / Browser MCP `evaluate` across all 5 M3 breakpoints and Light/Dark themes.
 *
 * Returns a structured JSON report and attaches `window.__m3QcProbe` for re-runs.
 */
(() => {
  const M3_RADII = new Set([0, 2, 4, 8, 12, 16, 20, 28, 32, 48]);

  function getBreakpoint(w) {
    if (w < 600) return "Compact (<600px)";
    if (w < 840) return "Medium (600-839px)";
    if (w < 1200) return "Expanded (840-1199px)";
    if (w < 1600) return "Large (1200-1599px)";
    return "Extra-large (>=1600px)";
  }

  function selectorOf(el) {
    if (!el || el.nodeType !== 1) return "";
    if (el.id) return `#${el.id}`;
    const tag = el.tagName.toLowerCase();
    const cls = typeof el.className === "string"
      ? el.className.trim().split(/\s+/).filter(Boolean).slice(0, 2).join(".")
      : "";
    return cls ? `${tag}.${cls}` : tag;
  }

  function isVisible(el) {
    const style = getComputedStyle(el);
    if (style.display === "none" || style.visibility === "hidden" || parseFloat(style.opacity) === 0) {
      return false;
    }
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }

  function parseRgba(str) {
    if (!str || str === "transparent") return [0, 0, 0, 0];
    const m = str.match(/rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+))?\s*\)/i);
    if (!m) return null;
    return [Number(m[1]), Number(m[2]), Number(m[3]), m[4] !== undefined ? Number(m[4]) : 1];
  }

  function blendOver(fg, bg) {
    const a = fg[3];
    return [
      fg[0] * a + bg[0] * (1 - a),
      fg[1] * a + bg[1] * (1 - a),
      fg[2] * a + bg[2] * (1 - a),
      1,
    ];
  }

  function resolveEffectiveBg(el) {
    const layers = [];
    let cur = el;
    while (cur && cur.nodeType === 1) {
      const c = parseRgba(getComputedStyle(cur).backgroundColor);
      if (c && c[3] > 0) {
        layers.push(c);
        if (c[3] >= 0.999) break;
      }
      cur = cur.parentElement;
    }
    let bg = [255, 255, 255, 1];
    for (let i = layers.length - 1; i >= 0; i--) {
      bg = blendOver(layers[i], bg);
    }
    return bg;
  }

  function relLuminance([r, g, b]) {
    const toLin = (v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
  }

  function contrastRatio(c1, c2) {
    const l1 = relLuminance(c1);
    const l2 = relLuminance(c2);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  function runProbe() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const isCompact = w < 600;
    const minTarget = isCompact ? 48 : 44;
    const html = document.documentElement;

    const issues = {
      P0: [],
      P1: [],
      P2: [],
    };

    const push = (sev, tag, selector, detail) => {
      if (issues[sev].length < 40) {
        issues[sev].push({ tag, selector, detail });
      }
    };

    // 1. Horizontal overflow (P0)
    const overflowPx = Math.round(html.scrollWidth - w);
    if (overflowPx > 1) {
      const culprits = [];
      for (const el of document.querySelectorAll("body *")) {
        if (!isVisible(el)) continue;
        const r = el.getBoundingClientRect();
        if (r.right > w + 2 || r.left < -2) {
          culprits.push(`${selectorOf(el)} (right:${Math.round(r.right)}px)`);
          if (culprits.length >= 5) break;
        }
      }
      push("P0", "OVERFLOW-X", "html", `Horizontal overflow of ${overflowPx}px. Culprits: ${culprits.join(", ")}`);
    }

    // 2. Walk visible elements
    const allEls = Array.from(document.querySelectorAll("body *"));
    const iconFontFamilies = new Set();

    for (const el of allEls) {
      if (!isVisible(el)) continue;
      const st = getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      const sel = selectorOf(el);

      // Material Symbols style mixing check
      if (st.fontFamily.includes("Material Symbols")) {
        const m = st.fontFamily.match(/Material Symbols (Outlined|Rounded|Sharp)/);
        if (m) iconFontFamilies.add(m[1]);
      }

      // 2a. WCAG Contrast on direct text nodes (P0)
      const hasDirectText = Array.from(el.childNodes).some(
        (n) => n.nodeType === 3 && n.textContent.trim().length > 0
      );
      if (hasDirectText) {
        const fgRaw = parseRgba(st.color);
        const bg = resolveEffectiveBg(el);
        if (fgRaw) {
          const fg = fgRaw[3] < 1 ? blendOver(fgRaw, bg) : fgRaw;
          const ratio = contrastRatio(fg, bg);
          const fontSize = parseFloat(st.fontSize);
          const fontWeight = parseInt(st.fontWeight, 10) || 400;
          const isLarge = fontSize >= 24 || (fontSize >= 18.66 && fontWeight >= 700);
          const req = isLarge ? 3.0 : 4.5;
          if (ratio < req) {
            push(
              "P0",
              "A11Y-CONTRAST",
              sel,
              `Contrast ${ratio.toFixed(2)}:1 < ${req}:1 (fontSize=${fontSize}px, weight=${fontWeight}, text="${el.textContent.trim().slice(0, 32)}")`
            );
          }
          if (fontSize < 11) {
            push("P1", "TYPE-LEGIBILITY", sel, `Computed font-size ${fontSize}px < 11px M3 Label Small minimum.`);
          }
        }
      }

      // 2b. ALL-CAPS M2 button/tab/chip check (P1)
      if (
        (el.matches("button, [role='button'], [role='tab']") || sel.includes("btn") || sel.includes("chip")) &&
        st.textTransform === "uppercase"
      ) {
        push("P1", "M3-TYPOGRAPHY", sel, "Computed text-transform: uppercase on UI control (M3 requires sentence case).");
      }

      // 2c. Clipped text check (P1)
      if (
        hasDirectText &&
        (st.overflowY === "hidden" || st.overflow === "hidden") &&
        st.textOverflow !== "ellipsis" &&
        el.scrollHeight > el.clientHeight + 3 &&
        el.clientHeight > 0
      ) {
        push("P1", "TEXT-CLIP", sel, `Possible clipped text (scrollHeight=${el.scrollHeight}px > clientHeight=${el.clientHeight}px).`);
      }

      // 2d. Prose line length > ~65ch (P2)
      if (el.tagName === "P" && el.textContent.trim().length > 120) {
        const fontSize = parseFloat(st.fontSize) || 16;
        const approxCh = rect.width / (fontSize * 0.5);
        if (approxCh > 72) {
          push("P2", "PROSE-MEASURE", sel, `Paragraph width ${Math.round(rect.width)}px (~${Math.round(approxCh)}ch) exceeds M3 40-65ch readability guideline.`);
        }
      }

      // 2e. Border radius check against M3 10-step scale (P1)
      const br = Math.round(parseFloat(st.borderTopLeftRadius) || 0);
      const isPillOrCircle = br >= Math.floor(Math.min(rect.width, rect.height) / 2) - 1;
      if (br > 0 && !isPillOrCircle && !M3_RADII.has(br)) {
        push("P1", "SHAPE", sel, `Computed border-radius ${br}px not in M3 10-step scale (0, 4, 8, 12, 16, 20, 28, 32, 48, full).`);
      }

      // 2f. Optical nested corner roundness check (P1)
      const pad = Math.min(
        parseFloat(st.paddingTop) || 0,
        parseFloat(st.paddingLeft) || 0,
        parseFloat(st.paddingRight) || 0,
        parseFloat(st.paddingBottom) || 0
      );
      if (br >= 8 && !isPillOrCircle && pad >= 8) {
        for (const child of el.children) {
          if (!isVisible(child)) continue;
          const cst = getComputedStyle(child);
          const cbr = Math.round(parseFloat(cst.borderTopLeftRadius) || 0);
          const cRect = child.getBoundingClientRect();
          const childIsPill = cbr >= Math.floor(Math.min(cRect.width, cRect.height) / 2) - 1;
          if (cbr > 0 && !childIsPill) {
            const expectedMax = Math.max(0, br - pad);
            if (cbr === br || cbr > expectedMax + 4) {
              push(
                "P1",
                "OPTICAL-RADIUS",
                `${sel} > ${selectorOf(child)}`,
                `Pinched nested radius: parent=${br}px, padding=${Math.round(pad)}px -> expected inner <= ${Math.round(expectedMax)}px, got ${cbr}px.`
              );
            }
          }
        }
      }

      // 2g. Glassmorphism check (P1)
      const bf = st.backdropFilter || st.webkitBackdropFilter || "";
      if (bf.includes("blur(")) {
        push("P1", "ANTI-SLOP-GLASS", sel, `Computed backdrop-filter: ${bf} detected.`);
      }

      // 2h. Missing alt on images & accessible names on buttons (P0)
      if (el.tagName === "IMG" && !el.hasAttribute("alt")) {
        push("P0", "A11Y-ALT", sel, "<img> missing alt attribute.");
      }
      if (el.matches("button, [role='button']")) {
        const label = (
          el.getAttribute("aria-label") ||
          el.getAttribute("aria-labelledby") ||
          el.getAttribute("title") ||
          el.textContent ||
          ""
        ).trim();
        if (!label) {
          push("P0", "A11Y-LABEL", sel, "Interactive button has no accessible name (add text or aria-label).");
        }
      }
    }

    // 3. Touch / Pointer Target Geometry & Sibling Spacing Audit (P1)
    const interactive = allEls.filter(
      (el) =>
        isVisible(el) &&
        el.matches(
          "button, a[href], input:not([type='hidden']), select, textarea, [role='button'], [role='tab'], [role='menuitem'], [role='switch'], [role='checkbox'], [role='radio']"
        )
    );

    for (const el of interactive) {
      // Skip inline links embedded inside prose paragraphs
      if (el.tagName === "A" && el.closest("p, li") && getComputedStyle(el).display === "inline") {
        continue;
      }
      const r = el.getBoundingClientRect();
      if (r.width < minTarget - 1 || r.height < minTarget - 1) {
        push(
          "P1",
          "TARGET-SIZE",
          selectorOf(el),
          `Hit target ${Math.round(r.width)}x${Math.round(r.height)}px < ${minTarget}x${minTarget}px (${getBreakpoint(w)}).`
        );
      }
    }

    // Check pairwise gap < 8px among adjacent interactive siblings (skipping tabs/segmented/connected groups)
    for (let i = 0; i < interactive.length; i++) {
      const a = interactive[i];
      if (a.closest("[role='tablist'], [role='radiogroup'], .md-connected-group")) continue;
      const ra = a.getBoundingClientRect();
      for (let j = i + 1; j < interactive.length; j++) {
        const b = interactive[j];
        if (a.parentElement !== b.parentElement) continue;
        const rb = b.getBoundingClientRect();
        const dx = Math.max(0, rb.left - ra.right, ra.left - rb.right);
        const dy = Math.max(0, rb.top - ra.bottom, ra.top - rb.bottom);
        const gap = Math.hypot(dx, dy);
        if (gap > 0 && gap < 7.5) {
          push(
            "P1",
            "TARGET-GAP",
            `${selectorOf(a)} <-> ${selectorOf(b)}`,
            `Adjacent interactive targets separated by ${gap.toFixed(1)}px (< 8px M3 minimum).`
          );
        }
      }
    }

    // 4. Desktop Navigation + Main Content Balance & Dead-Space Audit (P1)
    if (w >= 1200) {
      const sideNav = Array.from(document.querySelectorAll("aside, nav")).find((el) => {
        if (!isVisible(el)) return false;
        const r = el.getBoundingClientRect();
        return r.left <= 32 && r.width >= 64 && r.width <= 400 && r.height >= h * 0.5;
      });
      const mainEl = document.querySelector("main, [role='main']");
      if (sideNav && mainEl && isVisible(mainEl)) {
        const navRect = sideNav.getBoundingClientRect();
        const mainRect = mainEl.getBoundingClientRect();
        const availLeft = navRect.right;
        const availWidth = w - availLeft;
        const leftGap = Math.max(0, mainRect.left - availLeft);
        const rightGap = Math.max(0, w - mainRect.right);

        if (availWidth >= 900 && rightGap > 120 && rightGap > leftGap + 80) {
          push(
            "P1",
            "LAYOUT-LEFT-PIN",
            selectorOf(mainEl),
            `Main content is left-pinned beside ${selectorOf(sideNav)} (${Math.round(leftGap)}px gap from nav vs ${Math.round(rightGap)}px dead space on right; main=${Math.round(mainRect.width)}px of ${Math.round(availWidth)}px available). Use a Grid/Flex Scaffold where dashboards fill 1fr fluidly or center capped inner content with margin-inline: auto.`
          );
        }
      }
    }

    // 5. Icon style consistency
    if (iconFontFamilies.size > 1) {
      push(
        "P1",
        "ICON-STYLE-MIX",
        "document",
        `Mixed Material Symbols styles on same page: ${Array.from(iconFontFamilies).join(", ")} (pick ONE style).`
      );
    }

    return {
      meta: {
        url: location.href,
        viewport: { width: w, height: h },
        breakpoint: getBreakpoint(w),
        rootAttributes: {
          theme: html.getAttribute("data-theme"),
          contrast: html.getAttribute("data-contrast"),
          motion: html.getAttribute("data-m3-motion"),
          density: html.getAttribute("data-m3-density"),
          dir: html.getAttribute("dir") || getComputedStyle(html).direction,
        },
        reducedMotionMedia: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        highContrastMedia: window.matchMedia("(prefers-contrast: more)").matches,
        horizontalOverflowPx: Math.max(0, overflowPx),
      },
      counts: {
        P0: issues.P0.length,
        P1: issues.P1.length,
        P2: issues.P2.length,
      },
      issues,
    };
  }

  window.__m3QcProbe = runProbe;
  return runProbe();
})();
