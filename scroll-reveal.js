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
  let healthTimer = null;
  let frame = 0;
  let disabled = false;
  const pending = new Set();
  const listeners = [];

  const listen = (node, type, handler, options) => {
    node.addEventListener(type, handler, options);
    listeners.push(() => node.removeEventListener(type, handler, options));
  };
  const stopObserving = () => {
    observer?.disconnect();
    observer = null;
    if (healthTimer !== null) clearTimeout(healthTimer);
    healthTimer = null;
  };
  const show = (node, immediate = false) => {
    if (immediate) node.setAttribute('data-reveal-instant', 'true');
    node.setAttribute('data-reveal-state', 'shown');
    pending.delete(node);
    observer?.unobserve(node);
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
        if (entry.isIntersecting) show(entry.target);
      });
    }), {threshold: 0, rootMargin: '0px 0px -7% 0px'});

    const initialHash = location.hash;
    let hashNode = null;
    try { hashNode = initialHash && document.getElementById(decodeURIComponent(initialHash.slice(1))); } catch { /* malformed fragments have no target */ }
    targets.forEach(node => {
      const box = node.getBoundingClientRect();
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
      observer.observe(node);
      pending.add(node);
      node.setAttribute('data-reveal-state', 'pending');
    });
    if (pending.size) healthTimer = setTimeout(disable, 1800);
    else stopObserving();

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
