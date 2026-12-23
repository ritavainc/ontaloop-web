/* Optional editorial entrances. The document is fully readable without this file. */
(() => {
  'use strict';
  const page = document.documentElement;
  if (page.hasAttribute('data-ol-reveal-ready')) return;
  const marked = [...document.querySelectorAll('[data-reveal]')];
  // A marked card owns its entrance; nested markers must not multiply opacity.
  const targets = marked.filter(node => !node.parentElement?.closest('[data-reveal]'));
  if (!targets.length) return;
  page.setAttribute('data-ol-reveal-ready', 'true');

  let observer = null;
  let returnObserver = null;
  let healthTimer = null;
  let frame = 0;
  let disabled = false;
  const pending = new Set();
  // Repeat only a heading group or an illustration, never every paragraph.
  const returns = new Map(targets.filter(node => node.getAttribute('data-reveal-repeat') !== 'false' && (
    node.hasAttribute('data-reveal-repeat') || ['H1', 'H2', 'H3', 'H4', 'FIGURE'].includes(node.tagName) ||
    node.getAttribute('role') === 'img' || node.querySelector?.(':scope > h1, :scope > h2, :scope > h3, :scope > svg')
  )).map(node => [node, {seen: false, outside: false, armed: false, side: 'below', wait: null, end: null}]));
  const listeners = [];

  const listen = (node, type, handler, options) => {
    node.addEventListener(type, handler, options);
    listeners.push(() => node.removeEventListener(type, handler, options));
  };
  const stopObserving = () => {
    observer?.disconnect();
    observer = null;
    returnObserver?.disconnect();
    returnObserver = null;
    returns.forEach((record, node) => clearReturn(node, record));
    if (healthTimer !== null) clearTimeout(healthTimer);
    healthTimer = null;
  };
  function clearReturn(node, record) {
    if (record.wait !== null) clearTimeout(record.wait);
    if (record.end !== null) clearTimeout(record.end);
    record.wait = record.end = null;
    record.armed = false;
    node.removeAttribute('data-reveal-return');
  }
  function replayEntrance(node, record) {
    record.armed = false;
    // Native focus, fragment navigation and a resting pointer stay undisturbed.
    if (disabled || document.hidden || node.contains(document.activeElement) || node.matches?.(':hover, :target')) return;
    node.removeAttribute('data-reveal-instant');
    node.style.setProperty('--ol-return-y', record.side === 'above' ? '-4px' : '4px');
    node.setAttribute('data-reveal-return', 'playing');
    record.end = setTimeout(() => {
      record.end = null;
      node.setAttribute('data-reveal-instant', 'true');
      node.removeAttribute('data-reveal-return');
    }, 340);
  }
  const show = (node, immediate = false) => {
    if (immediate) {
      node.setAttribute('data-reveal-instant', 'true');
      if (returns.has(node)) clearReturn(node, returns.get(node));
    }
    node.setAttribute('data-reveal-state', 'shown');
    pending.delete(node);
    if (!returns.has(node)) observer?.unobserve(node);
  };
  const showAll = () => targets.forEach(node => show(node, true));
  const disable = () => {
    disabled = true;
    // This CSS override also fails open if a later element operation throws.
    page.setAttribute('data-ol-reveal-disabled', 'true');
    stopObserving();
    showAll();
  };
  const guarded = handler => event => {
    try { handler(event); } catch { disable(); }
  };
  const related = node => {
    if (!node) return;
    targets.forEach(target => {
      if (target === node || target.contains(node) || node.contains?.(target)) show(target, true);
    });
  };
  const showInView = () => {
    pending.forEach(node => {
      const box = node.getBoundingClientRect();
      if (box.top < window.innerHeight && box.bottom > 0) show(node, true);
    });
  };
  const showHash = () => {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    if (!id) return;
    related(document.getElementById(id));
    if (frame) cancelAnimationFrame(frame);
    // Native anchor navigation and existing disclosure handling keep their scroll ownership.
    frame = requestAnimationFrame(() => {
      frame = 0;
      try { showInView(); } catch { disable(); }
    });
  };

  try {
    const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!('IntersectionObserver' in window) || motion?.matches) {
      disable();
      return;
    }

    observer = new IntersectionObserver(guarded(entries => {
      // IO reports an initial batch even for offscreen targets. If it never
      // reports, the independent setup timer exposes the whole document.
      if (healthTimer !== null) clearTimeout(healthTimer);
      healthTimer = null;
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const record = returns.get(entry.target);
        if (pending.has(entry.target)) show(entry.target);
        else if (record?.armed) replayEntrance(entry.target, record);
        if (record) record.seen = true;
      });
    }), {threshold: 0, rootMargin: '0px 0px -7% 0px'});
    if (returns.size) returnObserver = new IntersectionObserver(guarded(entries => {
      entries.forEach(entry => {
        const record = returns.get(entry.target);
        if (!record) return;
        if (entry.isIntersecting || !entry.target.getClientRects().length) {
          record.outside = false;
          if (record.wait !== null) clearTimeout(record.wait);
          record.wait = null;
          if (!entry.target.getClientRects().length) record.armed = false;
          return;
        }
        record.outside = true;
        record.side = entry.target.getBoundingClientRect().bottom < 0 ? 'above' : 'below';
        // Finish an entrance if a fast scroll takes it offscreen. Content is
        // always fully visible on exit; only the next entrance gets a mild cue.
        if (record.end !== null) {
          clearTimeout(record.end); record.end = null;
          entry.target.setAttribute('data-reveal-instant', 'true');
          entry.target.removeAttribute('data-reveal-return');
        }
        if (!record.seen || record.wait !== null || record.armed) return;
        record.wait = setTimeout(() => {
          record.wait = null;
          if (record.outside && !disabled && !document.hidden) record.armed = true;
        }, 320);
      });
    }), {threshold: 0, rootMargin: '96px 0px 96px 0px'});

    const initialHash = location.hash;
    let hashNode = null;
    try { hashNode = initialHash && document.getElementById(decodeURIComponent(initialHash.slice(1))); } catch { /* malformed fragments have no target */ }
    targets.forEach(node => {
      const box = node.getBoundingClientRect();
      const record = returns.get(node);
      if (record) {
        record.seen = !!node.getClientRects().length && box.top < window.innerHeight && box.bottom > 0;
        observer.observe(node);
        returnObserver.observe(node);
      }
      const relatedToHash = hashNode && (node.contains(hashNode) || hashNode.contains(node));
      // Do not conceal the first screen, previously passed content, closed
      // disclosures or hidden tab panels. Only future rendered blocks are armed.
      if (!node.getClientRects().length || box.top <= window.innerHeight + 24 || relatedToHash || node.contains(document.activeElement)) {
        show(node, true);
        return;
      }
      const requested = Number(node.getAttribute('data-reveal-delay'));
      const delay = Number.isFinite(requested) ? Math.max(0, Math.min(80, requested)) : 0;
      node.style.setProperty('--ol-reveal-delay', `${delay}ms`);
      if (!record) observer.observe(node);
      pending.add(node);
      node.setAttribute('data-reveal-state', 'pending');
    });
    if (pending.size) healthTimer = setTimeout(disable, 1800);
    else if (!returns.size) stopObserving();

    listen(document, 'focusin', guarded(event => related(event.target)), true);
    listen(document, 'beforematch', guarded(event => related(event.target)), true);
    listen(document, 'keydown', guarded(event => {
      if ((event.metaKey || event.ctrlKey) && !event.altKey && ['f', 'g'].includes(event.key.toLowerCase())) disable();
    }), true);
    listen(document, 'toggle', guarded(event => {
      if (event.target.tagName === 'DETAILS' && event.target.open) related(event.target);
    }), true);
    listen(window, 'hashchange', guarded(showHash));
    listen(window, 'beforeprint', guarded(disable));
    listen(window, 'resize', guarded(showInView), {passive: true});
    listen(document, 'visibilitychange', guarded(() => {
      if (document.hidden) returns.forEach((record, node) => {
        node.setAttribute('data-reveal-instant', 'true');
        clearReturn(node, record);
      });
    }));
    // An inexpensive safety net after native find/anchor/fast scrolling. No
    // scroll-position handler or requestAnimationFrame loop runs while reading.
    listen(document, 'scrollend', guarded(showInView), {passive: true});
    if (motion?.addEventListener) listen(motion, 'change', guarded(event => { if (event.matches) disable(); }));
    else if (motion?.addListener) {
      const onMotion = guarded(event => { if (event.matches) disable(); });
      motion.addListener(onMotion);
      listeners.push(() => motion.removeListener(onMotion));
    }
    listen(window, 'pagehide', guarded(event => {
      disable();
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      if (!event.persisted) listeners.splice(0).forEach(remove => remove());
    }));
    listen(window, 'pageshow', guarded(event => {
      if (event.persisted || disabled) disable();
    }));
    showHash();
  } catch {
    disable();
  }
})();
