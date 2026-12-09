'use strict';

(() => {
  const section = document.getElementById('robot-experiment');
  const canvas = document.getElementById('robot-route');
  const ctx = canvas.getContext('2d');
  const play = document.getElementById('robot-play');
  const playIcon = play.querySelector('span');
  const sliders = {
    delay: document.getElementById('robot-delay'),
    loss: document.getElementById('robot-loss'),
    outage: document.getElementById('robot-outage'),
  };
  const outputs = Object.fromEntries(Object.entries(sliders)
    .map(([key, input]) => [key, section.querySelector(`output[for="${input.id}"]`)]));
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  // Reference values from the two-second outage experiment in Table 3.
  const outageReference = {
    'Cyclone DDS': {p99: 84, aoii: 16},
    'Fast DDS': {p99: 45, aoii: 16},
    'Zenoh': {p99: 531, aoii: 17},
  };
  const format = new Intl.NumberFormat('en', {maximumFractionDigits: 2});
  const travelTime = 5200;
  const lapTime = 5800;
  const displayScale = 1.4;
  let deviation = 0;
  let selected = 'Cyclone DDS';
  let playing = !reducedMotion.matches;
  let visible = false;
  let elapsed = reducedMotion.matches ? travelTime : 0;
  let lastTime = null;
  let frame = null;

  function route(t) {
    return 0.49 + 0.18 * Math.cos(6.3 * Math.PI * t + 0.85) + 0.045 * Math.sin(10.5 * Math.PI * t - 1.2);
  }

  function illustratedPath(t, deviation) {
    const ramp = Math.min(1, Math.max(0, (t - 0.28) / 0.29));
    return route(t) + displayScale * deviation * ramp * ramp * (3 - 2 * ramp) * (0.77 + 0.23 * Math.cos(8 * t));
  }

  function draw() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    const scale = Math.min(devicePixelRatio || 1, 2);
    const pixelsWide = Math.round(width * scale);
    const pixelsHigh = Math.round(height * scale);
    if (canvas.width !== pixelsWide || canvas.height !== pixelsHigh) {
      canvas.width = pixelsWide;
      canvas.height = pixelsHigh;
    }
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const palette = getComputedStyle(document.documentElement);
    const tone = name => palette.getPropertyValue(name).trim();
    const color = deviation >= 0.075 ? tone('--loss') : tone('--send');
    const x = t => 22 + t * (width - 44);
    const y = ratio => 10 + ratio * (height - 36);
    const path = t => illustratedPath(t, deviation);

    function plot(curve, from, to, stroke, lineWidth, dash = []) {
      ctx.beginPath();
      for (let i = 0; i <= 110; i++) {
        const t = from + (to - from) * i / 110;
        if (i === 0) ctx.moveTo(x(t), y(curve(t)));
        else ctx.lineTo(x(t), y(curve(t)));
      }
      ctx.lineWidth = lineWidth;
      ctx.strokeStyle = stroke;
      ctx.lineCap = 'round';
      ctx.setLineDash(dash);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    plot(route, 0, 1, tone('--route-underlay'), 18);
    plot(route, 0, 1, tone('--route-guide'), 1.7, [5, 5]);
    const position = 0.06 + 0.88 * Math.min(1, elapsed / travelTime);
    plot(path, 0.06, position, color, 2.7);

    const ahead = position + 0.002;
    ctx.save();
    ctx.translate(x(position), y(path(position)));
    ctx.rotate(Math.atan2(y(path(ahead)) - y(path(position)), x(ahead) - x(position)));
    ctx.fillStyle = tone('--robot-trim');
    ctx.fillRect(-7, -11, 12, 4);
    ctx.fillRect(-7, 7, 12, 4);
    ctx.beginPath();
    ctx.roundRect(-10, -8, 21, 16, 4);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.fillRect(4, -4, 4, 8);
    ctx.restore();
  }

  function updateSelection() {
    const reference = outageReference[selected];
    const delay = sliders.delay.valueAsNumber;
    const loss = sliders.loss.valueAsNumber;
    const outage = sliders.outage.valueAsNumber;

    const referenceEffect = Math.max(reference.p99 / 700, reference.aoii / 180) * outage / 2000;
    const adjustedEffect = 0.62 * delay / 500 + 0.47 * loss / 1000 + 0.42 * outage / 3000;
    const severity = referenceEffect + adjustedEffect;
    deviation = 0.34 * severity / (0.5 + severity);
    for (const [name, input] of Object.entries(sliders)) {
      const value = input.valueAsNumber;
      outputs[name].textContent = value === 0 ? 'Off' : name === 'outage'
        ? `${format.format(value / 1000)} s`
        : `${format.format(value)} ms`;
    }

    draw();
  }

  function animate(now) {
    if (lastTime !== null) elapsed = (elapsed + now - lastTime) % lapTime;
    lastTime = now;
    draw();
    frame = requestAnimationFrame(animate);
  }

  function syncPlayback() {
    const shouldAdvance = playing && visible && !document.hidden;
    if (shouldAdvance && frame === null) frame = requestAnimationFrame(animate);
    if (!shouldAdvance && frame !== null) {
      cancelAnimationFrame(frame);
      frame = null;
      lastTime = null;
    }
    const label = playing ? 'Pause animation' : 'Play animation';
    play.setAttribute('aria-label', label);
    play.title = label;
    playIcon.textContent = playing ? '⏸' : '▶';
  }

  play.addEventListener('click', () => {
    playing = !playing;
    syncPlayback();
  });
  section.addEventListener('change', event => {
    if (event.target.name !== 'robot-middleware') return;
    selected = event.target.value;
    elapsed = playing ? 0 : travelTime;
    updateSelection();
  });
  Object.values(sliders).forEach(input => input.addEventListener('input', updateSelection));

  new ResizeObserver(draw).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncPlayback();
  }).observe(canvas);
  reducedMotion.addEventListener('change', event => {
    if (!event.matches) return;
    playing = false;
    elapsed = travelTime;
    draw();
    syncPlayback();
  });
  document.addEventListener('visibilitychange', syncPlayback);
  window.addEventListener('aoii-themechange', draw);
  updateSelection();
  syncPlayback();
})();
