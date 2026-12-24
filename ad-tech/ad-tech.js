(() => {
'use strict';
// Interactive examples for the Ad tech pages. All data is made up; nothing is sent or stored.
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];

const names={eng:'Engineering change',deals:'Stalled deals',supply:'Supply paths',yield:'Floor price',buyer:'PMP deal not spending',setup:'Campaign setup',curate:'Curation fees',queue:'Stuck in the queue',quiet:'Buyer stopped bidding',billing:'Billing mismatch'};
const fine='Illustrated example with sample data. Not a customer result.';
const wrap=(who,title,text,body)=>`<p class="for">${who}</p><h3>${title}</h3><p class="txt">${text}</p>${body}<p class="fine">${fine}</p>`;

const paths=[{n:'Direct path',fee:12,share:50,reach:0,fixed:1},{n:'Reseller A',fee:18,share:15,reach:1},{n:'Reseller B',fee:20,share:15,reach:1},{n:'Reseller C',fee:22,share:20,reach:9}];
const deals=[
 {n:'Spring streaming TV',r:84,c:'The floor is above the buyer’s maximum bid.',p:'Last time, the team agreed a lower floor with the buyer before changing it.',s:'Ask the buyer’s trader to confirm the maximum bid, then review the floor.'},
 {n:'Travel video',r:52,c:'The deal was sent to the wrong buyer seat.',p:'The same buyer moved seats once before.',s:'Confirm the new seat ID and send the deal again.'},
 {n:'Retail display',r:18,c:'The creative is still waiting for approval.',p:'Approval was the hold-up on an earlier deal too.',s:'Ask the creative team to resubmit it.'}];

const ask=(el,who,title,text,c)=>{
 el.innerHTML=wrap(who,title,text,'<div class="acts">'+c.map((x,i)=>`<button data-i="${i}" aria-pressed="false">${x[0]}</button>`).join('')+'</div><div class="res" aria-live="polite"></div>');
 el.onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;$$('.acts button',el).forEach(x=>{x.setAttribute('aria-pressed',x===b);x.classList.toggle('go',x===b)});
  $('.res',el).innerHTML=`<div class="out"><p><b>Found:</b> ${c[b.dataset.i][1]}</p><p><b>Next step:</b> ${c[b.dataset.i][2]}</p></div>`};
};

const demos={
eng(el){
 el.innerHTML=wrap('For product and engineering teams','A cheaper build passes every test. Ship it?','A coding agent wants to remove a step from an audience build to cut costs.','<div class="acts"><button class="go" data-a="check">Check the change</button></div><div class="res" aria-live="polite"></div>');
 const res=$('.res',el);
 el.onclick=e=>{const a=e.target.dataset.a;if(!a)return;
  if(a==='check')res.innerHTML='<div class="out stop"><p><b>Stop: change not made.</b></p><p>An approved lesson says this step keeps the client’s audience from shrinking. The tests don’t cover that.</p></div><div class="acts"><button data-a="safe">Make a safer change</button><button data-a="keep">Keep the step</button><button data-a="go">Go ahead anyway</button></div><div class="end"></div>';
  else $('.end',res).innerHTML='<div class="out">'+({safe:'<p><b>You chose a safer change.</b></p><p>The agent looks for savings elsewhere and adds a check for audience size. An engineer reviews it before release.</p>',keep:'<p><b>You kept the step.</b></p><p>The cost stays the same, and the client’s audience is protected.</p>',go:'<p><b>You went ahead.</b></p><p>Your team is in charge, so the reason and the person who approved it are recorded.</p>'})[a]+'<p>The next person or agent sees this decision first.</p></div>'};
},
deals(el){
 el.innerHTML=wrap('For deal operations, ad operations and marketplace leads','Which stalled deal do we fix first?','Three private marketplace (PMP) deals have stopped spending. They’re ranked by revenue at risk. Choose one.','<div class="list">'+deals.map((d,i)=>`<button class="pick" data-i="${i}" aria-pressed="false"><b>${d.n}</b><span>$${d.r}K at risk</span><span>${i?'':'Fix first'}</span></button>`).join('')+'</div><div class="res" aria-live="polite"></div>');
 el.onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;$$('.pick',el).forEach(x=>x.setAttribute('aria-pressed',x===b));const d=deals[b.dataset.i];
  $('.res',el).innerHTML=`<div class="out"><p><b>Likely cause:</b> ${d.c}</p><p><b>What happened before:</b> ${d.p}</p><p><b>Suggested next step:</b> ${d.s}</p></div>`};
},
supply(el){
 const cut=new Set();
 el.innerHTML=wrap('For supply, curation and programmatic buying teams','Which path can we cut?','Choose the resellers you’d cut. Their spend moves to the direct path.','<div class="list">'+paths.map((p,i)=>`<button class="pick" data-i="${i}" ${p.fixed?'disabled':'aria-pressed="false"'}><b>${p.n}</b><span>${p.fee}% fees</span><span class="st">${p.fixed?'Always on':'Keep'}</span></button>`).join('')+'</div><div class="res" aria-live="polite"></div>');
 const draw=()=>{let fee=0,lost=0,moved=0;paths.forEach((p,i)=>{if(cut.has(i)){moved+=p.share;lost+=p.reach}else fee+=p.share*p.fee/100});fee+=moved*paths[0].fee/100;
  const msg=cut.has(3)?'<b>Warning:</b> Reseller C reaches people no other path does. Your team kept it last time, with a spending cap.':cut.size===2?'<b>Looks safe:</b> A and B mostly repeat reach you already have.':cut.size?'<b>Low risk:</b> this reseller adds very little unique reach.':'Nothing cut yet.';
  $('.res',el).innerHTML=`<div class="out ${cut.has(3)?'stop':''}"><div class="nums"><div><strong>${fee.toFixed(1)}%</strong>of spend goes to fees</div><div><strong>${lost}%</strong>of reach lost</div></div><p style="margin-top:12px">${msg}</p></div>`};
 el.onclick=e=>{const b=e.target.closest('[data-i]');if(!b||b.disabled)return;const i=+b.dataset.i;cut.has(i)?cut.delete(i):cut.add(i);b.setAttribute('aria-pressed',cut.has(i));$('.st',b).textContent=cut.has(i)?'Cut':'Keep';draw()};
 draw();
},
yield(el){
 el.innerHTML=wrap('For yield analysts and yield managers','What should we do with the video floor?','The default floor is lower than $15 today. One buyer group, Travel, has an agreed $12 floor. Ask for a suggestion, or check your own idea.','<div class="acts"><button class="go" data-a="rec">Suggest a floor test</button><button data-a="all">Raise every floor to $15</button></div><div class="res" aria-live="polite"></div>');
 const ends={yes:['Approved to test.','The test runs on 10% of eligible video ads. Travel stays at $12. Your team compares returns and deal delivery before going further.'],edit:['Changed to a smaller test.','The test now covers 5% of eligible video ads. Travel stays at $12, and your change is recorded with your reason.'],no:['Not approved. Nothing changes.','Your reason is saved for review, so the team can decide whether it should guide future suggestions.']};
 el.onclick=e=>{const a=e.target.dataset.a;if(!a)return;const res=$('.res',el);
  if(ends[a]){$('.end',res).innerHTML=`<div class="out"><p><b>${ends[a][0]}</b></p><p>${ends[a][1]}</p></div>`;return}
  $$('.acts [data-a=rec],.acts [data-a=all]',el).forEach(x=>{x.setAttribute('aria-pressed',x===e.target);x.classList.toggle('go',x===e.target)});
  res.innerHTML=a==='all'?'<div class="out stop"><p><b>Stop: this breaks an agreement.</b></p><p>Travel’s $12 floor was agreed with the buyer and approved by the deal owner. Raising it could stop the deal.</p></div>':'<div class="out"><p class="for">Illustrative suggestion, using sample data</p><p><b>Try a $15 floor on 10% of eligible video ads. Keep Travel at $12.</b></p><p><b>What the model saw:</b> recent bids suggest some buyers would pay more than today’s floor.</p><p><b>What your team knows:</b> Travel’s $12 floor is an approved agreement.</p><p><b>How sure it is:</b> medium, because there’s little weekend data.</p><p><b>Who decides:</b> the yield manager.</p></div><div class="acts"><button data-a="yes">Approve the test</button><button data-a="edit">Make it smaller</button><button data-a="no">Reject it</button></div><div class="end" aria-live="polite"></div>'};
},
buyer(el){ask(el,'For programmatic traders and strategists','Why isn’t my deal spending?','A private marketplace (PMP) deal is live, but nothing is spending. Choose where to look.',[
 ['Your setup','The line item’s targeting is much narrower than the deal terms.','Widen the targeting to match the terms, then check again.'],
 ['The seller’s side','The deal is live, and requests are arriving at the agreed floor.','Nothing to ask the seller yet.'],
 ['What happened before','A trader fixed the same problem on an earlier deal by removing an extra location filter.','Look for that filter first.']])},
quiet(el){ask(el,'For yield managers and publisher ad operations','Why did this buyer stop bidding?','Bids from one large buying platform fell sharply overnight. Other buyers look normal. Choose where to look.',[
 ['What changed','A new ad layout went live the day before bids fell.','Compare bids on pages with the old and new layouts.'],
 ['What happened before','Last spring, a missing line in the ads.txt file caused a similar drop with this buyer.','Check that file before you undo the layout.'],
 ['Who can help','Your exchange partner’s support lead solved it last time.','Send them the date, the affected pages and what you’ve already ruled out.']])},
setup(el){
 const rows=[['Budget','$50,000 a day','The client approved $50,000 in total.'],['Location','All of the US','This client only sells in 12 states.'],['Creative','Version 2','Version 3 was approved last week.'],['Campaign name','Follows the client’s format','']];
 el.innerHTML=wrap('For programmatic traders and agency ad operations','Is this campaign ready to launch?','A trader has set up a campaign for a client. Check it against the client’s approved rules first.','<div class="list">'+rows.map(x=>`<div class="pick"><b>${x[0]}</b><span>${x[1]}</span><span class="st">Not checked</span></div>`).join('')+'</div><div class="acts"><button class="go" data-a="check">Check before launch</button></div><div class="res" aria-live="polite"></div>');
 el.onclick=e=>{const a=e.target.dataset.a;if(!a)return;const st=$$('.st',el),res=$('.res',el);
  if(a==='check'){st.forEach((x,i)=>x.textContent=rows[i][2]?'Fix':'OK');res.innerHTML='<div class="out stop"><p><b>Hold: three things don’t match.</b></p>'+rows.filter(x=>x[2]).map(x=>`<p><b>${x[0]}:</b> ${x[2]}</p>`).join('')+'</div><div class="acts"><button data-a="fix">Fix all three</button><button data-a="ask">Ask the account lead</button></div><div class="end" aria-live="polite"></div>'}
  else{if(a==='fix')st.forEach(x=>x.textContent='OK');else st.forEach((x,i)=>x.textContent=rows[i][2]?'On hold':'OK');
   $('.end',res).innerHTML='<div class="out">'+(a==='fix'?'<p><b>Ready for a final review.</b></p><p>All four settings now match the client’s rules. A person still approves the launch.</p>':'<p><b>The campaign stays on hold.</b></p><p>The account lead gets the three questions. If a rule has changed, they approve the update for everyone.</p>')+'</div>'}};
},
curate(el){
 const ds=[['Sports fans package',18,'9%','Worth reviewing the fee, but keep it for now.','It reaches people your other deals don’t.'],['Home cooks package',22,'1%','Ask for a lower fee, or drop it.','Almost everyone it reaches is already in another deal.'],['Premium news package',8,'4%','Keep it.','The fee is low, and it met its goals last quarter.']];
 el.innerHTML=wrap('For curation leads, marketplace teams and agency supply leads','What are we paying for in this curated deal?','Each package adds a curation fee. Choose one to see what it brings.','<div class="list">'+ds.map((d,i)=>`<button class="pick" data-i="${i}" aria-pressed="false"><b>${d[0]}</b><span>${d[1]}% curation fee</span><span>${d[2]} unique reach</span></button>`).join('')+'</div><div class="res" aria-live="polite"></div>');
 el.onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;$$('.pick',el).forEach(x=>x.setAttribute('aria-pressed',x===b));const d=ds[b.dataset.i];
  $('.res',el).innerHTML=`<div class="out"><p><b>Suggestion:</b> ${d[3]}</p><p><b>Why:</b> ${d[4]}</p><p>On $100,000 of spend, the curation fee is $${(d[1]*1000).toLocaleString('en-US')}.</p></div>`};
},
queue(el){
 const st=[['Draft it with Builder','<b>Your idea:</b> “Test one fewer ad on mobile article pages.”'],['Send it to an engineer','<b>Builder’s draft:</b> a small test on 5% of mobile traffic, with a way to switch it off. It leaves out two pages with sponsor agreements.'],['Approve the test','<b>Engineer’s review:</b> the change is small, the checks pass and the off switch works.'],['Start again','<b>Approved to run.</b> Your team compares revenue and page speed, then decides whether to expand it.']];
 let n=0;
 el.innerHTML=wrap('For yield managers, ad operations and product teams','Can we test this without waiting weeks?','A yield manager has an idea, but the engineering queue is full. Follow it from idea to approved test.','<div class="res" aria-live="polite"></div>');
 const draw=()=>{$('.res',el).innerHTML=`<div class="out"><p class="for">Step ${n+1} of ${st.length}</p><p>${st[n][1]}</p></div><div class="acts"><button class="${n<3?'go':''}" data-a="next">${st[n][0]}</button></div>`};
 el.onclick=e=>{if(e.target.dataset.a){n=(n+1)%st.length;draw();$('[data-a]',el).focus({preventScroll:true})}};
 draw();
},
billing(el){
 const ps=[['Partner A',10,9.1,'Partner A counts an ad only after it has fully loaded. You count it when it’s requested.','Both sides agreed to use Partner A’s count for billing. Finance approved it.'],['Partner B',4,3.92,'A small gap is normal for this partner.','No action needed.'],['Partner C',6,5.1,'The gap began this month and has no known cause yet.','Fix this one first. Compare daily counts to find the day it started.']];
 el.innerHTML=wrap('For ad operations and finance teams','Why don’t these numbers match?','Your ad counts and your partners’ counts differ at month end. Choose a partner.','<div class="list">'+ps.map((p,i)=>`<button class="pick" data-i="${i}" aria-pressed="false"><b>${p[0]}</b><span>${p[1]}M yours, ${p[2]}M theirs</span><span>${Math.round((1-p[2]/p[1])*100)}% gap</span></button>`).join('')+'</div><div class="res" aria-live="polite"></div>');
 el.onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;$$('.pick',el).forEach(x=>x.setAttribute('aria-pressed',x===b));const p=ps[b.dataset.i];
  $('.res',el).innerHTML=`<div class="out ${b.dataset.i==2?'stop':''}"><p><b>What we know:</b> ${p[3]}</p><p><b>What to do:</b> ${p[4]}</p></div>`};
}};

const show=d=>{const old=$('#demo'),el=old.cloneNode(false);old.replaceWith(el);demos[d](el);$$('.at .tabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.d===d))};
$$('.at .tabs button').forEach(b=>b.addEventListener('click',()=>show(b.dataset.d)));
const first=$('.at .tabs button');
if(first)show(first.dataset.d);
})();
