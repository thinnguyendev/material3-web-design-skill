# Material 3 Data Visualization & Charts Guide (Google Charts + M3 Components)

*Official M3 note:* Google Material Design 3 (`m3.material.io`) does **not** yet publish official M3 Chart components. This specification bridges the full **[Google Charts Gallery](https://developers.google.com/chart/interactive/docs/gallery?hl=vi)** with strict Material Design 3 tokens (`--md-sys-color-*`, `--md-sys-typescale-*`, `--md-sys-shape-*`, `--md-sys-elevation-*`, `--md-sys-motion-*`) across **M3 Web Components (`assets/m3-charts.css` + `assets/m3-charts.js`)**, **Google Charts (`loader.js`)**, and **React MUI3 (`@mui/x-charts`)**.

---

## 1. Google Charts Selection Matrix (When to Use Which Chart)

| Chart Type | Google Charts Package | Best Analytical Question | M3 Design Rules & Guardrails |
| :--- | :--- | :--- | :--- |
| **Line / Spline Chart** | `corechart` (`LineChart`) | Continuous trends over time (revenue, latency, active users) | Max `4` series; `2.5px` stroke width; smooth curves or crisp segments; circular `4px` hover point markers; horizontal `1px dashed outline-variant` gridlines only |
| **Area / Stepped Area** | `corechart` (`AreaChart`, `SteppedAreaChart`) | Cumulative volume or part-to-whole magnitude over time | Subtle vertical alpha fill (`18% -> 0%` of series token); `2.5px` top stroke; stack only when total sum is meaningful |
| **Column Chart (Vertical Bar)** | `corechart` (`ColumnChart`) | Comparing discrete categories or periodic buckets (months, channels) | Rounded top corners only (`6px 6px 0 0` or `8px 8px 0 0`); bar width `45–65%` of category slot; zero baseline (`y = 0`) mandatory! |
| **Bar Chart (Horizontal)** | `corechart` (`BarChart`) | Rankings, leaderboards, or categories with long text labels (best for Mobile!) | Rounded trailing corners (`0 8px 8px 0` in LTR); `24px–32px` bar thickness; end-aligned `tabular-nums` value labels |
| **Donut / Pie Chart** | `corechart` (`PieChart`, `pieHole: 0.62`) | Part-to-whole share of 100% | **Always prefer Donut (`pieHole: 0.60–0.68`)** with centered Hero Total (`Headline Small` + `Body Small`); max **5 slices** (group tail into `"Other"` using `outline-variant`) |
| **Combo Chart** | `corechart` (`ComboChart`) | Two related metrics with different scales (e.g., Orders bars + Conversion Rate line) | Columns in `primary-container` or `primary` (`6px` top radius) + crisp `tertiary` trend line (`2.5px`); dual Y-axes clearly labeled |
| **Scatter / Bubble** | `corechart` (`ScatterChart`, `BubbleChart`) | Correlation, clusters, outliers (3rd variable = bubble area) | `70%` fill opacity + `1.5px` stroke so overlapping points remain readable; quadrant reference lines in `outline-variant` |
| **Gauge / Radial Progress** | `gauge` (`Gauge`) | Single KPI progress toward target / health score (`0–100%`) | Clean `240°` or `180°` rounded-cap arc (`12px–16px` thickness), `surface-container-highest` track, semantic `primary` / `success` / `warning` / `error` active arc, centered `Display Small` (`tabular-nums`) |
| **Calendar / Heatmap** | `calendar` (`Calendar`) | Daily/hourly activity intensity, retention cohorts, SLA uptime | `4px` (`extra-small`) rounded cells, `4px` gap, 5-step tonal ramp (`surface-container-high` -> `primary-container` -> `primary`) |
| **Treemap / Sankey** | `treemap` / `sankey` | Hierarchical proportions (budget, storage) or multi-stage user flows | `8px` cell radius (Treemap) or smooth translucent links (`24%` alpha, `primary`/`secondary`/`tertiary` nodes) in Sankey; clear contrast text inside nodes |
| **Histogram / Candlestick / Waterfall / Timeline** | `corechart` / `timeline` | Distribution buckets, OHLC trading, cumulative variance, schedules | Follow identical M3 gridlines, `tabular-nums` axes, and `success`/`error` delta semantics paired with signs (`+`/`-`) |

---

## 2. Canonical M3 Chart Card Anatomy (Standardized for Web & MUI3)

Because Google has no official M3 Chart component, construct every chart card with this exact structure:

1. **Container:** M3 Outlined Card (`surface-container-lowest`, `1px solid outline-variant`, `12px` radius) OR Elevated Card (`surface-container-low`, Level 1), **`20px–24px` padding** (`16px` on Compact `<600px`).
2. **Header Row:**
   - Start: `Title Medium` (`16px/24px`, `on-surface`) chart title + `Body Small` (`12px/16px`, `on-surface-variant`, `2px–4px` below) timeframe/unit subtitle.
   - End: Optional **Connected Button Group / Filter Chips** (`7D / 30D / 90D`) or `more_vert` export Menu (`48x48px` target).
3. **KPI Summary Strip & Optical Alignment (CRITICAL):**
   - Primary metric in `Headline Medium` (`28px/36px`, `line-height: 32px`, `tabular-nums`) paired with a trend pill (`height: 24px`, `padding-inline: 12px`, `line-height: 1`, `success-container`/`on-success-container` or `error-container`/`on-error-container`).
   - **Always use `align-items: center` and `gap: 8px` (`--md-sys-measurement-space-100`)** between the KPI number and trend pill — NEVER `align-items: baseline`, which pushes the pill noticeably below the number's optical centerline!
   - **Symmetric Card Centering:** Give every chart Web Component `display: flex; flex-direction: column; justify-content: center; flex: 1; width: 100%;` so radial Gauges, Donuts, and Heatmaps sit centered symmetrically inside equal-height grid cards instead of drifting left. Inside Radial Gauges, keep inner caption text concise (`<= 16` chars) with `>= 12px` clearance from the inner arc stroke.
4. **Plot Canvas:**
   - **Gridlines:** Horizontal only, `1px` `--md-sys-color-outline-variant` (`dashed` or `60%` opacity). Remove top/right chart box borders.
   - **Axes:** `Label Small` (`11px`, `on-surface-variant`, `tabular-nums`), concise formatted ticks (`10k`, `$1.2M`, `Jan`).
   - **Color Series Order (Theme-Adaptive & Colorblind-Considerate):**
     1. `--md-sys-color-primary`
     2. `--md-sys-color-tertiary`
     3. `--md-sys-color-secondary`
     4. `--md-sys-color-info`
     5. `--md-sys-color-success`
     6. `--md-sys-color-warning`
   - **Interactive Hover & Collision-Aware Tooltip:** Vertical hairline crosshair or hover highlight + floating **M3 Rich Tooltip** (`surface-container-high`, `12px` radius, `1px outline-variant`, Level 2 shadow, `tabular-nums`, `width: max-content`, `white-space: nowrap` on label/value rows so dots and labels never wrap). **Positioning Rule:** Measure real tooltip width/height against the hovered bar/group bounding box and the chart container bounds — place to the **RIGHT or LEFT** of the hovered bar/group (NEVER directly on top of the hovered column!) and strictly clamp `x`/`y` within `[8px, containerSize - tooltipSize - 8px]` so tooltips NEVER clip or overflow outside the chart component even at the far-left/far-right/top edges!
5. **Legend:** Placed cleanly at top-end or bottom-start as horizontal flex-wrap pills (`8px` circular dot + `Label Medium` text, `16px` gap; clickable to toggle series visibility).
6. **Responsive Mobile (`< 600px`) & Accessibility:**
   - Reduce X-axis tick density (`every 2nd` label), swap crowded vertical column charts with long labels into **Horizontal Bar Charts**, wrap legend cleanly below plot.
   - Always set `role="img"` + descriptive `aria-label` summarizing the **key trend/takeaway** (per M3 Alt-Text rules), plus keyboard focusable data points or a toggleable accessible data table view.
   - Respect `@media (prefers-reduced-motion: reduce)` by disabling SVG stroke-dashoffset/bar grow entrance animations.

---

## 3. Ready-to-Use M3 Chart Components (`assets/m3-charts.css` + `assets/m3-charts.js`)

This skill bundles **6 zero-dependency M3 Custom Elements** built purely on `--md-sys-*` tokens (work in Vanilla HTML, React, Vue, Next.js, Svelte — auto-adapt to Light/Dark & all 10 `data-palette` themes):

- `<m3-area-chart>` — Smooth multi-series Area / Line chart with gradient fade, hover crosshair & M3 Rich Tooltip
- `<m3-bar-chart>` — Vertical grouped/stacked Column OR Horizontal Bar chart (`orientation="horizontal"`) with rounded bar caps
- `<m3-donut-chart>` — Interactive Donut chart with centered KPI readout, active slice highlight & legend
- `<m3-combo-chart>` — Dual-series Column + Trend Line combo chart
- `<m3-gauge-chart>` — Semi/240° Radial Gauge KPI indicator with semantic threshold coloring
- `<m3-heatmap-chart>` — Calendar / Weekly Activity Heatmap with 5-step M3 primary tonal ramp

See live usage in `examples/m3-charts-showcase.html`.

---

## 4. Google Charts M3 Theme Adapter (`google.visualization.*`)

When using official **Google Charts** (`https://www.gstatic.com/charts/loader.js`), read live `--md-sys-*` tokens at draw time and re-draw whenever `data-theme` or `data-palette` changes:

```js
export function getM3GoogleChartOptions(overrides = {}) {
  const css = getComputedStyle(document.documentElement);
  const v = (name) => css.getPropertyValue(name).trim();
  const font = v('--md-ref-typeface-plain') || 'Roboto Flex, sans-serif';

  return {
    backgroundColor: 'transparent',
    fontName: font.split(',')[0].replace(/['"]/g, ''),
    fontSize: 12,
    colors: [
      v('--md-sys-color-primary'),
      v('--md-sys-color-tertiary'),
      v('--md-sys-color-secondary'),
      v('--md-sys-color-info'),
      v('--md-sys-color-success'),
      v('--md-sys-color-warning'),
    ],
    chartArea: { left: 48, top: 16, right: 16, bottom: 40, width: '100%', height: '78%' },
    legend: { position: 'bottom', textStyle: { color: v('--md-sys-color-on-surface-variant'), fontSize: 12 } },
    hAxis: {
      textStyle: { color: v('--md-sys-color-on-surface-variant'), fontSize: 11 },
      gridlines: { color: 'transparent' },
      baselineColor: v('--md-sys-color-outline-variant'),
    },
    vAxis: {
      textStyle: { color: v('--md-sys-color-on-surface-variant'), fontSize: 11 },
      gridlines: { color: v('--md-sys-color-outline-variant') },
      minorGridlines: { color: 'transparent' },
      baselineColor: v('--md-sys-color-outline-variant'),
    },
    tooltip: {
      isHtml: true,
      textStyle: { color: v('--md-sys-color-on-surface'), fontSize: 12 },
    },
    animation: window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? undefined
      : { duration: 400, easing: 'out', startup: true },
    ...overrides,
  };
}
```

---

## 5. React + MUI3 (`@mui/x-charts`) Theme Adapter

When building React/Next.js apps with `@mui/material` + `@mui/x-charts`, style charts with M3 tokens:

```tsx
import { BarChart } from '@mui/x-charts/BarChart';

export function M3RevenueBarChart({ labels, current, previous }: Props) {
  return (
    <div className="md-chart-card">
      <BarChart
        height={260}
        borderRadius={8}
        colors={['var(--md-sys-color-primary)', 'var(--md-sys-color-tertiary)']}
        grid={{ horizontal: true }}
        xAxis={[{ scaleType: 'band', data: labels }]}
        series={[
          { data: current, label: 'Current period' },
          { data: previous, label: 'Previous period' },
        ]}
        sx={{
          '& .MuiChartsAxis-tickLabel': {
            fill: 'var(--md-sys-color-on-surface-variant)',
            fontFamily: 'var(--md-ref-typeface-plain)',
            fontVariantNumeric: 'tabular-nums',
          },
          '& .MuiChartsGrid-line': {
            stroke: 'var(--md-sys-color-outline-variant)',
            strokeDasharray: '4 4',
          },
        }}
      />
    </div>
  );
}
```
