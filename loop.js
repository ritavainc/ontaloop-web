/*
 * Ontaloop's original organic hero, adapted for the outcome-engine homepage.
 * Source: the original Ontaloop homepage, original hero-art IIFE
 * (18 seeded outer contours, four faster inner contours, nine inward lesson
 * sparks and seven incoming Bezier streams). Symbolic motion, not telemetry.
 * Adaptation keeps the shared outcome in view, with causal captions and lifecycle controls.
 */
(() => {
  'use strict';
  const root = document.getElementById('loop-explainer');
  if (!root) return;
  root.classList.add('orbit-hero');
  root.innerHTML = `
    <div class="orbit-stage" role="img" aria-label="Structured and unstructured data, production systems and people’s expertise enter curation in the outer loop. Sources are investigated, meaning is reconciled and claims are checked. Reviewed knowledge guides the inner loop’s builds, validation and experiments. Several objectives can contribute to a shared outcome. Each may need repeated inner and outer cycles; execution evidence returns to curation and planning.">
      <canvas class="orbit-art" aria-hidden="true"></canvas>
      <span class="orbit-annotation orbit-business" aria-hidden="true">OUTER LOOP · UNDERSTAND & LEARN</span>
      <span class="orbit-annotation orbit-sources" aria-hidden="true">Data, systems &amp; people<span>curated into knowledge</span></span>
      <span class="orbit-objective" aria-hidden="true"><small>SHARED</small><strong>Outcome</strong></span>
      <span class="orbit-annotation orbit-execution" aria-hidden="true">INNER LOOP · BUILD & VALIDATE</span>
      <span class="orbit-annotation orbit-feedback" aria-hidden="true">Execution evidence<span>updates knowledge &amp; plans ↗</span></span>
    </div>
    <div class="orbit-caption-row"><div class="orbit-caption"><span class="orbit-caption-mark" aria-hidden="true"></span><p data-loop-caption>Curation turns source evidence into useful knowledge.</p></div><button class="orbit-motion-toggle" type="button" aria-label="Pause illustration"><svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M7 5v10M13 5v10"/></svg><span>Pause</span></button></div>
    <p class="orbit-footnote">Multiple objectives. Repeated, connected loops. <span>Illustrated motion.</span></p>`;
  const canvas = root.querySelector('canvas');
  const ctx = canvas.getContext && canvas.getContext('2d');
  const toggle = root.querySelector('.orbit-motion-toggle');
  if (!ctx) { toggle.hidden = true; root.classList.add('orbit-static-fallback'); return; }
  const caption = root.querySelector('[data-loop-caption]');
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  const TAU = Math.PI * 2;
  const captions = [
    'Curation turns source evidence into useful knowledge.',
    'Builder shapes the plan. Factory builds and validates.',
    'Experiments and staged rollouts return evidence.',
    'Results return to curation: check, learn and revise.',
    'Each objective can take many cycles. The outcome stays in view.'
  ];
  let seed = 11;
  function rand() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
  const rings = [], inner = [], sparks = [], flows = [];
  for (let i = 0; i < 18; i++) rings.push({rad: .56 + .46 * (i / 17) + (rand() - .5) * .04, squash: .8 + rand() * .2, rot: rand() * Math.PI, speed: (rand() < .5 ? -1 : 1) * (.02 + rand() * .05), p1: rand() * TAU, p2: rand() * TAU, ws: .2 + rand() * .5, ember: i % 6 === 2, alpha: .1 + rand() * .22});
  for (let i = 0; i < 4; i++) inner.push({rad: .23 + i * .022, squash: .92 + rand() * .08, rot: rand() * Math.PI, speed: .5 + rand() * .5, p1: rand() * TAU, p2: rand() * TAU, ws: 1 + rand(), ember: true, alpha: .5 + rand() * .4});
  for (let i = 0; i < 9; i++) sparks.push({ring: Math.floor(rand() * rings.length), a: rand() * TAU, va: .25 + rand() * .3, t: rand() * 12, life: 7 + rand() * 6, core: Math.floor(rand() * 4)});
  for (let i = 0; i < 7; i++) flows.push({y: -.42 + i * .14 + (rand() - .5) * .05, bend: (rand() - .5) * .5, ph: rand(), sp: .035 + rand() * .03, ember: i % 3 === 1});
  let W = 0, H = 0, cx = 0, cy = 0, R = 0;
  let clock = 3, last = null, raf = 0, phase = -1;
  let visible = false, userPaused = false, explicitReducedPlay = false;
  let reducedMotion = media.matches, destroyed = false;
  let observer, resizeObserver;
  const ink = '183,189,195', ember = '255,107,61';

  function size() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(1, rect.width); H = Math.max(1, rect.height);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx = W * .56; cy = H * .47; R = Math.min(W * .395, H * .42);
  }
  function point(ring, angle, t, adjustment = 0) {
    const radius = R * ring.rad * (1 + .02 * Math.sin(3 * angle + ring.p1 + t * ring.ws + adjustment) + .012 * Math.sin(5 * angle + ring.p2));
    const x = radius * Math.cos(angle), y = radius * Math.sin(angle) * ring.squash;
    const rotation = ring.rot + t * ring.speed, c = Math.cos(rotation), s = Math.sin(rotation);
    return [cx + x * c - y * s, cy + x * s + y * c];
  }
  function strokeRing(ring, t, adjustment = 0) {
    ctx.beginPath();
    for (let k = 0; k <= 90; k++) {
      const p = point(ring, k / 90 * TAU, t, adjustment);
      if (k) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]);
    }
    ctx.strokeStyle = ring.ember ? `rgba(${ember},${ring.alpha * .64})` : `rgba(${ink},${ring.alpha * .7})`;
    ctx.lineWidth = ring.ember ? 1.15 : .8;
    ctx.stroke();
  }
  function glow(x, y, radius, alpha) {
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
    gradient.addColorStop(0, `rgba(255,107,61,${alpha})`);
    gradient.addColorStop(1, 'rgba(255,107,61,0)');
    ctx.fillStyle = gradient; ctx.beginPath(); ctx.arc(x, y, radius, 0, TAU); ctx.fill();
  }
  function dot(x, y, alpha, radius = 2) {
    glow(x, y, 12, .4 * alpha);
    ctx.fillStyle = `rgba(${ember},${alpha})`;
    ctx.beginPath(); ctx.arc(x, y, radius, 0, TAU); ctx.fill();
  }
  function draw(t) {
    if (destroyed) return;
    ctx.clearRect(0, 0, W, H);
    glow(cx, cy, R * 1.45, .105);
    flows.forEach(f => {
      const theta = f.y * 1.7, sx = -10, sy = cy + f.y * H * .85;
      const ex = cx - R * 1.02 * Math.cos(theta), ey = cy + R * .92 * Math.sin(theta);
      const c1x = W * .04, c1y = sy + f.bend * H * .3, c2x = ex - R * .5, c2y = ey;
      const gradient = ctx.createLinearGradient(0, 0, Math.max(ex, 1), 0);
      gradient.addColorStop(0, `rgba(${ink},0)`);
      gradient.addColorStop(1, f.ember ? `rgba(${ember},.28)` : `rgba(${ink},.14)`);
      ctx.strokeStyle = gradient; ctx.lineWidth = .8;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.bezierCurveTo(c1x, c1y, c2x, c2y, ex, ey); ctx.stroke();
      const u = (f.ph + t * f.sp) % 1, v = 1 - u;
      const bx = v ** 3 * sx + 3 * v * v * u * c1x + 3 * v * u * u * c2x + u ** 3 * ex;
      const by = v ** 3 * sy + 3 * v * v * u * c1y + 3 * v * u * u * c2y + u ** 3 * ey;
      dot(bx, by, Math.max(0, Math.min(1, (u - .2) * 2)) * .7, 1.6);
    });
    rings.forEach(ring => strokeRing(ring, t));
    // Each arriving lesson gently changes the inner contours on the next pass.
    // The center never moves: motion represents objectives and repeated cycles contributing to the shared outcome.
    const adaptation = sparks.reduce((total, spark) => {
      const age = (t + spark.t) % (spark.life + 4.5);
      const sinceArrival = age - spark.life - 1.6;
      if (sinceArrival <= 0) return total;
      return total + Math.min(1, sinceArrival / .7) * Math.max(0, 1 - sinceArrival / 2.9) * .3;
    }, 0);
    glow(cx, cy, R * .48, .13);
    inner.forEach(ring => strokeRing(ring, t, adaptation));
    sparks.forEach(spark => {
      const age = (t + spark.t) % (spark.life + 4.5), angle = spark.a + t * spark.va;
      let p, alpha = 1;
      if (age < spark.life) { p = point(rings[spark.ring], angle, t); alpha = Math.min(1, age / .8); }
      else if (age < spark.life + 1.6) {
        let progress = (age - spark.life) / 1.6; progress = progress * progress * (3 - 2 * progress);
        const from = point(rings[spark.ring], angle, t), to = point(inner[spark.core], angle * 3, t, adaptation);
        p = [from[0] + (to[0] - from[0]) * progress, from[1] + (to[1] - from[1]) * progress];
      } else { p = point(inner[spark.core], angle * 3, t, adaptation); alpha = 1 - (age - spark.life - 1.6) / 2.9; }
      dot(p[0], p[1], Math.max(0, alpha), 2.1);
    });
    const nextPhase = Math.floor(t / 6) % captions.length;
    if (nextPhase !== phase) { phase = nextPhase; caption.textContent = captions[phase]; root.setAttribute('data-orbit-phase', String(phase)); }
  }
  function motionRequested() { return !userPaused && (!reducedMotion || explicitReducedPlay); }
  function active() { return !destroyed && visible && !document.hidden && motionRequested(); }
  function renderControl() {
    const playing = motionRequested();
    toggle.setAttribute('aria-label', playing ? 'Pause illustration' : 'Play illustration');
    toggle.querySelector('span').textContent = playing ? 'Pause' : 'Play';
    toggle.querySelector('svg').innerHTML = playing ? '<path d="M7 5v10M13 5v10"/>' : '<path d="m7 4 9 6-9 6V4Z"/>';
    root.classList.toggle('orbit-is-paused', !playing);
  }
  function stopFrame() { if (raf) cancelAnimationFrame(raf); raf = 0; last = null; }
  function frame(now) {
    raf = 0;
    if (!active()) { last = null; return; }
    if (last !== null) clock += Math.max(0, Math.min((now - last) / 1000, .05));
    last = now; draw(clock); raf = requestAnimationFrame(frame);
  }
  function sync() {
    renderControl();
    if (active()) { if (!raf) { last = null; raf = requestAnimationFrame(frame); } }
    else stopFrame();
  }
  function pause() { if (destroyed) return; userPaused = true; explicitReducedPlay = false; sync(); }
  function play() { if (destroyed) return; userPaused = false; explicitReducedPlay = reducedMotion; sync(); }
  function onClick() { motionRequested() ? pause() : play(); }
  function onVisibility() { sync(); }
  function onPreference(event) { reducedMotion = event.matches; explicitReducedPlay = false; if (reducedMotion) userPaused = true; sync(); }
  function onResize() { if (!destroyed) { size(); draw(clock); } }
  toggle.addEventListener('click', onClick);
  document.addEventListener('visibilitychange', onVisibility);
  if (media.addEventListener) media.addEventListener('change', onPreference); else media.addListener(onPreference);
  if ('ResizeObserver' in window) { resizeObserver = new ResizeObserver(onResize); resizeObserver.observe(canvas); }
  else window.addEventListener('resize', onResize);
  if ('IntersectionObserver' in window) { observer = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; sync(); }); observer.observe(root); }
  else visible = true;
  size(); draw(clock); sync();
  function destroy() {
    if (destroyed) return;
    destroyed = true; stopFrame(); observer?.disconnect(); resizeObserver?.disconnect();
    toggle.removeEventListener('click', onClick); document.removeEventListener('visibilitychange', onVisibility);
    window.removeEventListener('resize', onResize);
    if (media.removeEventListener) media.removeEventListener('change', onPreference); else media.removeListener(onPreference);
  }
  window.ontaloopLoop = Object.freeze({ play, pause, destroy, getState: () => ({clock,phase,visible,reducedMotion,playing:motionRequested(),destroyed}) });
})();
