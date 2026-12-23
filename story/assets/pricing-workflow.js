/* Reader-controlled illustrative branches. No network, storage, timers or execution authority. */
(() => {
  'use strict';
  const cycles = Object.freeze({
    investigate: {active:['data'], branches:[], signal:'M165 66C60 90 55 290 500 330', status:'Investigate: conflicting records send the work through data preparation and knowledge review. Use the baseline and agreed objectives to choose which pricing approaches to compare.'},
    recommend: {active:['data','recommend'], branches:['model'], signal:'M165 66C260 15 400 15 500 66C605 130 610 250 500 330', status:'Recommend: compare candidate rules with the baseline. If the evidence justifies a model, add feature preparation, training, evaluation and inference work to the plan. A proposed price still needs a bounded test.'},
    build: {active:['data','deliver'], branches:['repair','experiment'], signal:'M835 66C735 120 400 15 165 66C30 100 50 300 500 330', status:'Build and repair: a failed buyer-mapping check sends the work back through data and exception code. Factory also builds the experiment controls and observability the pilot will need.'},
    pilot: {active:['deliver'], branches:['experiment'], signal:'M500 66C605 130 735 120 835 66C995 150 989 334 500 330', status:'Experiment: build and validate stable assignment, exposure logging and outcome analytics before testing within approved exposure. Invalid measurement returns the work for repair before anyone interprets the result.'},
    operate: {active:['data','deliver'], branches:['operations'], signal:'M165 66C260 15 400 15 500 66S735 120 835 66C995 150 989 334 500 330', status:'Operate: build and test the missing infrastructure, telemetry and recovery paths. A latency, cost or reliability problem can halt expansion, reopen implementation or return the strategy to a simpler approach.'},
    replan: {active:['data','recommend','deliver'], branches:['replan'], signal:'M835 114C995 150 989 334 500 330S5 150 165 114C260 15 400 15 500 66S735 120 835 66', status:'Replan: operating effort or business results may still miss the goal. Review new knowledge, revise the strategy and scope more data, model, code or workflow work. Repeat the necessary inner loops before the owner evaluates acceptance.'}
  });
  function stateFor(name) {
    const key = Object.prototype.hasOwnProperty.call(cycles, name) ? name : 'investigate';
    const state = cycles[key];
    return {key, active:[...state.active], branches:[...state.branches], signal:state.signal, status:state.status};
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = {stateFor};
  if (typeof document === 'undefined') return;
  const root = document.querySelector('[data-pricing-workflow]');
  if (!root || root.hasAttribute('data-pw-ready')) return;
  const controls = root.querySelector('.pw-controls');
  const status = root.querySelector('[data-pw-status]');
  const signal = root.querySelector('[data-pw-signal]');
  const detail = root.querySelector('#pricing-cycle-detail');
  const detailNav = root.querySelector('[data-pw-detail-nav]');
  const detailLabel = root.querySelector('[data-pw-detail-label]');
  const previous = root.querySelector('[data-pw-previous]');
  const next = root.querySelector('[data-pw-next]');
  const read = root.querySelector('[data-pw-read]');
  const order = Object.keys(cycles);
  let selectedIndex = 0;
  const buttons = [...root.querySelectorAll('[data-pw-cycle]')];
  const work = [...root.querySelectorAll('[data-pw-work]')];
  const branches = [...root.querySelectorAll('[data-pw-branch]')];
  const records = [...root.querySelectorAll('[data-pw-record]')];
  if (!controls || !status || !signal || !buttons.length || !work.length) return;
  let destroyed = false;
  const cleanups = [];
  function render(name) {
    if (destroyed) return;
    const state = stateFor(name);
    selectedIndex = order.indexOf(state.key);
    if (previous) previous.disabled = selectedIndex === 0;
    if (next) next.disabled = selectedIndex === order.length - 1;
    if (detailLabel) detailLabel.textContent = `${String(selectedIndex + 1).padStart(2,'0')} / 06 · ${['Investigate','Recommend','Build & repair','Experiment','Operate','Replan'][selectedIndex]}`;
    root.setAttribute('data-pw-state', state.key);
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.getAttribute('data-pw-cycle') === state.key)));
    work.forEach(item => item.setAttribute('data-pw-active', String(state.active.includes(item.getAttribute('data-pw-work')))));
    branches.forEach(branch => {branch.hidden = !state.branches.includes(branch.getAttribute('data-pw-branch'));});
    records.forEach(record => {record.hidden = record.getAttribute('data-pw-record') !== state.key;});
    signal.setAttribute('d', state.signal);
    status.textContent = state.status;
  }
  buttons.forEach(button => {
    const choose = () => render(button.getAttribute('data-pw-cycle'));
    button.addEventListener('click', choose);
    cleanups.push(() => button.removeEventListener('click', choose));
  });
  [[previous,-1],[next,1]].forEach(([button,direction]) => {
    if (!button) return;
    const move = () => {
      if (destroyed || button.disabled) return;
      const index = Math.max(0, Math.min(order.length - 1, selectedIndex + direction));
      render(order[index]);
      // Changes higher in the map can alter page height. Keep detail readers here.
      detailNav?.scrollIntoView({block:'start',behavior:'auto'});
    };
    button.addEventListener('click', move);
    cleanups.push(() => button.removeEventListener('click', move));
  });
  if (read && detail) {
    const open = () => {detail.open = true;};
    read.addEventListener('click', open);
    cleanups.push(() => read.removeEventListener('click', open));
  }
  const dispose = event => {
    if (event.persisted) return;
    destroyed = true;
    cleanups.forEach(remove => remove());
    window.removeEventListener('pagehide', dispose);
  };
  window.addEventListener('pagehide', dispose);
  render('investigate');
  root.setAttribute('data-pw-ready','');
  controls.hidden = false;
  if (detailNav) detailNav.hidden = false;
})();
