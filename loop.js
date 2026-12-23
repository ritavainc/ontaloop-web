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
    <div class="orbit-stage" role="img" aria-label="An illustrated pricing workflow. Sources form a Travel agreement rule through expert review. The reviewed rule changes the plan. A missing mapping fails a check, sends work back for repair, and is checked again. Operating evidence returns to planning. Returns, agreements and operating effort remain separate objectives; tests and release do not automatically establish business success.">
      <span class="orbit-annotation orbit-sources" aria-hidden="true">Data, systems &amp; people<span>curated into knowledge</span></span>
      <span class="orbit-annotation orbit-business" aria-hidden="true">OUTER LOOP · UNDERSTAND &amp; LEARN</span>
      <div class="orbit-artboard" aria-hidden="true">
        <canvas class="orbit-art"></canvas>
        <span class="orbit-objective"><small>SHARED</small><strong>Outcome</strong></span>
        <span class="orbit-node orbit-node-source"><i class="orbit-node-mark"><b></b><b></b><b></b></i><strong>Sources</strong><small data-orbit-source>Separate claims</small></span>
        <span class="orbit-node orbit-node-rule"><i class="orbit-node-mark">◇</i><strong>Travel rule</strong><small data-orbit-rule>Needs review</small></span>
        <span class="orbit-node orbit-node-plan"><i class="orbit-node-mark">↗</i><strong>Plan</strong><small data-orbit-plan>Scope open</small></span>
        <span class="orbit-node orbit-node-check"><i class="orbit-node-mark" data-orbit-check-mark>○</i><strong>Check</strong><small data-orbit-check>Not run</small></span>
        <span class="orbit-node orbit-node-evidence"><i class="orbit-node-mark">↶</i><strong>Evidence</strong><small data-orbit-evidence>Not gathered</small></span>
        <span class="orbit-review-boundary">Expert review</span>
        <span class="orbit-branch-label">Protect $12</span>
        <span class="orbit-repair-label">Repair mapping ↺</span>
        <span class="orbit-return-label">Replan ↗</span>
      </div>
      <span class="orbit-annotation orbit-execution" aria-hidden="true">INNER LOOP · BUILD &amp; VALIDATE</span>
      <div class="orbit-objectives" aria-hidden="true"><span>Returns</span><span>Agreements</span><span>Operating effort</span></div>
      <span class="orbit-annotation orbit-feedback" aria-hidden="true">Execution evidence<span>updates knowledge &amp; plans</span></span>
    </div>
    <div class="orbit-caption-row"><div class="orbit-caption"><span class="orbit-caption-mark" aria-hidden="true"></span><p data-loop-caption>Separate sources become a claim to review.</p></div><div class="orbit-controls"><button class="orbit-motion-toggle" type="button" aria-label="Pause illustration"><svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M7 5v10M13 5v10"/></svg><span>Pause</span></button><button class="orbit-next" type="button" aria-label="Next illustration step">Next <span aria-hidden="true">→</span></button></div></div>
    <span class="orbit-live" role="status" aria-live="polite" aria-atomic="true"></span>
    <p class="orbit-footnote">Fictional pricing journey · expert review illustrated.<br>Multiple objectives. Repeated, connected loops.</p>`;
  const canvas = root.querySelector('canvas');
  const ctx = canvas.getContext && canvas.getContext('2d');
  const toggle = root.querySelector('.orbit-motion-toggle');
  const next = root.querySelector('.orbit-next');
  const caption = root.querySelector('[data-loop-caption]');
  const liveStatus = root.querySelector('.orbit-live');
  const labels = {
    source: root.querySelector('[data-orbit-source]'), rule: root.querySelector('[data-orbit-rule]'),
    plan: root.querySelector('[data-orbit-plan]'), check: root.querySelector('[data-orbit-check]'),
    evidence: root.querySelector('[data-orbit-evidence]'), checkMark: root.querySelector('[data-orbit-check-mark]')
  };
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  const TAU = Math.PI * 2;
  // This single state sequence drives captions, object states and connecting paths.
  // Every review/repair shown is part of the fictional illustration, not a real approval.
  const stages = [
    {caption:'Separate sources become a claim to review.', source:'Separate claims', rule:'Needs review', plan:'Scope open', check:'Not run', evidence:'Not gathered', checkMark:'○'},
    {caption:'An expert reviews the rule and its sources.', source:'Sources linked', rule:'Reviewed · $12', plan:'Scope open', check:'Not run', evidence:'Not gathered', checkMark:'○'},
    {caption:'The rule changes the plan: protect the Travel agreement.', source:'Sources linked', rule:'Reviewed · $12', plan:'Scope split', check:'Not run', evidence:'Not gathered', checkMark:'○'},
    {caption:'A missing mapping fails the check. Work returns for repair.', source:'Sources linked', rule:'Reviewed · $12', plan:'Repair needed', check:'Failed mapping', evidence:'Failure kept', checkMark:'!'},
    {caption:'Repair the mapping, then rerun the check. Release still needs review.', source:'Sources linked', rule:'Reviewed · $12', plan:'Mapping repaired', check:'Recheck passes', evidence:'Failure + recheck', checkMark:'✓'},
    {caption:'After a reviewed pilot, operating evidence opens another work cycle.', source:'Sources linked', rule:'Reviewed · $12', plan:'Next cycle', check:'Review retained', evidence:'Effort still open', checkMark:'✓'}
  ];
  let seed = 11;
  function rand() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
  const rings = [], inner = [], sparks = [], flows = [];
  for (let i = 0; i < 18; i++) rings.push({rad: .56 + .46 * (i / 17) + (rand() - .5) * .04, squash: .8 + rand() * .2, rot: rand() * Math.PI, speed: (rand() < .5 ? -1 : 1) * (.02 + rand() * .05), p1: rand() * TAU, p2: rand() * TAU, ws: .2 + rand() * .5, ember: i % 6 === 2, alpha: .1 + rand() * .22});
  for (let i = 0; i < 4; i++) inner.push({rad: .23 + i * .022, squash: .92 + rand() * .08, rot: rand() * Math.PI, speed: .5 + rand() * .5, p1: rand() * TAU, p2: rand() * TAU, ws: 1 + rand(), ember: true, alpha: .5 + rand() * .4});
  for (let i = 0; i < 9; i++) sparks.push({ring: Math.floor(rand() * rings.length), a: rand() * TAU, va: .25 + rand() * .3, t: rand() * 12, life: 7 + rand() * 6, core: Math.floor(rand() * 4)});
  for (let i = 0; i < 7; i++) flows.push({y: -.42 + i * .14 + (rand() - .5) * .05, bend: (rand() - .5) * .5, ph: rand(), sp: .035 + rand() * .03, ember: i % 3 === 1});
  let W = 0, H = 0, cx = 0, cy = 0, R = 0;
  let clock = 0, last = null, raf = 0, phase = -1;
  let visible = false, userPaused = false, explicitReducedPlay = false;
  let reducedMotion = media.matches, destroyed = false, pageSuspended = false;
  let observer, resizeObserver;
  const ink = '183,189,195', ember = '255,107,61';
  const duration = 6;
  const nodes = { source:[.15,.37], rule:[.44,.17], plan:[.82,.34], check:[.81,.74], evidence:[.28,.78] };

  function size() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(1, rect.width); H = Math.max(1, rect.height);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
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
  function setPhase(value) {
    if (phase === value) return;
    phase = value;
    const state = stages[phase];
    caption.textContent = state.caption;
    Object.keys(labels).forEach(key => { labels[key].textContent = state[key]; });
    root.setAttribute('data-orbit-phase', String(phase));
  }
  function trace(from, to, bend, enabled, progress, broken = false) {
    const a = nodes[from], b = nodes[to];
    const x1 = a[0] * W, y1 = a[1] * H, x2 = b[0] * W, y2 = b[1] * H;
    const bx = (x1 + x2) / 2 + bend[0] * W, by = (y1 + y2) / 2 + bend[1] * H;
    ctx.beginPath(); ctx.moveTo(x1,y1);
    ctx.bezierCurveTo(bx,by,bx,by,x2,y2);
    ctx.lineWidth = enabled ? 1.7 : .8;
    ctx.strokeStyle = enabled ? (broken ? 'rgba(255,166,114,.9)' : 'rgba(255,107,61,.75)') : 'rgba(183,189,195,.16)';
    ctx.stroke();
    if (enabled) {
      // One directed evidence packet. Pausing freezes both its position and the phase.
      const u = Math.min(.94,Math.max(.06,progress)), v = 1-u;
      const x=v*v*v*x1+3*v*v*u*bx+3*v*u*u*bx+u*u*u*x2;
      const y=v*v*v*y1+3*v*v*u*by+3*v*u*u*by+u*u*u*y2;
      dot(x,y,.95,3.2);
      const dx=x2-bx,dy=y2-by,angle=Math.atan2(dy,dx);
      const ex=x2-Math.cos(angle)*13,ey=y2-Math.sin(angle)*13;
      ctx.beginPath();ctx.moveTo(ex-Math.cos(angle-.6)*6,ey-Math.sin(angle-.6)*6);ctx.lineTo(ex,ey);ctx.lineTo(ex-Math.cos(angle+.6)*6,ey-Math.sin(angle+.6)*6);ctx.stroke();
    }
  }
  function drawCausality(t) {
    const p=(t % duration)/duration;
    // Sources converge only during curation. The underlying ring geometry stays intact.
    trace('source','rule',[-.04,-.04],phase===0||phase===1,p);
    trace('rule','plan',[.03,-.06],phase===2,p);
    trace('plan','check',[.09,0],phase===3||phase===4,p,phase===3);
    trace('check','plan',[-.12,0],phase===3||phase===4,p,true);
    trace('check','evidence',[0,.05],phase===5,p);
    trace('evidence','rule',[-.18,0],phase===5,p);
    // Knowledge physically branches the plan: the protected agreement bypasses work.
    if (phase>=2) {
      const a=nodes.rule,b=nodes.check;
      ctx.beginPath();ctx.moveTo(a[0]*W,a[1]*H);
      ctx.bezierCurveTo(W*.98,H*.05,W*.98,H*.8,b[0]*W,b[1]*H);
      ctx.lineWidth=1.2;ctx.strokeStyle='rgba(183,189,195,.55)';ctx.stroke();
    }
  }
  function draw(t) {
    if (destroyed) return;
    setPhase(Math.floor(t / duration) % stages.length);
    if (!ctx) return;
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
    drawCausality(t);
  }
  function motionRequested() { return Boolean(ctx) && !userPaused && (!reducedMotion || explicitReducedPlay); }
  function active() { return !destroyed && !pageSuspended && visible && !document.hidden && motionRequested(); }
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
  function nextStep() {
    if (destroyed) return;
    pause(); clock = ((phase + 1) % stages.length) * duration; draw(clock);
    if (liveStatus) liveStatus.textContent = caption.textContent;
  }
  function onFocus(event) { if (event.target !== toggle) pause(); }
  function onVisibility() { sync(); }
  function onPageHide() { pageSuspended = true; stopFrame(); }
  function onPageShow() { pageSuspended = false; sync(); }
  function onPreference(event) { reducedMotion = event.matches; explicitReducedPlay = false; if (reducedMotion) userPaused = true; sync(); }
  function onResize() { if (!destroyed) { size(); draw(clock); } }
  toggle.addEventListener('click', onClick);
  next.addEventListener('click', nextStep);
  root.addEventListener('focusin', onFocus);
  if (!ctx) { toggle.hidden = true; root.classList.add('orbit-static-fallback'); }
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('pagehide', onPageHide);
  window.addEventListener('pageshow', onPageShow);
  if (media.addEventListener) media.addEventListener('change', onPreference); else media.addListener(onPreference);
  if ('ResizeObserver' in window) { resizeObserver = new ResizeObserver(onResize); resizeObserver.observe(canvas); }
  else window.addEventListener('resize', onResize);
  if ('IntersectionObserver' in window) { observer = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; sync(); }); observer.observe(root); }
  else visible = true;
  size(); draw(clock); sync();
  function destroy() {
    if (destroyed) return;
    destroyed = true; stopFrame(); observer?.disconnect(); resizeObserver?.disconnect();
    toggle.removeEventListener('click', onClick); next.removeEventListener('click', nextStep); root.removeEventListener('focusin', onFocus); document.removeEventListener('visibilitychange', onVisibility);
    window.removeEventListener('resize', onResize);
    window.removeEventListener('pagehide', onPageHide);
    window.removeEventListener('pageshow', onPageShow);
    if (media.removeEventListener) media.removeEventListener('change', onPreference); else media.removeListener(onPreference);
  }
  window.ontaloopLoop = Object.freeze({ play, pause, next:nextStep, destroy, getState: () => ({clock,phase,visible,reducedMotion,playing:motionRequested(),destroyed,stage:{...stages[phase]}}) });
})();
