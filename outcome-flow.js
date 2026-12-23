/* Ontaloop outcome story. Organic trails and lesson sparks extend the original
   the original Ontaloop homepage hero-art visual language.
   This finite animation is a narrated, fictional example—not live execution. */
(() => {
  'use strict';
  const mount = document.getElementById('outcome-flow');
  if (!mount) return;
  const scenes = [
  {
    "label": "Curate the knowledge for the pricing goal",
    "title": "Start with data. Find the meaning.",
    "text": "Price exports, agreement records and an operator’s account reveal which selling paths need the $12 exception. Review Travel’s protected commitment against its agreement terms and the operator’s explanation; retain the $12 exception in floor-policy.v2.",
    "stage": 0,
    "station": 0,
    "kind": "context",
    "lesson": "Records + expertise → meaning + reviewed rule",
    "round": 1,
    "loop": "OUTER LOOP",
    "roles": [
      "defines the objective",
      "curates meaning + sources",
      "investigates the systems"
    ]
  },
  {
    "label": "Plan the connected pricing change",
    "title": "One price change. Connected work.",
    "text": "Plan open sales at $15 and protected agreements at $12. Bind floor-policy.v2 to configuration, pricing code and the Travel-protection check. Review authority and the experiment boundary before execution.",
    "stage": 2,
    "station": 1,
    "kind": "plan",
    "lesson": "Reviewed rule → work items + checks + authority",
    "round": 1,
    "loop": "OUTER → INNER LOOP",
    "roles": [
      "plans + guides review",
      "binds the reviewed rule",
      "prepares the change set"
    ]
  },
  {
    "label": "Build and discover the missing mapping",
    "title": "The test reveals a missing relationship.",
    "text": "The first build uses an outdated deal mapping. The Travel-protection check mistakes its agreement for an open sale. Hold release: the rule is understood, but the data and execution path do not yet honor it.",
    "stage": 3,
    "station": 2,
    "kind": "test",
    "lesson": "Failed test: Travel agreement not recognized",
    "round": 1,
    "loop": "INNER LOOP",
    "roles": [
      "keeps the goal in view",
      "traces failure to evidence",
      "builds + returns the failed test"
    ]
  },
  {
    "label": "Investigate and replan the data and code work",
    "title": "New evidence changes the work.",
    "text": "Investigate the identifier with records and an expert. Review the corrected Travel mapping, then refresh the data pipeline, hold unknown identifiers in code and update the checks. The instance link changes; the business concepts and $12 rule stay intact.",
    "stage": 1,
    "station": 0,
    "kind": "return",
    "lesson": "Test → sources → reviewed knowledge → revised plan",
    "round": 2,
    "loop": "INNER → OUTER LOOP",
    "roles": [
      "revises the work",
      "reviews the mapping + provenance",
      "repairs the data + code path"
    ]
  },
  {
    "label": "Validate and roll out the repaired change",
    "title": "Rebuild. Validate. Release in stages.",
    "text": "Rerun the same Travel-protection check with deal-mapping.v2 and floor-policy.v2. Validate the data, code and configuration together. After illustrated owner sign-off, run a bounded experiment and stage the rollout with monitoring, a runbook and a rollback path.",
    "stage": 3,
    "station": 2,
    "kind": "rebuild",
    "lesson": "Connected changes → checks → sign-off → pilot",
    "round": 2,
    "loop": "BOTH LOOPS",
    "roles": [
      "guides release decisions",
      "supplies rules + sources",
      "retests + delivers the change"
    ]
  },
  {
    "label": "Improve the operating workflow from pilot evidence",
    "title": "Deployed is not the same as done.",
    "text": "Pilot review finds too much effort reconstructing exceptions. Curate that finding, revise the plan and build an evidence-review workflow. After a further owner review, check it, update the handoff and evaluate the result again. The Travel commitment stays $12.",
    "stage": 1,
    "station": 2,
    "kind": "learn",
    "lesson": "Pilot evidence → knowledge → plan → another build",
    "round": 3,
    "loop": "OUTER → INNER LOOP",
    "roles": [
      "replans around the result",
      "curates the operating lesson",
      "builds + validates the workflow"
    ]
  },
  {
    "label": "Accept the full illustrated pricing outcome",
    "title": "Accept the outcome. Keep learning.",
    "text": "After staged rollout and observation, the fictional owner accepts the agreed returns, agreement-delivery and operating-effort criteria. Knowledge, artifacts, tests and decisions stay connected for the next objective.",
    "stage": 4,
    "station": 3,
    "kind": "accepted",
    "lesson": "Sources → changes → evidence → accepted outcome",
    "round": 3,
    "loop": "OUTER LOOP",
    "roles": [
      "records outcome acceptance",
      "retains reviewed learning",
      "hands over the running change"
    ]
  }
];
  const facts = [
    {state:'Reviewed rule', version:'floor-policy.v2', detail:'Agreement terms + operator account + review decision', kind:'reviewed'},
    {state:'Bound to the work', version:'floor-policy.v2', detail:'Plan + pricing change + Travel-protection check', kind:'bound'},
    {state:'Mapping check failed', version:'floor-policy.v2 · mapping v1', detail:'Travel-protection check: identifier resolves to open sales · release held', kind:'failed'},
    {state:'Repair reviewed', version:'floor-policy.v2 · mapping v2 proposed', detail:'Same failed check drives the instance-link repair, data work and revised plan', kind:'repair'},
    {state:'Same check, repaired mapping', version:'floor-policy.v2 · mapping v2', detail:'Travel-protection check passes in the illustration · owner review precedes pilot', kind:'validated'},
    {state:'New operating lesson', version:'floor-policy.v2 · mapping v2', detail:'Review effort creates another workflow task · protected commitment unchanged', kind:'learning'},
    {state:'Evidence retained', version:'floor-policy.v2 · mapping v2', detail:'Rule + source + test + release decision + operating evidence stay connected', kind:'accepted'}
  ];
  const milestones = ['Draft Idea','Design Solution','Approval','Execute','Close and Learn'];
  const icon = content => `<svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${content}</svg>`;
  const playIcon='<path d="m7 4 9 6-9 6Z"/>';
  const pauseIcon='<path d="M7 4v12M13 4v12"/>';
  mount.classList.add('outcome-flow');
  mount.innerHTML=`
    <div class="flow-objective"><span class="flow-eyebrow">ONE BUSINESS GOAL</span><p>Better video-ad returns.<br class="flow-mobile-break"> Protected agreements.</p><span class="flow-example">Illustrated example</span></div>
    <div class="flow-landscape" role="img" aria-label="One pricing objective connects both loops. Data, systems and people become reviewed knowledge. The outer loop plans and evaluates; the inner loop builds and validates. Test and pilot evidence return to knowledge and planning before rollout and illustrated outcome acceptance.">
      <svg class="flow-art" viewBox="0 0 1100 350" aria-hidden="true">
        <defs><radialGradient id="flow-halo"><stop offset="0" stop-color="#e76b3e" stop-opacity=".2"/><stop offset="1" stop-color="#e76b3e" stop-opacity="0"/></radialGradient><radialGradient id="flow-spark"><stop offset="0" stop-color="#e56536" stop-opacity=".7"/><stop offset=".2" stop-color="#e56536" stop-opacity=".35"/><stop offset="1" stop-color="#e56536" stop-opacity="0"/></radialGradient></defs>
        <g class="flow-trails" data-flow-trails></g>
        <g class="flow-return" data-flow-return><path data-flow-return-path/><path class="flow-return-soft" data-flow-return-shadow/></g>
        <path class="flow-new-context" data-flow-context-path/>
        <g data-flow-stations></g>
        <g data-flow-particles></g>
        <g class="flow-fact-token" data-flow-fact-token><circle r="30"/><text y="-4" text-anchor="middle">Travel</text><text class="flow-fact-price" y="17" text-anchor="middle">$12</text></g>
        <g class="flow-arrival" data-flow-arrival><circle r="15" fill="url(#flow-spark)"/><circle r="3" fill="#c54e28"/></g>
        <g class="flow-end-mark" data-flow-check><circle r="22"/><path d="m-8 0 5 5 11-12"/></g>
      </svg>
      <span class="flow-evidence-note" data-flow-evidence>Source context</span>
    </div>
    <div class="flow-fact-trace"><p class="flow-fact-chain"><span class="flow-eyebrow">THE SAME RELATIONSHIP</span><strong>Travel agreement</strong><span aria-hidden="true">→</span><strong>protected commitment</strong><span aria-hidden="true">→</span><strong>$12 floor</strong></p><p class="flow-fact-state"><span data-flow-fact-state></span><span aria-hidden="true"> · </span><span data-flow-fact-version></span></p><p data-flow-fact-detail></p></div>
    <div class="flow-story"><div class="flow-story-copy"><span class="flow-eyebrow" data-flow-round>ROUND 01</span><h3 data-flow-title>${scenes[0].title}</h3><p data-flow-copy>${scenes[0].text}</p></div><div class="flow-tools"><div class="flow-scene-buttons" role="group" aria-label="Explore the illustrated outcome story">${scenes.map((s,i)=>`<button type="button" data-flow-scene="${i}" aria-label="${s.label}" aria-pressed="${i===0}" title="${s.label}"><span></span></button>`).join('')}</div><div class="flow-play-tools"><button type="button" data-flow-play aria-label="Pause outcome animation">${icon(pauseIcon)}<span>Pause</span></button><button type="button" data-flow-replay aria-label="Replay outcome animation">${icon('<path d="M5 6h6a6 6 0 1 1-5 9M5 2v4h4"/>')}<span>Replay</span></button></div></div></div>
    <p class="flow-suite"><span><b>Builder</b> <span data-flow-builder>defines the objective</span></span><span><b>Layer</b> <span data-flow-layer>curates meaning + sources</span></span><span><b>Factory</b> <span data-flow-factory>investigates the systems</span></span></p>
    <p class="flow-milestone-caption">One lifecycle · both loops revisit these phases as evidence changes</p><ol class="flow-milestones" aria-label="Five working milestones">${milestones.map((m,i)=>`<li data-flow-milestone="${i}"><span>0${i+1}</span>${m}</li>`).join('')}</ol>
    <p class="flow-boundary" data-flow-boundary>Illustrated workflow. Reviews shown here are part of the story.</p>
    <p class="flow-sr-only" role="status" aria-live="polite" aria-atomic="true" data-flow-announcement></p>`;
  const $=s=>mount.querySelector(s);
  const svg=$('.flow-art'), trails=$('[data-flow-trails]'), stations=$('[data-flow-stations]'), particles=$('[data-flow-particles]');
  const nodes=Array.from(mount.querySelectorAll('[data-flow-scene]'));
  const media=window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduced=media.matches, scene=0, elapsed=0, clock=0, last=null, raf=0, visible=false, playing=!reduced, destroyed=false, narrow=false;
  const sceneDuration=6500, TAU=Math.PI*2;
  let points=[], routes=[];
  const line=(a,b,offset=0)=>({a,b,c:[a[0]+(b[0]-a[0])*.36,a[1]-42+offset],d:[a[0]+(b[0]-a[0])*.64,b[1]+42+offset]});
  const path=r=>`M${r.a[0]},${r.a[1]} C${r.c[0]},${r.c[1]} ${r.d[0]},${r.d[1]} ${r.b[0]},${r.b[1]}`;
  const point=(r,t)=>{const u=1-t;return [u*u*u*r.a[0]+3*u*u*t*r.c[0]+3*u*t*t*r.d[0]+t*t*t*r.b[0],u*u*u*r.a[1]+3*u*u*t*r.c[1]+3*u*t*t*r.d[1]+t*t*t*r.b[1]];};
  function layout(){
    if(destroyed)return;
    narrow=mount.getBoundingClientRect().width<640;
    points=narrow?[[82,94],[318,94],[318,292],[82,292]]:[[115,170],[390,170],[680,170],[985,170]];
    svg.setAttribute('viewBox',narrow?'0 0 400 420':'0 0 1100 350');
    routes=[line(points[0],points[1]),line(points[1],points[2]),line(points[2],points[3])];
    if(narrow){routes[0].c=[160,30];routes[0].d=[240,155];routes[1].c=[368,150];routes[1].d=[265,240];routes[2].c=[240,230];routes[2].d=[160,350];}
    trails.innerHTML=routes.map((r,i)=>Array.from({length:5},(_,k)=>`<path class="flow-trail flow-route-${i}${k===2?' flow-trail-main':''}" d="${path({...r,c:[r.c[0],r.c[1]+(k-2)*5],d:[r.d[0],r.d[1]+(k-2)*5]})}"/>`).join('')).join('');
    const names=['Curate','Plan','Build & validate','Outcome'];
    stations.innerHTML=points.map((p,i)=>`<g class="flow-station flow-station-${i}" transform="translate(${p[0]} ${p[1]})" data-flow-station="${i}"><circle class="flow-station-halo" r="68" fill="url(#flow-halo)"/>${Array.from({length:i===2?5:3},(_,k)=>`<ellipse class="flow-station-orbit" rx="${27+k*7}" ry="${23+k*6}" transform="rotate(${k*31+i*17})"/>`).join('')}<circle class="flow-station-core" r="5"/><text y="${narrow?70:82}" text-anchor="middle">${names[i]}</text><text class="flow-station-sub" y="${narrow?87:102}" text-anchor="middle">${['Data + people','Rule + authority','Code · data · rollout','Evidence + review'][i]}</text></g>`).join('');
    particles.innerHTML=Array.from({length:10},(_,i)=>`<g class="flow-particle" data-flow-particle="${i}"><circle r="11" fill="url(#flow-spark)"/><circle r="${i<3?2.7:1.7}" fill="${i<3?'#b9512c':'#899079'}"/></g>`).join('');
    draw();
  }
  function render(announce=false){
    const s=scenes[scene], fact=facts[scene];
    mount.setAttribute('data-flow-fact-kind',fact.kind);
    $('[data-flow-fact-state]').textContent=fact.state;
    $('[data-flow-fact-version]').textContent=fact.version;
    $('[data-flow-fact-detail]').textContent=fact.detail;
    mount.setAttribute('data-flow-kind',s.kind);
    mount.setAttribute('data-flow-current',String(scene));
    mount.classList.toggle('flow-is-playing',playing);
    mount.classList.toggle('flow-is-reduced',reduced);
    $('[data-flow-title]').textContent=s.title;
    $('[data-flow-copy]').textContent=s.text;
    $('[data-flow-round]').textContent=`ROUND 0${s.round} · ${s.loop}`;
    ['builder','layer','factory'].forEach((role,i)=>$('[data-flow-'+role+']').textContent=s.roles[i]);
    $('[data-flow-evidence]').textContent=s.lesson;
    $('[data-flow-boundary]').textContent=s.kind==='accepted'?'Goal met only in this fictional example. No measured customer result is claimed.':'Illustrated workflow. Reviews shown here are part of the story.';
    const button=$('[data-flow-play]');
    button.setAttribute('aria-label',playing?'Pause outcome animation':'Play outcome animation');
    button.querySelector('svg').innerHTML=playing?pauseIcon:playIcon;
    button.querySelector('span').textContent=playing?'Pause':'Play';
    button.disabled=scene===scenes.length-1;
    nodes.forEach((n,i)=>{n.setAttribute('aria-pressed',String(i===scene));n.classList.toggle('is-current',i===scene);});
    Array.from(mount.querySelectorAll('[data-flow-milestone]')).forEach((n,i)=>{n.classList.toggle('is-current',i===s.stage);if(i===s.stage)n.setAttribute('aria-current','step');else n.removeAttribute('aria-current');});
    if(announce)$('[data-flow-announcement]').textContent=s.title+' '+s.text+' Travel agreement, protected commitment, $12 floor. '+fact.state+'. '+fact.version+'. '+fact.detail;
    draw();
  }
  function draw(){
    if(!points.length)return;
    const s=scenes[scene], t=clock/1000, progress=elapsed/sceneDuration;
    Array.from(stations.querySelectorAll('[data-flow-station]')).forEach((node,i)=>{
      node.classList.toggle('is-active',i===s.station);
      node.classList.toggle('is-known',scene>=4&&i===0);
      Array.from(node.querySelectorAll('.flow-station-orbit')).forEach((ring,k)=>{
        const rate=i===2?18:3.5;
        ring.setAttribute('transform',`rotate(${k*31+i*17+t*rate*(k%2?-1:1)})`);
      });
    });
    const factPoint=points[s.station];
    $('[data-flow-fact-token]').setAttribute('transform',`translate(${factPoint[0]} ${factPoint[1]})`);
    const returning=s.kind==='return'||s.kind==='learn';
    const start=s.kind==='learn'?points[3]:points[2];
    const end=points[0];
    const returnRoute=narrow?{a:start,c:[20,380],d:[10,-14],b:end}:{a:start,c:[start[0]-20,-16],d:[end[0]-110,-16],b:end};
    $('[data-flow-return-path]').setAttribute('d',path(returnRoute));
    $('[data-flow-return-shadow]').setAttribute('d',path({...returnRoute,c:[returnRoute.c[0],returnRoute.c[1]-9],d:[returnRoute.d[0],returnRoute.d[1]-9]}));
    $('[data-flow-return]').setAttribute('opacity',returning?'1':'.12');
    const contextRoute=narrow?{a:[15,25],c:[20,0],d:[55,70],b:points[0]}:{a:[25,24],c:[60,0],d:[80,105],b:points[0]};
    $('[data-flow-context-path]').setAttribute('d',path(contextRoute));
    $('[data-flow-context-path]').setAttribute('opacity',s.kind==='return'?'.7':'0');
    const arrival=$('[data-flow-arrival]');
    const arrivalPoint=point(contextRoute,Math.min(1,(progress*1.6)%1));
    arrival.setAttribute('transform',`translate(${arrivalPoint[0]} ${arrivalPoint[1]})`);
    arrival.setAttribute('opacity',s.kind==='return'?'1':'0');
    Array.from(particles.querySelectorAll('[data-flow-particle]')).forEach((node,i)=>{
      let r=routes[i%3], speed=.16, active=i<3||scene>=4;
      if(returning&&i<3){r=returnRoute;speed=.18;}
      else if(scene===0){r=routes[0];active=i<3;}
      else if(scene===1){r=routes[1];active=i<3;}
      else if(scene===2){r=routes[1];active=i<4;}
      else if(scene===6){r=routes[2];active=i<3;}
      const p=point(r,(t*speed+i*.173)%1);
      node.setAttribute('transform',`translate(${p[0]} ${p[1]})`);
      node.setAttribute('opacity',active?(i<3?'1':'.5'):'0');
    });
    const endMark=$('[data-flow-check]');
    endMark.setAttribute('transform',`translate(${points[3][0]+45} ${points[3][1]-35})`);
    endMark.setAttribute('opacity',scene===6?'1':'0');
    // The route itself bends as reviewed knowledge changes the approach.
    Array.from(trails.querySelectorAll('.flow-trail')).forEach((p,i)=>{
      const routeIndex=Math.floor(i/5),k=i%5,r=routes[routeIndex];
      const bend=(scene>=3?1:-1)*Math.sin(t*.35+routeIndex)*10;
      p.setAttribute('d',path({...r,c:[r.c[0],r.c[1]+(k-2)*5+bend],d:[r.d[0],r.d[1]+(k-2)*5-bend]}));
      p.classList.toggle('is-revised',scene>=4&&routeIndex<2);
    });
  }
  function stopFrame(){if(raf){cancelAnimationFrame(raf);raf=0;}last=null;}
  function runnable(){return !destroyed&&playing&&visible&&!document.hidden;}
  function start(){if(runnable()&&!raf){raf=requestAnimationFrame(frame);}}
  function frame(now){
    raf=0;if(!runnable()){last=null;return;}
    const delta=last===null?0:Math.max(0,Math.min(80,now-last));last=now;
    clock+=delta;elapsed+=delta;
    if(elapsed>=sceneDuration){elapsed=0;scene++;if(scene>=scenes.length-1){scene=scenes.length-1;playing=false;}render(scene===scenes.length-1);}
    else draw();
    start();
  }
  function select(index){if(destroyed||!Number.isInteger(index)||index<0||index>=scenes.length)return;stopFrame();playing=false;scene=index;elapsed=0;render(true);}
  function play(){if(destroyed||scene===scenes.length-1)return;playing=true;render();start();}
  function pause(){playing=false;stopFrame();render();}
  function replay(){if(destroyed)return;stopFrame();scene=0;elapsed=0;clock=0;playing=!reduced;render(true);start();}
  $('[data-flow-play]').addEventListener('click',()=>playing?pause():play());
  $('[data-flow-replay]').addEventListener('click',replay);
  nodes.forEach((node,i)=>node.addEventListener('click',()=>select(i)));
  function onVisibility(){stopFrame();start();}
  function onPreference(e){reduced=e.matches;pause();}
  document.addEventListener('visibilitychange',onVisibility);
  media.addEventListener('change',onPreference);
  let observer;
  if('IntersectionObserver' in window){observer=new IntersectionObserver(entries=>{visible=entries.some(e=>e.isIntersecting);stopFrame();start();},{threshold:.18});observer.observe(mount);}else visible=true;
  let resizeObserver;
  if('ResizeObserver' in window){resizeObserver=new ResizeObserver(layout);resizeObserver.observe(mount);}else window.addEventListener('resize',layout);
  function destroy(){destroyed=true;stopFrame();observer?.disconnect();resizeObserver?.disconnect();document.removeEventListener('visibilitychange',onVisibility);media.removeEventListener('change',onPreference);window.removeEventListener('resize',layout);}
  layout();render();start();
  window.ontaloopOutcomeFlow=Object.freeze({play,pause,replay,select,destroy,getState:()=>({scene,playing,reducedMotion:reduced,visible,elapsed,clock,accepted:scene===6,goal:'Better video-ad returns. Protected agreements.'})});
})();
