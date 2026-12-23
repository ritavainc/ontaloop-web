/* Each decorative mark draws once, only while visible. All content is static by default. */
(() => {
  const root = document.documentElement;
  if (root.dataset.productIdentity43) return;
  root.dataset.productIdentity43 = 'ready';
  const nodes = [...document.querySelectorAll('[data-product-symbol]')].filter(node => node.querySelector('.p43-mark'));
  if (!nodes.length) return;
  const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  if (motion?.matches || !('IntersectionObserver' in window)) return;
  let observer = null, stopped = false;
  const cleanups = [];
  const records = new Map(nodes.map(node => [node, {seen: false, visible: false, timer: null}]));
  const settle = node => {
    const record = records.get(node);
    if (record.timer !== null) clearTimeout(record.timer);
    record.timer = null;
    node.setAttribute('data-product-symbol-state', 'complete');
    if (record.seen) observer?.unobserve(node);
  };
  const start = node => {
    const record = records.get(node);
    if (stopped || record.seen || !record.visible || document.hidden || motion?.matches) return;
    record.seen = true;
    node.setAttribute('data-product-symbol-state', 'playing');
    record.timer = setTimeout(() => settle(node), 2100);
  };
  const stop = () => {
    if (stopped) return;
    stopped = true;
    records.forEach((_, node) => settle(node));
    observer?.disconnect();
    cleanups.splice(0).forEach(remove => remove());
  };
  const listen = (target, name, fn) => {
    target.addEventListener(name, fn);
    cleanups.push(() => target.removeEventListener(name, fn));
  };
  try {
    observer = new IntersectionObserver(entries => {
      if (stopped) return;
      entries.forEach(entry => {
        const record = records.get(entry.target);
        if (!record) return;
        record.visible = entry.isIntersecting && entry.intersectionRatio >= .45;
        if (record.visible) start(entry.target);
        else if (record.seen) settle(entry.target);
      });
    }, {threshold: [0, .45]});
    nodes.forEach(node => observer.observe(node));
    listen(document, 'visibilitychange', () => {
      records.forEach((record, node) => {
        if (document.hidden && record.seen) settle(node);
        else if (!document.hidden) start(node);
      });
    });
    listen(window, 'pagehide', stop);
    listen(window, 'beforeprint', stop);
    if (motion?.addEventListener) listen(motion, 'change', event => { if (event.matches) stop(); });
    else if (motion?.addListener) {
      const change = event => { if (event.matches) stop(); };
      motion.addListener(change);
      cleanups.push(() => motion.removeListener(change));
    }
  } catch {
    stop();
  }
})();
