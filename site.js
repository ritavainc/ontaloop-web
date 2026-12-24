(() => {
  'use strict';
  const header = document.querySelector('.ol-header');
  const menu = header.querySelector('.ol-menu');
  const nav = header.querySelector('#mobile-nav');
  // The reviewed homepage app retains ownership of its menu and dialog focus.
  if (!document.querySelector('#brief-dialog')) {
    const close = () => { nav.hidden = true; menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label','Open navigation'); };
    menu.addEventListener('click', () => {
      const open = menu.getAttribute('aria-expanded') === 'true';
      nav.hidden = open;
      menu.setAttribute('aria-expanded',String(!open));
      menu.setAttribute('aria-label',open ? 'Open navigation' : 'Close navigation');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click',close));
    document.addEventListener('keydown',e => { if(e.key==='Escape'&&!nav.hidden){close();menu.focus();} });
    document.addEventListener('focusin', event => {
      if (!nav.hidden && !nav.contains(event.target) && !menu.contains(event.target)) close();
    });
    matchMedia('(min-width:1001px)').addEventListener('change', event => {
      if (!event.matches) return;
      const active = document.activeElement;
      const mobileFocused = nav.contains(active) || menu.contains(active);
      close();
      if (mobileFocused) header.querySelector('.ol-brand')?.focus({preventScroll: true});
    });
  }
  const platform = header.querySelector('.ol-platform');
  platform.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { platform.open=false; }));
  platform.addEventListener('focusout', () => requestAnimationFrame(() => {
    if (!platform.contains(document.activeElement)) platform.open=false;
  }));
  document.addEventListener('click',e => { if(!platform.contains(e.target))platform.open=false; });
  document.addEventListener('keydown',e => { if(e.key==='Escape'&&platform.open){platform.open=false;platform.querySelector('summary').focus();} });
  // Deep links keep working when their explanatory section is in a disclosure.
  function revealHash() {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const target = id && document.getElementById(id);
    if (!target) return;
    let ancestor = target.parentElement, inDisclosure = false;
    while (ancestor) {
      if (ancestor.tagName === 'DETAILS') { ancestor.open = true; inDisclosure = true; }
      ancestor = ancestor.parentElement;
    }
    if (inDisclosure) {
      const requestedHash = location.hash;
      // Native fragment handling can open a disclosure before this handler runs.
      // Let its layout and sticky offsets settle, then align the actual target.
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (location.hash === requestedHash) target.scrollIntoView({block:'start'});
      }));
    }
  }
  window.addEventListener('hashchange', revealHash);
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (link && link.hash && link.hash === location.hash && link.pathname === location.pathname && link.origin === location.origin) revealHash();
  });
  revealHash();
  // Keep the wordmark recognisable while giving the scrolled header a quieter scale.
  // No header-height change: anchors and focused controls retain their position.
  let scrollFrame=0;
  const updateHeader=() => { header.dataset.scrolled=String(window.scrollY>120); scrollFrame=0; };
  const onScroll=() => { if(!scrollFrame)scrollFrame=requestAnimationFrame(updateHeader); };
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('pageshow',updateHeader);
  updateHeader();
})();
