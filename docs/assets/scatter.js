'use strict';

(() => {
  const byId = id => document.getElementById(id);
  const points = window.RP_MEASURED_SCATTER;
  const plot = byId('scatter-plot');
  const axes = byId('scatter-axes');
  const marks = byId('scatter-points');
  const middleware = byId('scatter-rmw');
  const link = byId('scatter-link');
  const consumer = byId('scatter-consumer');
  const detail = byId('scatter-detail');
  const empty = byId('scatter-empty');
  const previous = byId('scatter-prev');
  const next = byId('scatter-next');
  const format = new Intl.NumberFormat('en-US', {maximumSignificantDigits: 6});
  const rmws = [...new Set(points.map(point => point.rmw))].sort();
  const shape = Object.fromEntries(rmws.map((rmw, index) => [rmw, ['square', 'circle', 'triangle'][index]]));
  const decade = value => 10 ** Math.ceil(Math.log10(value));
  const positiveP99 = points.map(point => point.p99).filter(value => value > 0);
  const xMin = 10 ** Math.floor(Math.log10(Math.min(...positiveP99)));
  const zeroP99 = points.some(point => point.p99 === 0);
  const latencyScale = value => zeroP99 ? Math.log10(1 + value / xMin) : Math.log10(value / xMin);
  const xMax = decade(Math.max(...points.map(point => point.p99)));
  const yMax = decade(Math.max(0.1, ...points.map(point => Math.max(point.selective, point.cumulative))));
  const ageScale = value => Math.log10(1 + value / 0.01);
  const scale = value => format.format(value);
  let visible = [];
  let buttons = [];
  let active = -1;

  for (const rmw of rmws) {
    middleware.add(new Option(rmw, rmw));
    const key = document.createElement('li');
    key.className = shape[rmw];
    key.textContent = rmw;
    byId('scatter-legend').append(key);
  }
  for (const name of [...new Set(points.map(point => point.link))].sort()) link.add(new Option(name, name));
  link.value = 'Wi-Fi 5 GHz';

  function currentGeometry() {
    const width = plot.clientWidth;
    const height = plot.clientHeight;
    const left = width < 460 ? 76 : 87;
    const right = width - (width < 460 ? 29 : 34);
    const top = 17;
    const bottom = height - 58;
    return {
      width, height, left, right, top, bottom,
      x: value => left + (right - left) * latencyScale(value) / latencyScale(xMax),
      y: value => bottom - (bottom - top) * ageScale(value) / ageScale(yMax),
    };
  }

  function layout() {
    const {width, height, left, right, top, bottom, x, y} = currentGeometry();
    if (width <= left + 40) return;
    const line = (x1, y1, x2, y2, type = 'grid') =>
      `<line class="${type}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
    const label = (px, py, value, anchor = 'middle') =>
      `<text x="${px}" y="${py}" text-anchor="${anchor}">${value}</text>`;
    let drawing = '';
    let lastTickEnd = zeroP99 ? left + 4 : -Infinity;
    for (let value = xMin; value <= xMax; value *= 10) {
      const px = x(value);
      const text = scale(value);
      const halfWidth = text.length * 4.5;
      drawing += line(px, top, px, bottom);
      if (px - halfWidth >= lastTickEnd + 4) {
        drawing += label(px, bottom + 23, text);
        lastTickEnd = px + halfWidth;
      }
    }
    if (zeroP99) drawing += label(left, bottom + 23, '0');
    const yTicks = [0];
    for (let value = 0.1; value <= yMax; value *= 10) yTicks.push(value);
    for (const value of yTicks) {
      drawing += line(left, y(value), right, y(value)) + label(left - 8, y(value) + 4, scale(value), 'end');
    }
    drawing += line(left, top, left, bottom, 'axis') + line(left, bottom, right, bottom, 'axis');
    drawing += label((left + right) / 2, height - 11, 'p99 latency (ms)');
    const centerY = (top + bottom) / 2;
    drawing += `<text x="18" y="${centerY}" text-anchor="middle" transform="rotate(-90 18 ${centerY})">Mean AoII (ms)</text>`;
    axes.innerHTML = `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">${drawing}</svg>`;
    buttons.forEach((button, index) => {
      const point = visible[index];
      button.style.left = `${x(point.p99)}px`;
      button.style.top = `${y(point[consumer.value])}px`;
    });
  }

  function inspect(index) {
    if (active >= 0) {
      buttons[active].classList.remove('active');
      buttons[active].tabIndex = -1;
      buttons[active].removeAttribute('aria-describedby');
    }
    const point = visible[index];
    active = index;
    detail.hidden = false;
    byId('scatter-hint').hidden = true;
    const marker = buttons[index];
    marker.classList.add('active');
    marker.tabIndex = 0;
    marker.setAttribute('aria-describedby', 'scatter-detail');
    byId('scatter-point-title').textContent = `${point.rmw} · ${consumer.value}`;
    byId('scatter-point-latency').textContent = `${scale(point.p99)} ms`;
    byId('scatter-point-age').textContent = `${scale(point[consumer.value])} ms`;
    byId('scatter-point-qos').textContent = point.qos;
    byId('scatter-point-ros').textContent = point.distribution;
    byId('scatter-point-workload').textContent = point.workload;
    byId('scatter-point-rate').textContent = `${scale(point.rate)} Hz`;
    byId('scatter-point-link-row').hidden = link.value !== 'all';
    byId('scatter-point-link').textContent = point.link;
    byId('scatter-point-campaign').textContent = `${point.date} · Round ${point.round}`;
  }

  function move(offset, focus = false) {
    if (!visible.length) return;
    const index = active < 0 ? (offset < 0 ? visible.length - 1 : 0)
      : (active + offset + visible.length) % visible.length;
    inspect(index);
    if (focus) buttons[index].focus({preventScroll: true});
  }

  function update() {
    const kind = consumer.value;
    const highlighted = middleware.value;
    active = -1;
    detail.hidden = true;
    visible = points.filter(point =>
      (link.value === 'all' || point.link === link.value) &&
      Number.isFinite(point[kind])
    );
    buttons = visible.map((point, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `scatter-mark ${shape[point.rmw]}`;
      if (highlighted !== 'all') {
        button.classList.add(point.rmw === highlighted ? 'emphasized' : 'muted');
      }
      button.dataset.index = index;
      button.tabIndex = index === 0 ? 0 : -1;
      button.setAttribute('aria-label', `${point.rmw}, ${point.workload}, ${point.campaign}, p99 ${scale(point.p99)} ms, mean AoII ${scale(point[kind])} ms`);
      return button;
    });
    marks.replaceChildren(...buttons);
    empty.hidden = visible.length > 0;
    byId('scatter-hint').hidden = !visible.length;
    byId('scatter-navigation').hidden = !visible.length;
    const caption = byId('scatter-source');
    if (!visible.length) {
      caption.textContent = 'Retained S1 steady-stream campaigns · 0 plotted runs';
    } else {
      const campaigns = new Set(visible.map(point => point.campaign));
      const dates = visible.map(point => point.date).sort();
      const dateRange = dates[0] === dates.at(-1) ? dates[0] : `${dates[0]} to ${dates.at(-1)}`;
      caption.textContent = `Retained S1 steady streams · ${campaigns.size} campaigns · ${dateRange} UTC · ${visible.length} runs`;
    }
    layout();
  }

  marks.addEventListener('pointerover', event => {
    const marker = event.target.closest('.scatter-mark');
    if (marker && event.pointerType === 'mouse') inspect(Number(marker.dataset.index));
  });
  marks.addEventListener('focusin', event => {
    const marker = event.target.closest('.scatter-mark');
    if (marker) inspect(Number(marker.dataset.index));
  });
  marks.addEventListener('click', event => {
    const marker = event.target.closest('.scatter-mark');
    if (marker) inspect(Number(marker.dataset.index));
  });
  marks.addEventListener('keydown', event => {
    const offset = {ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1}[event.key];
    if (!offset) return;
    event.preventDefault();
    move(offset, true);
  });
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  [middleware, link, consumer].forEach(control => control.addEventListener('change', update));
  new ResizeObserver(layout).observe(plot);
  window.addEventListener('aoii-themechange', layout);
  update();
})();
