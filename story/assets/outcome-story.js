/* Decorative motion only. No timers, content hiding, navigation interception or storage. */
(() => {
  'use strict';
  const root = document.querySelector('[data-outcome-story]');
  if (!root || root.hasAttribute('data-story-ready')) return;
  const button = root.querySelector('[data-story-motion-control]');
  const chapters = [...root.querySelectorAll('[data-story-chapter]')];
  if (!button || !chapters.length) return;
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  const listeners = [];
  let userPaused = false, suspended = false, destroyed = false;
  const on = (target, type, handler) => {
    target.addEventListener(type, handler);
    listeners.push(() => target.removeEventListener(type, handler));
  };
  const sync = () => {
    if (destroyed) return;
    const reduced = media.matches;
    root.setAttribute('data-story-motion', reduced ? 'reduced' : userPaused || suspended || document.hidden ? 'paused' : 'running');
    button.textContent = reduced ? 'Motion reduced' : userPaused ? 'Resume motion' : 'Pause motion';
    button.disabled = reduced;
    button.setAttribute('aria-pressed', String(reduced || userPaused));
  };
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    if (destroyed) return;
    entries.forEach(entry => entry.target.setAttribute('data-story-inview', String(entry.isIntersecting)));
  }, {rootMargin: '0px', threshold: 0}) : null;
  chapters.forEach(chapter => {
    chapter.setAttribute('data-story-inview', 'false');
    observer?.observe(chapter);
  });
  on(button, 'click', () => { if (!media.matches) { userPaused = !userPaused; sync(); } });
  on(document, 'visibilitychange', sync);
  on(media, 'change', sync);
  on(window, 'pagehide', event => {
    suspended = true;
    sync();
    if (event.persisted) return;
    destroyed = true;
    observer?.disconnect();
    listeners.forEach(remove => remove());
  });
  on(window, 'pageshow', event => { if (event.persisted) { suspended = false; sync(); } });
  root.setAttribute('data-story-ready', '');
  button.hidden = false;
  sync();
})();
