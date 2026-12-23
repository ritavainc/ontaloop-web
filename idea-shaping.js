/* An illustrated editorial journey, not a product run. No network or storage. */
(() => {
  'use strict';
  document.querySelectorAll('[data-idea-shaping]').forEach((root, instance) => {
    if (root.hasAttribute('data-idea-ready')) return;
    const controls = root.querySelector('[data-idea-controls]');
    const tabs = [...root.querySelectorAll('[data-idea-step]')];
    const panels = [...root.querySelectorAll('[data-idea-panel]')];
    const play = root.querySelector('[data-idea-play]');
    const status = root.querySelector('[data-idea-status]');
    if (!controls || !play || tabs.length !== 3 || panels.length !== 3) return;
    const prefix = root.getAttribute('data-idea-shaping') || `idea-shaping-${instance}`;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const listeners = [];
    let current = 0, requested = false, visible = !('IntersectionObserver' in window), suspended = false, destroyed = false, timer;
    const on = (element, name, handler, options) => { element.addEventListener(name, handler, options); listeners.push(() => element.removeEventListener(name, handler, options)); };
    const stopTimer = () => { if (timer !== undefined) clearTimeout(timer); timer = undefined; root.classList.remove('idea-playing'); };
    const sync = () => {
      stopTimer();
      play.textContent = requested ? 'Pause story' : current === 2 ? 'Replay story' : 'Play story';
      play.setAttribute('aria-pressed', String(requested));
      if (destroyed || !requested || !visible || document.hidden || suspended) return;
      if (!media.matches) root.classList.add('idea-playing');
      timer = setTimeout(() => {
        timer = undefined;
        if (current < 2) select(current + 1);
        if (current === 2) requested = false;
        sync();
      }, 7200);
    };
    const select = (index, announce = false) => {
      if (destroyed || !Number.isInteger(index) || index < 0 || index >= tabs.length) return;
      current = index;
      root.setAttribute('data-idea-stage', String(index));
      tabs.forEach((tab, i) => { tab.setAttribute('aria-selected', String(i === index)); tab.tabIndex = i === index ? 0 : -1; panels[i].hidden = i !== index; });
      if (announce && status) status.textContent = `${tabs[index].textContent.trim()}. ${panels[index].querySelector('h3').textContent.trim()}`;
    };
    // A reader entering the tabs or content keeps control of the visible panel.
    // The separate Play button can still explicitly restart the story.
    const pauseForReading = () => { if (requested) { requested = false; sync(); } };
    let gesture;
    const touchPointers = new Set();
    const hasSelection = () => { const selection = window.getSelection?.(); return Boolean(selection && !selection.isCollapsed); };
    const interactive = target => target?.closest?.('a,button,input,textarea,select,summary,[contenteditable]:not([contenteditable="false"]),[role="button"],[role="tab"],[role="slider"],[draggable="true"]');
    if ('PointerEvent' in window) {
      // Never cancel native events: vertical scrolling and pinch zoom remain native.
      const passiveCapture = {capture:true, passive:true};
      on(document, 'pointerdown', event => {
        if (event.pointerType !== 'touch') return;
        touchPointers.add(event.pointerId);
        if (touchPointers.size > 1) gesture = undefined;
      }, passiveCapture);
      panels.forEach(panel => on(panel, 'pointerdown', event => {
        const width = document.documentElement.clientWidth;
        if (event.pointerType !== 'touch' || event.isPrimary === false || touchPointers.size !== 1 || event.clientX < 24 || event.clientX > width - 24 || interactive(event.target) || hasSelection()) return;
        gesture = {id:event.pointerId, x:event.clientX, y:event.clientY, time:event.timeStamp, stage:current};
        pauseForReading();
      }, {passive:true}));
      on(document, 'pointermove', event => {
        if (!gesture || event.pointerId !== gesture.id) return;
        const dx = Math.abs(event.clientX - gesture.x), dy = Math.abs(event.clientY - gesture.y);
        if (dy > 12 && dy > dx) gesture = undefined;
      }, passiveCapture);
      on(document, 'pointerup', event => {
        touchPointers.delete(event.pointerId);
        if (!gesture || gesture.id !== event.pointerId) return;
        const start = gesture; gesture = undefined;
        const dx = event.clientX - start.x, dy = event.clientY - start.y;
        if (event.pointerType !== 'touch' || start.stage !== current || hasSelection() || interactive(event.target) || event.timeStamp - start.time > 650 || Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.6 || Math.abs(dy) > 70) return;
        const next = Math.max(0, Math.min(tabs.length - 1, current + (dx < 0 ? 1 : -1)));
        if (next === current) return;
        const moveFocus = panels[current].contains(document.activeElement);
        requested = false; select(next, true); sync();
        if (moveFocus) panels[next].focus({preventScroll:true});
      }, passiveCapture);
      on(document, 'pointercancel', event => {
        touchPointers.delete(event.pointerId);
        if (gesture?.id === event.pointerId) gesture = undefined;
      }, passiveCapture);
      root.setAttribute('data-idea-swipe', '');
    }
    controls.setAttribute('role', 'tablist');
    tabs.forEach((tab, index) => {
      tab.id = `${prefix}-step-${index}`;
      panels[index].id = `${prefix}-panel-${index}`;
      tab.setAttribute('role', 'tab'); tab.setAttribute('aria-controls', panels[index].id);
      panels[index].setAttribute('role', 'tabpanel'); panels[index].setAttribute('aria-labelledby', tab.id); panels[index].tabIndex = 0;
      on(tab, 'focus', pauseForReading);
      on(panels[index], 'focusin', pauseForReading);
      on(tab, 'click', () => { requested = false; select(index, true); sync(); });
      on(tab, 'keydown', event => {
        const keys = {ArrowRight:(index + 1) % tabs.length, ArrowLeft:(index + tabs.length - 1) % tabs.length, Home:0, End:tabs.length - 1};
        if (!(event.key in keys)) return;
        event.preventDefault(); requested = false; select(keys[event.key], true); sync(); tabs[current].focus();
      });
    });
    on(play, 'click', () => { if (current === 2 && !requested) select(0, true); requested = !requested; sync(); });
    on(document, 'visibilitychange', () => { if (document.hidden) { gesture = undefined; touchPointers.clear(); } sync(); });
    on(media, 'change', () => { if (media.matches) requested = false; sync(); });
    let observer;
    if ('IntersectionObserver' in window) { observer = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; sync(); }, {threshold:0}); observer.observe(root); }
    on(window, 'pagehide', event => {
      suspended = true; gesture = undefined; touchPointers.clear(); stopTimer();
      if (!event.persisted) { destroyed = true; observer?.disconnect(); listeners.forEach(remove => remove()); }
    });
    on(window, 'pageshow', () => { suspended = false; sync(); });
    root.setAttribute('data-idea-ready', '');
    controls.hidden = false; play.hidden = false;
    select(0); sync();
  });
})();
