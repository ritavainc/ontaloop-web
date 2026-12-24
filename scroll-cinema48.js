/* Decorative, reversible scroll scenes. The reader always owns scrolling.
 * frame: entry at 90% viewport -> header clearance / 15% viewport.
 * journey: section top at header -> section bottom at viewport bottom.
 * CSS supplies a fully readable, static fallback without data-scroll-ready.
 */
(() => {
  'use strict';
  const root = document.documentElement;
  const marker = 'data-scroll-cinema-ready';
  if (root.hasAttribute(marker)) return;
  const elements = Array.from(document.querySelectorAll('[data-scroll-scene]'));
  if (!elements.length) return;

  const attributes = ['data-scroll-ready', 'data-scroll-reduced', 'data-scroll-active-index'];
  const property = '--scene-progress';
  const stepProperty = '--scene-step-progress';
  const scenes = elements.map(element => ({
    element,
    journey: element.getAttribute('data-scroll-scene') === 'journey',
    // A nested scene owns its own steps, even inside a parent journey.
    steps: Array.from(element.querySelectorAll('[data-scroll-step]'))
      .filter(step => step.closest('[data-scroll-scene]') === element),
    attributes: attributes.map(name => [name, element.getAttribute(name)]),
    value: element.style.getPropertyValue(property),
    priority: element.style.getPropertyPriority(property),
    stepValue: element.style.getPropertyValue(stepProperty),
    stepPriority: element.style.getPropertyPriority(stepProperty)
  }));
  const removers = [];
  let frame = 0;
  let stopped = false;
  let suspended = document.hidden;
  let printing = false;
  let geometryDirty = true;
  let viewport = 1;
  let clearance = 0;
  let resizeObserver;
  let media;
  let reduced = false;

  const clamp = value => Math.max(0, Math.min(1, value));
  const setAttribute = (element, name, value) => {
    if (value === null) {
      if (element.hasAttribute(name)) element.removeAttribute(name);
    } else if (element.getAttribute(name) !== value) element.setAttribute(name, value);
  };
  const setProgress = (element, progress, name = property) => {
    const value = String(Math.round(progress * 10000) / 10000);
    if (element.style.getPropertyValue(name) !== value) element.style.setProperty(name, value);
  };
  const cancel = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  };
  const stop = () => {
    if (stopped) return;
    stopped = true;
    cancel();
    resizeObserver?.disconnect();
    removers.splice(0).forEach(remove => remove());
    // No script failure may strand a partly drawn scene or change page content.
    scenes.forEach(scene => {
      scene.attributes.forEach(([name, value]) => setAttribute(scene.element, name, value));
      if (scene.value) scene.element.style.setProperty(property, scene.value, scene.priority);
      else scene.element.style.removeProperty(property);
      if (scene.stepValue) scene.element.style.setProperty(stepProperty, scene.stepValue, scene.stepPriority);
      else scene.element.style.removeProperty(stepProperty);
    });
    root.removeAttribute(marker);
  };
  const guarded = callback => (...args) => {
    if (stopped) return;
    try { return callback(...args); } catch { stop(); }
  };
  const listen = (target, type, callback, options) => {
    const handler = guarded(callback);
    target.addEventListener(type, handler, options);
    removers.push(() => target.removeEventListener(type, handler, options));
  };
  const staticScene = () => {
    cancel();
    scenes.forEach(({element, journey}) => {
      setProgress(element, 1);
      if (journey) setProgress(element, 1, stepProperty);
      setAttribute(element, 'data-scroll-active-index', null);
      setAttribute(element, 'data-scroll-reduced', 'true');
      setAttribute(element, 'data-scroll-ready', 'true');
    });
  };

  try {
    const header = document.querySelector('.ol-header');
    const headerRow = header?.querySelector('.ol-nav-shell');
    const navigation = document.querySelector('[data-reading-nav]') || document.querySelector('.reading-nav');
    const visibleHeight = element => {
      if (!element || !element.getClientRects().length) return 0;
      const style = window.getComputedStyle(element);
      return style.visibility === 'hidden' || style.display === 'none' ? 0 : element.getBoundingClientRect().height;
    };
    const measureGeometry = () => {
      viewport = Math.max(1, window.innerHeight || root.clientHeight || 1);
      // An expanded mobile menu must not push the reading focus below the screen.
      const border = header ? Math.max(0, header.offsetHeight - header.clientHeight) : 0;
      const headerHeight = headerRow ? visibleHeight(headerRow) + border : visibleHeight(header);
      clearance = Math.min(viewport * 0.5, Math.max(0, headerHeight + visibleHeight(navigation)));
      geometryDirty = false;
    };
    const entryProgress = top => {
      const start = viewport * 0.9;
      const end = Math.min(start - 1, Math.max(viewport * 0.15, clearance));
      return clamp((start - top) / (start - end));
    };
    const update = guarded(() => {
      frame = 0;
      if (suspended || document.hidden) return;
      if (reduced || printing) { staticScene(); return; }
      if (geometryDirty) measureGeometry();
      const focus = Math.max(clearance, viewport * 0.55);
      // Read all geometry before writing styles, including nested scenes.
      const measurements = scenes.map(scene => {
        if (!scene.element.getClientRects().length) return {scene, visible: false};
        const rect = scene.element.getBoundingClientRect();
        if (!Number.isFinite(rect.top) || !Number.isFinite(rect.height)) throw Error('Invalid scene geometry');
        const distance = rect.height - (viewport - clearance);
        const progress = scene.journey && distance > 1
          ? clamp((clearance - rect.top) / distance)
          : entryProgress(rect.top);
        let index = null;
        let nearest = Infinity;
        let stepProgress = 0;
        if (scene.journey) scene.steps.forEach((step, i) => {
          if (!step.getClientRects().length) return;
          const stepRect = step.getBoundingClientRect();
          const delta = Math.abs(stepRect.top + stepRect.height / 2 - focus);
          // For contiguous equal steps, the following step owns the shared edge.
          if (delta <= nearest) {
            nearest = delta;
            index = i;
            stepProgress = stepRect.height > 0 ? clamp((focus - stepRect.top) / stepRect.height) : 0;
          }
        });
        return {scene, visible: true, progress, index, stepProgress};
      });
      let layoutChanged = false;
      measurements.forEach(({scene, visible, progress, index, stepProgress}) => {
        const element = scene.element;
        if (!visible) {
          // Closed disclosures stay in the ordinary CSS fallback until opened.
          setAttribute(element, 'data-scroll-ready', null);
          return;
        }
        // Readiness may switch baseline rows into a taller sticky composition.
        // Measure that resulting geometry once, including reduced-motion resume.
        if (element.getAttribute('data-scroll-ready') !== 'true'
          || element.hasAttribute('data-scroll-reduced')) layoutChanged = true;
        setProgress(element, progress);
        if (scene.journey) setProgress(element, stepProgress, stepProperty);
        setAttribute(element, 'data-scroll-reduced', null);
        setAttribute(element, 'data-scroll-active-index', index === null ? null : String(index));
        setAttribute(element, 'data-scroll-ready', 'true');
      });
      if (layoutChanged) schedule(true);
    });
    const schedule = (remeasure = false) => {
      if (remeasure) geometryDirty = true;
      if (stopped || suspended || document.hidden || reduced || printing || frame) return;
      frame = requestAnimationFrame(update);
    };
    const refresh = () => schedule(true);
    const changeMotion = event => {
      reduced = event.matches;
      if (reduced) staticScene();
      else refresh();
    };
    media = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    reduced = !!media?.matches;
    if (media?.addEventListener) listen(media, 'change', changeMotion);
    else if (media?.addListener) {
      const handler = guarded(changeMotion);
      media.addListener(handler);
      removers.push(() => media.removeListener(handler));
    }
    listen(window, 'scroll', () => schedule(), {passive: true});
    listen(window, 'resize', refresh, {passive: true});
    listen(window, 'hashchange', refresh);
    listen(document, 'toggle', refresh, true);
    listen(document, 'load', refresh, true);
    listen(document, 'visibilitychange', () => {
      suspended = document.hidden;
      if (suspended) cancel();
      else refresh();
    });
    listen(window, 'pagehide', event => {
      if (!event.persisted) { stop(); return; }
      suspended = true;
      cancel();
    });
    listen(window, 'pageshow', () => {
      suspended = document.hidden;
      refresh();
    });
    listen(window, 'beforeprint', () => { printing = true; staticScene(); });
    listen(window, 'afterprint', () => { printing = false; refresh(); });
    if (typeof ResizeObserver === 'function') {
      resizeObserver = new ResizeObserver(guarded(refresh));
      // Observe only chrome, never animated scene geometry (avoids resize loops).
      if (headerRow || header) resizeObserver.observe(headerRow || header);
      if (navigation) resizeObserver.observe(navigation);
    }
    if (document.fonts?.ready) document.fonts.ready.then(guarded(refresh), guarded(refresh));
    if (reduced) staticScene();
    else update();
    if (!stopped) root.setAttribute(marker, 'true');
  } catch { stop(); }
})();
