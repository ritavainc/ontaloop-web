(() => {
  'use strict';
  const menu = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('#mobile-nav');
  const closeMenu = () => { mobileNav.hidden = true; menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label', 'Open navigation'); };
  menu.addEventListener('click', () => { const isOpen = menu.getAttribute('aria-expanded') === 'true'; mobileNav.hidden = isOpen; menu.setAttribute('aria-expanded', String(!isOpen)); menu.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation'); });
  mobileNav.querySelectorAll('a,button').forEach(el => el.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !mobileNav.hidden) { closeMenu(); menu.focus(); } });
  document.addEventListener('focusin', event => {
    if (!mobileNav.hidden && !mobileNav.contains(event.target) && !menu.contains(event.target)) closeMenu();
  });
  window.matchMedia('(min-width:1001px)').addEventListener('change', event => {
    if (!event.matches) return;
    const active = document.activeElement;
    const mobileFocused = mobileNav.contains(active) || menu.contains(active);
    closeMenu();
    if (mobileFocused) document.querySelector('.brand')?.focus({preventScroll: true});
  });

  const dialogs = [...document.querySelectorAll('dialog')];
  let previousFocus;
  function openDialog(id, trigger = document.activeElement) {
    previousFocus = trigger.closest('#mobile-nav') ? menu : trigger;
    closeMenu();
    const dialog = document.getElementById(id);
    dialog.showModal();
    document.body.classList.add('dialog-open');
    const field = dialog.querySelector('textarea');
    if (field && !field.closest('[hidden]')) field.focus();
  }
  dialogs.forEach(dialog => {
    dialog.querySelector('[data-close-dialog]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => {
      document.body.classList.remove('dialog-open');
      const target = previousFocus?.isConnected && previousFocus.getClientRects().length ? previousFocus : document.querySelector('.brand');
      target.focus();
    });
    dialog.addEventListener('click', e => { if (e.target === dialog) { const r = dialog.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close(); } });
  });
  document.querySelectorAll('[data-open-brief]').forEach(b => b.addEventListener('click', e => openDialog('brief-dialog', e.currentTarget)));
  document.querySelectorAll('[data-open-method]').forEach(b => b.addEventListener('click', e => openDialog('method-dialog', e.currentTarget)));
  document.querySelectorAll('[data-demo]').forEach(b => b.addEventListener('click', e => openDialog('demo-dialog', e.currentTarget)));
  document.querySelectorAll('[data-open-about]').forEach(b => b.addEventListener('click', e => openDialog('about-dialog', e.currentTarget)));
  let briefText = '';
  const briefForm = document.getElementById('brief-form');
  briefForm.addEventListener('submit', e => {
    e.preventDefault();
    const objective = document.getElementById('objective-input').value.trim();
    if (!objective) { document.getElementById('objective-input').setCustomValidity('Share the idea or problem you want to discuss.'); document.getElementById('objective-input').reportValidity(); return; }
    const workstream = document.getElementById('workstream-input').value;
    briefText = `IDEA / PROBLEM / OBJECTIVE\n${objective}\n\nSTARTING POINT\n${workstream}\n\nDEFINE TOGETHER\n• Intended outcome, unknowns and assumptions\n• Baseline, goals, strategies, measures and acceptance criteria\n• Sources, expertise and systems required\n• Permitted work, resources and change rules\n• Domain owner and technical lead\n• Delivery and operating responsibilities\n\nEVALUATE\nCorrectness, business impact, time to accepted delivery, token use, turns, retries, all-in cost, human effort, operating reliability and unresolved work.\n\nDiscussion draft only. No scope, price or delivery commitment is implied.`;
    document.getElementById('brief-preview').textContent = briefText;
    document.getElementById('email-brief').href = 'mailto:hello@ontaloop.ai?subject=' + encodeURIComponent('An idea for Ontaloop') + '&body=' + encodeURIComponent(briefText);
    document.getElementById('brief-editor').hidden = true;
    document.getElementById('brief-result').hidden = false;
    document.getElementById('brief-dialog').setAttribute('aria-labelledby','brief-result-title');
    document.getElementById('copy-status').textContent = 'Draft only. Review and send it in your email app, or copy it. Nothing has been sent.';
    document.getElementById('email-brief').focus();
  });
  document.getElementById('objective-input').addEventListener('input', e => e.target.setCustomValidity(''));
  document.getElementById('edit-brief').addEventListener('click', () => { document.getElementById('brief-result').hidden = true; document.getElementById('brief-editor').hidden = false; document.getElementById('brief-dialog').setAttribute('aria-labelledby','brief-title'); document.getElementById('objective-input').focus(); });
  document.getElementById('copy-brief').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(briefText); document.getElementById('copy-status').textContent = 'Brief copied. Nothing has been sent.'; }
    catch { document.getElementById('copy-status').textContent = 'Copy is unavailable here. Select the brief above to copy it manually.'; }
  });

  const tabs = [...document.querySelectorAll('[data-technical-tab]')];
  function switchTechnical(tab, moveFocus = false) {
    tabs.forEach(item => { const active = item === tab; item.setAttribute('aria-selected', String(active)); item.tabIndex = active ? 0 : -1; document.getElementById(item.getAttribute('aria-controls')).hidden = !active; });
    if (moveFocus) tab.focus();
  }
  tabs.forEach((tab,index) => {
    tab.addEventListener('click', () => switchTechnical(tab));
    tab.addEventListener('keydown', e => { let next; if (e.key === 'ArrowRight') next = (index+1)%tabs.length; if(e.key==='ArrowLeft') next=(index+tabs.length-1)%tabs.length; if(e.key==='Home') next=0; if(e.key==='End') next=tabs.length-1; if(next!==undefined){e.preventDefault();switchTechnical(tabs[next],true);} });
  });
})();
