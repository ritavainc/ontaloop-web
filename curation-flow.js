/* Source-to-knowledge illustration. No source connections or execution occur here. */
(() => {
  'use strict';
  const mount = document.getElementById('curation-flow');
  if (!mount || mount.hasAttribute('data-cf-ready')) return;
  const phases = [
  {
    "title": "Start with the pricing facts the business has.",
    "text": "Bring price exports, buyer agreements, production behavior and the operator’s account into one investigation. Keep each source attached to the claim it supports.",
    "example": "Travel’s agreement says $12. Its production identifier is not yet connected to that commitment.",
    "label": "Gather pricing source evidence"
  },
  {
    "title": "Investigate the concepts and relationships.",
    "text": "Inspect records, schemas, pricing code and agreement terms. Connect the inventory, selling path, buyer agreement and rule that determines the applicable floor.",
    "example": "Travel agreement → protected commitment → $12 floor. The proposed relationship still needs evidence and review.",
    "label": "Connect pricing meanings and relationships"
  },
  {
    "title": "Ask why the exception exists.",
    "text": "Focused questions let the operator explain what the records leave out: intent, protected agreements, scope and who can review the rule. Check that explanation against the terms.",
    "example": "“Grocery and Travel need the $12 floor. The open-sales change does not apply to them.”",
    "label": "Teach the pricing exception"
  },
  {
    "title": "Review the rule with its evidence.",
    "text": "Reconcile the meanings, check source freshness and preserve uncertainty. Review the proposed exception with its source records, expert explanation and applicable scope.",
    "example": "Check the agreement terms and operator explanation. Accept the scoped rule only after the applicable review.",
    "label": "Review the pricing rule and provenance"
  },
  {
    "title": "Bind the knowledge. Learn from execution.",
    "text": "Bind the accepted version to the plan, implementation and tests. A missing mapping or an unexpected result returns as evidence for further investigation and curation.",
    "example": "floor-policy.v2 binds the Travel exception to the plan and tests. The implementation must still prove that its deal mapping honors it.",
    "label": "Bind reviewed knowledge and return evidence"
  }
];
  // The same relationship is carried into the outcome illustration below.
  const facts = [
    {state:'Unresolved mapping', version:'Source records', evidence:'Agreement terms + price export · identifiers differ', kind:'unresolved'},
    {state:'Candidate relationship', version:'Draft rule', evidence:'Terms support the commitment · production link remains unverified', kind:'candidate'},
    {state:'Expert explanation', version:'Draft rule', evidence:'Operator adds intent and exception scope · review still required', kind:'candidate'},
    {state:'Review the proposed rule', version:'Review pending', evidence:'Terms + operator account + applicable owner review', kind:'review'},
    {state:'Reviewed knowledge', version:'floor-policy.v2', evidence:'Accepted rule → plan + implementation requirements + tests', kind:'reviewed'}
  ];
  const trail = (d, extra = '') => `<path class="cf-trail ${extra}" d="${d}"/><path class="cf-signal ${extra}" pathLength="100" d="${d}"/>`;
  const node = (x, y, stage, label, sub = '') => `<g class="cf-node" data-cf-node="${stage}"><circle class="cf-halo" cx="${x}" cy="${y}" r="22"/><circle class="cf-dot" cx="${x}" cy="${y}" r="4"/><text x="${x}" y="${y + (stage === 1 ? 68 : 30)}" text-anchor="middle">${label}</text>${sub ? `<text class="cf-small" x="${x}" y="${y + (stage === 1 ? 87 : 49)}" text-anchor="middle">${sub}</text>` : ''}</g>`;
  const orbit = (x,y) => `<g class="cf-orbits" data-cf-node="1">${Array.from({length:7},(_,i)=>`<ellipse cx="${x}" cy="${y}" rx="${30+i*4}" ry="${23+i*2}" transform="rotate(${i*28} ${x} ${y})"/>`).join('')}</g>`;
  const graph = (x,y) => `<g class="cf-graph cf-fact-graph" data-cf-node="4" transform="translate(${x} ${y})"><path class="cf-fact-edge" d="M-65 -35 C-50 -35 -26 10 0 10 S50 -35 65 -35"/>${[[-65,-35,'Travel'],[0,10,'Protected'],[65,-35,'$12']].map(([dx,dy,label])=>`<circle cx="${dx}" cy="${dy}" r="4"/><text x="${dx}" y="${dy+24}" text-anchor="middle">${label}</text>`).join('')}</g>`;
  function wideArt() {
    return `<svg class="cf-art cf-wide" viewBox="0 0 820 360" aria-hidden="true">
      ${trail('M8 56 C98 56 104 144 231 150','cf-source-line cf-side-input')}
      ${trail('M8 151 C100 103 136 199 231 150','cf-source-line cf-source-middle cf-side-input')}
      ${trail('M8 246 C92 246 132 151 231 150','cf-source-line cf-source-last cf-side-input')}
      ${trail('M110 0 C90 70 194 70 231 150','cf-source-line cf-top-input')}
      ${trail('M410 0 C330 22 263 63 231 150','cf-source-line cf-source-middle cf-top-input')}
      ${trail('M710 0 C501 2 277 19 231 150','cf-source-line cf-source-last cf-top-input')}
      ${trail('M241 150 C299 112 326 58 407 85 C458 103 485 180 542 170 C606 159 624 83 697 100')}
      ${trail('M714 110 C789 153 786 224 718 256','cf-use-line')}
      ${trail('M712 256 C544 334 264 344 239 193','cf-return')}
      ${orbit(231,150)}
      ${node(231,150,1,'Investigate','Structure & connect')}
      ${node(407,85,2,'Resolve meaning','Concepts · context · scope')}
      ${node(542,170,3,'Check & review','Evidence · uncertainty')}
      ${graph(714,100)}
      <g class="cf-node" data-cf-node="4"><text x="714" y="158" text-anchor="middle">Curated knowledge</text><text class="cf-small" x="714" y="178" text-anchor="middle">Sourced · scoped · versioned</text></g>
      ${node(718,256,4,'Guide the work','Plan · bind · execute')}
      <text class="cf-return-label" x="424" y="334" text-anchor="middle">Results + exceptions → evidence → further curation</text>
    </svg>`;
  }
  function mobileArt() {
    return `<svg class="cf-art cf-mobile" viewBox="0 0 400 470" aria-hidden="true">
      ${trail('M42 3 C42 63 118 31 198 93','cf-source-line')}
      ${trail('M200 3 C238 27 164 60 198 93','cf-source-line cf-source-middle')}
      ${trail('M358 3 C358 63 282 31 198 93','cf-source-line cf-source-last')}
      ${orbit(198,93)}
      ${node(198,93,1,'Investigate','Structure & connect')}
      ${trail('M188 107 C166 157 66 146 77 209 C88 270 268 151 317 209 C355 258 239 269 199 310')}
      ${node(77,209,2,'Resolve meaning','Context · scope')}
      ${node(317,209,3,'Check & review','Evidence · uncertainty')}
      <g class="cf-review-placeholder"><ellipse cx="199" cy="314" rx="79" ry="30"/><text x="199" y="310" text-anchor="middle">Claims for review</text><text class="cf-small" x="199" y="330" text-anchor="middle">Not yet accepted</text></g>
      ${graph(199,310)}
      <g class="cf-node" data-cf-node="4"><text x="199" y="366" text-anchor="middle">Curated knowledge</text><text class="cf-small" x="199" y="386" text-anchor="middle">Sourced · scoped · versioned</text></g>
      ${trail('M227 326 C322 344 363 372 322 418','cf-use-line')}
      ${node(322,418,4,'Guide the work')}
      ${trail('M316 418 C-5 494 3 148 152 111','cf-return')}
      <text class="cf-return-label" x="103" y="430" text-anchor="middle">Results + exceptions</text>
      <text class="cf-return-label" x="103" y="450" text-anchor="middle">return as evidence</text>
    </svg>`;
  }
  mount.classList.add('curation-flow');
  mount.setAttribute('data-cf-ready','');
  mount.innerHTML = `
    <div class="cf-landscape" role="group" aria-label="Data and expertise become curated knowledge through investigation, shared meaning, evidence checks and review.">
      <div class="cf-sources" aria-label="Sources for curation">
        <div class="cf-source"><span class="cf-source-mark" aria-hidden="true"></span><h3>Business data</h3><p>Price exports, deal records<br> and agreement terms</p></div>
        <div class="cf-source"><span class="cf-source-mark" aria-hidden="true"></span><h3>Production systems</h3><p>Pricing service, schemas<br> and deal mappings</p></div>
        <div class="cf-source"><span class="cf-source-mark" aria-hidden="true"></span><h3>People & expertise</h3><p>Operator explanations,<br> exceptions and review owners</p></div>
      </div>
      <div class="cf-drawing">${wideArt()}${mobileArt()}</div>
    </div>
    <div class="cf-story"><div class="cf-copy"><span class="cf-eyebrow" data-cf-counter></span><h3 data-cf-title></h3><p data-cf-copy></p></div><div class="cf-controls"><div class="cf-steps" role="group" aria-label="Explore knowledge curation">${phases.map((p,i)=>`<button type="button" data-cf-step="${i}" aria-label="${p.label}" aria-pressed="${i===0}"><span>${i+1}</span></button>`).join('')}</div><div class="cf-play-controls"><button type="button" data-cf-play><span class="cf-play-mark" aria-hidden="true"></span><span data-cf-play-label></span></button><button type="button" data-cf-replay>Replay drawing</button></div></div></div>
    <div class="cf-example"><div class="cf-fact-trace"><span class="cf-eyebrow">ONE RELATIONSHIP · ILLUSTRATIVE</span><p class="cf-fact-chain"><strong>Travel agreement</strong><span aria-hidden="true">→</span><strong>protected commitment</strong><span aria-hidden="true">→</span><strong>$12 floor</strong></p><p class="cf-fact-state"><span data-cf-fact-state></span><span aria-hidden="true"> · </span><span data-cf-fact-version></span></p><p data-cf-fact-evidence></p></div><p class="cf-example-copy" data-cf-example></p></div>
    <p class="cf-boundary">Illustrated workflow. Knowledge acceptance follows the applicable review policy; it does not authorize an action.</p>
    <p class="cf-sr-only" data-cf-status role="status" aria-live="polite" aria-atomic="true"></p>`;

  const $ = selector => mount.querySelector(selector);
  const steps = Array.from(mount.querySelectorAll('[data-cf-step]'));
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  const motionDuration=12000;
  let phase=0, playing=!media.matches, visible=!('IntersectionObserver' in window), suspended=false, destroyed=false, timer=0;
  let motionComplete=false, remaining=motionDuration, startedAt=null;
  const running = () => playing && visible && !document.hidden && !suspended && !destroyed && !motionComplete;
  function stopClock() {
    if(startedAt!==null) remaining=Math.max(0,remaining-Math.max(0,Date.now()-startedAt));
    startedAt=null;clearTimeout(timer);timer=0;
  }
  function sync() {
    stopClock();
    if(remaining===0){motionComplete=true;playing=false;}
    mount.classList.toggle('cf-running',running());
    mount.classList.toggle('cf-playing',playing);
    $('[data-cf-play-label]').textContent=motionComplete?'Drawing complete':playing?'Pause drawing':'Play drawing';
    $('[data-cf-play]').setAttribute('aria-label',motionComplete?'Knowledge curation drawing complete':`${playing?'Pause':'Play'} knowledge curation drawing; keep the selected explanation`);
    $('[data-cf-play]').disabled=motionComplete;
    if(running()){
      startedAt=Date.now();
      timer=setTimeout(()=>{
        startedAt=null;remaining=0;motionComplete=true;playing=false;sync();
      },remaining);
    }
  }
  function render(announce=false) {
    const current=phases[phase], fact=facts[phase];
    mount.setAttribute('data-cf-fact-kind',fact.kind);
    mount.setAttribute('data-cf-phase',String(phase));
    $('[data-cf-counter]').textContent=`FROM SOURCES TO KNOWLEDGE · 0${phase+1} / 05`;
    $('[data-cf-title]').textContent=current.title;
    $('[data-cf-copy]').textContent=current.text;
    $('[data-cf-example]').textContent=current.example;
    $('[data-cf-fact-state]').textContent=fact.state;
    $('[data-cf-fact-version]').textContent=fact.version;
    $('[data-cf-fact-evidence]').textContent=fact.evidence;
    steps.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===phase)));
    mount.querySelectorAll('[data-cf-node]').forEach(node=>node.classList.toggle('cf-active',Number(node.getAttribute('data-cf-node'))===phase));
    if(announce)$('[data-cf-status]').textContent=`${current.title} ${current.text} Travel agreement, protected commitment, $12 floor. ${fact.state}. ${fact.version}. ${fact.evidence}`;
  }
  function select(index) {
    if(destroyed || !Number.isInteger(index) || index<0 || index>=phases.length)return;
    phase=index;playing=false;render(true);sync();
  }
  function play(){if(destroyed||motionComplete)return;playing=true;sync();}
  function pause(){if(destroyed)return;playing=false;sync();}
  function replay(){
    if(destroyed)return;
    stopClock();remaining=motionDuration;motionComplete=false;
    mount.classList.add('cf-motion-reset');
    void mount.offsetWidth;
    mount.classList.remove('cf-motion-reset');
    playing=!media.matches;sync();
  }
  function click(event) {
    const step=event.target.closest('[data-cf-step]');
    if(step&&mount.contains(step)){select(Number(step.getAttribute('data-cf-step')));return;}
    if(event.target.closest('[data-cf-play]')){playing?pause():play();return;}
    if(event.target.closest('[data-cf-replay]'))replay();
  }
  function preference(event){if(event.matches)playing=false;sync();}
  function visibility(){sync();}
  function pageHide(event){if(event.persisted){suspended=true;sync();}else destroy();}
  function pageShow(){if(destroyed)return;suspended=false;sync();}
  const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>{if(destroyed)return;visible=entries.some(entry=>entry.isIntersecting);sync();},{threshold:0.08}):null;
  function destroy(){
    if(destroyed)return;
    destroyed=true;playing=false;stopClock();
    mount.classList.remove('cf-running','cf-playing');observer?.disconnect();
    mount.removeEventListener('click',click);document.removeEventListener('visibilitychange',visibility);
    window.removeEventListener('pagehide',pageHide);window.removeEventListener('pageshow',pageShow);
    if(media.removeEventListener)media.removeEventListener('change',preference);else media.removeListener(preference);
  }
  mount.addEventListener('click',click);
  document.addEventListener('visibilitychange',visibility);
  window.addEventListener('pagehide',pageHide);window.addEventListener('pageshow',pageShow);
  if(media.addEventListener)media.addEventListener('change',preference);else media.addListener(preference);
  observer?.observe(mount);render();sync();
  window.ontaloopCurationFlow=Object.freeze({play,pause,replay,select,destroy,getState:()=>({phase,playing,visible,running:running(),reducedMotion:media.matches,suspended,destroyed,motionComplete})});
})();
