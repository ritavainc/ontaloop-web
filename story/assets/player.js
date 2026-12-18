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
  let desiredPlaying = !reduced.matches;
  let visibleInParent = true;
  let raf = null;
  let lastTime = null;
  let previousPhase = -1;
  let lastHeight = -1;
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
    const shouldPlay = desiredPlaying && visibleInParent && !document.hidden;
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
  function seek(phase) {engine.seek(phase);desiredPlaying=false;applyPlayback();}
  playButton.addEventListener('click', () => {desiredPlaying=!engine.playing;applyPlayback();});
  replayButton.addEventListener('click', () => {engine.seek(0);desiredPlaying=!reduced.matches;applyPlayback();});
  phaseButtons.forEach(button => button.addEventListener('click',()=>seek(Number(button.dataset.phaseIndex))));
  canvas.addEventListener('keydown',event=>{
    if (event.target !== canvas) return;
    if (event.key === 'ArrowRight') {event.preventDefault();seek(Math.min(3,engine.phase+1));}
    else if (event.key === 'ArrowLeft') {event.preventDefault();seek(Math.max(0,engine.phase-1));}
    else if (event.code === 'Space') {event.preventDefault();desiredPlaying=!engine.playing;applyPlayback();}
  });
  document.addEventListener('visibilitychange',applyPlayback);
  reduced.addEventListener('change',()=>{if(reduced.matches) desiredPlaying=false;applyPlayback();});
  window.addEventListener('message',event=>{
    const control=OntaloopMotion.parseControl(event.data,event.source===parent && parent!==window);
    if(!control) return;
    if(control.action==='visibility') visibleInParent=control.visible;
    else if(control.action==='pause') desiredPlaying=false;
    else if(control.action==='play') desiredPlaying=true;
    else if(control.action==='replay') {engine.seek(0);desiredPlaying=!reduced.matches;}
    else if(control.action==='seek') {seek(control.phase);return;}
    applyPlayback();
  });
  new ResizeObserver(postHeight).observe(document.querySelector('.page-wrap'));
  window.addEventListener('load',postHeight);
  applyPlayback();postHeight();
})();
