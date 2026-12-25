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

      // 2e. Border radius check against M3 10-step scale & legacy M2 boxy button check (P1)
      const br = Math.round(parseFloat(st.borderTopLeftRadius) || 0);
      const isPillOrCircle = br >= Math.floor(Math.min(rect.width, rect.height) / 2) - 1;
      if (br > 0 && !isPillOrCircle && !M3_RADII.has(br)) {
        push("P1", "SHAPE", sel, `Computed border-radius ${br}px not in M3 10-step scale (0, 4, 8, 12, 16, 20, 28, 32, 48, full).`);
      }

      // Detect legacy M2 boxy 4px buttons (filled/outlined/tonal buttons >=32px tall outside connected/split/chip/table-header groups)
      if (
        el.matches("button, [role='button']") &&
        !el.closest("th, [role='tablist'], [role='menu'], .md-connected-group, .md-split-btn") &&
        !sel.includes("chip") &&
        rect.height >= 32 &&
        rect.width >= 48
      ) {
        const bgC = parseRgba(st.backgroundColor);
        const hasVisibleBg = bgC && bgC[3] > 0.05;
        const hasVisibleBorder = parseFloat(st.borderTopWidth) >= 1 && st.borderTopStyle !== "none";
        const brAllMax = Math.max(
          parseFloat(st.borderTopLeftRadius) || 0,
          parseFloat(st.borderTopRightRadius) || 0,
          parseFloat(st.borderBottomLeftRadius) || 0,
          parseFloat(st.borderBottomRightRadius) || 0
        );
        if ((hasVisibleBg || hasVisibleBorder) && brAllMax <= 6) {
          push(
            "P1",
            "BUTTON-SHAPE-M2",
            sel,
            `Legacy M2 boxy button shape detected (max radius ${Math.round(brAllMax)}px). M3 common buttons must use full pill radius (9999px) or M3 Square radius (12px XS/S, 16px M, 28px L/XL).`
          );
        }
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

    // 4.5 Mobile / Compact Table Horizontal Scroll & Hidden Row Action Audit (P0 / P1)
    if (w < 840) {
      for (const tableEl of document.querySelectorAll("table")) {
        if (!isVisible(tableEl)) continue;
        // Find closest horizontal scroll container or fallback to viewport
        let scroller = tableEl.parentElement;
        while (scroller && scroller !== document.body) {
          const ox = getComputedStyle(scroller).overflowX;
          if (ox === "auto" || ox === "scroll") break;
          scroller = scroller.parentElement;
        }
        const container = scroller && scroller !== document.body ? scroller : tableEl;
        const containerRect = container.getBoundingClientRect();
        const visibleRight = Math.min(w, containerRect.right);

        // Check if any row action button is clipped off-screen to the right (P0 Blocker!)
        for (const btn of tableEl.querySelectorAll("tbody tr button, tbody tr a[href], tbody tr [role='button']")) {
          if (!isVisible(btn)) continue;
          const br = btn.getBoundingClientRect();
          if (br.right > visibleRight + 2 || br.left > visibleRight - 8) {
            push(
              "P0",
              "TABLE-HIDDEN-ACTION",
              `${selectorOf(tableEl)} ${selectorOf(btn)}`,
              `Row action control is hidden/clipped off-screen on ${getBreakpoint(w)} (right=${Math.round(br.right)}px > visible=${Math.round(visibleRight)}px). Transform rows to stacked M3 Cards/Lists with visible actions or pin trailing action column with position: sticky; inset-inline-end: 0.`
            );
            break;
          }
        }

        // Check if table or thead forces horizontal scrolling on mobile (P1)
        const tableOverflow = container.scrollWidth - container.clientWidth;
        if (w < 600 && tableOverflow > 4) {
          push(
            "P1",
            "TABLE-MOBILE-SCROLL",
            selectorOf(tableEl),
            `Table requires ${Math.round(tableOverflow)}px horizontal scroll on Compact mobile (${getBreakpoint(w)}). Per M3 adaptive design, transform record tables into zero-scroll stacked M3 Lists/Cards (or pin both leading identifier and trailing action columns with position: sticky).`
          );
        }

        const thead = tableEl.querySelector("thead");
        if (thead && isVisible(thead) && thead.scrollWidth - thead.clientWidth > 4) {
          push(
            "P1",
            "TABLE-MOBILE-SCROLL",
            `${selectorOf(tableEl)} > thead`,
            `Table header <thead> scrolls horizontally by ${Math.round(thead.scrollWidth - thead.clientWidth)}px on ${getBreakpoint(w)}. Hide <thead> on mobile and use a clean Sort Select/Chip bar above stacked rows.`
          );
        }
      }
    }

    // 4.6 Scrollbar Stability & Theme Coherence Audit (P1 / P2)
    const rootStyle = getComputedStyle(html);
    const gutter = (rootStyle.scrollbarGutter || "auto").toLowerCase();
    if (!gutter.includes("stable")) {
      push(
        "P1",
        "SCROLLBAR-SHIFT",
        "html",
        `Computed scrollbar-gutter is '${gutter}' (expected 'stable'). Opening modals, dialogs, or dropdown menus that toggle scroll will cause horizontal layout shift (~15-17px jump) on classic-scrollbar browsers.`
      );
    }
    const themeAttr = html.getAttribute("data-theme");
    const colorScheme = (rootStyle.colorScheme || "").toLowerCase();
    if (themeAttr === "dark" && !colorScheme.includes("dark")) {
      push(
        "P2",
        "SCROLLBAR-THEME",
        "html",
        `Dark theme active (data-theme='dark') but computed color-scheme is '${colorScheme || "normal"}'. Set 'color-scheme: dark' so browser scrollbars and native controls match Dark Mode.`
      );
    }

    // 4.7 Mobile App Bar & Bottom Navigation Bar Audit (Compact <600px)
    if (isCompact) {
      // Check Top App Bar overcrowding or bloated double headers
      const topHeaders = Array.from(document.querySelectorAll("header")).filter((el) => {
        if (!isVisible(el)) return false;
        const r = el.getBoundingClientRect();
        return r.top < 160 && r.width >= w * 0.7;
      });
      if (topHeaders.length > 0) {
        const primaryHeader = topHeaders[0];
        const hr = primaryHeader.getBoundingClientRect();
        const headerControls = Array.from(
          primaryHeader.querySelectorAll("button, a[href], select, input, [role='button']")
        ).filter(isVisible);
        if (headerControls.length > 4) {
          push(
            "P1",
            "APPBAR-CROWDED",
            selectorOf(primaryHeader),
            `Mobile Top App Bar contains ${headerControls.length} interactive controls (max 1 leading + 1-2 trailing on Compact <600px; move extras into a more_vert overflow menu or FAB).`
          );
        }
        if (hr.height > 176) {
          push(
            "P1",
            "APPBAR-HEIGHT",
            selectorOf(primaryHeader),
            `Mobile header is ${Math.round(hr.height)}px tall (exceeds M3 Small 64px / Medium Flexible 112px / Large Flexible 152px bounds). Avoid stacking selects/buttons inside a bloated mobile header.`
          );
        }
      }

      // Check fixed Bottom Navigation Bar destination count, label clipping & main bottom clearance
      const bottomNav = Array.from(document.querySelectorAll("nav")).find((el) => {
        if (!isVisible(el)) return false;
        const st = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        return (st.position === "fixed" || st.position === "sticky") && r.bottom >= h - 4 && r.height >= 48 && r.height <= 120 && r.width >= w * 0.8;
      });
      if (bottomNav) {
        const navRect = bottomNav.getBoundingClientRect();
        const navItems = Array.from(bottomNav.querySelectorAll("a[href], button, [role='tab']")).filter(isVisible);
        if (navItems.length > 0 && (navItems.length < 3 || navItems.length > 5)) {
          push(
            "P1",
            "NAVBAR-DEST-COUNT",
            selectorOf(bottomNav),
            `Mobile Navigation Bar has ${navItems.length} destinations (M3 requires strictly 3 to 5; use Tabs for <3 or Modal Navigation Drawer for >5).`
          );
        }
        for (const item of navItems) {
          if (item.scrollWidth > item.clientWidth + 3) {
            push(
              "P1",
              "NAVBAR-LABEL-CLIP",
              `${selectorOf(bottomNav)} ${selectorOf(item)}`,
              `Navigation Bar item label clips horizontally (scrollWidth=${item.scrollWidth}px > clientWidth=${item.clientWidth}px). Keep labels concise 1-word and avoid truncation up to 200% text scale.`
            );
          }
        }
        const mainEl = document.querySelector("main, [role='main']");
        if (mainEl && isVisible(mainEl)) {
          const padBottom = parseFloat(getComputedStyle(mainEl).paddingBottom) || 0;
          if (padBottom < navRect.height - 4) {
            push(
              "P1",
              "NAVBAR-OCCLUSION",
              selectorOf(mainEl),
              `Main content padding-bottom (${Math.round(padBottom)}px) is smaller than fixed bottom Navigation Bar height (${Math.round(navRect.height)}px), trapping bottom content behind navbar.`
            );
          }
        }
      }
    }

    // 4.8 Form Inputs Accessible Labels, Stacked Snackbars & Heading Hierarchy Audit
    for (const inp of document.querySelectorAll("input:not([type='hidden']):not([type='submit']):not([type='button']):not([type='reset']), textarea, select")) {
      if (!isVisible(inp)) continue;
      const hasLabelFor = inp.id && document.querySelector(`label[for="${CSS.escape(inp.id)}"]`);
      const hasWrapLabel = Boolean(inp.closest("label"));
      const hasAria = Boolean(inp.getAttribute("aria-label") || inp.getAttribute("aria-labelledby"));
      if (!hasLabelFor && !hasWrapLabel && !hasAria) {
        push(
          "P0",
          "INPUT-NO-LABEL",
          selectorOf(inp),
          "Form control has no accessible <label>, aria-label, or aria-labelledby (never rely on placeholder text alone)."
        );
      }
    }

    const visibleSnackbars = Array.from(
      document.querySelectorAll("[role='status'], output[aria-live], .md-snackbar, [class*='snackbar'], [class*='toast']")
    ).filter((el) => {
      if (!isVisible(el)) return false;
      const st = getComputedStyle(el);
      return st.position === "fixed" && el.textContent.trim().length > 0;
    });
    if (visibleSnackbars.length > 1) {
      push(
        "P1",
        "SNACKBAR-STACK",
        "document",
        `${visibleSnackbars.length} floating snackbars/toasts visible simultaneously (M3 allows strictly 1 snackbar at a time; queue or replace instead of stacking).`
      );
    }

    if (isCompact && visibleSnackbars.length > 0) {
      const bottomNavEl = Array.from(document.querySelectorAll("nav, [role='navigation']")).find((el) => {
        if (!isVisible(el)) return false;
        const r = el.getBoundingClientRect();
        return r.bottom >= h - 8 && r.height >= 48 && r.height <= 120 && r.width >= w * 0.8;
      });
      const navH = bottomNavEl ? bottomNavEl.getBoundingClientRect().height : 0;
      const fabs = Array.from(document.querySelectorAll("md-fab, .md-fab, [class*='fab']")).filter((el) => {
        if (!isVisible(el)) return false;
        return getComputedStyle(el).position === "fixed";
      });
      for (const sb of visibleSnackbars) {
        const sr = sb.getBoundingClientRect();
        const distFromBottom = Math.round(h - sr.bottom);
        // Flag if snackbar is pushed >48px above Bottom Nav (e.g., shoved to 168px mid-screen above FAB)
        if (sr.top > h * 0.35 && distFromBottom > navH + 48) {
          push(
            "P1",
            "SNACKBAR-FAB-JUMP",
            selectorOf(sb),
            `Mobile Snackbar sits ${distFromBottom}px from viewport bottom (>${Math.round(navH + 48)}px above bottom nav), floating mid-screen over content. Keep Snackbar anchored full-width 16px above Bottom Nav Bar and lift the FAB upward (translateY(-60px)) instead.`
          );
        }
        for (const fab of fabs) {
          const fr = fab.getBoundingClientRect();
          const overlaps = !(fr.right <= sr.left || fr.left >= sr.right || fr.bottom <= sr.top || fr.top >= sr.bottom);
          if (overlaps) {
            push(
              "P1",
              "SNACKBAR-FAB-OVERLAP",
              `${selectorOf(sb)} <-> ${selectorOf(fab)}`,
              "Mobile Snackbar overlaps a fixed FAB. Keep Snackbar full-width 16px above Bottom Nav Bar and translate the FAB upward 12px above the Snackbar."
            );
          }
        }
      }
    }

    const headings = Array.from(document.querySelectorAll("h1, h2, h3, h4, h5, h6")).filter(isVisible);
    let prevLevel = 0;
    let h1Count = 0;
    for (const hd of headings) {
      const lvl = parseInt(hd.tagName[1], 10);
      if (lvl === 1) h1Count++;
      if (prevLevel > 0 && lvl > prevLevel + 1) {
        push(
          "P2",
          "HEADING-SKIP",
          selectorOf(hd),
          `Skipped heading level <h${prevLevel}> -> <h${lvl}>. Keep HTML heading hierarchy sequential and control visual size via M3 typography tokens.`
        );
      }
      prevLevel = lvl;
    }
    if (h1Count > 1) {
      push("P2", "HEADING-MULTI-H1", "document", `Found ${h1Count} visible <h1> headings (prefer a single primary <h1> page title).`);
    }

    // 4.9 Overlay / Popup / Dialog / Menu Separation & Scrim Audit
    const scrimToken = getComputedStyle(html).getPropertyValue("--md-sys-color-scrim").trim();
    if (/^(?:rgba|hsla)\s*\(/i.test(scrimToken)) {
      const parsedScrim = parseRgba(scrimToken);
      if (!parsedScrim || parsedScrim[3] < 0.99) {
        push(
          "P1",
          "SCRIM-DOUBLE-ALPHA",
          ":root",
          `--md-sys-color-scrim is translucent ('${scrimToken}') instead of solid '#000000'. @material/web & MUI apply 0.32 opacity internally, compounding to ~10% washed-out backdrop where dialogs blend into the page. Use solid #000000 for --md-sys-color-scrim and --md-sys-color-scrim-overlay for Vanilla ::backdrop.`
        );
      }
    }

    const overlayEls = document.querySelectorAll(
      "dialog[open], [role='dialog'], [role='alertdialog'], [role='menu'], [role='listbox'], md-dialog[open], md-menu[open], .md-menu, .md-popover"
    );
    for (const ov of overlayEls) {
      if (!isVisible(ov)) continue;
      const surface = ov.shadowRoot?.querySelector("dialog, .container, .menu, .surface") || ov;
      const r = surface.getBoundingClientRect();
      if (r.width >= w - 4 && r.height >= h - 4) continue; // Full-screen dialog on Compact
      const st = getComputedStyle(surface);
      const hasShadow = st.boxShadow && st.boxShadow !== "none";
      const borderW = Math.max(
        parseFloat(st.borderTopWidth) || 0,
        parseFloat(st.borderLeftWidth) || 0
      );
      const borderCol = parseRgba(st.borderTopColor);
      const hasBorder = borderW >= 1 && st.borderTopStyle !== "none" && (!borderCol || borderCol[3] > 0.05);
      const hasElevationChild = Boolean(ov.shadowRoot?.querySelector("md-elevation"));
      if (!hasShadow && !hasBorder && !hasElevationChild) {
        push(
          "P1",
          "OVERLAY-SEPARATION",
          selectorOf(ov),
          "Visible popup/dialog/menu has neither elevation box-shadow nor 1px outline-variant border — risk of blending flatly into underlying content. Apply --md-sys-elevation-2/3 + 1px solid var(--md-sys-color-outline-variant) + crisp Light/Dark surface contrast."
        );
      }
    }

    // 4.10 Desktop Sidebar Theme Toggle Wrapping Risk Audit
    if (w >= 1200) {
      const themeBtns = Array.from(
        document.querySelectorAll(
          "[data-action='theme'], [aria-label*='theme' i], [aria-label*='giao diện' i], [aria-label*='dark mode' i], [aria-label*='light mode' i]"
        )
      ).filter(isVisible);
      for (const tb of themeBtns) {
        const container = tb.parentElement;
        if (!container) continue;
        const cRect = container.getBoundingClientRect();
        const cst = getComputedStyle(container);
        const visibleSiblings = Array.from(container.children).filter(isVisible);
        if (
          tb.closest("aside, [role='navigation']") &&
          cRect.width <= 360 &&
          cst.display.includes("flex") &&
          cst.flexDirection === "row" &&
          cst.flexWrap === "wrap" &&
          visibleSiblings.length > 1
        ) {
          push(
            "P1",
            "THEME-BTN-WRAP",
            selectorOf(tb),
            `Theme toggle sits beside ${visibleSiblings.length - 1} sibling(s) inside a narrow (${Math.round(cRect.width)}px) flex-wrap: wrap sidebar footer. Switching Light/Dark label length causes row wrapping and button position jumps — use flex-direction: column; align-items: stretch; or a fixed 48x48px icon button in a nowrap row.`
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
          scrollbarGutter: getComputedStyle(html).scrollbarGutter || "auto",
          colorScheme: getComputedStyle(html).colorScheme || "normal",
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

  async function testThemeToggle() {
    const tb = Array.from(
      document.querySelectorAll(
        "[data-action='theme'], [aria-label*='theme' i], [aria-label*='giao diện' i], [aria-label*='dark mode' i], [aria-label*='light mode' i]"
      )
    ).find(isVisible);
    if (!tb) return { skipped: true, reason: "No visible theme toggle button found." };

    const trackedControls = Array.from(
      document.querySelectorAll("select, md-outlined-select, md-filled-select, input:not([type='hidden']), textarea")
    ).filter(isVisible);
    const beforeRect = tb.getBoundingClientRect();
    const beforeTheme = document.documentElement.getAttribute("data-theme");
    const findings = [];

    tb.click();
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

    const afterTheme = document.documentElement.getAttribute("data-theme");
    const detachedControls = trackedControls.filter((el) => !el.isConnected);
    if (detachedControls.length > 0) {
      findings.push({
        severity: "P1",
        tag: "THEME-RELOAD-DOM",
        selector: detachedControls.map(selectorOf).join(", "),
        detail: `${detachedControls.length} filter/form control(s) were destroyed and remounted during theme toggle. Flip data-theme via CSS tokens without re-rendering <main>.`,
      });
    }

    const afterBtn = tb.isConnected
      ? tb
      : Array.from(
          document.querySelectorAll(
            "[data-action='theme'], [aria-label*='theme' i], [aria-label*='giao diện' i], [aria-label*='dark mode' i], [aria-label*='light mode' i]"
          )
        ).find(isVisible);
    if (!tb.isConnected) {
      findings.push({
        severity: "P1",
        tag: "THEME-BTN-REMOUNT",
        selector: selectorOf(tb),
        detail: "Theme toggle button was destroyed/recreated on click (causes flicker and focus/position jump). Update only its icon/label/ARIA in place.",
      });
    }
    if (afterBtn) {
      const afterRect = afterBtn.getBoundingClientRect();
      const dx = Math.abs(afterRect.left - beforeRect.left);
      const dy = Math.abs(afterRect.top - beforeRect.top);
      if (dx > 4 || dy > 4) {
        findings.push({
          severity: "P1",
          tag: "THEME-BTN-SHIFT",
          selector: selectorOf(afterBtn),
          detail: `Theme toggle button shifted position by (dx=${Math.round(dx)}px, dy=${Math.round(dy)}px) on toggle (${beforeTheme} -> ${afterTheme}). Use flex-direction: column in sidebar footer or a fixed 48x48px icon button.`,
        });
      }
      // Restore original theme
      afterBtn.click();
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    }
    return { pass: findings.length === 0, beforeTheme, afterTheme, findings };
  }

  window.__m3QcProbe = runProbe;
  window.__m3QcTestThemeToggle = testThemeToggle;
  return runProbe();
})();
