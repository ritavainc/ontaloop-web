/* Scripted editorial examples. No model calls, data collection or action execution. */
(() => {
  'use strict';
  const root = document.querySelector('#builder-modes');
  if (!root) return;
  const tablist = root.querySelector('[data-builder-tabs]');
  const tabs = [...root.querySelectorAll('[data-builder-tab]')];
  const panels = [...root.querySelectorAll('[data-builder-panel]')];
  const status = root.querySelector('[data-builder-status]');
  if (!tablist || tabs.length !== panels.length || !tabs.length) return;
  const modes = tabs.map(tab => tab.dataset.builderTab);
  let active = '';
  const select = (mode, {focus = false, announce = false, updateHash = false} = {}) => {
    const index = modes.indexOf(mode);
    if (index < 0) return;
    active = mode;
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
    if (focus) tabs[index].focus();
    if (announce) status.textContent = `${tabs[index].textContent.trim()} example. ${index + 1} of ${tabs.length}.`;
    if (updateHash && location.hash !== `#${mode}`) {
      try { history.replaceState(null, '', `#${mode}`); } catch (_) { /* The example works in restricted file previews too. */ }
    }
  };
  tablist.setAttribute('role', 'tablist');
  tabs.forEach((tab, index) => {
    tab.setAttribute('role', 'tab');
    panels[index].setAttribute('role', 'tabpanel');
    panels[index].setAttribute('aria-labelledby', tab.id);
    panels[index].tabIndex = 0;
    tab.addEventListener('click', () => select(modes[index], {announce:true, updateHash:true}));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault();
      select(modes[next], {focus:true, announce:true, updateHash:true});
    });
  });
  root.querySelectorAll('[data-builder-switch]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      select(link.dataset.builderSwitch, {focus:true, announce:true, updateHash:true});
    });
  });
  const fromHash = () => {
    const mode = location.hash.slice(1);
    if (modes.includes(mode)) select(mode);
    else if (!active) select('ask');
  };
  root.querySelector('.builder-panels').setAttribute('data-enhanced', '');
  fromHash();
  tablist.hidden = false;
  window.addEventListener('hashchange', fromHash);
})();
