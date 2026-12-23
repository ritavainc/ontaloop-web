/* Brief, once-only traces over readable diagrams. No business state is changed. */
(() => {
  'use strict';
  const page = document.querySelector('.homepage-reader.design41');
  if (!page || page.hasAttribute('data-o41-scenes-ready')) return;
  page.setAttribute('data-o41-scenes-ready', 'true');

  const scenes = [
    {selector: '.o41-rule-art', lines: [['path', 1, 140, 800], ['path', 0, 1000, 850]], cues: [['.o41-source-sheet', 0], ['.o41-rule-object', 880]]},
    {selector: '.o41-repair-art', lines: [['path', 0, 120, 750], ['path', 1, 1060, 850]], cues: [['.o41-work-labels span', 0, 100], ['.o41-test-object', 780], ['.o41-loop-caption', 1800]]},
    {selector: '.o41-result-art', lines: [['path', 0, 150, 850], ['path', 1, 1080, 800]], cues: [['.o41-result-object', 0], ['.o41-owner-choice', 1780]]},
    {selector: '.o41-knowledge-map', lines: [['path', 0, 150, 800], ['ellipse', 0, 940, 850], ['ellipse', 1, 1040, 850], ['path', 1, 1810, 650]], cues: [['.o41-source-row:not(.o41-applied-row) span', 0, 80], ['.o41-knowledge-node', 930], ['.o41-applied-row span', 2200, 60]]}
  ].map(spec => ({...spec, node: page.querySelector(spec.selector), visible: false, started: false, wait: null, end: null, ink: [], cuesApplied: []})).filter(scene => scene.node);
  if (!scenes.length) return;

  let observer = null;
  let reveals = null;
  let stopped = false;
  const removeListeners = [];
  const listen = (target, name, callback) => {
    target.addEventListener(name, callback);
    removeListeners.push(() => target.removeEventListener(name, callback));
  };
  const cancelWait = scene => {
    if (scene.wait !== null) clearTimeout(scene.wait);
    scene.wait = null;
  };
  const finish = scene => {
    cancelWait(scene);
    if (scene.end !== null) clearTimeout(scene.end);
    scene.end = null;
    scene.ink.splice(0).forEach(node => node.remove());
    scene.cuesApplied.splice(0).forEach(node => {
      node.removeAttribute('data-o41-cue');
      node.style.removeProperty('--o41-cue-delay');
    });
    scene.node.setAttribute('data-o41-motion', 'done');
    scene.started = true;
    observer?.unobserve(scene.node);
  };
  const stop = () => {
    stopped = true;
    observer?.disconnect();
    reveals?.disconnect();
    scenes.forEach(finish);
    removeListeners.splice(0).forEach(remove => remove());
  };
  const guarded = callback => event => {
    try { callback(event); } catch { stop(); }
  };
  const inViewport = scene => {
    const box = scene.node.getBoundingClientRect();
    return scene.node.getClientRects().length > 0 && box.bottom > 0 && box.top < window.innerHeight;
  };
  const revealOwners = scene => {
    const owners = [];
    for (let node = scene.node; node && node !== page; node = node.parentElement) {
      if (node.hasAttribute('data-reveal')) owners.push(node);
    }
    return owners;
  };
  const milliseconds = value => value.trim().endsWith('ms') ? parseFloat(value) : parseFloat(value) * 1000;
  const entranceDelay = scene => {
    let delay = 0;
    for (const node of revealOwners(scene)) {
      if (node.getAttribute('data-reveal-state') === 'pending') return null;
      if (node.getAttribute('data-reveal-state') !== 'shown' || node.getAttribute('data-reveal-instant') === 'true') continue;
      const style = getComputedStyle(node);
      const durations = style.transitionDuration.split(',').map(milliseconds);
      const delays = style.transitionDelay.split(',').map(milliseconds);
      durations.forEach((duration, index) => {
        delay = Math.max(delay, duration + delays[index % delays.length]);
      });
    }
    return Number.isFinite(delay) ? Math.min(500, Math.max(0, delay)) : 0;
  };
  const start = scene => {
    if (stopped || scene.started || !scene.visible || document.hidden || !inViewport(scene)) return;
    // A reveal may have changed while the short entrance timer was pending.
    if (revealOwners(scene).some(node => node.getAttribute('data-reveal-state') === 'pending')) return;
    const svg = scene.node.querySelector('svg');
    if (!svg) { finish(scene); return; }
    let duration = 0;
    // Clone only the strokes: the complete original diagram is always visible.
    const original = {path: [...svg.querySelectorAll('path')], ellipse: [...svg.querySelectorAll('ellipse')]};
    scene.lines.forEach(([kind, index, delay, length]) => {
      const source = original[kind][index];
      if (!source) return;
      const ink = source.cloneNode(false);
      ink.removeAttribute('id');
      ink.setAttribute('class', 'o41-motion-ink');
      ink.setAttribute('pathLength', '1');
      ink.setAttribute('aria-hidden', 'true');
      ink.style.setProperty('--o41-ink-delay', `${delay}ms`);
      ink.style.setProperty('--o41-ink-duration', `${length}ms`);
      svg.appendChild(ink);
      scene.ink.push(ink);
      duration = Math.max(duration, delay + length);
    });
    scene.cues.forEach(([selector, delay, stagger = 0]) => {
      scene.node.querySelectorAll(selector).forEach((node, index) => {
        const begins = delay + index * stagger;
        node.setAttribute('data-o41-cue', 'true');
        node.style.setProperty('--o41-cue-delay', `${begins}ms`);
        scene.cuesApplied.push(node);
        duration = Math.max(duration, begins + 500);
      });
    });
    scene.started = true;
    scene.node.setAttribute('data-o41-motion', 'running');
    // Independent cleanup also handles absent/overridden animation styles.
    scene.end = setTimeout(() => finish(scene), Math.min(duration + 80, 3100));
  };
  const queue = scene => {
    cancelWait(scene);
    if (stopped || scene.started || !scene.visible || document.hidden || !inViewport(scene)) return;
    const delay = entranceDelay(scene);
    if (delay === null) return;
    scene.wait = setTimeout(guarded(() => {
      scene.wait = null;
      start(scene);
    }), delay ? delay + 30 : 0);
  };

  try {
    const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!('IntersectionObserver' in window) || motion?.matches) { stop(); return; }
    observer = new IntersectionObserver(guarded(entries => {
      entries.forEach(entry => {
        const scene = scenes.find(item => item.node === entry.target);
        if (!scene) return;
        scene.visible = entry.isIntersecting && entry.intersectionRatio >= .18;
        if (scene.visible) queue(scene);
        else if (scene.started) finish(scene);
        else cancelWait(scene);
      });
    }), {threshold: [0, .18], rootMargin: '0px 0px -6% 0px'});
    if ('MutationObserver' in window) {
      reveals = new MutationObserver(guarded(() => scenes.forEach(queue)));
      const owners = new Set(scenes.flatMap(revealOwners));
      owners.forEach(node => reveals.observe(node, {attributes: true, attributeFilter: ['data-reveal-state', 'data-reveal-instant']}));
    }
    // A transition ending provides a second, lightweight path if mutation
    // observation is unavailable. No scroll or per-frame listener is needed.
    listen(document, 'transitionend', guarded(event => {
      if (event.propertyName === 'opacity' && event.target.hasAttribute('data-reveal')) {
        scenes.filter(scene => revealOwners(scene).includes(event.target)).forEach(scene => {
          cancelWait(scene);
          start(scene);
        });
      }
    }));
    listen(document, 'visibilitychange', guarded(() => scenes.forEach(scene => {
      if (document.hidden) {
        if (scene.started) finish(scene);
        else cancelWait(scene);
      } else queue(scene);
    })));
    listen(window, 'beforeprint', stop);
    listen(window, 'pagehide', stop);
    if (motion?.addEventListener) listen(motion, 'change', guarded(event => { if (event.matches) stop(); }));
    else if (motion?.addListener) {
      const changed = guarded(event => { if (event.matches) stop(); });
      motion.addListener(changed);
      removeListeners.push(() => motion.removeListener(changed));
    }
    scenes.forEach(scene => observer.observe(scene.node));
  } catch { stop(); }
})();
