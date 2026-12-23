/* Preauthored comparison only: no repository access, analysis, tests or approval. */
(() => {
  'use strict';
  const root = document.querySelector('[data-validation-example]');
  if (!root) return;
  const variants = [...root.querySelectorAll('[data-validation-variant]')];
  const q = name => root.querySelector(`[data-validation-${name}]`);
  const versions = {
    baseline: { label:'Baseline', reference:'baseline · no proposed change', general:12, protected:12 },
    blanket: { label:'Blanket proposal', reference:'baseline → blanket proposal', general:15, protected:15 },
    scoped: { label:'Scoped proposal', reference:'baseline → scoped proposal', general:15, protected:12 }
  };
  let selected = 'blanket';
  let hasCommitment = false;
  const setCheck = (name, state, label, detail) => {
    root.querySelector(`[data-validation-check="${name}"]`).setAttribute('data-state', state);
    q(`${name}-state`).textContent = label;
    q(`${name}-detail`).textContent = detail;
  };
  const render = (announce = false) => {
    const version = versions[selected];
    variants.forEach(button => button.setAttribute('aria-pressed', String(button.getAttribute('data-validation-variant') === selected)));
    q('version').textContent = version.reference;
    q('context').setAttribute('aria-pressed', String(hasCommitment));
    q('context').textContent = hasCommitment ? 'Remove commitment context −' : 'Add commitment context +';
    q('source').classList.toggle('validation-source-missing', !hasCommitment);
    q('source-title').textContent = hasCommitment ? 'Reviewed commitment context' : 'Commitment context missing';
    q('source-body').textContent = hasCommitment ? 'In this fictional policy, Grocery and Travel deals retain a $12 floor. Their terms are protected.' : 'The applicable terms and protected deal groups have not been included.';
    q('context-note').textContent = hasCommitment ? 'The preserved-rule checks now have an explicit expected value. This context is preauthored, not retrieved.' : 'Adding context changes the acceptance checks. It does not authorize a release.';
    q('intent').textContent = selected === 'baseline' ? 'The baseline keeps the general floor at $12; the requested increase is not implemented.' : 'Raise the general floor from $12 to $15.';
    q('preserved').textContent = hasCommitment ? 'Keep Grocery and Travel commitments at a $12 floor.' : 'Unknown until the applicable commitment context is included.';
    setCheck('general', selected === 'baseline' ? 'neutral' : 'pass', selected === 'baseline' ? 'Baseline' : 'Illustrated pass', selected === 'baseline' ? 'Current $12 floor. The requested general increase is not present.' : 'Proposed $15 floor matches the requested general change.');
    ['grocery','travel'].forEach(name => {
      if (!hasCommitment) setCheck(name, 'unknown', 'Unresolved', `The proposal shows $${version.protected}, but the applicable commitment terms are missing.`);
      else if (version.protected !== 12) setCheck(name, 'fail', 'Conflict found', 'Expected $12 under the reviewed terms; the blanket proposal sets $15.');
      else setCheck(name, 'pass', 'Illustrated pass', 'Expected $12 under the reviewed terms; this version retains $12.');
    });
    let state, title, body, note;
    if (!hasCommitment) {
      state = 'unknown'; title = 'More knowledge is needed.';
      body = 'The pricing values are visible. Their effect on commitments cannot be accepted from the current context.';
      note = 'Add the commitment context to turn missing business knowledge into explicit acceptance checks.';
    } else if (selected === 'blanket') {
      state = 'fail'; title = 'The proposal conflicts with the commitments.';
      body = 'The illustrated protected-deal cases fail. Revise the proposal or obtain an explicit, valid change to the intended terms; do not silently override them.';
      note = 'New knowledge changes the plan: compare the scoped proposal to preserve the protected terms while changing the general floor.';
    } else if (selected === 'baseline') {
      state = 'neutral'; title = 'Existing terms hold. The new objective is still open.';
      body = 'The baseline preserves the illustrated commitments, but it does not make the requested general pricing change.';
      note = 'The baseline establishes what exists. Acceptance must cover both the intended change and the rules that should remain true.';
    } else {
      state = 'pass'; title = 'The illustrated cases pass. Review is still required.';
      body = 'The scoped proposal changes the general floor and preserves the two illustrated commitments. Other paths remain unexamined; this is not a production safety result.';
      note = 'The next real step would be supported analysis and tests on the authorized system, followed by owner review and operating measurement.';
    }
    q('result').setAttribute('data-state', state);
    q('result-title').textContent = title;
    q('result-body').textContent = body;
    q('story-note').textContent = note;
    if (announce) q('announcement').textContent = `${version.label}. ${hasCommitment ? 'Commitment context included.' : 'Commitment context missing.'} ${title} Owner decision required. Business outcome unmeasured.`;
  };
  variants.forEach((button, index) => {
    button.addEventListener('click', () => {
      selected = button.getAttribute('data-validation-variant');
      render(true);
    });
    button.addEventListener('keydown', event => {
      let target;
      if (event.key === 'ArrowRight') target = (index + 1) % variants.length;
      else if (event.key === 'ArrowLeft') target = (index + variants.length - 1) % variants.length;
      else if (event.key === 'Home') target = 0;
      else if (event.key === 'End') target = variants.length - 1;
      else return;
      event.preventDefault();
      variants[target].click();
      variants[target].focus();
    });
  });
  q('context').addEventListener('click', () => { hasCommitment = !hasCommitment; render(true); });
  render();
})();
