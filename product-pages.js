/* Editorial illustrations and a scripted, local-only walkthrough. */
(() => {
  'use strict';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('.product-art').forEach(art => {
    const control = art.querySelector('.product-motion-control');
    if (!control) return;
    let paused = reduced.matches;
    const sync = () => {
      art.classList.toggle('product-paused', paused || reduced.matches);
      control.setAttribute('aria-pressed', String(paused || reduced.matches));
      control.textContent = reduced.matches ? 'Motion reduced by your settings' : paused ? 'Play illustration' : 'Pause illustration';
      control.disabled = reduced.matches;
    };
    control.addEventListener('click', () => { paused = !paused; sync(); });
    reduced.addEventListener('change', sync);
    sync();
  });

  const root = document.querySelector('[data-product-replay]');
  if (!root) return;
  const steps = [
    { role:'Business owner + Builder', title:'Agree what success means.', body:'The team wants a more useful pricing workflow while preserving active deal commitments. The first decision is the objective and its boundaries.', evidence:'Current workflow, a representative deal set and the owner’s stated constraints.', plan:'Investigate where shared pricing rules intersect with protected delivery.', decision:'Approve a bounded investigation. No production change is authorized.' },
    { role:'Research + knowledge work', title:'Find the rule behind the request.', body:'Investigation connects the pricing configuration to active commitments. A shared change would also affect two protected deal groups.', evidence:'The relevant configuration, deal records and policy references—not just the current floor.', plan:'Explain the affected paths and identify the owner of the exception policy.', decision:'Bring the conflict into the design. Do not treat a plausible answer as authority to change it.' },
    { role:'Domain owner + design review', title:'New knowledge changes the plan.', body:'The team replaces a blanket change with a scoped rule. The domain owner reviews which exceptions are intended and which conditions should stop the work.', evidence:'A traced conflict between the proposed shared rule and protected commitments.', plan:'Build a scoped change, add exception cases and preserve a path to recover.', decision:'Human checkpoint: the owner must accept the revised scope before work proceeds.', checkpoint:true },
    { role:'Implementation + specialist work', title:'Build against the revised design.', body:'Implementation and test preparation can proceed in parallel within the accepted scope. Each contribution returns to the same objective record.', evidence:'A proposed change, its starting revision, task boundaries and initial test output.', plan:'Integrate the contributions and check the changed and protected paths together.', decision:'Implementation is ready for evaluation. It is not yet an accepted release.' },
    { role:'Evaluation + independent review', title:'A failed check sends work back.', body:'An exception case reveals that the first implementation is too broad. The team corrects it and reruns the affected checks before requesting release review.', evidence:'The failed case, the corrected change and the new test results.', plan:'Retain the counterexample and present the resolved findings to the release owner.', decision:'A passing check supports review; it does not establish the business outcome.' },
    { role:'Release owner', title:'Inspect the evidence. Decide the release.', body:'The owner reviews the intended change, protected cases and operating plan. Monitoring and recovery responsibilities are part of this decision.', evidence:'The reviewed change, resolved findings, test evidence and operating responsibilities.', plan:'If approved, release within the agreed scope and observe the real result.', decision:'Human checkpoint: a named owner decides whether the evidence is sufficient to release.', checkpoint:true },
    { role:'Business owner + knowledge review', title:'Measure the result. Review the lesson.', body:'The illustrated cycle ends with an outcome review. In real work, the team would continue, revise or stop according to the observed business result.', evidence:'Operating observations and the agreed outcome measures, linked to the released version.', plan:'Review whether the exception lesson applies to later work and with what limits.', decision:'Outcome acceptance remains a separate decision. Only reviewed, accepted lessons are added to shared knowledge.', complete:true }
  ];
  const q = name => root.querySelector(`[data-replay-${name}]`);
  const buttons = [...root.querySelectorAll('[data-replay-step]')];
  let index = 0, timer = null, running = false;
  const stop = () => { clearTimeout(timer); timer = null; running = false; };
  const render = (announce = false, message = '') => {
    const s = steps[index];
    ['role','title','body','evidence','plan','decision'].forEach(key => { q(key).textContent = s[key]; });
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    q('prev').disabled = index === 0;
    q('next').disabled = index === steps.length - 1;
    q('count').textContent = `${String(index + 1).padStart(2,'0')} / ${String(steps.length).padStart(2,'0')}`;
    q('play').textContent = running ? 'Pause walkthrough' : s.complete ? 'Replay walkthrough' : reduced.matches ? 'Advance walkthrough' : s.checkpoint ? 'Continue illustration' : 'Play walkthrough';
    q('message').textContent = message || (s.complete ? 'End of the fictional walkthrough. No real outcome has been accepted.' : s.checkpoint ? 'Paused for an illustrated human decision. Continuing here only advances the story.' : reduced.matches ? 'Reduced motion is enabled. Advance each step at your own pace.' : 'Explore at your own pace. Playback pauses at human decisions.');
    if (announce) q('status').textContent = `Step ${index + 1} of ${steps.length}: ${s.title}`;
  };
  const schedule = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (!running) return;
      index = Math.min(index + 1, steps.length - 1);
      if (steps[index].checkpoint || steps[index].complete) stop();
      render(true);
      if (running) schedule();
    }, 6500);
  };
  const select = next => { stop(); index = Math.max(0, Math.min(next, steps.length - 1)); render(true); };
  buttons.forEach((button, i) => {
    button.addEventListener('click', () => select(i));
    button.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (i + 1) % buttons.length;
      else if (event.key === 'ArrowLeft') next = (i + buttons.length - 1) % buttons.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = buttons.length - 1;
      else return;
      event.preventDefault(); select(next); buttons[next].focus();
    });
  });
  q('prev').addEventListener('click', () => select(index - 1));
  q('next').addEventListener('click', () => select(index + 1));
  q('play').addEventListener('click', () => {
    if (running) { stop(); render(false, 'Playback paused. Continue when you are ready.'); return; }
    if (steps[index].complete) index = 0;
    else if (reduced.matches) { select(index + 1); return; }
    if (reduced.matches) { render(true); return; }
    running = true; render(); schedule();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && running) { stop(); render(false, 'Playback paused while this page was away.'); }
  });
  reduced.addEventListener('change', () => { if (reduced.matches) stop(); render(); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting && running) { stop(); render(false, 'Playback paused while the walkthrough was out of view.'); }
    }, {threshold:0}).observe(root);
  }
  render();
})();
