/**
 * Material Design 3 (M3) Reusable SVG Chart Web Components
 * Zero external dependencies. 100% --md-sys-* token-driven (Light/Dark + 10 Palettes).
 *
 * Components:
 *   - <m3-area-chart>    (Smooth Line / Area multi-series chart)
 *   - <m3-bar-chart>     (Vertical Column or Horizontal Bar chart, grouped/single)
 *   - <m3-donut-chart>   (Donut chart with centered KPI readout & legend)
 *   - <m3-combo-chart>   (Columns + Trend Line dual-series combo chart)
 *   - <m3-gauge-chart>   (240-deg Radial Gauge KPI with semantic status)
 *   - <m3-heatmap-chart> (Weekly / Calendar Activity Heatmap)
 */
(() => {
  const SERIES_TOKENS = [
    "var(--md-sys-color-primary)",
    "var(--md-sys-color-tertiary)",
    "var(--md-sys-color-secondary)",
    "var(--md-sys-color-info)",
    "var(--md-sys-color-success)",
    "var(--md-sys-color-warning)",
  ];

  const NS = "http://www.w3.org/2000/svg";

  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    return el;
  }

  function niceMax(val) {
    if (val <= 0) return 10;
    const exp = Math.pow(10, Math.floor(Math.log10(val)));
    const frac = val / exp;
    const nice = frac <= 1 ? 1 : frac <= 2 ? 2 : frac <= 5 ? 5 : 10;
    return nice * exp;
  }

  function fmtShort(n, unit = "") {
    const abs = Math.abs(n);
    let out = String(n);
    if (abs >= 1e6) out = `${(n / 1e6).toFixed(1).replace(/\.0$/, "")}M`;
    else if (abs >= 1e3) out = `${(n / 1e3).toFixed(1).replace(/\.0$/, "")}k`;
    return unit === "$" ? `$${out}` : `${out}${unit}`;
  }

  function parseJsonAttr(el, name, fallback) {
    try {
      return JSON.parse(el.getAttribute(name) || "null") ?? fallback;
    } catch {
      return fallback;
    }
  }

  function catmullRomPath(pts) {
    if (pts.length < 2) return "";
    let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[Math.min(pts.length - 1, i + 2)];
      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;
      d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
    }
    return d;
  }

  function attachTooltip(stage) {
    const tip = document.createElement("div");
    tip.className = "md-chart-tooltip";
    tip.setAttribute("role", "tooltip");
    stage.appendChild(tip);

    function place(anchorBox, title, rows, pointerEvent) {
      tip.innerHTML =
        `<div class="md-chart-tooltip__head">${title}</div>` +
        rows
          .map(
            (r) =>
              `<div class="md-chart-tooltip__row">` +
              `<span class="md-chart-tooltip__label"><span class="md-chart-legend__dot" style="background:${r.color}"></span><span>${r.label}</span></span>` +
              `<span class="md-chart-tooltip__value">${r.value}</span>` +
              `</div>`
          )
          .join("");

      const stageRect = stage.getBoundingClientRect();
      const sw = stageRect.width || 320;
      const sh = stageRect.height || 200;
      const tw = tip.offsetWidth || 160;
      const th = tip.offsetHeight || 88;
      const margin = 8;
      const gap = 12;

      // Convert normalized [0..1] anchorBox (representing hovered bar/group/dot) to real stage pixels
      const ax1 = anchorBox.x1 * sw;
      const ax2 = anchorBox.x2 * sw;
      const ay1 = anchorBox.y1 * sh;
      const ay2 = anchorBox.y2 * sh;
      const aMidX = (ax1 + ax2) / 2;
      const aMidY = pointerEvent && pointerEvent.clientY
        ? Math.max(ay1, Math.min(ay2, pointerEvent.clientY - stageRect.top))
        : (ay1 + ay2) / 2;

      const rightX = ax2 + gap;
      const leftX = ax1 - tw - gap;
      const fitsRight = rightX + tw <= sw - margin;
      const fitsLeft = leftX >= margin;
      const fitsAbove = ay1 - th - gap >= margin;
      const fitsBelow = ay2 + gap + th <= sh - margin;
      const pointerX = pointerEvent && pointerEvent.clientX
        ? pointerEvent.clientX - stageRect.left
        : aMidX;

      let x, y;
      if (anchorBox.axis === "vertical") {
        // Horizontal bars are wide & short -> place BELOW or ABOVE the hovered bar (never over the bar!)
        if (fitsBelow && (!fitsAbove || aMidY <= sh * 0.5)) {
          y = ay2 + 8;
        } else if (fitsAbove) {
          y = ay1 - th - 8;
        } else {
          y = aMidY < sh / 2 ? sh - th - margin : margin;
        }
        const minPlotX = anchorBox.plotLeft ? anchorBox.plotLeft * sw : margin;
        x = Math.max(minPlotX, pointerX - tw / 2);
      } else {
        // Vertical bars/points -> prefer RIGHT or LEFT so tooltip never occludes the hovered column
        if (fitsRight && (!fitsLeft || aMidX <= sw * 0.55)) {
          x = rightX;
          y = aMidY - th / 2;
        } else if (fitsLeft) {
          x = leftX;
          y = aMidY - th / 2;
        } else if (fitsAbove) {
          x = aMidX - tw / 2;
          y = ay1 - th - gap;
        } else if (fitsBelow) {
          x = aMidX - tw / 2;
          y = ay2 + gap;
        } else {
          x = aMidX < sw / 2 ? sw - tw - margin : margin;
          y = margin;
        }
      }

      // Strict containment clamp: NEVER overflow outside the chart component bounds
      x = Math.max(margin, Math.min(sw - tw - margin, x));
      y = Math.max(margin, Math.min(sh - th - margin, y));

      tip.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
      tip.dataset.visible = "true";
    }

    return {
      show(anchorBox, title, rows, ev) {
        place(anchorBox, title, rows, ev);
      },
      hide() {
        tip.dataset.visible = "false";
      },
    };
  }

  function buildLegend(items) {
    const ul = document.createElement("ul");
    ul.className = "md-chart-legend";
    for (const item of items) {
      const li = document.createElement("li");
      li.className = "md-chart-legend__item";
      li.innerHTML = `<span class="md-chart-legend__dot" style="background:${item.color}"></span><span>${item.label}</span>`;
      ul.appendChild(li);
    }
    return ul;
  }

  // 1. <m3-area-chart> — Smooth Area / Line Multi-Series Chart
  class M3AreaChart extends HTMLElement {
    connectedCallback() {
      const labels = parseJsonAttr(this, "labels", []);
      const series = parseJsonAttr(this, "series", []);
      const unit = this.getAttribute("unit") || "";
      const aria = this.getAttribute("aria-label") || "Area trend chart";
      const W = 560, H = 220, pad = { t: 16, r: 16, b: 28, l: 48 };
      const plotW = W - pad.l - pad.r;
      const plotH = H - pad.t - pad.b;

      const maxVal = niceMax(Math.max(...series.flatMap((s) => s.data), 1));
      const stage = document.createElement("div");
      stage.className = "md-chart-stage";
      const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, class: "md-chart-svg", role: "img", "aria-label": aria });
      const defs = svgEl("defs");
      svg.appendChild(defs);

      // Horizontal gridlines (4 steps)
      for (let i = 0; i <= 4; i++) {
        const y = pad.t + plotH - (i / 4) * plotH;
        svg.appendChild(svgEl("line", { x1: pad.l, y1: y, x2: W - pad.r, y2: y, class: i === 0 ? "md-chart-axis-baseline" : "md-chart-gridline" }));
        const t = svgEl("text", { x: pad.l - 8, y: y + 4, "text-anchor": "end", class: "md-chart-tick" });
        t.textContent = fmtShort((maxVal * i) / 4, unit);
        svg.appendChild(t);
      }

      // X labels
      const stepX = labels.length > 1 ? plotW / (labels.length - 1) : plotW;
      labels.forEach((lbl, idx) => {
        const x = pad.l + idx * stepX;
        const t = svgEl("text", { x, y: H - 6, "text-anchor": "middle", class: "md-chart-tick" });
        t.textContent = lbl;
        svg.appendChild(t);
      });

      const uid = `m3a-${Math.random().toString(36).slice(2, 7)}`;
      const legendItems = [];

      series.forEach((s, si) => {
        const color = s.color || SERIES_TOKENS[si % SERIES_TOKENS.length];
        legendItems.push({ label: s.name, color });
        const gradId = `${uid}-${si}`;
        const lg = svgEl("linearGradient", { id: gradId, x1: "0", y1: "0", x2: "0", y2: "1" });
        lg.appendChild(svgEl("stop", { offset: "0%", "stop-color": color, "stop-opacity": si === 0 ? "0.22" : "0.10" }));
        lg.appendChild(svgEl("stop", { offset: "100%", "stop-color": color, "stop-opacity": "0" }));
        defs.appendChild(lg);

        const pts = s.data.map((val, idx) => ({
          x: pad.l + idx * stepX,
          y: pad.t + plotH - (val / maxVal) * plotH,
          val,
        }));
        const lineD = catmullRomPath(pts);
        const areaD = `${lineD} L ${pts[pts.length - 1].x.toFixed(1)} ${(pad.t + plotH).toFixed(1)} L ${pts[0].x.toFixed(1)} ${(pad.t + plotH).toFixed(1)} Z`;

        svg.appendChild(svgEl("path", { d: areaD, fill: `url(#${gradId})` }));
        svg.appendChild(svgEl("path", {
          d: lineD,
          fill: "none",
          stroke: color,
          "stroke-width": si === 0 ? "2.5" : "2",
          "stroke-dasharray": si > 0 ? "6 4" : "none",
          "stroke-linecap": "round",
        }));
      });

      stage.appendChild(svg);
      const tooltip = attachTooltip(stage);

      // Interactive points + hover targets
      labels.forEach((lbl, idx) => {
        const x = pad.l + idx * stepX;
        const rows = series.map((s, si) => ({
          label: s.name,
          value: fmtShort(s.data[idx], unit),
          color: s.color || SERIES_TOKENS[si % SERIES_TOKENS.length],
        }));
        const yTop = pad.t + plotH - (Math.max(...series.map((s) => s.data[idx])) / maxVal) * plotH;

        series.forEach((s, si) => {
          const color = s.color || SERIES_TOKENS[si % SERIES_TOKENS.length];
          const py = pad.t + plotH - (s.data[idx] / maxVal) * plotH;
          const dot = svgEl("circle", {
            cx: x, cy: py, r: si === 0 ? 4 : 3.2,
            fill: "var(--md-sys-color-surface-container-lowest)",
            stroke: color, "stroke-width": "2.2", class: "md-chart-point",
          });
          const box = { x1: (x - 8) / W, x2: (x + 8) / W, y1: (yTop - 8) / H, y2: (py + 8) / H };
          dot.addEventListener("mouseenter", (ev) => tooltip.show(box, lbl, rows, ev));
          dot.addEventListener("mousemove", (ev) => tooltip.show(box, lbl, rows, ev));
          dot.addEventListener("mouseleave", () => tooltip.hide());
          svg.appendChild(dot);
        });
      });

      this.innerHTML = "";
      this.appendChild(stage);
      this.appendChild(buildLegend(legendItems));
    }
  }

  // 2. <m3-bar-chart> — Vertical Column or Horizontal Bar Chart
  class M3BarChart extends HTMLElement {
    connectedCallback() {
      const labels = parseJsonAttr(this, "labels", []);
      const series = parseJsonAttr(this, "series", []);
      const unit = this.getAttribute("unit") || "";
      const horizontal = this.getAttribute("orientation") === "horizontal";
      const aria = this.getAttribute("aria-label") || "Bar chart";
      const stage = document.createElement("div");
      stage.className = "md-chart-stage";
      const legendItems = series.map((s, si) => ({ label: s.name, color: s.color || SERIES_TOKENS[si % SERIES_TOKENS.length] }));

      if (horizontal) {
        const W = 360, rowH = 36, pad = { t: 4, r: 40, b: 4, l: 98 };
        const H = pad.t + pad.b + labels.length * rowH;
        const plotW = W - pad.l - pad.r;
        const maxVal = niceMax(Math.max(...series[0].data, 1));
        const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, class: "md-chart-svg", role: "img", "aria-label": aria });
        const tooltip = attachTooltip(stage);

        labels.forEach((lbl, idx) => {
          const val = series[0].data[idx];
          const y = pad.t + idx * rowH + 8;
          const barH = 20;
          const bw = Math.max(8, (val / maxVal) * plotW);
          const color = series[0].color || (idx === 0 ? "var(--md-sys-color-primary)" : "var(--md-sys-color-secondary)");

          const lt = svgEl("text", { x: pad.l - 12, y: y + 14, "text-anchor": "end", class: "md-chart-tick" });
          lt.textContent = lbl;
          svg.appendChild(lt);

          // Track background
          svg.appendChild(svgEl("rect", {
            x: pad.l, y, width: plotW, height: barH, rx: 8,
            fill: "var(--md-sys-color-surface-container-high)",
          }));
          // Active bar
          const bar = svgEl("rect", {
            x: pad.l, y, width: bw, height: barH, rx: 8,
            fill: idx === 0 ? "var(--md-sys-color-primary)" : "var(--md-sys-color-secondary)",
            class: "md-chart-bar",
          });
          const hBox = { x1: pad.l / W, x2: (pad.l + bw) / W, y1: y / H, y2: (y + barH) / H, axis: "vertical", plotLeft: pad.l / W };
          bar.addEventListener("mouseenter", (ev) => tooltip.show(hBox, lbl, [{ label: series[0].name, value: fmtShort(val, unit), color }], ev));
          bar.addEventListener("mousemove", (ev) => tooltip.show(hBox, lbl, [{ label: series[0].name, value: fmtShort(val, unit), color }], ev));
          bar.addEventListener("mouseleave", () => tooltip.hide());
          svg.appendChild(bar);

          const vt = svgEl("text", { x: W - 2, y: y + 14, "text-anchor": "end", class: "md-chart-tick", style: "font-weight:600;fill:var(--md-sys-color-on-surface)" });
          vt.textContent = fmtShort(val, unit);
          svg.appendChild(vt);
        });
        stage.appendChild(svg);
        this.innerHTML = "";
        this.appendChild(stage);
        return;
      }

      const W = 560, H = 220, pad = { t: 16, r: 16, b: 28, l: 48 };
      const plotW = W - pad.l - pad.r;
      const plotH = H - pad.t - pad.b;
      const maxVal = niceMax(Math.max(...series.flatMap((s) => s.data), 1));
      const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, class: "md-chart-svg", role: "img", "aria-label": aria });
      stage.appendChild(svg);
      const tooltip = attachTooltip(stage);

      for (let i = 0; i <= 4; i++) {
        const y = pad.t + plotH - (i / 4) * plotH;
        svg.appendChild(svgEl("line", { x1: pad.l, y1: y, x2: W - pad.r, y2: y, class: i === 0 ? "md-chart-axis-baseline" : "md-chart-gridline" }));
        const t = svgEl("text", { x: pad.l - 8, y: y + 4, "text-anchor": "end", class: "md-chart-tick" });
        t.textContent = fmtShort((maxVal * i) / 4, unit);
        svg.appendChild(t);
      }

      const groupW = plotW / labels.length;
      const innerPad = Math.min(20, groupW * 0.22);
      const gap = 4;
      const barW = Math.max(8, (groupW - innerPad * 2 - gap * (series.length - 1)) / series.length);

      labels.forEach((lbl, idx) => {
        const gx = pad.l + idx * groupW + innerPad;
        const rows = series.map((s, si) => ({
          label: s.name,
          value: fmtShort(s.data[idx], unit),
          color: s.color || SERIES_TOKENS[si % SERIES_TOKENS.length],
        }));

        const grpWidth = series.length * barW + (series.length - 1) * gap;
        const grpTop = Math.min(...series.map((s) => pad.t + plotH - Math.max(4, (s.data[idx] / maxVal) * plotH)));
        const grpBox = { x1: gx / W, x2: (gx + grpWidth) / W, y1: grpTop / H, y2: (pad.t + plotH) / H };

        series.forEach((s, si) => {
          const val = s.data[idx];
          const bh = Math.max(4, (val / maxVal) * plotH);
          const bx = gx + si * (barW + gap);
          const by = pad.t + plotH - bh;
          const r = Math.min(8, barW / 2, bh);
          const d = `M ${bx} ${pad.t + plotH} L ${bx} ${by + r} Q ${bx} ${by} ${bx + r} ${by} L ${bx + barW - r} ${by} Q ${bx + barW} ${by} ${bx + barW} ${by + r} L ${bx + barW} ${pad.t + plotH} Z`;
          const bar = svgEl("path", { d, fill: s.color || SERIES_TOKENS[si % SERIES_TOKENS.length], class: "md-chart-bar" });
          bar.addEventListener("mouseenter", (ev) => tooltip.show(grpBox, lbl, rows, ev));
          bar.addEventListener("mousemove", (ev) => tooltip.show(grpBox, lbl, rows, ev));
          bar.addEventListener("mouseleave", () => tooltip.hide());
          svg.appendChild(bar);
        });

        const t = svgEl("text", { x: pad.l + idx * groupW + groupW / 2, y: H - 6, "text-anchor": "middle", class: "md-chart-tick" });
        t.textContent = lbl;
        svg.appendChild(t);
      });

      this.innerHTML = "";
      this.appendChild(stage);
      if (series.length > 1) this.appendChild(buildLegend(legendItems));
    }
  }

  // 3. <m3-donut-chart> — Interactive Donut Chart with Centered KPI
  class M3DonutChart extends HTMLElement {
    connectedCallback() {
      const items = parseJsonAttr(this, "items", []);
      const centerLabel = this.getAttribute("center-label") || "Total";
      const centerValue = this.getAttribute("center-value") || "";
      const aria = this.getAttribute("aria-label") || "Donut composition chart";
      const total = items.reduce((acc, it) => acc + it.value, 0) || 1;

      const wrap = document.createElement("div");
      wrap.className = "md-donut-wrap";
      const stage = document.createElement("div");
      stage.className = "md-chart-stage";
      const size = 188, cx = 94, cy = 94, r = 70, strokeW = 24;
      const circ = 2 * Math.PI * r;
      const svg = svgEl("svg", { viewBox: `0 0 ${size} ${size}`, class: "md-chart-svg", role: "img", "aria-label": aria });

      let offset = 0;
      const gapPx = 3;
      const legend = document.createElement("ul");
      legend.className = "md-donut-legend";

      items.forEach((it, idx) => {
        const color = it.color || SERIES_TOKENS[idx % SERIES_TOKENS.length];
        const frac = it.value / total;
        const segLen = Math.max(2, frac * circ - gapPx);
        const seg = svgEl("circle", {
          cx, cy, r, fill: "none", stroke: color,
          "stroke-width": strokeW,
          "stroke-dasharray": `${segLen.toFixed(1)} ${(circ - segLen).toFixed(1)}`,
          "stroke-dashoffset": `${(-offset).toFixed(1)}`,
          transform: `rotate(-90 ${cx} ${cy})`,
          class: "md-chart-bar",
        });
        svg.appendChild(seg);
        offset += frac * circ;

        const li = document.createElement("li");
        li.innerHTML = `
          <span class="md-donut-legend__left">
            <span class="md-chart-legend__dot" style="background:${color}"></span>
            <span>${it.label}</span>
          </span>
          <span class="md-donut-legend__right">${Math.round(frac * 100)}%</span>`;
        legend.appendChild(li);
      });

      const valText = svgEl("text", { x: cx, y: cy - 1, "text-anchor": "middle", style: "font-size:22px;font-weight:600;fill:var(--md-sys-color-on-surface)" });
      valText.textContent = centerValue || fmtShort(total);
      svg.appendChild(valText);

      const lblText = svgEl("text", { x: cx, y: cy + 16, "text-anchor": "middle", class: "md-chart-tick" });
      lblText.textContent = centerLabel;
      svg.appendChild(lblText);

      stage.appendChild(svg);
      wrap.appendChild(stage);
      wrap.appendChild(legend);
      this.innerHTML = "";
      this.appendChild(wrap);
    }
  }

  // 4. <m3-combo-chart> — Columns + Trend Line Combo Chart
  class M3ComboChart extends HTMLElement {
    connectedCallback() {
      const labels = parseJsonAttr(this, "labels", []);
      const bars = parseJsonAttr(this, "bars", { name: "Volume", data: [] });
      const line = parseJsonAttr(this, "line", { name: "Rate", data: [] });
      const barUnit = this.getAttribute("bar-unit") || "";
      const lineUnit = this.getAttribute("line-unit") || "%";
      const aria = this.getAttribute("aria-label") || "Combo bar and line chart";

      const W = 560, H = 220, pad = { t: 16, r: 44, b: 28, l: 48 };
      const plotW = W - pad.l - pad.r;
      const plotH = H - pad.t - pad.b;
      const maxBar = niceMax(Math.max(...bars.data, 1));
      const maxLine = niceMax(Math.max(...line.data, 1));

      const stage = document.createElement("div");
      stage.className = "md-chart-stage";
      const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, class: "md-chart-svg", role: "img", "aria-label": aria });
      stage.appendChild(svg);
      const tooltip = attachTooltip(stage);

      for (let i = 0; i <= 4; i++) {
        const y = pad.t + plotH - (i / 4) * plotH;
        svg.appendChild(svgEl("line", { x1: pad.l, y1: y, x2: W - pad.r, y2: y, class: i === 0 ? "md-chart-axis-baseline" : "md-chart-gridline" }));
        const lt = svgEl("text", { x: pad.l - 8, y: y + 4, "text-anchor": "end", class: "md-chart-tick" });
        lt.textContent = fmtShort((maxBar * i) / 4, barUnit);
        svg.appendChild(lt);
        const rt = svgEl("text", { x: W - pad.r + 8, y: y + 4, "text-anchor": "start", class: "md-chart-tick" });
        rt.textContent = fmtShort((maxLine * i) / 4, lineUnit);
        svg.appendChild(rt);
      }

      const slotW = plotW / labels.length;
      const bw = Math.min(34, slotW * 0.52);
      const linePts = [];

      labels.forEach((lbl, idx) => {
        const cx = pad.l + idx * slotW + slotW / 2;
        const bh = Math.max(4, (bars.data[idx] / maxBar) * plotH);
        const bx = cx - bw / 2;
        const by = pad.t + plotH - bh;
        const r = Math.min(8, bw / 2, bh);
        const d = `M ${bx} ${pad.t + plotH} L ${bx} ${by + r} Q ${bx} ${by} ${bx + r} ${by} L ${bx + bw - r} ${by} Q ${bx + bw} ${by} ${bx + bw} ${by + r} L ${bx + bw} ${pad.t + plotH} Z`;
        const rect = svgEl("path", { d, fill: "var(--md-sys-color-primary-container)", stroke: "var(--md-sys-color-primary)", "stroke-width": "1", class: "md-chart-bar" });
        const rows = [
          { label: bars.name, value: fmtShort(bars.data[idx], barUnit), color: "var(--md-sys-color-primary)" },
          { label: line.name, value: fmtShort(line.data[idx], lineUnit), color: "var(--md-sys-color-tertiary)" },
        ];
        const cBox = { x1: bx / W, x2: (bx + bw) / W, y1: by / H, y2: (pad.t + plotH) / H };
        rect.addEventListener("mouseenter", (ev) => tooltip.show(cBox, lbl, rows, ev));
        rect.addEventListener("mousemove", (ev) => tooltip.show(cBox, lbl, rows, ev));
        rect.addEventListener("mouseleave", () => tooltip.hide());
        svg.appendChild(rect);

        linePts.push({ x: cx, y: pad.t + plotH - (line.data[idx] / maxLine) * plotH });
        const t = svgEl("text", { x: cx, y: H - 6, "text-anchor": "middle", class: "md-chart-tick" });
        t.textContent = lbl;
        svg.appendChild(t);
      });

      svg.appendChild(svgEl("path", { d: catmullRomPath(linePts), fill: "none", stroke: "var(--md-sys-color-tertiary)", "stroke-width": "2.5", "stroke-linecap": "round" }));
      linePts.forEach((pt, idx) => {
        const lbl = labels[idx];
        const rows = [
          { label: bars.name, value: fmtShort(bars.data[idx], barUnit), color: "var(--md-sys-color-primary)" },
          { label: line.name, value: fmtShort(line.data[idx], lineUnit), color: "var(--md-sys-color-tertiary)" },
        ];
        const dot = svgEl("circle", {
          cx: pt.x, cy: pt.y, r: 4,
          fill: "var(--md-sys-color-surface-container-lowest)",
          stroke: "var(--md-sys-color-tertiary)", "stroke-width": "2.2",
          class: "md-chart-point",
        });
        const dBox = { x1: (pt.x - 10) / W, x2: (pt.x + 10) / W, y1: (pt.y - 10) / H, y2: (pt.y + 10) / H };
        dot.addEventListener("mouseenter", (ev) => tooltip.show(dBox, lbl, rows, ev));
        dot.addEventListener("mousemove", (ev) => tooltip.show(dBox, lbl, rows, ev));
        dot.addEventListener("mouseleave", () => tooltip.hide());
        svg.appendChild(dot);
      });

      this.innerHTML = "";
      this.appendChild(stage);
      this.appendChild(buildLegend([
        { label: bars.name, color: "var(--md-sys-color-primary)" },
        { label: line.name, color: "var(--md-sys-color-tertiary)" },
      ]));
    }
  }

  // 5. <m3-gauge-chart> — 240-deg Radial KPI Gauge
  class M3GaugeChart extends HTMLElement {
    connectedCallback() {
      const value = Number(this.getAttribute("value") || 0);
      const max = Number(this.getAttribute("max") || 100);
      const unit = this.getAttribute("unit") || "%";
      const caption = this.getAttribute("caption") || "Target met";
      const tone = this.getAttribute("tone") || (value / max >= 0.8 ? "success" : value / max >= 0.5 ? "primary" : "warning");
      const aria = this.getAttribute("aria-label") || `Gauge ${value}${unit} of ${max}${unit}`;

      const pct = Math.max(0, Math.min(1, value / max));
      const W = 240, H = 188, cx = 120, cy = 112, r = 82;
      const startDeg = 150, sweepDeg = 240;
      const polar = (deg) => {
        const rad = (deg * Math.PI) / 180;
        return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
      };
      const arc = (a1, a2) => {
        const p1 = polar(a1), p2 = polar(a2);
        const large = a2 - a1 > 180 ? 1 : 0;
        return `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
      };

      const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, class: "md-chart-svg", style: "max-width:268px;margin-inline:auto", role: "img", "aria-label": aria });
      svg.appendChild(svgEl("path", {
        d: arc(startDeg, startDeg + sweepDeg),
        fill: "none", stroke: "var(--md-sys-color-surface-container-highest)",
        "stroke-width": "14", "stroke-linecap": "round",
      }));
      if (pct > 0) {
        svg.appendChild(svgEl("path", {
          d: arc(startDeg, startDeg + sweepDeg * pct),
          fill: "none", stroke: `var(--md-sys-color-${tone})`,
          "stroke-width": "14", "stroke-linecap": "round",
        }));
      }

      const vt = svgEl("text", { x: cx, y: cy - 12, "text-anchor": "middle", style: "font-size:34px;font-weight:600;fill:var(--md-sys-color-on-surface)" });
      vt.textContent = `${value}${unit}`;
      svg.appendChild(vt);

      const ct = svgEl("text", { x: cx, y: cy + 10, "text-anchor": "middle", class: "md-chart-tick" });
      ct.textContent = caption;
      svg.appendChild(ct);

      this.innerHTML = "";
      this.appendChild(svg);
    }
  }

  // 6. <m3-heatmap-chart> — Weekly Activity Heatmap (5-Step M3 Tonal Ramp)
  class M3HeatmapChart extends HTMLElement {
    connectedCallback() {
      const rows = parseJsonAttr(this, "rows", []);
      const cols = parseJsonAttr(this, "cols", []);
      const matrix = parseJsonAttr(this, "matrix", []);
      const aria = this.getAttribute("aria-label") || "Activity intensity heatmap";

      const cell = 26, gap = 6, padL = 36, padR = 4, padT = 22;
      const W = padL + cols.length * cell + (cols.length - 1) * gap + padR;
      const H = padT + rows.length * cell + (rows.length - 1) * gap + 4;

      const ramp = [
        "var(--md-sys-color-surface-container-high)",
        "color-mix(in srgb, var(--md-sys-color-primary) 22%, var(--md-sys-color-surface-container-low))",
        "color-mix(in srgb, var(--md-sys-color-primary) 48%, var(--md-sys-color-surface-container-low))",
        "color-mix(in srgb, var(--md-sys-color-primary) 74%, var(--md-sys-color-surface-container-low))",
        "var(--md-sys-color-primary)",
      ];

      const stage = document.createElement("div");
      stage.className = "md-chart-stage";
      const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, class: "md-chart-svg", role: "img", "aria-label": aria });

      cols.forEach((c, ci) => {
        const t = svgEl("text", { x: padL + ci * (cell + gap) + cell / 2, y: 12, "text-anchor": "middle", class: "md-chart-tick" });
        t.textContent = c;
        svg.appendChild(t);
      });

      rows.forEach((rLabel, ri) => {
        const y = padT + ri * (cell + gap);
        const t = svgEl("text", { x: padL - 8, y: y + 16, "text-anchor": "end", class: "md-chart-tick" });
        t.textContent = rLabel;
        svg.appendChild(t);

        (matrix[ri] || []).forEach((level, ci) => {
          const lvl = Math.max(0, Math.min(4, Number(level) || 0));
          svg.appendChild(svgEl("rect", {
            x: padL + ci * (cell + gap), y, width: cell, height: cell, rx: 4,
            fill: ramp[lvl], class: "md-chart-bar",
          }));
        });
      });

      stage.appendChild(svg);
      const scale = document.createElement("div");
      scale.className = "md-heatmap-scale";
      scale.innerHTML = `<span>Low</span>${ramp.map((c) => `<span class="md-heatmap-swatch" style="background:${c}"></span>`).join("")}<span>High</span>`;

      this.innerHTML = "";
      this.appendChild(stage);
      this.appendChild(scale);
    }
  }

  customElements.define("m3-area-chart", M3AreaChart);
  customElements.define("m3-bar-chart", M3BarChart);
  customElements.define("m3-donut-chart", M3DonutChart);
  customElements.define("m3-combo-chart", M3ComboChart);
  customElements.define("m3-gauge-chart", M3GaugeChart);
  customElements.define("m3-heatmap-chart", M3HeatmapChart);
})();
