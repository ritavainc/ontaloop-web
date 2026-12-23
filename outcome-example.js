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
  if (typeof module !== 'undefined' && module.exports) module.exports = { validate, simulate, baseline, binding };
  if (typeof document === 'undefined') return;
  const mount = document.getElementById('outcome-example-player');
  if (!mount) return;
  const scenes = [
  {
    "short": "Idea",
    "title": "Could our video ads earn more?",
    "copy": "Start with the question. Builder records the idea and asks what better means. Existing agreements, the baseline and operating effort shape the outcome and the evidence needed to accept it.",
    "type": "objective",
    "loop": "outer",
    "label": "ONE IDEA · A GOAL TO SHAPE",
    "headline": "Improve the return.\nKeep the promise.",
    "detail": "A floor is a minimum price. Private deals are agreements with particular buyers.",
    "note": "Agree baseline, targets and acceptance before the experiment. Unknowns stay visible.",
    "roles": [
      "helps shape the goal",
      "collects the sources",
      "inspects the systems"
    ]
  },
  {
    "short": "Curate",
    "title": "Turn scattered facts into working knowledge.",
    "copy": "Price exports, deal records and an operator’s explanation reveal why Grocery and Travel need a $12 floor. Ontaloop connects the meanings, checks the evidence and puts the exception up for review.",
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
    "copy": "Set open sales to $15 and keep protected agreements at $12. The plan connects pricing configuration, deal-mapping data and exception-routing code, with tests and a release runbook.",
    "type": "bind",
    "loop": "both",
    "label": "OUTER LOOP → INNER LOOP",
    "headline": "One plan.\nConnected changes.",
    "detail": "Bind the reviewed rule and the $15 experiment boundary to each affected work item.",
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
    "copy": "An outdated deal mapping would miss the Travel exception. That finding returns to curation and planning: review the mapping, repair the data and code path, then test the change again.",
    "type": "validate",
    "loop": "both",
    "label": "INNER LOOP → EVIDENCE → REPLAN",
    "headline": "Repair the dependency.\nRecheck the promise.",
    "detail": "After the illustrated repair, compare these two proposals against the reviewed policy.",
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
    "copy": "The story continues with the corrected scoped proposal after its checks pass. The blanket increase stays blocked. An owner reviews the experiment and operating handoff before staged deployment, monitoring and rollback.",
    "type": "experiment",
    "loop": "both",
    "label": "BOTH LOOPS · CONTROLLED DELIVERY",
    "headline": "Test the benefit.\nLimit the exposure.",
    "detail": "Configuration + data/code changes + runbook travel through the same release decision.",
    "note": "Approval applies to the agreed scope. New evidence can stop expansion.",
    "roles": [
      "guides owner review",
      "carries approved limits",
      "deploys and monitors"
    ]
  },
  {
    "short": "Evaluate",
    "title": "Evaluate the result. Finish the work.",
    "copy": "A pilot reveals too much effort reviewing exceptions. The outer loop replans; after further owner review, the inner loop builds a review workflow. After staged rollout and observation, the fictional owner accepts the result against the original criteria.",
    "type": "evaluate",
    "loop": "both",
    "label": "OUTER LOOP → THE NEXT BUILD",
    "headline": "Prove the whole result.\nThen accept it.",
    "detail": "Review returns, agreement delivery and operating effort—not only whether the change shipped.",
    "note": "Acceptance is illustrated here. A real deployment must supply measured evidence.",
    "roles": [
      "reopens the plan and review",
      "curates the pilot finding",
      "builds the review workflow"
    ]
  },
  {
    "short": "Learn",
    "title": "Keep the knowledge. Respect the next boundary.",
    "copy": "Sources, reviewed rules, changes, tests and decisions stay connected for the next cycle. A later $18 proposal still needs a new scope decision—even if it keeps the agreements at $12.",
    "type": "learn",
    "loop": "both",
    "label": "REVIEWED LEARNING · THE NEXT CYCLE",
    "headline": "The next change\nstarts better informed.",
    "detail": "Builder revises the work. Layer carries the knowledge. Factory builds and checks what changes.",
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
        <svg class="ex-orbit" viewBox="0 0 600 430" aria-hidden="true"><defs><radialGradient id="ex-glow"><stop stop-color="#ff6b3d" stop-opacity=".14"/><stop offset="1" stop-color="#ff6b3d" stop-opacity="0"/></radialGradient></defs><ellipse cx="320" cy="207" rx="278" ry="202" fill="url(#ex-glow)"/><g fill="none" stroke="currentColor"><ellipse cx="320" cy="207" rx="262" ry="160" transform="rotate(-18 320 207)"/><ellipse cx="320" cy="207" rx="255" ry="180" transform="rotate(24 320 207)"/><path d="M42 235 C110 430 520 432 575 237"/><path class="ex-feedback-line" d="M560 282 C480 422 170 429 55 292" pathLength="100"/></g></svg>
        <div class="ex-paper"><span class="ex-kicker" data-ex-label></span><h4 data-ex-headline></h4><p class="ex-detail" data-ex-detail></p>
          <div class="ex-source-list" data-ex-sources><span>Price settings</span><span>Buyer agreements</span><span>Operator explanation</span></div>
          <div class="ex-change-list" data-ex-changes hidden><span>Pricing configuration</span><span>Deal mapping + routing code</span><span>Tests + release runbook</span></div>
          <div class="ex-before-repair" data-ex-before-repair hidden><span class="ex-kicker">BEFORE REPAIR · ILLUSTRATED</span><p>Travel mapped as an open sale <strong>Fail</strong></p></div>
          <p class="ex-check-label" id="ex-after-repair-label" data-ex-check-label hidden>AFTER THE REPAIR · LOCAL POLICY CHECKS</p>
          <div class="ex-proposals" data-ex-proposals role="group" aria-labelledby="ex-after-repair-label" hidden><button type="button" data-ex-proposal="blanket" aria-pressed="true">Raise every floor</button><button type="button" data-ex-proposal="scoped" aria-pressed="false">Keep deal exceptions</button></div>
          <div class="ex-result" data-ex-result hidden><strong data-ex-verdict></strong><ul data-ex-checks></ul><div class="ex-floor-row" data-ex-floors></div></div>
          <p class="ex-continuation" data-ex-continuation hidden><strong>Continuing with:</strong> Keep deal exceptions<br>$15 open sales · $12 protected agreements.</p>
          <div class="ex-release" data-ex-release hidden><span>01 <b>Owner sign-off</b></span><span>02 <b>Bounded experiment</b></span><span>03 <b>Staged rollout</b></span><span>04 <b>Monitor / roll back</b></span></div>
          <div class="ex-evidence" data-ex-evidence hidden><p><span>Business-rule checks</span><strong>Demonstrated here</strong></p><p><span>Returns & agreement delivery</span><strong>Illustrated evaluation</strong></p><p><span>Outcome acceptance</span><strong>Owner-reviewed in this story</strong></p></div>
          <div class="ex-note" data-ex-note></div>
        </div>
      </div>
    </div>
    <p class="ex-suite" aria-label="How the three products contribute at this step"><span><b>Builder</b> <span data-ex-role="builder"></span></span><span><b>Layer</b> <span data-ex-role="layer"></span></span><span><b>Factory</b> <span data-ex-role="factory"></span></span></p>
    <div class="ex-bottom"><p>An idea becomes a plan. Knowledge and both loops carry it through delivery and evaluation.</p><a href="#idea-shaping">See the idea become a plan ↓</a></div>
    <p class="ex-announcement" role="status" aria-live="polite" aria-atomic="true" data-ex-status></p>`;
  let scene = 0, proposal = 'blanket';
  const buttons = Array.from(mount.querySelectorAll('[data-ex-step]'));
  function render(announce = false) {
    const s = scenes[scene];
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
    $('[data-ex-sources]').hidden = !['objective','curate'].includes(s.type);
    $('[data-ex-changes]').hidden = s.type !== 'bind';
    $('[data-ex-before-repair]').hidden = s.type !== 'validate';
    $('[data-ex-check-label]').hidden = s.type !== 'validate';
    $('[data-ex-proposals]').hidden = s.type !== 'validate';
    $('[data-ex-continuation]').hidden = s.type !== 'experiment';
    $('[data-ex-release]').hidden = s.type !== 'experiment';
    $('[data-ex-evidence]').hidden = s.type !== 'evaluate';
    $('[data-ex-result]').hidden = !['validate','learn'].includes(s.type);
    $('[data-ex-back]').disabled = scene === 0;
    $('[data-ex-next]').disabled = scene === scenes.length-1;
    buttons.forEach((b,i) => b.setAttribute('aria-pressed', String(i===scene)));
    mount.querySelectorAll('[data-ex-proposal]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.exProposal===proposal)));
    let verdictText = '';
    if (s.type === 'validate' || s.type === 'learn') {
      const currentFloors = s.type === 'learn' ? {open:15,grocery:12,travel:12} : baseline;
      const result = simulate({ floor: s.type === 'learn' ? 18 : 15, keepExceptions: s.type === 'learn' || proposal === 'scoped' }, binding, currentFloors);
      verdictText = result.allowed ? 'Pass · eligible for experiment review' : s.type === 'learn' ? 'Hold · $18 needs a new scope decision' : 'Blocked · protected deal floors would change';
      $('[data-ex-verdict]').textContent = verdictText;
      $('[data-ex-result]').dataset.allowed = String(result.allowed);
      $('[data-ex-checks]').innerHTML = result.checks.map(c=>`<li><span aria-hidden="true">${c.pass?'✓':'×'}</span>${c.name}<b>${c.pass?'Pass':'Fail'}</b></li>`).join('');
      $('[data-ex-floors]').innerHTML = `<span>Simulated state</span>${Object.entries(result.floors).map(([key,value])=>`<span>${key.charAt(0).toUpperCase()+key.slice(1)} <b>$${value}</b></span>`).join('')}`;
    }
    if (announce) $('[data-ex-status]').textContent = `${s.title} ${verdictText || s.copy}`;
  }
  mount.addEventListener('click', event => {
    const step = event.target.closest('[data-ex-step]');
    const choice = event.target.closest('[data-ex-proposal]');
    if (step) scene = Number(step.dataset.exStep);
    else if (choice) proposal = choice.dataset.exProposal;
    else if (event.target.closest('[data-ex-next]')) scene = Math.min(scenes.length-1, scene+1);
    else if (event.target.closest('[data-ex-back]')) scene = Math.max(0,scene-1);
    else return;
    render(true);
  });
  render();
})();
