/* Ontaloop's explanatory motion diagrams. Illustrations, never live telemetry. */
(() => {
  'use strict';
  const stories = {
    outer: [
      ['Define the goal and checks.', 'Agree the business objective, constraints and acceptance criteria. Record changes as the approach develops.'],
      ['Knowledge changes the plan.', 'Connect source records, code and expert explanations. Review what applies before planning the next task.'],
      ['Build and test the required changes.', 'Research, build, test and operate the software, data, models or workflows the objective needs.'],
      ['Compare results with the goal.', 'Evaluate behavior and business results against the agreed criteria. Track correctness, effort, time and cost together.'],
      ['Review lessons before the next task.', 'Review proposed lessons, update accepted knowledge and revise the plan. Link the supporting evidence to the next build.']
    ],
    ontology: [
      ['Record how the business works.', 'Teach Ontaloop brings expert explanations into curation alongside code, documents and data. Source material still needs review.'],
      ['Give facts a shared meaning.', 'TBox defines concepts, relationships and constraints. ABox holds sourced assertions. Inference produces a candidate to check, not automatic truth.'],
      ['Retrieve what this work needs.', 'Select applicable, curated knowledge for the goal and situation. Include the source, version and uncertainty with the context.'],
      ['Bind approved knowledge to execution.', 'Bind the applicable knowledge version, constraints and approvals to the workflow. Check adherence as the work runs.'],
      ['Return evidence to curation.', 'Link actions and results to the evidence ledger. Review lessons before accepting them into knowledge. This does not automatically approve actions or retrain models.']
    ]
  };
  const svg = (content, mobile = false) => `<svg class="kl-art kl-${mobile ? 'mobile' : 'wide'}" viewBox="0 0 ${mobile ? '400 450' : '1000 350'}" aria-hidden="true">${content}</svg>`;
  const trail = (d, cls = '') => `<path class="kl-trail ${cls}" d="${d}"/><path class="kl-signal ${cls}" pathLength="100" d="${d}"/>`;
  const dot = (x,y,phase, label, sub = '', anchor = 'middle') => `<g class="kl-node" data-kl-node="${phase}"><circle class="kl-halo" cx="${x}" cy="${y}" r="17"/><circle class="kl-dot" cx="${x}" cy="${y}" r="4"/><text x="${x}" y="${y+30}" text-anchor="${anchor}">${label}</text>${sub ? `<text class="kl-small" x="${x}" y="${y+49}" text-anchor="${anchor}">${sub}</text>` : ''}</g>`;
  function outerArt() {
    const loop='M100 163 C100 25 330 15 500 164 C670 313 900 300 900 163 C900 24 670 20 500 164 C330 307 100 303 100 163';
    const thread='M98 318 C245 295 348 339 501 318 S753 295 904 318';
    const mobile='M200 46 C32 46 28 173 200 224 C372 275 366 400 200 400 C36 400 32 275 200 224 C368 173 367 46 200 46';
    return svg(`${trail(loop)}<path class="kl-echo" d="M96 166 C98 15 337 11 501 164 C666 314 905 310 906 161 C903 12 661 18 500 164 C330 311 91 314 96 166"/>
      <g class="kl-objective"><text x="500" y="17" text-anchor="middle" class="kl-kicker">BUSINESS OBJECTIVES</text><text x="500" y="42" text-anchor="middle">Track the goals and measures.</text></g>
      <g class="kl-node" data-kl-node="1"><text class="kl-big" x="256" y="150" text-anchor="middle">Know the business.</text><text class="kl-small" x="256" y="178" text-anchor="middle">Curated knowledge → evolving plan</text></g>
      <g class="kl-node" data-kl-node="2"><ellipse class="kl-inner" cx="746" cy="160" rx="112" ry="65" transform="rotate(-8 746 160)"/><text class="kl-big" x="746" y="151" text-anchor="middle">Make it work.</text><text class="kl-small" x="746" y="179" text-anchor="middle">Research · build · test · operate</text></g>
      ${dot(116,80,1,'Understand')}${dot(884,80,2,'Build')}${dot(500,164,0,'Adapt the plan')}${dot(836,259,3,'Evaluate')}${dot(165,259,4,'Curate learning')}
      ${trail(thread,'kl-evidence')}<text x="500" y="345" text-anchor="middle" class="kl-small">EVIDENCE LEDGER · Sources, decisions, execution and results</text>`)
      + svg(`${trail(mobile)}<path class="kl-echo" d="M200 38 C23 40 20 177 200 224 C378 275 375 405 200 409 C23 402 22 273 200 224 C380 176 375 39 200 38"/>
      <text class="kl-kicker" x="200" y="19" text-anchor="middle">BUSINESS OBJECTIVES</text>
      <g class="kl-node" data-kl-node="1"><text class="kl-big" x="200" y="104" text-anchor="middle">Know the business.</text><text class="kl-small" x="200" y="130" text-anchor="middle">Knowledge → plan</text></g>
      <g class="kl-node" data-kl-node="0"><circle class="kl-halo" cx="200" cy="224" r="16"/><circle class="kl-dot" cx="200" cy="224" r="4"/><text class="kl-small" x="200" y="204" text-anchor="middle">The plan adapts</text></g>
      <g class="kl-node" data-kl-node="2"><ellipse class="kl-inner" cx="200" cy="317" rx="112" ry="58" transform="rotate(-7 200 317)"/><text class="kl-big" x="200" y="310" text-anchor="middle">Make it work.</text><text class="kl-small" x="200" y="337" text-anchor="middle">Research · build · test · operate</text></g>
      <g class="kl-node" data-kl-node="4"><circle class="kl-dot" cx="67" cy="178" r="4"/><text class="kl-small" x="65" y="219" text-anchor="middle">Review</text><text class="kl-small" x="65" y="237" text-anchor="middle">&amp; curate</text></g>
      <g class="kl-node" data-kl-node="3"><circle class="kl-dot" cx="333" cy="274" r="4"/><text class="kl-small" x="337" y="235" text-anchor="middle">Evaluate</text></g>
      <text class="kl-small" x="200" y="441" text-anchor="middle">Evidence ledger · sources to results</text>`,true);
  }
  function ontologyArt() {
    return svg(`${trail('M318 117 C430 40 550 65 623 126 S817 194 863 137','kl-sage')}${trail('M864 177 C946 289 720 316 590 266 C480 220 416 312 248 265','kl-return')}
      <g class="kl-meaning"><path d="M90 110 235 54 348 139 90 110 M235 54 205 174 348 139"/><path class="kl-fact-link" d="M90 110 117 247 M205 174 250 267 M348 139 360 241 M235 54 117 247"/></g>
      <text class="kl-kicker" x="230" y="17" text-anchor="middle">SHARED MEANING · TBOX</text>
      ${dot(90,110,1,'Concepts')}${dot(235,54,1,'Relations')}${dot(348,139,1,'Constraints')}
      <g class="kl-node kl-fact" data-kl-node="0"><circle class="kl-dot" cx="117" cy="247" r="5"/><circle class="kl-dot" cx="250" cy="267" r="5"/><circle class="kl-dot" cx="360" cy="241" r="5"/><text x="230" y="306" text-anchor="middle">Sourced facts · ABox</text><text class="kl-small" x="230" y="329" text-anchor="middle">Code · records · expert explanations</text></g>
      ${dot(571,98,2,'Retrieve','Relevant context')}${dot(851,137,3,'Bind & execute','Approved knowledge')}${dot(710,290,4,'Review evidence')}
      <text class="kl-small kl-return-label" x="475" y="259" text-anchor="middle">Curate accepted learning</text>`)
      + svg(`<g class="kl-meaning"><path d="M65 86 200 50 332 86 200 151 65 86 M200 50 200 151"/><path class="kl-fact-link" d="M65 86 104 197 M200 151 200 217 M332 86 298 197"/></g>
      <text class="kl-kicker" x="200" y="18" text-anchor="middle">SHARED MEANING · TBOX</text>
      <g class="kl-node" data-kl-node="1"><circle class="kl-dot" cx="65" cy="86" r="4"/><circle class="kl-dot" cx="200" cy="50" r="4"/><circle class="kl-dot" cx="332" cy="86" r="4"/><text class="kl-small" x="65" y="119" text-anchor="middle">Concepts</text><text class="kl-small" x="200" y="82" text-anchor="middle">Relations</text><text class="kl-small" x="332" y="119" text-anchor="middle">Constraints</text></g>
      <g class="kl-node kl-fact" data-kl-node="0"><circle class="kl-dot" cx="104" cy="197" r="5"/><circle class="kl-dot" cx="200" cy="217" r="5"/><circle class="kl-dot" cx="298" cy="197" r="5"/><text x="200" y="253" text-anchor="middle">Sourced facts · ABox</text></g>
      ${trail('M298 197 C397 216 358 291 297 319 C235 348 210 325 143 322','kl-sage')}${trail('M143 322 C-8 311 2 191 104 197','kl-return')}
      <g class="kl-node" data-kl-node="2"><circle class="kl-dot" cx="297" cy="319" r="4"/><text class="kl-small" x="297" y="351" text-anchor="middle">Retrieve</text></g>
      <g class="kl-node" data-kl-node="3"><circle class="kl-dot" cx="143" cy="322" r="4"/><text class="kl-small" x="143" y="351" text-anchor="middle">Bind &amp; execute</text></g>
      <g class="kl-node" data-kl-node="4"><text class="kl-small" x="200" y="405" text-anchor="middle">Evidence → review → curated learning</text></g>
      <text class="kl-small" x="200" y="437" text-anchor="middle">Inference is not automatic truth.</text>`,true);
  }
  document.querySelectorAll('[data-knowledge-loop]').forEach(mount => {
    const mode=mount.getAttribute('data-knowledge-loop');
    if(!stories[mode] || mount.hasAttribute('data-kl-ready')) return;
    const phases=stories[mode];
    const media=window.matchMedia('(prefers-reduced-motion: reduce)');
    const motionDuration=12000;
    let phase=0, playing=!media.matches, visible=!('IntersectionObserver' in window), suspended=false, timer=0, destroyed=false;
    let motionComplete=false, remaining=motionDuration, startedAt=null;
    mount.classList.add('knowledge-loop',`kl-mode-${mode}`);
    mount.setAttribute('data-kl-ready','');
    mount.innerHTML=`<div class="kl-landscape" role="img" aria-label="${mode==='outer'?'Business objectives guide two connected loops: business knowledge and planning, and engineering execution. Evaluation and reviewed learning change the next cycle. An evidence ledger links the work.':'An ontology connects concepts, relations and constraints with sourced facts. Curated knowledge is retrieved, bound to execution and checked against evidence. Reviewed learning returns to curation.'}">${mode==='outer'?outerArt():ontologyArt()}</div>
      <div class="kl-story"><div class="kl-copy"><span class="kl-eyebrow" data-kl-counter></span><h3 data-kl-title></h3><p data-kl-description></p></div><div class="kl-controls"><div class="kl-steps" role="group" aria-label="Explore ${mode==='outer'?'the outcome loops':'the knowledge lifecycle'}">${phases.map((p,i)=>`<button type="button" data-kl-step="${i}" aria-label="${p[0]}" aria-pressed="${i===0}"><span>${i+1}</span></button>`).join('')}</div><button class="kl-play" type="button" data-kl-play><span class="kl-play-mark" aria-hidden="true"></span><span data-kl-play-label></span></button></div></div><p class="kl-sr-only" data-kl-status role="status" aria-live="polite"></p>`;
    const $=s=>mount.querySelector(s), steps=Array.from(mount.querySelectorAll('[data-kl-step]'));
    const running=()=>playing && visible && !document.hidden && !suspended && !destroyed && !motionComplete;
    function stopClock(){
      if(startedAt!==null)remaining=Math.max(0,remaining-Math.max(0,Date.now()-startedAt));
      startedAt=null;clearTimeout(timer);timer=0;
    }
    function sync() {
      stopClock();
      if(remaining===0){motionComplete=true;playing=false;}
      mount.classList.toggle('kl-running',running());
      mount.classList.toggle('kl-playing',playing);
      const action=motionComplete?'Replay':playing?'Pause':'Play';
      $('[data-kl-play-label]').textContent=`${action} drawing`;
      $('[data-kl-play]').setAttribute('aria-label',`${action} ${mode==='outer'?'outcome loop':'knowledge lifecycle'} drawing; keep the selected explanation`);
      if(running()){
        startedAt=Date.now();
        timer=setTimeout(()=>{startedAt=null;remaining=0;motionComplete=true;playing=false;sync();},remaining);
      }
    }
    function render(announce=false) {
      mount.setAttribute('data-kl-phase',String(phase));
      $('[data-kl-counter]').textContent=`${mode==='outer'?'CONNECTED LOOPS':'KNOWLEDGE REVIEW'} · 0${phase+1} / 05`;
      $('[data-kl-title]').textContent=phases[phase][0];
      $('[data-kl-description]').textContent=phases[phase][1];
      steps.forEach((node,i)=>node.setAttribute('aria-pressed',String(i===phase)));
      mount.querySelectorAll('[data-kl-node]').forEach(node=>node.classList.toggle('kl-active',Number(node.getAttribute('data-kl-node'))===phase));
      if(announce) $('[data-kl-status]').textContent=phases[phase].join(' ');
    }
    function click(event) {
      const step=event.target.closest('[data-kl-step]');
      if(step && mount.contains(step)){phase=Number(step.getAttribute('data-kl-step'));playing=false;render(true);sync();return;}
      if(event.target.closest('[data-kl-play]')){
        if(motionComplete){
          stopClock();remaining=motionDuration;motionComplete=false;
          mount.classList.add('kl-motion-reset');void mount.offsetWidth;mount.classList.remove('kl-motion-reset');
          playing=true;
        }else playing=!playing;
        sync();
      }
    }
    function mediaChange(event){if(event.matches)playing=false;sync();}
    function visibility(){sync();}
    function pageHide(event){if(event.persisted){suspended=true;sync();}else destroy();}
    function pageShow(){suspended=false;sync();}
    const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>{if(destroyed)return;visible=entries.some(entry=>entry.isIntersecting);sync();},{threshold:0.08}):null;
    function destroy(){destroyed=true;playing=false;stopClock();mount.classList.remove('kl-running','kl-playing');observer?.disconnect();mount.removeEventListener('click',click);document.removeEventListener('visibilitychange',visibility);window.removeEventListener('pagehide',pageHide);window.removeEventListener('pageshow',pageShow);if(media.removeEventListener)media.removeEventListener('change',mediaChange);else media.removeListener(mediaChange);}
    mount.addEventListener('click',click);
    document.addEventListener('visibilitychange',visibility);
    window.addEventListener('pagehide',pageHide);
    window.addEventListener('pageshow',pageShow);
    if(media.addEventListener)media.addEventListener('change',mediaChange);else media.addListener(mediaChange);
    observer?.observe(mount);
    render();sync();
  });
})();
