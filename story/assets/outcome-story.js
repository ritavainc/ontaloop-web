/* Reader-selected causal scenes plus decorative motion. No timers, navigation interception or storage. */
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
  const scenes = {
    knowledge: {
      proposed: 'Before review: there’s an idea to raise the price and a promise to protect Travel. Someone has to decide how they fit together.',
      reviewed: 'After review: the person responsible agrees. Travel’s $12 price is now a rule, saved with its proof and where it applies.'
    },
    scope: {
      blanket: 'The first idea: raise every price to $15. That would break the promise to Travel, so it must not go ahead.',
      scoped: 'With the promise: only the approved ads test $15. Travel stays at $12.'
    },
    repair: {
      failed: 'The mistake: without the link, Travel’s floor would jump to $15. The release is blocked while the team finds out why.',
      repair: 'The fix: the deal is linked to Travel again. The mistake stays on record, and the fix still has to pass the test.',
      retested: 'The retest: Travel’s floor stays at $12, as promised. A person still decides whether to release the change.'
    }
  };
  root.querySelectorAll('[data-story-scene]').forEach(scene => {
    const states = scenes[scene.getAttribute('data-story-scene')];
    const controls = scene.querySelector('.os-scene-controls');
    const status = scene.querySelector('[data-scene-status]');
    const choices = [...scene.querySelectorAll('[data-scene-select]')];
    if (!states || !controls || !status || !choices.length) return;
    const choose = value => {
      if (destroyed || !Object.prototype.hasOwnProperty.call(states, value)) return;
      scene.setAttribute('data-scene-state', value);
      choices.forEach(choice => choice.setAttribute('aria-pressed', String(choice.getAttribute('data-scene-select') === value)));
      status.textContent = states[value];
    };
    choices.forEach(choice => on(choice, 'click', () => choose(choice.getAttribute('data-scene-select'))));
    controls.hidden = false;
  });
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
