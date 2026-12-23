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
    matchMedia('(min-width:1001px)').addEventListener('change',e => { if(e.matches)close(); });
  }
  const platform = header.querySelector('.ol-platform');
  document.addEventListener('click',e => { if(!platform.contains(e.target))platform.open=false; });
  document.addEventListener('keydown',e => { if(e.key==='Escape'&&platform.open){platform.open=false;platform.querySelector('summary').focus();} });
  // Deep links keep working when their explanatory section is in a disclosure.
  function revealHash() {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const target = id && document.getElementById(id);
    if (!target) return;
    let ancestor = target.parentElement, opened = false;
    while (ancestor) {
      if (ancestor.tagName === 'DETAILS' && !ancestor.open) { ancestor.open = true; opened = true; }
      ancestor = ancestor.parentElement;
    }
    if (opened) requestAnimationFrame(() => target.scrollIntoView({block:'start'}));
  }
  window.addEventListener('hashchange', revealHash);
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (link && link.hash && link.hash === location.hash && link.pathname === location.pathname && link.origin === location.origin) revealHash();
  });
  revealHash();
})();
