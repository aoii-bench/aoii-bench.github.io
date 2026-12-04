/* Offline workflow practice. Only the bundled recorded fixture supplies result values. */
(()=>{
 'use strict';
 const root=document.querySelector('#bench-demo'),panel=document.querySelector('#demo-panel'),d=window.AOII_DEMO;
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const number=v=>new Intl.NumberFormat('en',{maximumFractionDigits:6}).format(v);
 const initial=()=>({step:0,unlocked:0,name:'Local IMU check',created:false,checked:false,loaded:false,preview:false});
 let state=initial();
 const button=(action,label,primary=true)=>`<button type="button" class="button${primary?' primary':''}" data-demo-action="${action}">${label}</button>`;
 const facts=()=>`<dl class="demo-facts"><div><dt>Workload</dt><dd>IMU · ${d.rate_hz} Hz</dd></div><div><dt>Middleware</dt><dd>${escape(d.middleware)}</dd></div><div><dt>Delivery setting</dt><dd>${escape(d.qos)}</dd></div><div><dt>Scope</dt><dd>Onboard · ${d.rounds} round · ${d.window_s} s observation</dd></div></dl>`;
 const render=(focus=false)=>{
  root.querySelectorAll('[data-demo-step]').forEach(b=>{const n=Number(b.dataset.demoStep);b.disabled=n>state.unlocked;if(n===state.step)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});
  const titles=['Create a small campaign','Check the local host','Review the recorded condition','Inspect the recorded result','Preview the run report'];
  let html=`<h4 id="demo-title" tabindex="-1">${titles[state.step]}</h4>`;
  if(state.step===0){
   html+=`<p>Start with one known condition. The example settings are fixed to match the recorded run.</p><form id="demo-create"><label for="demo-name">Practice campaign name</label><input id="demo-name" name="name" maxlength="48" required value="${escape(state.name)}" autocomplete="off"><p class="small">This label stays in the page. It does not rename the source measurement.</p>${facts()}<div class="demo-actions"><button class="button primary" type="submit">Create campaign</button></div></form>`;
  }else if(state.step===1){
   html+=`<p>Review the host check captured with this run. This button does not inspect your device.</p><div class="demo-check"><div><strong>${state.checked?'Recorded local check passed':'Host-check record ready to inspect'}</strong><p>${state.checked?`ROS 2 Jazzy · ${escape(d.middleware)} · engine ${escape(d.engine)}`:'One local host; no remote connection is made.'}</p></div></div>`;
   html+=state.checked?`<p class="demo-note">The recorded campaign completed on the same host. Verify your own installation with the Quickstart when you run locally.</p><div class="demo-actions">${button('review','Review campaign')}</div>`:`<div class="demo-actions">${button('check','Check host record')}</div>`;
  }else if(state.step===2){
   html+=`<p><strong>${escape(state.name)}</strong> · collection and report-export check</p>${facts()}<div class="demo-note"><strong>Load the recorded result</strong><p>The completed run is loaded from local evidence. No measurement process starts and no artificial progress or result values are generated.</p></div><div class="demo-actions">${button('run','Load recorded run')}</div>`;
  }else if(state.step===3){
   html+=`<p>Completed recording · ${escape(d.campaign)} · ${escape(d.date)}</p><div class="demo-results"><div><span>Received messages</span><strong>${number(d.received)}</strong></div><div><span>Delivery</span><strong>${number(d.delivery*100)}%</strong></div><div><span>p99 latency</span><strong>${number(d.p99_ms)} ms</strong></div></div><dl class="demo-result-details"><dt>Recorded middleware</dt><dd>${escape(d.middleware)}</dd><dt>Quality flags</dt><dd>${d.quality.length?escape(d.quality.join(', ')):'No reported quality flags'}</dd><dt>Interpretation</dt><dd>A functional check of one local condition, not a middleware ranking.</dd></dl><p class="demo-note">AoII is not inferred from these latency statistics. Explore the consumer model, or prepare a campaign with an explicit requirement for analysis.</p><div class="demo-actions">${button('report','Review report')}<a href="#measurement">Explore the AoII model</a></div>`;
  }else{
   html+=`<p>Keep the condition and provenance with the result. The source run completed report export; this browser can preview its recorded summary.</p>`;
   if(state.preview){
    html+=`<div class="demo-report" id="demo-report-preview"><div class="demo-report-heading"><strong>AoII Bench · recorded summary</strong><span>Preview</span></div><dl class="demo-result-details"><dt>Practice label</dt><dd>${escape(state.name)}</dd><dt>Source campaign</dt><dd>${escape(d.campaign)}</dd><dt>Recorded date</dt><dd>${escape(d.date)}</dd><dt>Condition</dt><dd>IMU · ${d.rate_hz} Hz · ${escape(d.middleware)} · ${escape(d.link)} · ${escape(d.qos)}</dd><dt>Results</dt><dd>${number(d.received)} received · ${number(d.delivery*100)}% delivery · p99 ${number(d.p99_ms)} ms</dd><dt>Report fingerprint</dt><dd><code>${escape(d.report_sha256.slice(0,16))}…</code></dd></dl></div><p class="small">Summary preview only. No file has been saved or downloaded. Data downloads remain disabled.</p><div class="demo-actions"><a class="button primary" data-quickstart href="#quickstart">Run on your computer</a>${button('restart','Try again',false)}</div>`;
   }else html+=`<div class="demo-actions">${button('preview','Preview report')}</div><p class="small">Previewing is local to the page; it does not create or download a report file.</p>`;
  }
  panel.innerHTML=html;
  document.querySelector('#demo-state').textContent=state.preview?'Report preview ready · no file saved':state.loaded?'Recorded result loaded · no live execution':state.checked?'Recorded host check reviewed':state.created?'Practice campaign created':'Ready to try · no installation';
  panel.querySelectorAll('[data-quickstart]').forEach(a=>a.onclick=()=>document.querySelector('#doc-quickstart').click());
  if(focus){
   const title=panel.querySelector('#demo-title');title.focus({preventScroll:true});
   const rect=title.getBoundingClientRect();
   if(rect.top<0||rect.bottom>innerHeight)title.scrollIntoView({block:'center',behavior:'instant'});
  }
 };
 root.addEventListener('submit',event=>{
  if(event.target.id!=='demo-create')return;event.preventDefault();
  const input=panel.querySelector('#demo-name'),name=input.value.trim();
  if(!name){input.setCustomValidity('Enter a short practice campaign name.');input.reportValidity();return;}
  state={...initial(),name,created:true,step:1,unlocked:1};render(true);
 });
 root.addEventListener('input',event=>{if(event.target.id==='demo-name')event.target.setCustomValidity('');});
 root.addEventListener('click',event=>{
  const nav=event.target.closest('[data-demo-step]');if(nav&&!nav.disabled){state.step=Number(nav.dataset.demoStep);render(true);return;}
  const action=event.target.closest('[data-demo-action]')?.dataset.demoAction;
  if(action==='check'&&state.created){state.checked=true;state.unlocked=Math.max(2,state.unlocked);}
  else if(action==='review'&&state.checked)state.step=2;
  else if(action==='run'&&state.checked){state.loaded=true;state.preview=false;state.step=3;state.unlocked=3;}
  else if(action==='report'&&state.loaded){state.step=4;state.unlocked=4;}
  else if(action==='preview'&&state.loaded)state.preview=true;
  else if(action==='restart')state=initial();
  else return;render(true);
 });
 document.querySelector('#demo-reset').onclick=()=>{state=initial();render(true);};
 document.querySelector('#demo-provenance').textContent=`Local functional check · ${d.date} · ${d.campaign} · ${d.middleware} · onboard · ${d.rounds} run`;
 render();
})();
