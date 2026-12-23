/* An interactive, fictional policy example. No connection to an ad server. */
(() => {
  'use strict';
  const baseline = Object.freeze({ open: 12, grocery: 12, travel: 12 });
  const binding = Object.freeze({ version: 'floor-policy.v2', reviewed: true, ceiling: 15, protected: ['grocery', 'travel'] });
  function validate(proposal, knowledge = binding) {
    const checks = [
      { name: 'Current reviewed knowledge', pass: !!knowledge && knowledge.reviewed === true && knowledge.version === 'floor-policy.v2' },
      { name: 'Within the approved experiment', pass: Number.isFinite(proposal?.floor) && proposal.floor >= 12 && proposal.floor <= (knowledge?.ceiling ?? 0) },
      { name: 'Grocery retains its $12 floor', pass: proposal?.keepExceptions === true || proposal?.floor === 12 },
      { name: 'Travel retains its $12 floor', pass: proposal?.keepExceptions === true || proposal?.floor === 12 }
    ];
    return { allowed: checks.every(check => check.pass), checks };
  }
  function simulate(proposal, knowledge = binding, currentFloors = baseline) {
    const verdict = validate(proposal, knowledge);
    return { ...verdict, floors: verdict.allowed ? { open: proposal.floor, grocery: proposal.keepExceptions ? 12 : proposal.floor, travel: proposal.keepExceptions ? 12 : proposal.floor } : { ...currentFloors } };
  }
  // The visual is derived from the same scene and comparison state as the text.
  // Later chapters explicitly illustrate the corrected scoped continuation;
  // they never treat a blocked comparison as an approved release.
  function traceState(scene, proposal, repaired) {
    const index = Math.max(0, Math.min(6, Number.isInteger(scene) ? scene : 0));
    const continuation = index >= 4;
    const checked = index === 3 && repaired;
    const comparison = simulate({floor:15, keepExceptions:proposal === 'scoped'});
    return {
      phase: ['question','review','bound', repaired ? (comparison.allowed ? 'checked' : 'blocked') : 'broken','pilot','return','held'][index],
      rule: index === 0 ? 'Source to investigate' : index === 1 ? 'Reviewed in this illustration' : 'Reviewed rule · bound to work',
      reviewed: index >= 1,
      branches: index >= 2,
      repaired: index >= 4 || !!repaired,
      comparisonAllowed: comparison.allowed,
      comparisonPublished: false,
      continuation,
      checked,
      floors: continuation ? {open:15,grocery:12,travel:12} : checked ? comparison.floors : {...baseline}
    };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { validate, simulate, baseline, binding, traceState };
  if (typeof document === 'undefined') return;
  const mount = document.getElementById('outcome-example-player');
  if (!mount) return;
  const scenes = [
  {
    "short": "Idea",
    "title": "Could our video ads earn more?",
    "copy": "Builder records the question and asks how much improvement would count as success. Review current returns, buyer agreements and operating effort, then agree the targets and the evidence needed to accept the result.",
    "type": "objective",
    "loop": "outer",
    "label": "ONE IDEA · DEFINE THE GOAL",
    "headline": "Improve returns.\nProtect agreements.",
    "detail": "A floor is a minimum price. Private deals are agreements with particular buyers.",
    "note": "Agree baseline, targets and acceptance before the experiment. Unknowns stay visible.",
    "roles": [
      "helps define the goal",
      "collects the sources",
      "inspects the systems"
    ]
  },
  {
    "short": "Curate",
    "title": "Check the sources. Record the pricing rules.",
    "copy": "Auction data, price exports, agreements and an operator’s explanation establish the baseline and protected $12 commitments. Data gaps become investigation tasks; evidence and expert review determine what knowledge can guide pricing analysis.",
    "type": "curate",
    "loop": "outer",
    "label": "OUTER LOOP · UNDERSTAND",
    "headline": "Which price?\nFor which agreement?",
    "detail": "Video inventory → selling path → buyer agreement → applicable floor rule.",
    "note": "Agreement terms + operator review → floor-policy.v2 → a traceable test.",
    "roles": [
      "asks focused questions",
      "reviews the exception",
      "traces the pricing path"
    ]
  },
  {
    "short": "Plan & bind",
    "title": "Plan the whole change, not just the number.",
    "copy": "Compare pricing approaches before choosing a pilot. The $15 candidate here is an illustrative hypothesis, not an optimum. The evolving plan may require data pipelines, analysis, code/config changes and an instrumented experiment; a recommendation model is an option if justified.",
    "type": "bind",
    "loop": "both",
    "label": "OUTER LOOP → INNER LOOP",
    "headline": "One plan.\nConnected changes.",
    "detail": "Keep the $12 commitments bound to every work item. Review the candidate price, scope and experiment boundary before execution.",
    "note": "Knowledge acceptance defines the rule. The owner separately authorizes the work.",
    "roles": [
      "plans connected work",
      "binds the rule and scope",
      "prepares changes and tests"
    ]
  },
  {
    "short": "Build & test",
    "title": "A test changes what must be built.",
    "copy": "Factory repeats scoped build-and-check cycles for the required data, code and operating tools. Here, an outdated mapping misses the Travel exception. The failure returns to Layer and Builder: review the knowledge, revise the plan, repair and retest.",
    "type": "validate",
    "loop": "both",
    "label": "INNER LOOP → EVIDENCE → REPLAN",
    "headline": "Repair the mapping.\nRetest the exception.",
    "detail": "Inspect the missing mapping, see the illustrated repair, then compare proposals against the reviewed policy.",
    "note": "Local rule checks run here; the data/code repair is illustrated.",
    "roles": [
      "replans from the failure",
      "reviews the mapping",
      "repairs and retests"
    ]
  },
  {
    "short": "Roll out",
    "title": "Release in stages. Keep checking.",
    "copy": "After the scoped changes pass their checks, the owner reviews the experiment and handoff. Build missing cohort assignment, analytics, alerts or infrastructure before the pilot. Use approved exposure limits, staged rollout and rollback; the blanket increase stays blocked.",
    "type": "experiment",
    "loop": "both",
    "label": "BOTH LOOPS · CONTROLLED DELIVERY",
    "headline": "Test the benefit.\nLimit the exposure.",
    "detail": "Review data, code/config, experiment assignment, telemetry and the runbook before approving release.",
    "note": "Approval applies to the agreed scope. New evidence can stop expansion.",
    "roles": [
      "guides owner review",
      "supplies approved limits",
      "deploys and monitors"
    ]
  },
  {
    "short": "Evaluate",
    "title": "Evaluate the result. Finish the work.",
    "copy": "A pilot reveals too much effort reviewing exceptions. Builder revises the plan, Layer curates the finding and Factory builds a review workflow through further test cycles. After approved rollout and observation, the owner decides whether to accept the result, continue or stop.",
    "type": "evaluate",
    "loop": "both",
    "label": "OUTER LOOP → THE NEXT BUILD",
    "headline": "Review the whole result.\nThen decide.",
    "detail": "Review returns, agreement delivery and operating effort—not only whether the change shipped.",
    "note": "The decision remains with the owner. A real deployment must supply measured evidence.",
    "roles": [
      "reopens the plan and review",
      "curates the pilot finding",
      "builds the review workflow"
    ]
  },
  {
    "short": "Learn",
    "title": "Reuse the knowledge. Review the next change.",
    "copy": "Sources, reviewed rules, changes, tests and decisions stay connected for the next cycle. A later $18 proposal still needs a new scope decision—even if it keeps the agreements at $12.",
    "type": "learn",
    "loop": "both",
    "label": "REVIEWED LEARNING · THE NEXT CYCLE",
    "headline": "The next change\nstarts better informed.",
    "detail": "Builder updates the plan. Layer supplies reviewed business knowledge. Factory builds and tests the changes.",
    "note": "This fictional illustration is not a measured customer result.",
    "roles": [
      "defines the next scope",
      "retains reviewed learning",
      "checks the next proposal"
    ]
  }
];
  const $ = selector => mount.querySelector(selector);
  mount.innerHTML = `
    <div class="ex-heading"><span class="ex-kicker">SEVEN-STEP PUBLISHER EXAMPLE</span><span class="ex-fiction">Fictional data · no live connections</span></div>
    <div class="ex-steps" role="group" aria-label="Explore the outcome example">${scenes.map((s,i)=>`<button type="button" data-ex-step="${i}" aria-pressed="${i===0}"><span>0${i+1}</span>${s.short}</button>`).join('')}</div>
    <div class="ex-loop-key" aria-label="Two loops throughout the pricing journey"><span data-ex-loop="outer"><i></i><b>Outer loop</b> Understand · plan · evaluate</span><span data-ex-loop="inner"><i></i><b>Inner loop</b> Build · test · return evidence</span></div>
    <div class="ex-stage">
      <div class="ex-narrative"><span class="ex-count" data-ex-count></span><h3 data-ex-title></h3><p data-ex-copy></p><div class="ex-navigation"><button type="button" data-ex-back aria-label="Previous example step">←</button><button type="button" data-ex-next>Next step <span aria-hidden="true">→</span></button></div></div>
      <div class="ex-artifact">
        <div class="ex-paper"><span class="ex-kicker" data-ex-label></span><h4 data-ex-headline></h4><p class="ex-detail" data-ex-detail></p>
          <div class="ex-trace" data-ex-trace role="group" aria-label="The agreement stays connected to the change and its evidence">
            <div class="ex-trace-sources"><span>Price settings</span><span>Agreement</span><span>Expert context</span></div>
            <svg class="ex-trace-links" viewBox="0 0 480 292" preserveAspectRatio="none" aria-hidden="true"><path class="ex-trace-gather" d="M60 24C60 67 240 38 240 90M240 24V90M420 24C420 67 240 38 240 90"/><path class="ex-trace-open" d="M240 121C240 151 118 131 118 173V215"/><path class="ex-trace-protected" d="M240 121C240 151 362 131 362 173V215"/><path class="ex-trace-return" d="M325 255C455 295 482 67 293 94"/><path class="ex-trace-rejoin" d="M118 215Q118 250 240 250M362 215Q362 250 240 250"/></svg>
            <div class="ex-trace-rule"><span class="ex-rule-symbol" data-ex-rule-symbol aria-hidden="true">?</span><div><b>Travel agreement</b><strong>Protect the $12 floor</strong><span data-ex-rule-state></span></div></div>
            <div class="ex-trace-branches" data-ex-branches aria-hidden="true"><div class="ex-trace-lane ex-trace-eligible"><span>Open sales</span><b data-ex-open-price>$15</b><small>Scoped change</small></div><div class="ex-trace-lane ex-trace-exception"><span>Protected deals</span><b>$12</b><small>Rule stays attached</small><i class="ex-mapping-break" aria-hidden="true">×</i></div></div>
            <div class="ex-trace-gate"><span class="ex-gate-symbol" aria-hidden="true" data-ex-gate-symbol>?</span><span data-ex-gate></span></div>
            <div class="ex-trace-return-label" data-ex-return-label hidden></div>
          </div>
          <p class="ex-trace-caption" data-ex-trace-caption></p>
          <div class="ex-before-repair" data-ex-before-repair hidden><span class="ex-kicker">BEFORE REPAIR · ILLUSTRATED</span><p>Travel mapped as an open sale <strong>Fail</strong></p></div>
          <button type="button" class="ex-repair-control" data-ex-repair hidden>Illustrate the repair &amp; recheck <span aria-hidden="true">↗</span></button>
          <p class="ex-check-label" id="ex-after-repair-label" data-ex-check-label hidden>AFTER THE REPAIR · LOCAL POLICY CHECKS</p>
          <div class="ex-proposals" data-ex-proposals role="group" aria-labelledby="ex-after-repair-label" hidden><button type="button" data-ex-proposal="blanket" aria-pressed="true">Raise every floor</button><button type="button" data-ex-proposal="scoped" aria-pressed="false">Keep deal exceptions</button></div>
          <div class="ex-result" data-ex-result hidden><strong data-ex-verdict></strong><ul data-ex-checks></ul><div class="ex-floor-row" data-ex-floors></div></div>
          <p class="ex-continuation" data-ex-continuation hidden><strong>Continuing with:</strong> Keep deal exceptions<br>$15 open sales · $12 protected agreements.</p>
          <div class="ex-release" data-ex-release hidden><span>01 <b>Owner sign-off</b></span><span>02 <b>Bounded experiment</b></span><span>03 <b>Staged rollout</b></span><span>04 <b>Monitor / roll back</b></span></div>
          <div class="ex-evidence" data-ex-evidence hidden><p><span>Business-rule checks</span><strong>Demonstrated here</strong></p><p><span>Returns & agreement delivery</span><strong>Illustrated evaluation</strong></p><p><span>Outcome acceptance</span><strong>Owner decision required</strong></p></div>
          <div class="ex-note" data-ex-note></div>
        </div>
      </div>
    </div>
    <p class="ex-suite" aria-label="How the three products contribute at this step"><span><b>Builder</b> <span data-ex-role="builder"></span></span><span><b>Layer</b> <span data-ex-role="layer"></span></span><span><b>Factory</b> <span data-ex-role="factory"></span></span></p>
    <div class="ex-bottom"><p>The outer loop reviews progress. Inner loops build and test changes. Review the results before updating the knowledge and plan.</p><a href="story/index.html#pricing-workflow">Explore the connected workflow →</a></div>
    <p class="ex-announcement" role="status" aria-live="polite" aria-atomic="true" data-ex-status></p>`;
  let scene = 0, proposal = 'blanket', mappingRepaired = false;
  const buttons = Array.from(mount.querySelectorAll('[data-ex-step]'));
  function render(announce = false) {
    const s = scenes[scene];
    const trace = traceState(scene, proposal, mappingRepaired);
    mount.dataset.exTrace = trace.phase;
    mount.dataset.exComparedProposal = proposal;
    mount.dataset.exScene = s.type;
    ['builder','layer','factory'].forEach((role,i) => $('[data-ex-role="'+role+'"]').textContent = s.roles[i]);
    mount.querySelectorAll('[data-ex-loop]').forEach(label => label.classList.toggle('is-active', s.loop === 'both' || label.dataset.exLoop === s.loop));
    $('[data-ex-count]').textContent = `0${scene+1} / 07`;
    $('[data-ex-title]').textContent = s.title;
    $('[data-ex-copy]').textContent = s.copy;
    $('[data-ex-label]').textContent = s.label;
    $('[data-ex-headline]').textContent = s.headline;
    $('[data-ex-detail]').textContent = s.detail;
    $('[data-ex-note]').textContent = s.note;
    $('[data-ex-rule-state]').textContent = trace.rule;
    $('[data-ex-rule-symbol]').textContent = trace.reviewed ? '✓' : '?';
    $('[data-ex-open-price]').textContent = scene < 3 ? '$15 plan' : trace.phase === 'broken' ? '$15 plan' : `$${trace.floors.open}`;
    const gates = {
      question: ['?', 'Investigate before deciding', 'Three sources remain separate. The agreement is a claim to investigate.'],
      review: ['✓', 'Human review is illustrated', 'Sources and expert context support a reviewed, source-linked rule.'],
      bound: ['↗', 'Two paths. One protected agreement.', 'The reviewed rule splits the plan: open sales can change; protected deals keep $12.'],
      broken: ['×', 'Missing Travel mapping · test fails', 'The protected path breaks. Repair the dependency before comparing proposals.'],
      checked: ['✓', 'Checks pass · owner review next', 'The repaired mapping preserves the exception. Passing checks does not approve rollout.'],
      blocked: ['×', 'Blanket change blocked · floors unchanged', 'The mapping is repaired, but this proposal would still break the reviewed agreement.'],
      pilot: ['◌', 'Owner decision → bounded pilot', 'Illustrated continuation: the corrected scoped proposal, with a separate owner decision.'],
      return: ['↶', 'Operating effort → another work cycle', 'Pilot evidence returns to the plan. Build a review workflow; then review outcome acceptance.'],
      held: ['Ⅱ', '$18 held · new scope decision needed', 'The retained rule protects the next cycle. Learning does not expand the approved scope.']
    };
    const gate = gates[trace.phase];
    $('[data-ex-gate-symbol]').textContent = gate[0];
    $('[data-ex-gate]').textContent = gate[1];
    $('[data-ex-trace-caption]').textContent = gate[2];
    const returnLabels = {
      broken: 'Repair the mapping ↶',
      checked: 'Repaired · failure retained',
      blocked: 'Repaired · failure retained',
      return: 'Evidence changes the plan ↶',
      held: 'Review the next scope ↶'
    };
    const returnLabel = $('[data-ex-return-label]');
    returnLabel.textContent = returnLabels[trace.phase] || '';
    returnLabel.hidden = !returnLabels[trace.phase];
    // Keep the accessibility tree in the same state as the visual branches.
    // CSS visibility also excludes them while preserving finite transitions.
    $('[data-ex-branches]').setAttribute('aria-hidden', String(!trace.branches));
    $('[data-ex-repair]').hidden = s.type !== 'validate';
    $('[data-ex-repair]').innerHTML = mappingRepaired ? 'Replay the mapping failure <span aria-hidden="true">↶</span>' : 'Illustrate the repair &amp; recheck <span aria-hidden="true">↗</span>';
    $('[data-ex-before-repair]').dataset.repaired = String(mappingRepaired);
    $('[data-ex-before-repair]').hidden = s.type !== 'validate';
    $('[data-ex-check-label]').hidden = s.type !== 'validate' || !mappingRepaired;
    $('[data-ex-proposals]').hidden = s.type !== 'validate' || !mappingRepaired;
    $('[data-ex-continuation]').hidden = s.type !== 'experiment';
    $('[data-ex-release]').hidden = s.type !== 'experiment';
    $('[data-ex-evidence]').hidden = s.type !== 'evaluate';
    $('[data-ex-result]').hidden = !['validate','learn'].includes(s.type) || (s.type === 'validate' && !mappingRepaired);
    $('[data-ex-back]').disabled = scene === 0;
    $('[data-ex-next]').disabled = scene === scenes.length-1;
    buttons.forEach((b,i) => b.setAttribute('aria-pressed', String(i===scene)));
    mount.querySelectorAll('[data-ex-proposal]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.exProposal===proposal)));
    let verdictText = '';
    if ((s.type === 'validate' && mappingRepaired) || s.type === 'learn') {
      const currentFloors = s.type === 'learn' ? {open:15,grocery:12,travel:12} : baseline;
      const result = simulate({ floor: s.type === 'learn' ? 18 : 15, keepExceptions: s.type === 'learn' || proposal === 'scoped' }, binding, currentFloors);
      verdictText = result.allowed ? 'Pass · eligible for experiment review' : s.type === 'learn' ? 'Hold · $18 needs a new scope decision' : 'Blocked · protected deal floors would change';
      $('[data-ex-verdict]').textContent = verdictText;
      $('[data-ex-result]').dataset.allowed = String(result.allowed);
      $('[data-ex-checks]').innerHTML = result.checks.map(c=>`<li><span aria-hidden="true">${c.pass?'✓':'×'}</span>${c.name}<b>${c.pass?'Pass':'Fail'}</b></li>`).join('');
      $('[data-ex-floors]').innerHTML = `<span>Simulated state</span>${Object.entries(result.floors).map(([key,value])=>`<span>${key.charAt(0).toUpperCase()+key.slice(1)} <b>$${value}</b></span>`).join('')}`;
    }
    if (announce) $('[data-ex-status]').textContent = `${s.title} ${verdictText || `${gate[1]}. ${gate[2]}`}`;
  }
  mount.addEventListener('click', event => {
    const step = event.target.closest('[data-ex-step]');
    const choice = event.target.closest('[data-ex-proposal]');
    if (step) scene = Number(step.dataset.exStep);
    else if (choice) proposal = choice.dataset.exProposal;
    else if (event.target.closest('[data-ex-repair]')) mappingRepaired = !mappingRepaired;
    else if (event.target.closest('[data-ex-next]')) scene = Math.min(scenes.length-1, scene+1);
    else if (event.target.closest('[data-ex-back]')) scene = Math.max(0,scene-1);
    else return;
    render(true);
  });
  render();
})();
