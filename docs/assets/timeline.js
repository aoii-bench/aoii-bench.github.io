'use strict';

(() => {
  const byId = id => document.getElementById(id);
  const chart = byId('timeline-chart');
  const replay = byId('replay');
  const parameters = window.RP_TIMELINE_MODEL;
  const controls = {
    load: byId('load'), period: byId('period'), transport: byId('transport-delay'),
    burst: byId('loss-burst'), outage: byId('link-outage'),
  };
  const format = value => Number(value.toFixed(1)).toLocaleString('en-US');
  const color = {};
  function syncColors() {
    const palette = getComputedStyle(document.documentElement);
    for (const [key, name] of Object.entries({planned:'--planned',send:'--send',age:'--age',loss:'--loss',rule:'--chart-grid',connector:'--chart-connector',guide:'--chart-latency-guide',paper:'--chart-paper',outage:'--outage-band'})) {
      color[key] = palette.getPropertyValue(name).trim();
    }
  }
  let model;
  let aoiiStart;
  let playhead = Infinity;
  let animation;
  function replayLabel(playing) {
    replay.querySelector('.replay-icon').textContent = playing ? '⏭︎' : '▶︎';
    replay.querySelector('.replay-label').textContent = playing ? 'Skip to end' : 'Replay';
    replay.setAttribute('aria-label', playing ? 'Skip to end of timeline' : 'Replay timeline');
  }

  function render() {
    const width = Math.max(1, chart.clientWidth);
    const left = width < 520 ? 103 : 145;
    const right = width - 18;
    const height = 402;
    const x = time => left + (right - left) * time / model.horizon;
    const line = (x1, y1, x2, y2, stroke, extra = '') =>
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" ${extra}/>`;
    const label = (px, py, value, anchor = 'start') =>
      `<text x="${px}" y="${py}" text-anchor="${anchor}" font-size="14">${value}</text>`;
    let drawing = '';
    if (model.outageEnd > model.outageStart) {
      drawing += `<rect x="${x(model.outageStart)}" y="11" width="${x(Math.min(model.outageEnd, model.horizon)) - x(model.outageStart)}" height="344" fill="${color.outage}"/>`;
    }

    const ticks = width < 520 ? 3 : 5;
    for (let i = 0; i <= ticks; i++) {
      const time = model.horizon * i / ticks;
      drawing += line(x(time), 11, x(time), 355, color.rule);
      drawing += label(x(time), 375, format(time), i === ticks ? 'end' : i === 0 ? 'start' : 'middle');
    }
    drawing += label(right, 395, 'Simulation time (ms)', 'end');

    for (const [y, name] of [[30, 'Scheduled'], [63, 'publish()'], [96, 'Observed']]) {
      drawing += line(left, y, right, y, color.rule) + label(10, y + 4, name);
    }
    const maxLatency = Math.max(50, Math.ceil(Math.max(0, ...model.received.map(record => record.planned)) / 50) * 50);
    const maxAge = Math.max(50, Math.ceil(Math.max(...model.aoii.map(point => point[1])) / 50) * 50);
    const latencyY = value => 225 - 81 * value / maxLatency;
    const ageY = value => 355 - 80 * value / maxAge;
    for (const [name, units, top, bottom, max] of [
      ['Latency', '(ms)', 144, 225, maxLatency], ['AoII', '(ms)', 275, 355, maxAge],
    ]) {
      drawing += label(10, top + 3, name) + label(10, top + 21, units);
      drawing += line(left, top, right, top, color.rule) + line(left, bottom, right, bottom, color.rule);
      drawing += label(left - 7, top + 4, format(max), 'end') + label(left - 7, bottom + 4, '0', 'end');
    }

    for (const record of model.records) {
      if (record.scheduled > playhead) continue;
      const scheduled = x(record.scheduled);
      drawing += `<circle cx="${scheduled}" cy="30" r="3" fill="${color.paper}" stroke="${color.planned}" stroke-width="1.5"/>`;
      if (record.outcome === 'skipped' || record.publish > playhead) continue;
      const publish = x(record.publish);
      drawing += line(scheduled, 34, publish, 60, color.connector);
      if (record.outcome === 'outage' || record.outcome === 'burst') {
        drawing += line(publish - 4, 59, publish + 4, 67, color.loss, 'stroke-width="2"');
        drawing += line(publish - 4, 67, publish + 4, 59, color.loss, 'stroke-width="2"');
        continue;
      }
      drawing += `<circle cx="${publish}" cy="63" r="3" fill="${color.send}"/>`;
      if (record.outcome !== 'received' || record.observed > playhead) continue;
      const observed = x(record.observed);
      drawing += line(publish, 66, observed, 93, color.connector);
      drawing += `<circle cx="${observed}" cy="96" r="3" fill="${color.send}"/>`;
      drawing += line(observed, latencyY(record.planned), observed, latencyY(record.send), color.guide);
      drawing += `<circle cx="${observed}" cy="${latencyY(record.planned)}" r="4" fill="${color.planned}"/>`;
      drawing += `<circle cx="${observed}" cy="${latencyY(record.send)}" r="2.5" fill="${color.send}"/>`;
    }

    const agePoints = model.aoii.filter(([time]) => time <= playhead)
      .map(([time, value]) => `${x(time).toFixed(2)},${ageY(value).toFixed(2)}`).join(' ');
    drawing += `<polyline fill="none" stroke="${color.age}" stroke-width="2" points="${agePoints}"/>`;
    if (Number.isFinite(playhead)) {
      drawing += line(x(playhead), 11, x(playhead), 355, color.age, 'stroke-dasharray="4 4"');
    }
    let chartDescription = 'Illustrative schedule, observation-time latency points and AoII on a common time axis.';
    if (aoiiStart !== null && aoiiStart <= playhead) {
      const onsetX = x(aoiiStart);
      const onRight = right - onsetX >= 118;
      const labelX = onsetX + (onRight ? 7 : -7);
      const anchor = onRight ? 'start' : 'end';
      drawing += `<g class="timeline-onset" fill="${color.age}">`
        + `<text x="${labelX}" y="261" text-anchor="${anchor}" font-size="12" font-weight="650">AoII starts rising</text>`
        + line(onsetX, 267, onsetX, ageY(0), color.age, 'stroke-dasharray="3 3"')
        + `<circle cx="${onsetX}" cy="${ageY(0)}" r="3"/></g>`;
      chartDescription += ` AoII starts rising at ${format(aoiiStart)} ms.`;
    }
    chart.innerHTML = `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${chartDescription}">${drawing}</svg>`;
  }

  function update() {
    cancelAnimationFrame(animation);
    playhead = Infinity;
    replayLabel(false);
    const values = Object.fromEntries(Object.entries(controls).map(([name, input]) => [name, input.valueAsNumber ?? Number(input.value)]));
    model = window.AoIIBenchModel(parameters, values);
    const firstRise = model.aoii.find(([, age]) => age > 0);
    aoiiStart = firstRise ? firstRise[0] - firstRise[1] : null;
    byId('transport-value').textContent = `${values.transport} ms`;
    byId('burst-value').textContent = values.burst ? `${values.burst} sends` : 'Off';
    byId('outage-value').textContent = values.outage ? `${values.outage} ms` : 'Off';
    byId('load-value').textContent = `${values.load}%`;

    const selected = model.received.at(-1);
    const peak = Math.max(...model.aoii.map(point => point[1]));
    byId('sample-reading').textContent = selected
      ? `Last observed sample: ${format(selected.planned)} ms from schedule, ${format(selected.send)} ms from publish call. Peak AoII: ${format(peak)} ms.`
      : `No observations in this window. Peak AoII: ${format(peak)} ms.`;
    const count = outcome => model.records.filter(record => record.outcome === outcome).length;
    byId('slot-reading').textContent =
      `${model.received.length}/${parameters.slots} observed · ${count('skipped')} skipped · ${count('burst') + count('outage')} dropped · ${count('pending')} pending`;
    render();
  }

  Object.values(controls).forEach(input => input.addEventListener('input', update));
  replay.addEventListener('click', () => {
    cancelAnimationFrame(animation);
    if (Number.isFinite(playhead) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      playhead = Infinity;
      replayLabel(false);
      render();
      return;
    }
    const start = performance.now();
    playhead = 0;
    replayLabel(true);
    render();
    const frame = now => {
      playhead = (now - start) / 4500 * model.horizon;
      if (playhead >= model.horizon) {
        playhead = Infinity;
        replayLabel(false);
      } else {
        animation = requestAnimationFrame(frame);
      }
      render();
    };
    animation = requestAnimationFrame(frame);
  });
  new ResizeObserver(render).observe(chart);
  window.addEventListener('aoii-themechange', () => { syncColors(); render(); });
  syncColors();
  update();
})();
