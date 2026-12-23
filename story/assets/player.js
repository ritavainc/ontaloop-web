(function () {
  'use strict';
  const config = JSON.parse(document.getElementById('scene-data').textContent);
  const shell = document.querySelector('.scene-shell');
  const canvas = document.querySelector('.scene-canvas');
  const playButton = document.querySelector('[data-control=play]');
  const replayButton = document.querySelector('[data-control=replay]');
  const phaseButtons = [...document.querySelectorAll('[data-phase-index]')];
  const caption = document.querySelector('[data-phase-caption]');
  const phaseNumber = document.querySelector('[data-phase-number]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const engine = new OntaloopMotion.SceneTimeline(config.phases.map(p => p.duration));
  const embedded = parent !== window;
  let desiredPlaying = !reduced.matches;
  let visibleInParent = true;
  // Standalone chapters wait for their artwork, not merely the cover/header.
  // Embedded players retain the existing parent-message visibility contract.
  let sceneVisible = embedded;
  let pageActive = true;
  let viewportObserver = null;
  let heightObserver = null;
  let fallbackListening = false;
  const removeListeners = [];
  let raf = null;
  let lastTime = null;
  let previousPhase = -1;
  let lastHeight = -1;
  function listen(target, name, handler, options) {
    target.addEventListener(name, handler, options);
    removeListeners.push(() => target.removeEventListener(name, handler, options));
  }
  if (new URLSearchParams(location.search).get('embed') === '1') document.body.classList.add('embedded');
  function postHeight() {
    if (parent === window) return;
    const height = Math.ceil(document.querySelector('.page-wrap').getBoundingClientRect().height);
    if (height > 0 && height !== lastHeight) {
      lastHeight = height;
      parent.postMessage({channel:'ontaloop-motion-v1',action:'height',scene:config.slug,height}, '*');
    }
  }
  function paint() {
    shell.classList.toggle('is-playing', engine.playing);
    shell.dataset.phase = String(engine.phase);
    playButton.querySelector('span').textContent = engine.playing ? 'Pause' : 'Play';
    playButton.setAttribute('aria-label', engine.playing ? 'Pause this illustrated workflow' : 'Play this illustrated workflow');
    playButton.setAttribute('aria-pressed', String(engine.playing));
    playButton.querySelector('use').setAttribute('href', engine.playing ? '#i-pause' : '#i-play');
    phaseButtons.forEach((button, i) => {
      if (i === engine.phase) button.setAttribute('aria-current','step'); else button.removeAttribute('aria-current');
      button.style.setProperty('--progress', i < engine.phase ? '100%' : i === engine.phase ? `${engine.progress * 100}%` : '0%');
    });
    if (previousPhase !== engine.phase) {
      previousPhase = engine.phase;
      caption.textContent = config.phases[engine.phase].description;
      phaseNumber.textContent = `0${engine.phase + 1} / 04`;
      document.querySelectorAll('[data-focus]').forEach(node => node.classList.toggle('is-focus', node.dataset.focus.split(' ').includes(String(engine.phase))));
      postHeight();
    }
  }
  function tick(now) {
    raf = null;
    if (!engine.playing) return;
    if (lastTime !== null) engine.advance(Math.min(250, Math.max(0, now-lastTime)));
    lastTime = now;
    if (engine.complete) desiredPlaying = false;
    paint();
    if (engine.playing) raf = requestAnimationFrame(tick);
  }
  function applyPlayback() {
    const shouldPlay = desiredPlaying && sceneVisible && visibleInParent && pageActive && !document.hidden;
    if (shouldPlay) {
      engine.play();
      if (raf === null) {lastTime = null;raf = requestAnimationFrame(tick);}
    } else {
      engine.pause();
      if (raf !== null) cancelAnimationFrame(raf);
      raf = null;lastTime = null;
    }
    paint();
  }
  function updateSceneVisibility() {
    if (embedded || !pageActive) return;
    const box = canvas.getBoundingClientRect();
    const visibleHeight = Math.max(0, Math.min(box.bottom, window.innerHeight) - Math.max(box.top, 0));
    // A small slice at the bottom of the cover should not consume the sequence.
    // The viewport cap also works when a mobile diagram is taller than a screen.
    const minimum = Math.min(box.height * .1, window.innerHeight * .25);
    const visible = canvas.getClientRects().length > 0 && box.height > 0 && visibleHeight > 0 && visibleHeight >= minimum;
    if (visible !== sceneVisible) { sceneVisible = visible; applyPlayback(); }
  }
  function observeScene() {
    if (embedded) return;
    sceneVisible = false;
    viewportObserver?.disconnect();
    if ('IntersectionObserver' in window) {
      try {
        viewportObserver = new IntersectionObserver(entries => {
          if (!pageActive) return;
          const entry = entries.find(item => item.target === canvas);
          if (!entry) return;
          if (!entry.isIntersecting) { sceneVisible = false; applyPlayback(); }
          else updateSceneVisibility();
        }, {threshold: [0, .01, .05, .1, .25]});
        viewportObserver.observe(canvas);
        return;
      } catch { viewportObserver?.disconnect(); viewportObserver = null; }
    }
    // Older browsers keep the same controls and visibility behavior. Only this
    // fallback reads geometry on scroll; normal playback uses IntersectionObserver.
    if (!fallbackListening) {
      fallbackListening = true;
      listen(window, 'scroll', updateSceneVisibility, {passive: true});
      listen(window, 'resize', updateSceneVisibility, {passive: true});
    }
    updateSceneVisibility();
  }
  function seek(phase) {engine.seek(phase);desiredPlaying=false;applyPlayback();}
  listen(playButton, 'click', () => {desiredPlaying=!engine.playing;applyPlayback();});
  listen(replayButton, 'click', () => {engine.seek(0);desiredPlaying=!reduced.matches;applyPlayback();});
  phaseButtons.forEach(button => listen(button, 'click',()=>seek(Number(button.dataset.phaseIndex))));
  listen(canvas, 'keydown',event=>{
    if (event.target !== canvas) return;
    if (event.key === 'ArrowRight') {event.preventDefault();seek(Math.min(3,engine.phase+1));}
    else if (event.key === 'ArrowLeft') {event.preventDefault();seek(Math.max(0,engine.phase-1));}
    else if (event.code === 'Space') {event.preventDefault();desiredPlaying=!engine.playing;applyPlayback();}
  });
  listen(document, 'visibilitychange',()=>{if(!document.hidden) updateSceneVisibility();applyPlayback();});
  const onReducedChange = ()=>{if(reduced.matches) desiredPlaying=false;applyPlayback();};
  if (reduced.addEventListener) listen(reduced, 'change', onReducedChange);
  else if (reduced.addListener) {
    reduced.addListener(onReducedChange);
    removeListeners.push(() => reduced.removeListener(onReducedChange));
  }
  listen(window, 'message',event=>{
    const control=OntaloopMotion.parseControl(event.data,event.source===parent && parent!==window);
    if(!control) return;
    if(control.action==='visibility') visibleInParent=control.visible;
    else if(control.action==='pause') desiredPlaying=false;
    else if(control.action==='play') desiredPlaying=true;
    else if(control.action==='replay') {engine.seek(0);desiredPlaying=!reduced.matches;}
    else if(control.action==='seek') {seek(control.phase);return;}
    applyPlayback();
  });
  if ('ResizeObserver' in window) {
    heightObserver = new ResizeObserver(postHeight);
    heightObserver.observe(document.querySelector('.page-wrap'));
  }
  listen(window, 'load',postHeight);
  listen(window, 'pagehide',event=>{
    pageActive = false;
    viewportObserver?.disconnect();
    heightObserver?.disconnect();
    applyPlayback();
    if (!event.persisted) removeListeners.splice(0).forEach(remove => remove());
  });
  listen(window, 'pageshow',event=>{
    if (!event.persisted) return;
    pageActive = true;
    observeScene();
    heightObserver?.observe(document.querySelector('.page-wrap'));
    applyPlayback();postHeight();
  });
  observeScene();
  applyPlayback();postHeight();
})();
