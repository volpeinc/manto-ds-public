// line-chart: MANTO.lineChart(el, data) => { update(data), destroy() }
//   data: { title, labels: ['Mon', ...], series: [{ name, values: [12, null, 15] }], unit, format(n) }
// null leaves a gap. A visually hidden table carries the same numbers for screen readers.
(() => {
  const MANTO = (window.MANTO = window.MANTO || {});
  const NS = 'http://www.w3.org/2000/svg';
  const DASHES = ['', '8 4', '2 4', '12 4 2 4', '4 4', '16 4'];
  const R = 4; // marker half size, px
  const SHAPES = [
    ['circle', { cx: 0, cy: 0, r: R }],
    ['rect', { x: -R, y: -R, width: R * 2, height: R * 2 }],
    ['path', { d: `M0 ${-R - 1}L${R + 1} ${R}H${-R - 1}Z` }],
    ['path', { d: `M0 ${-R - 1}L${R + 1} 0L0 ${R + 1}L${-R - 1} 0Z` }],
    ['path', { d: `M0 ${R + 1}L${R + 1} ${-R}H${-R - 1}Z` }],
    ['path', { d: `M${-R} ${-R}L${R} ${R}M${R} ${-R}L${-R} ${R}` }],
  ];
  let uid = 0;

  const html = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };
  const svg = (tag, attrs = {}, cls) => {
    const n = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    if (cls) n.setAttribute('class', cls);
    return n;
  };
  const mark = (i, x, y) => {
    const [tag, attrs] = SHAPES[i % SHAPES.length];
    const n = svg(tag, attrs, 'ds-linechart__mark');
    n.setAttribute('transform', `translate(${x} ${y})`);
    return n;
  };
  const stroke = (i, d) => {
    const path = svg('path', { d }, 'ds-linechart__line');
    if (DASHES[i % DASHES.length]) path.setAttribute('stroke-dasharray', DASHES[i % DASHES.length]);
    return path;
  };
  const group = (i) => svg('g', {}, `ds-linechart__series ds-linechart__series--${i % DASHES.length}`);

  // Round the range outwards to 1, 2 or 5 steps, so the axis reads cleanly.
  const range = (values) => {
    if (!values.length) return [0, 1];
    let lo = Math.min(...values), hi = Math.max(...values);
    if (lo === hi) { lo -= 1; hi += 1; }
    const raw = (hi - lo) / 2, mag = 10 ** Math.floor(Math.log10(raw));
    const step = [1, 2, 5, 10].find((s) => s * mag >= raw) * mag;
    const floor = Math.floor(lo / step) * step;
    return [floor, floor + Math.ceil((hi - floor) / step / 2) * step * 2];
  };

  MANTO.lineChart = (el, initial = {}) => {
    let data, lo, hi, format;
    const id = `ds-linechart-${++uid}`;
    const root = html('figure', 'ds-linechart');
    const title = html('figcaption', 'ds-linechart__title');
    title.id = id;
    const plot = html('div', 'ds-linechart__plot');
    const yAxis = html('div', 'ds-linechart__y');
    const canvas = svg('svg', { 'aria-hidden': 'true', focusable: 'false' }, 'ds-linechart__svg');
    const xAxis = html('div', 'ds-linechart__x');
    plot.append(yAxis, canvas, xAxis);
    yAxis.setAttribute('aria-hidden', 'true');
    xAxis.setAttribute('aria-hidden', 'true');
    const legend = html('ul', 'ds-linechart__legend');
    legend.setAttribute('aria-hidden', 'true'); // the table names every series
    const none = html('p', 'ds-linechart__none', 'No data yet');
    const fallback = html('div', 'ds-sr');
    root.append(title, plot, none, legend, fallback);
    el.appendChild(root);

    const draw = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      canvas.replaceChildren();
      if (!w || !h) return;
      canvas.setAttribute('viewBox', `0 0 ${w} ${h}`);
      const n = Math.max(data.labels.length, ...data.series.map((s) => s.values.length));
      // Inset by half a label so each gridline sits level with its number.
      const top = Math.max(R + 2, (yAxis.firstElementChild?.offsetHeight || 0) / 2);
      const side = R + 2;
      const x = (i) => (n > 1 ? side + (i * (w - side * 2)) / (n - 1) : w / 2);
      const y = (v) => h - top - ((v - lo) / (hi - lo)) * (h - top * 2);
      for (const v of [hi, (hi + lo) / 2, lo]) canvas.appendChild(svg('line', { x1: 0, x2: w, y1: y(v), y2: y(v) }, 'ds-linechart__grid'));
      const every = Math.max(1, Math.ceil((n * 20) / w)); // marks stay apart on a narrow box
      data.series.forEach((s, k) => {
        const g = group(k);
        let d = '', pen = 'M';
        s.values.forEach((v, i) => {
          if (!Number.isFinite(v)) { pen = 'M'; return; }
          d += `${pen}${x(i)} ${y(v)}`;
          pen = 'L';
        });
        g.appendChild(stroke(k, d));
        s.values.forEach((v, i) => {
          const alone = !Number.isFinite(s.values[i - 1]) && !Number.isFinite(s.values[i + 1]);
          if (Number.isFinite(v) && (alone || i % every === 0)) g.appendChild(mark(k, x(i), y(v)));
        });
        canvas.appendChild(g);
      });
    };

    const update = (next) => {
      data = { labels: [], series: [], unit: '', title: '', ...next };
      format = data.format || ((v) => `${v.toLocaleString()}${data.unit ? ` ${data.unit}` : ''}`);
      const values = data.series.flatMap((s) => s.values).filter(Number.isFinite);
      [lo, hi] = range(values);
      title.textContent = data.title;
      title.hidden = !data.title;
      plot.hidden = legend.hidden = !values.length;
      none.hidden = values.length > 0;

      yAxis.replaceChildren(...[hi, (hi + lo) / 2, lo].map((v) => html('span', '', format(Math.round(v * 1000) / 1000))));
      // First and last labels, and the middle one only when it sits exactly in the middle.
      const last = data.labels.length - 1;
      const shown = last < 1 ? data.labels : [data.labels[0], ...(last % 2 === 0 ? [data.labels[last / 2]] : []), data.labels[last]];
      xAxis.replaceChildren(...shown.map((t) => html('span', '', t)));

      legend.replaceChildren(...data.series.map((s, k) => {
        const li = html('li', 'ds-linechart__key');
        const swatch = svg('svg', { viewBox: '0 0 32 16', 'aria-hidden': 'true' }, 'ds-linechart__swatch');
        const g = group(k);
        g.append(stroke(k, 'M0 8H32'), mark(k, 16, 8));
        swatch.appendChild(g);
        li.append(swatch, html('span', '', s.name));
        return li;
      }));

      const table = html('table');
      table.appendChild(html('caption', '', data.title || 'Chart data'));
      const head = table.createTHead().insertRow();
      for (const name of ['Point', ...data.series.map((s) => s.name)]) {
        const th = html('th', '', name);
        th.scope = 'col';
        head.appendChild(th);
      }
      const body = table.createTBody();
      data.labels.forEach((label, i) => {
        const row = body.insertRow();
        const th = html('th', '', label);
        th.scope = 'row';
        row.appendChild(th);
        data.series.forEach((s) => row.appendChild(html('td', '', Number.isFinite(s.values[i]) ? format(s.values[i]) : 'no value')));
      });
      fallback.replaceChildren(table);
      draw();
    };

    const size = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(draw);
    size && (size.observe(canvas), size.observe(yAxis));
    update(initial);
    return { update, destroy() { size && size.disconnect(); root.remove(); } };
  };
})();
