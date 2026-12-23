/* A fictional, explicitly played outcome story. No network or real approvals. */
(() => {
  'use strict';
  const mount = document.getElementById('journey-app');
  if (!mount) return;
  const objective = 'Improve video-ad returns without breaking buyer agreements';
  const stages = ['Draft Idea', 'Design Solution', 'Approval', 'Execute', 'Close and Learn'];
  const stageStarts = [0, 1, 2, 3, 13];
  const work = ['Knowledge', 'Plan', 'Build', 'Test', 'Learn'];
  const beats = [
  {
    "stage": 0,
    "round": 1,
    "work": 0,
    "title": "Start with a business goal and scattered facts.",
    "tag": "DATA · SYSTEMS · PEOPLE",
    "status": "Criteria proposed",
    "heading": "Improve the return. Keep the promise.",
    "body": "Price exports, buyer agreements and an operator’s account must become usable knowledge before the change can be planned.",
    "rows": [
      [
        "Meaning",
        "Connect video inventory, selling paths, agreements and floor rules."
      ],
      [
        "Goal",
        "Improve returns while protecting Grocery and Travel agreements."
      ],
      [
        "Acceptance",
        "Agree revenue, agreement-delivery and operating-effort checks."
      ]
    ],
    "note": "A floor is a minimum price. Sources and expert explanations need review.",
    "next": "Plan the first approach using the reviewed facts and rules.",
    "knowledge": 0
  },
  {
    "stage": 1,
    "round": 1,
    "work": 1,
    "title": "Plan a change across connected systems.",
    "tag": "FIRST APPROACH",
    "status": "Plan 01",
    "heading": "Change the price. Preserve the exception.",
    "body": "The first plan uses the existing deal mapping to apply $15 to open sales and $12 to the protected agreements.",
    "rows": [
      [
        "Knowledge",
        "Agreement terms and operator review support the scoped exception."
      ],
      [
        "Change set",
        "Pricing configuration, floor-resolution code and test cases."
      ],
      [
        "Boundary",
        "Test against floor-policy.v2; no rollout before owner review."
      ]
    ],
    "note": "The plan assumes the production deal mapping is complete. The test will challenge that assumption.",
    "next": "Review the permitted work before building.",
    "knowledge": 0
  },
  {
    "stage": 2,
    "round": 1,
    "work": 1,
    "title": "Review the first work boundary.",
    "tag": "ILLUSTRATED REVIEW GATE",
    "status": "Review required",
    "heading": "A bounded test. A clear owner.",
    "body": "An owner reviews the permitted sources, changes and evidence needed to proceed.",
    "rows": [
      [
        "In scope",
        "Inspect sample records, build the change and run fixtures."
      ],
      [
        "Held",
        "Production writes and rollout remain outside this decision."
      ],
      [
        "Authority",
        "Accepting a rule does not itself authorize a release."
      ]
    ],
    "note": "This control advances an illustration. It does not authorize real work.",
    "next": "Continue the illustrated review, then inspect the build and its evidence.",
    "knowledge": 0,
    "gate": true
  },
  {
    "stage": 3,
    "round": 1,
    "work": 2,
    "title": "Build the first pricing change.",
    "tag": "INNER LOOP · BUILD",
    "status": "First implementation",
    "heading": "Make the plan executable.",
    "body": "Factory connects the configuration to the pricing service and its existing agreement lookup.",
    "rows": [
      [
        "Configuration",
        "Open sales at $15; protected agreements at $12."
      ],
      [
        "Code",
        "Resolve the applicable floor from the matched agreement."
      ],
      [
        "Tests",
        "Exercise open, Grocery and Travel selling paths."
      ]
    ],
    "code": "agreement = deal_map.lookup(request.deal_id)\nfloor = policy.for_agreement(agreement)\ncheck_protected_paths(floor)",
    "note": "Illustrative implementation, not a deployed service.",
    "next": "Test whether every real agreement is recognized by this approach.",
    "knowledge": 0
  },
  {
    "stage": 3,
    "round": 1,
    "work": 3,
    "title": "A failed test exposes missing knowledge.",
    "tag": "INNER LOOP → OUTER LOOP",
    "status": "Approach fails",
    "heading": "Travel is missing from the mapping.",
    "body": "A newer Travel deal identifier is absent from the production mapping. The service would wrongly treat it as an open sale.",
    "rows": [
      [
        "Expected",
        "The Travel agreement retains its $12 floor."
      ],
      [
        "Observed",
        "The unmatched identifier would receive the $15 open floor."
      ],
      [
        "Decision",
        "Hold the change. Investigate the mapping before release."
      ]
    ],
    "note": "A correct written rule cannot compensate for the wrong entity mapping at execution.",
    "next": "Return the failure to source investigation and expert review.",
    "knowledge": 0,
    "feedback": "test",
    "tone": "warning"
  },
  {
    "stage": 1,
    "round": 2,
    "work": 0,
    "title": "Curate the relationship the test revealed.",
    "tag": "OUTER LOOP · INVESTIGATE + TEACH",
    "status": "Candidate mapping",
    "heading": "Find what the identifier really means.",
    "body": "Deal records, a price export and the operator’s explanation connect the newer identifier to the same protected Travel agreement.",
    "rows": [
      [
        "Semantic link",
        "Travel deal identifier → buyer agreement → protected floor."
      ],
      [
        "Procedure",
        "Refresh and check the mapping before evaluating a change."
      ],
      [
        "Provenance",
        "Keep the source records, expert explanation and failed test together."
      ]
    ],
    "note": "The corrected relationship remains a candidate until its evidence and scope are reviewed.",
    "next": "Revise the plan to repair the dependent data and code paths.",
    "knowledge": 1,
    "feedback": "test"
  },
  {
    "stage": 1,
    "round": 2,
    "work": 1,
    "title": "Revise the work. Keep the objective.",
    "tag": "OUTER LOOP · REPLAN",
    "status": "Plan 02",
    "heading": "A data fix and a service fix.",
    "body": "The price objective is unchanged. The evidence shows why a configuration edit alone is insufficient.",
    "rows": [
      [
        "Data",
        "Refresh the deal-mapping pipeline and check agreement coverage."
      ],
      [
        "Code",
        "Hold unmatched identifiers instead of silently using the open floor."
      ],
      [
        "Operations",
        "Add coverage monitoring and a release/rollback runbook."
      ]
    ],
    "note": "The failed fixture links the revised work to the original agreement and rule.",
    "next": "Review the new scope and the bounded experiment before rebuilding.",
    "knowledge": 1,
    "feedback": "test"
  },
  {
    "stage": 2,
    "round": 2,
    "work": 1,
    "title": "Review the knowledge and the changed scope.",
    "tag": "RENEWED ILLUSTRATED REVIEW",
    "status": "Review required",
    "heading": "Two decisions. Connected evidence.",
    "body": "A domain owner accepts the mapping evidence. The release owner separately reviews the proposed changes and experiment boundary.",
    "rows": [
      [
        "Knowledge",
        "Accept the scoped relationship as deal-map.v2."
      ],
      [
        "Work",
        "Permit the data/code repair, retest and bounded $15 pilot."
      ],
      [
        "Guardrails",
        "Stop for unmatched agreements or degraded delivery; wider rollout is held."
      ]
    ],
    "note": "Continuing records decisions only inside this fictional story.",
    "next": "Carry the reviewed rule, mapping and limits into the next build.",
    "knowledge": 1,
    "gate": true
  },
  {
    "stage": 3,
    "round": 2,
    "work": 2,
    "title": "Rebuild the connected change set.",
    "tag": "INNER LOOP · REBUILD",
    "status": "Round 02",
    "heading": "The next build uses what was learned.",
    "body": "Factory updates the data path and pricing code, with Layer’s reviewed bindings and Builder’s revised plan intact.",
    "rows": [
      [
        "Data",
        "Refresh the mapping and test agreement coverage."
      ],
      [
        "Service",
        "Apply the protected rule; hold unknown identifiers."
      ],
      [
        "Handoff",
        "Version the configuration, monitoring and operating runbook together."
      ]
    ],
    "code": "bind(floor_policy_v2, deal_map_v2)\nrequire_agreement_coverage()\nhold_unknown_deal_id()\ntest_protected_floors()",
    "note": "Later work. Same objective, source trail and approved scope.",
    "next": "Retest the complete change set before experimenting.",
    "knowledge": 2
  },
  {
    "stage": 3,
    "round": 2,
    "work": 3,
    "title": "Validate behavior before expanding exposure.",
    "tag": "INNER LOOP · VALIDATE",
    "status": "Fixture checks pass",
    "heading": "Better software. More to prove.",
    "body": "The revised sample tests recognize the protected agreements and hold unknown identifiers. Release still needs the agreed evidence and owner decision.",
    "rows": [
      [
        "Behavior",
        "Open sales use $15; protected agreements retain $12."
      ],
      [
        "Coverage",
        "Missing mappings hold the change for investigation."
      ],
      [
        "Release",
        "Review the versioned change set and rollback checks."
      ]
    ],
    "note": "These deeper fixtures are illustrated. The short example runs separate local policy checks.",
    "next": "Deploy the approved pilot and evaluate the operating result.",
    "knowledge": 2,
    "tone": "positive"
  },
  {
    "stage": 4,
    "round": 2,
    "work": 4,
    "title": "The pilot finds an operating gap.",
    "tag": "OUTER LOOP · EXPERIMENT + EVALUATE",
    "status": "Outcome incomplete",
    "heading": "Deployed does not mean done.",
    "body": "After the illustrated sign-off and bounded rollout, delivery is protected—but operators still rebuild the exception’s rationale across tools.",
    "rows": [
      [
        "Measure",
        "Compare returns and agreement delivery with the agreed baseline."
      ],
      [
        "Observe",
        "Review effort remains above the agreed acceptance boundary."
      ],
      [
        "Hold",
        "Keep exposure bounded while the operating gap is addressed."
      ]
    ],
    "note": "This scenario describes a pilot finding, not measured customer performance.",
    "next": "Return the finding to curation and plan the missing review workflow.",
    "knowledge": 2,
    "feedback": "outcome",
    "tone": "warning"
  },
  {
    "stage": 1,
    "round": 3,
    "work": 1,
    "title": "Update the plan using operating results.",
    "tag": "OUTER LOOP · LEARN + REPLAN",
    "status": "Plan 03",
    "heading": "Bring the evidence to the decision.",
    "body": "The next plan connects the pricing change, rule, sources and checks in a review item, within the agreed pilot scope.",
    "rows": [
      [
        "Knowledge",
        "Review the observed handoff gap and its cause."
      ],
      [
        "Workflow",
        "Show one evidence packet to the appropriate decision owner."
      ],
      [
        "Communication",
        "Update the operating runbook and prepare the rollout handoff."
      ]
    ],
    "note": "The workflow improvement is a candidate lesson until checked and reviewed.",
    "next": "Build, validate and try the improved handoff.",
    "knowledge": 3,
    "feedback": "outcome"
  },
  {
    "stage": 3,
    "round": 3,
    "work": 2,
    "title": "Build the missing operating workflow.",
    "tag": "INNER LOOP · BUILD + VALIDATE",
    "status": "Updated delivery",
    "heading": "Close the evidence handoff.",
    "body": "The same delivery cycle now includes a review workflow, its tests and updated operating documentation.",
    "rows": [
      [
        "Build",
        "Attach sources, accepted rule, code/config versions and checks."
      ],
      [
        "Route",
        "Present the packet to the responsible approval owner."
      ],
      [
        "Validate",
        "Check evidence links, routing and rollback instructions."
      ]
    ],
    "code": "review_item = { change, rule, sources, checks }\nroute_to_owner(review_item)\ncheck_links_and_release_runbook()",
    "note": "Illustrated validation passes. The agreed release review still applies.",
    "next": "Review the rollout and operating evidence against the original goal.",
    "knowledge": 3,
    "secondaryWork": 3
  },
  {
    "stage": 4,
    "round": 3,
    "work": 4,
    "title": "Review the full business outcome.",
    "tag": "OUTER LOOP · ACCEPTANCE GATE",
    "status": "Review required",
    "heading": "Evidence before acceptance.",
    "body": "After the illustrated staged rollout and observation, the owner reviews every original success criterion, not just whether the code shipped.",
    "rows": [
      [
        "Business result",
        "Compare returns with the agreed baseline and target."
      ],
      [
        "Guardrails",
        "Confirm protected agreement delivery and reliable operation."
      ],
      [
        "Human effort",
        "Confirm the evidence workflow meets the review-effort criterion."
      ]
    ],
    "note": "All evidence in this story is synthetic. No customer gains or benchmark numbers are claimed.",
    "next": "Continue the illustrated review to see the accepted scenario outcome.",
    "knowledge": 3,
    "gate": true
  },
  {
    "stage": 4,
    "round": 3,
    "work": 4,
    "title": "An accepted outcome. A better starting point.",
    "tag": "ILLUSTRATED OUTCOME",
    "status": "Accepted in this scenario",
    "heading": "The goal is met in this story.",
    "body": "The fictional owner accepts the result against the agreed revenue, agreement-delivery and operating-effort criteria. Reviewed learning stays connected to the work.",
    "rows": [
      [
        "Delivery",
        "Configuration, data, code, review workflow and runbook work together."
      ],
      [
        "Learning",
        "Retain the reviewed exception, mapping and handoff pattern."
      ],
      [
        "Next boundary",
        "A later $18 proposal requires a fresh scope decision."
      ]
    ],
    "note": "Illustrated acceptance only. A real engagement must produce and review its own measured evidence.",
    "next": "Replay the story or explore a milestone.",
    "knowledge": 4,
    "tone": "positive",
    "accepted": true
  }
];
  const knowledgeAt = level => {
    const chips = [{text:'Agreement + pricing records',status:'Source'}];
    if (level === 1) chips.push({text:'Travel relationship + source trail',status:'Candidate'});
    if (level >= 2) chips.push({text:'floor-policy.v2 + deal-map.v2',status:'Reviewed · scenario'}, {text:'Coverage + unknown-ID checks',status:'Reviewed · scenario'});
    if (level === 3) chips.push({text:'Review evidence queue',status:'Candidate'});
    if (level === 4) chips.push({text:'Evidence queue pattern',status:'Reviewed · scenario'});
    return chips;
  };
  const escape = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const icon = path => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
  const arrow = icon('<path d="M4 12h15m-5-5 5 5-5 5"/>');
  const backIcon = icon('<path d="M20 12H5m5-5-5 5 5 5"/>');
  const playIcon = '<path d="m8 5 11 7-11 7V5Z"/>';
  const pauseIcon = '<path d="M8 5v14M16 5v14"/>';
  mount.classList.add('journey-workbench','journey-player');
  mount.innerHTML = `
    <div class="journey-workbench-bar"><span class="journey-workspace-name"><span class="journey-workspace-glyph" aria-hidden="true"></span>THE OUTCOME STORY</span><span class="journey-demo-label">Illustrated workflow · synthetic data</span></div>
    <div class="journey-tab-scroll"><div class="journey-tabs" role="tablist" aria-label="Explore the outcome milestones">${stages.map((label,i)=>`<button class="journey-tab${i===0?' is-active':''}" type="button" role="tab" id="journey-tab-${i}" aria-controls="journey-story-panel" aria-selected="${i===0}" tabindex="${i===0?0:-1}" data-journey-stage="${i}"><span class="journey-tab-number">0${i+1}</span><span>${label}</span></button>`).join('')}</div></div>
    <div class="journey-objective"><div><span class="journey-micro-label">ONE OBJECTIVE. SUCCESSIVE ROUNDS OF WORK.</span><p data-journey-objective>${objective}</p></div><span class="journey-round" data-journey-round>ROUND 01</span></div>
    <div class="journey-playback"><div class="journey-playback-buttons"><button type="button" class="journey-player-back" data-journey-back aria-label="Previous story beat" aria-disabled="true">${backIcon}</button><button type="button" class="journey-player-play" data-journey-play>${icon(playIcon)}<span>Play story</span></button><button type="button" class="journey-player-next" data-journey-next aria-label="Next story beat">${arrow}</button></div><div class="journey-story-progress"><div class="journey-progress-track" role="progressbar" aria-label="Illustrated story position" aria-valuemin="1" aria-valuemax="15" aria-valuenow="1" data-journey-progress><span data-journey-progress-fill></span></div><span data-journey-position>01 / 15</span></div><button type="button" class="journey-player-replay" data-journey-replay aria-label="Reset the illustrated story to the beginning">${icon('<path d="M5 8h9a6 6 0 1 1-6 6M5 3v5h5"/>')}<span>Replay</span></button></div>
    <div class="journey-review-strip"><p data-journey-gate-status>Play the story, step through it or explore a milestone.</p><button type="button" class="journey-review-continue" data-journey-continue hidden>Continue illustrated review ${arrow}</button></div>
    <p class="journey-suite"><span><b>Builder</b> <span data-journey-builder>defines the objective</span></span><span><b>Layer</b> <span data-journey-layer>curates the context</span></span><span><b>Factory</b> <span data-journey-factory>turns the plan into work</span></span></p>
    <div class="journey-feedback"><div class="journey-feedback-heading"><span>OUTER LOOP GUIDES · INNER LOOP BUILDS + TESTS</span><span data-journey-feedback-label>Start with the goal and its context</span></div><div class="journey-work-graph" role="img" aria-label="Knowledge informs a plan, then build, test and learn. Test findings and outcome reviews can return the work to planning."><svg viewBox="0 0 1000 114" preserveAspectRatio="none" aria-hidden="true"><defs><marker id="journey-feedback-arrow" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M1 1 7 4 1 7" fill="none" stroke="currentColor" stroke-width="1.3"/></marker></defs><path class="journey-main-path" d="M100 20H900"/><path class="journey-return-path journey-return-test" d="M700 48V67H300V48" marker-end="url(#journey-feedback-arrow)"/><path class="journey-return-path journey-return-outcome" d="M900 48V99H300V48" marker-end="url(#journey-feedback-arrow)"/></svg>${work.map((name,i)=>`<div class="journey-work-node" style="left:${10+i*20}%" data-journey-work="${i}"><i></i><span>${name}</span></div>`).join('')}<i class="journey-work-marker" data-journey-work-marker></i><span class="journey-return-label journey-return-label-test">TEST → KNOWLEDGE + PLAN</span><span class="journey-return-label journey-return-label-outcome">OUTCOME → KNOWLEDGE + PLAN</span></div></div>
    <div class="journey-panels"><div id="journey-story-panel" class="journey-panel" role="tabpanel" aria-labelledby="journey-tab-0" tabindex="0"><div class="journey-artifact" data-journey-artifact></div><aside class="journey-story"><p class="journey-eyebrow" data-journey-scene-label></p><h3 data-journey-title></h3><p class="journey-story-copy" data-journey-story-copy></p><div class="journey-next-decision"><span class="journey-micro-label">What happens next</span><p data-journey-next-copy></p></div><span class="journey-scenario-acceptance" data-journey-acceptance hidden>Goal met in this scenario · not a customer result</span></aside></div></div>
    <div class="journey-knowledge"><div class="journey-knowledge-heading"><strong>Layer</strong><span>Reviewed knowledge for the next task</span></div><div class="journey-knowledge-chips" data-journey-knowledge></div></div>
    <p class="journey-sr-only" role="status" aria-live="polite" aria-atomic="true" data-journey-announcement></p>`;
  const $ = selector => mount.querySelector(selector);
  const tabs = Array.from(mount.querySelectorAll('[data-journey-stage]'));
  const graphNodes = Array.from(mount.querySelectorAll('[data-journey-work]'));
  const panel = $('#journey-story-panel');
  const artifact = $('[data-journey-artifact]');
  const knowledge = $('[data-journey-knowledge]');
  const playButton = $('[data-journey-play]');
  const backButton = $('[data-journey-back]');
  const nextButton = $('[data-journey-next]');
  const continueButton = $('[data-journey-continue]');
  const announcer = $('[data-journey-announcement]');
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = media.matches;
  let visible = false;
  let beat = 0;
  let playing = false;
  let timer = null;
  let destroyed = false;
  const interval = 5000;
  function atGate() { return Boolean(beats[beat].gate); }
  function clearTimer() { if (timer !== null) { clearTimeout(timer); timer = null; } }
  function canSchedule() { return !destroyed && playing && visible && !document.hidden && !atGate() && beat < beats.length-1; }
  function syncTimer() {
    clearTimer();
    if (canSchedule()) timer = setTimeout(() => {
      timer = null;
      if (!canSchedule()) return;
      setBeat(beat+1, true);
    }, interval);
  }
  function render(announce = false) {
    const scene = beats[beat];
    const roles = scene.feedback ? ['revises the plan','investigates the evidence','returns findings + rebuilds'] : scene.gate ? ['guides the decision','traces sources + scope','supplies the change evidence'] : scene.work === 2 || scene.work === 3 ? ['keeps the work on goal','binds reviewed rules','builds + validates changes'] : scene.accepted ? ['records acceptance','retains reviewed learning','hands over the running change'] : ['shapes the next work','curates context + evidence','tests what the plan needs'];
    ['builder','layer','factory'].forEach((role,i) => $('[data-journey-'+role+']').textContent = roles[i]);
    tabs.forEach((tab,i)=>{const selected=i===scene.stage;tab.classList.toggle('is-active',selected);tab.setAttribute('aria-selected',String(selected));tab.tabIndex=selected?0:-1;});
    panel.setAttribute('aria-labelledby',`journey-tab-${scene.stage}`);
    $('[data-journey-round]').textContent = `ROUND 0${scene.round}`;
    $('[data-journey-position]').textContent = `${String(beat+1).padStart(2,'0')} / 15`;
    $('[data-journey-progress]').setAttribute('aria-valuenow',String(beat+1));
    $('[data-journey-progress-fill]').style.width = `${(beat+1)/beats.length*100}%`;
    backButton.setAttribute('aria-disabled',String(beat===0));
    nextButton.setAttribute('aria-disabled',String(atGate()||beat===beats.length-1));
    playButton.setAttribute('aria-disabled',String(atGate()||beat===beats.length-1));
    playButton.setAttribute('aria-label',playing?'Pause illustrated story':'Play illustrated story');
    playButton.querySelector('svg').innerHTML = playing?pauseIcon:playIcon;
    playButton.querySelector('span').textContent = playing?'Pause story':'Play story';
    mount.classList.toggle('is-playing',playing);
    mount.classList.toggle('is-review-gate',atGate());
    mount.classList.toggle('is-scenario-accepted',Boolean(scene.accepted));
    mount.classList.toggle('journey-reduced-motion',reducedMotion);
    mount.setAttribute('data-feedback',scene.feedback||'');
    mount.setAttribute('data-round',String(scene.round));
    continueButton.hidden = !atGate();
    $('[data-journey-gate-status]').textContent = atGate()?'Illustrated review checkpoint. Playback is paused.':scene.accepted?'This fictional outcome is accepted. Replay to see how the approach evolved.':'Play the story, step through it or explore a milestone.';
    const feedback = scene.feedback==='test'?'Test evidence returns to knowledge and planning':scene.feedback==='outcome'?'Operating evidence returns to knowledge and planning':scene.accepted?'Reviewed learning is retained for the next objective':`Round ${scene.round} · ${work[scene.work]}`;
    $('[data-journey-feedback-label]').textContent = feedback;
    graphNodes.forEach((node,i)=>{node.classList.toggle('is-current',i===scene.work);node.classList.toggle('is-secondary',i===scene.secondaryWork);});
    $('[data-journey-work-marker]').style.left = `${10+scene.work*20}%`;
    artifact.setAttribute('data-tone',scene.tone||'neutral');
    artifact.innerHTML = `<div class="journey-artifact-head"><span>${escape(scene.tag)}</span><span class="journey-artifact-state">${escape(scene.status)}</span></div><div class="journey-artifact-body"><h3>${escape(scene.heading)}</h3>${scene.code?`<pre class="journey-code"><code>${escape(scene.code)}</code></pre>`:''}<div class="journey-evidence-rows">${scene.rows.map(([label,value])=>`<div class="journey-brief-row"><span>${escape(label)}</span><p>${escape(value)}</p></div>`).join('')}</div><p class="journey-artifact-note">${escape(scene.note)}</p></div>`;
    $('[data-journey-scene-label]').textContent = `ROUND ${scene.round} / ${stages[scene.stage].toUpperCase()}`;
    $('[data-journey-title]').textContent = scene.title;
    $('[data-journey-story-copy]').textContent = scene.body;
    $('[data-journey-next-copy]').textContent = scene.next;
    $('[data-journey-acceptance]').hidden = !scene.accepted;
    knowledge.innerHTML = knowledgeAt(scene.knowledge).map(chip=>`<div class="journey-knowledge-chip" data-journey-knowledge-chip data-status="${chip.status.startsWith('Reviewed')?'reviewed':chip.status.toLowerCase()}"><span>${escape(chip.text)}</span><small>${escape(chip.status)}</small></div>`).join('');
    if (announce || atGate() || scene.accepted) announcer.textContent = `${scene.title} ${atGate()?'Illustrated review required. Playback is paused.':scene.accepted?'Accepted only within this synthetic scenario.':''}`;
  }
  function setBeat(index, automatic = false) {
    if (!Number.isInteger(index)||index<0||index>=beats.length||destroyed) return;
    beat=index;
    if (!automatic||atGate()||beat===beats.length-1) playing=false;
    render(!automatic);
    syncTimer();
  }
  function play() {
    if (destroyed||atGate()||beat===beats.length-1) return;
    playing=true;render();syncTimer();
  }
  function pause() { playing=false;clearTimer();render(); }
  function next() { if (destroyed) return; playing=false;clearTimer();if(!atGate()&&beat<beats.length-1)setBeat(beat+1);else render(); }
  function back() { if (destroyed) return; playing=false;clearTimer();if(beat>0)setBeat(beat-1);else render(); }
  function replay() { if(destroyed)return;playing=false;setBeat(0); }
  function continueReview() { if(!destroyed&&atGate())setBeat(beat+1); }
  function goToStage(index) { if(Number.isInteger(index)&&index>=0&&index<stages.length)setBeat(stageStarts[index]); }
  playButton.addEventListener('click',()=>playing?pause():play());
  nextButton.addEventListener('click',next);
  backButton.addEventListener('click',back);
  $('[data-journey-replay]').addEventListener('click',replay);
  continueButton.addEventListener('click',()=>{continueReview();playButton.focus({preventScroll:true});});
  tabs.forEach((tab,index)=>{
    tab.addEventListener('click',()=>goToStage(index));
    tab.addEventListener('keydown',event=>{
      let target;
      if(event.key==='ArrowRight')target=(index+1)%stages.length;
      if(event.key==='ArrowLeft')target=(index+stages.length-1)%stages.length;
      if(event.key==='Home')target=0;
      if(event.key==='End')target=stages.length-1;
      if(target!==undefined){
        event.preventDefault();goToStage(target);tabs[target].focus({preventScroll:true});
        const scroller=mount.querySelector('.journey-tab-scroll');
        const left=tabs[target].offsetLeft;
        const right=left+tabs[target].offsetWidth;
        if(left<scroller.scrollLeft)scroller.scrollLeft=left;
        else if(right>scroller.scrollLeft+scroller.clientWidth)scroller.scrollLeft=right-scroller.clientWidth;
      }
    });
  });
  function visibilityChanged(){syncTimer();}
  document.addEventListener('visibilitychange',visibilityChanged);
  function preferenceChanged(event){reducedMotion=event.matches;if(reducedMotion)playing=false;render();syncTimer();}
  if(media.addEventListener)media.addEventListener('change',preferenceChanged);else media.addListener(preferenceChanged);
  let observer;
  if('IntersectionObserver'in window){observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;syncTimer();},{threshold:.08});observer.observe(mount);}else visible=true;
  render();
  window.ontaloopJourney=Object.freeze({goToStage,play,pause,next,back,replay,continueReview,getState:()=>Object.freeze({beat,stage:beats[beat].stage,round:beats[beat].round,playing,atReviewGate:atGate(),accepted:Boolean(beats[beat].accepted),reducedMotion,visible,knowledge:knowledgeAt(beats[beat].knowledge).map(chip=>({...chip}))}),destroy(){destroyed=true;playing=false;clearTimer();if(observer)observer.disconnect();document.removeEventListener('visibilitychange',visibilityChanged);if(media.removeEventListener)media.removeEventListener('change',preferenceChanged);else media.removeListener(preferenceChanged);}});
})();
