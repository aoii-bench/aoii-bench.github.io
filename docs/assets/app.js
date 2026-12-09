'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=(v,d=1)=>v===null||v===undefined?'Unavailable':Number(v).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
let printing=false;
const order=['Cyclone DDS','Fast DDS','Zenoh'],alphabetical=(a,b)=>a.rmw.localeCompare(b.rmw);
function toast(s){$('#toast').textContent=s;$('#toast').classList.add('visible');clearTimeout(window.toastTimeout);window.toastTimeout=setTimeout(()=>$('#toast').classList.remove('visible'),1800);}
function downloads(){const enabled=window.AOII_BENCH_CONFIG?.DATA_DOWNLOADS===true;$$('[data-download]').forEach(a=>{a.hidden=!enabled;if(enabled)a.href=a.dataset.href;else a.removeAttribute('href');if(a.dataset.unavailable==='true'){a.hidden=true;a.removeAttribute('href');}});}
$$('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{const value=document.getElementById(b.dataset.copy).textContent;try{try{if(!navigator.clipboard)throw Error();await navigator.clipboard.writeText(value);}catch(e){const t=document.createElement('textarea');t.value=value;t.style.cssText='position:fixed;left:0;top:0;opacity:0';document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();if(!ok)throw Error();}b.textContent='Copied';b.focus();toast('Command copied');setTimeout(()=>b.textContent='Copy',1600);}catch(e){toast('Select and copy the command text.');}}));
function keyboardTabs(selector,select){const buttons=$$(selector);buttons.forEach(b=>b.addEventListener('keydown',e=>{const visible=buttons.filter(t=>!t.hidden),i=visible.indexOf(b);let n;if(['ArrowRight','ArrowDown'].includes(e.key))n=(i+1)%visible.length;if(['ArrowLeft','ArrowUp'].includes(e.key))n=(i+visible.length-1)%visible.length;if(e.key==='Home')n=0;if(e.key==='End')n=visible.length-1;if(n!==undefined){e.preventDefault();select(visible[n]);visible[n].focus();}}));}
function docSelect(b){$$('[data-doc]').forEach(t=>{const active=t===b;t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;document.getElementById(t.dataset.doc).hidden=!active;});}
$$('[data-doc]').forEach(b=>b.addEventListener('click',()=>docSelect(b)));keyboardTabs('[data-doc]',docSelect);docSelect($('#doc-install'));
function showDocTarget(id) {
  const target = document.getElementById(id);
  const supplementary = target?.closest('#supplementary-results');
  if (supplementary) {
    supplementary.open = true;
    return target;
  }
  const panel = target?.closest('.docs-content > [role="tabpanel"]');
  if (!panel?.hidden) return;
  docSelect(document.getElementById(panel.getAttribute('aria-labelledby')));
  return target;
}
function docHash(){showDocTarget(location.hash.slice(1))?.scrollIntoView();}
window.addEventListener('hashchange',docHash);docHash();
window.addEventListener('load', () => {
  if (document.getElementById(location.hash.slice(1))?.closest('#supplementary-results')) docHash();
});
document.addEventListener('click', event => {
  const anchor = event.target.closest('a[href^="#"]');
  if (anchor) {
    const target = showDocTarget(anchor.hash.slice(1));
    if (target?.closest('#supplementary-results')) requestAnimationFrame(() => target.scrollIntoView());
  }
});
const gui={
  "live": {
    "src": "assets/studio-live.webp",
    "title": "AOII BENCH STUDIO · LIVE RUN",
    "alt": "Completed local condition with paired latency boundaries and final missing-sample counts.",
    "caption": "Completed measured campaign. Both clock boundaries use the same received samples. Missed publication slots remain visible."
  },
  "compare": {
    "src": "assets/studio-compare.webp",
    "title": "AOII BENCH STUDIO · RESULTS & COMPARE",
    "alt": "Matching RMW conditions overlaid in the native desktop, with outcomes and scheduled-sample counts.",
    "caption": "Completed local campaign. Compare three RMWs under the same payload, rate, QoS and duration. Preliminary observations on a shared WSL host."
  },
  "benchmark": {
    "src": "assets/gui-benchmark.webp",
    "title": "AOII BENCH STUDIO · BENCHMARK SETUP",
    "alt": "Native benchmark setup with workload and measurement target choices.",
    "caption": "Fresh native desktop capture. Configure the same workload catalog used by the CLI, then review the plan."
  },
  "hosts": {
    "src": "assets/gui-hosts.webp",
    "title": "AOII BENCH STUDIO · HOSTS",
    "alt": "Native desktop host selection, showing this computer with identities hidden.",
    "caption": "Fresh native desktop capture with privacy enabled. Automatic network discovery was disabled for this local session."
  },
  "reports": {
    "src": "assets/studio-reports.webp",
    "title": "AOII BENCH STUDIO · RUNS & REPORTS",
    "alt": "Native run management, saved campaigns and export actions.",
    "caption": "Completed campaign loaded: measured latency, missing-sample counts and execution outcome for every recorded condition."
  },
  "advanced": {
    "src": "assets/studio-advanced.webp",
    "title": "AOII BENCH STUDIO · ADVANCED",
    "alt": "Custom middleware, setup script and vendor XML configuration controls.",
    "caption": "Fresh native desktop capture. Explicit configurations stay separate from middleware defaults."
  }
};
const guiStage={benchmark:'benchmark',hosts:'benchmark',live:'live',compare:'compare',reports:'compare',advanced:'compare'};
function guiSelect(b){
  const view=b.dataset.gui,stage=guiStage[view],g=gui[view],tabs=$('.desktop-guide .gui-tabs');
  $('#gui-image').src=g.src;$('#gui-image').alt=g.alt;$('#gui-full').href=g.src;$('#gui-caption').textContent=g.caption;
  tabs.hidden=stage==='live';tabs.dataset.stage=stage;
  $$('[data-gui]').forEach(t=>{const active=t===b&&stage!=='live';t.hidden=stage==='live'||guiStage[t.dataset.gui]!==stage;t.id='gui-tab-'+t.dataset.gui;t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;});
  $('#gui-panel').setAttribute('aria-labelledby',stage==='live'?'tool-step-run':b.id);
  $$('[data-step]').forEach(t=>t.setAttribute('aria-pressed',String(t.dataset.step===stage)));
}
$$('[data-gui]').forEach(b=>b.addEventListener('click',()=>guiSelect(b)));keyboardTabs('[data-gui]',guiSelect);
$$('[data-step]').forEach(b=>b.addEventListener('click',()=>guiSelect($(`[data-gui="${b.dataset.step}"]`))));guiSelect($('[data-gui="benchmark"]'));
const video=$('#hero-video');$('#video-toggle').addEventListener('click',async()=>{try{if(video.paused)await video.play();else video.pause();}catch(e){toast('Open the full recording in your media player.');}});
function videoState(){$('#video-toggle').textContent=video.paused?'Play recorded run':'Pause recording';$('#video-toggle').setAttribute('aria-pressed',String(!video.paused));}video.addEventListener('play',videoState);video.addEventListener('pause',videoState);video.addEventListener('ended',videoState);

document.addEventListener('visibilitychange', () => {
  if (!document.hidden) return;
  video.pause();
  workflowVideo.pause();
});
$('#terminal-toggle').addEventListener('click',()=>{const b=$('#terminal-toggle'),play=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(play));b.textContent=play?'Pause transcript':'Play transcript';$('.terminal-demo img').src=play?'assets/terminal.svg':'assets/terminal-still.svg';});
const data=window.AOII_BENCH_RESULTS,paired=data.runs.filter(r=>r.metric==='paired_latency');let run=paired[0],condition=run.default_condition||run.rows[0].condition;
const choice=document.createElement('select');choice.id='local-dataset';choice.setAttribute('aria-label','Local result dataset');paired.forEach(r=>choice.add(new Option(r.date+' · '+r.label,r.id)));choice.addEventListener('change',()=>{run=paired.find(r=>r.id===choice.value);condition=run.default_condition||run.rows[0].condition;setupConditions();});$('.local-study .article-heading>div').append(choice);choice.hidden=paired.length<2;
function table(headers,rows,caption){return `<table class="result-table"><caption class="sr-only">${esc(caption)}</caption><thead><tr>${headers.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table>`;}
function setupConditions() {
  const options = [...new Map(run.rows.map(row => [row.condition, row.condition_label])).entries()]
    .sort(([a], [b]) => a.localeCompare(b, undefined, {numeric: true}));
  const isLocalCampaign = run.id === 'zz-local-campaign';
  const selector = $('#campaign-condition');
  selector.replaceChildren(...options.map(([value, label]) => new Option(
    isLocalCampaign ? label.replace(/ · reliable-10 · \d+ s$/, '') : label,
    value
  )));
  selector.value = condition;
  $('#local-campaign-context').textContent = isLocalCampaign
    ? `Jazzy on WSL · Reliable, Keep Last 10 · ${run.measure_seconds} s per run`
    : run.subtitle;
  $('#local-campaign-source').hidden = isLocalCampaign;
  $('#local-campaign-source').textContent = `${run.label} · ${run.date}`;
  $('#local-conditions').hidden = isLocalCampaign;
  $('#local-conditions').textContent = run.conditions.join(' · ');
  $('#local-data-link').dataset.href = run.data_file;
  $('#local-report-link').hidden = !run.report_file;
  if (run.report_file) $('#local-report-link').href = run.report_file;
  $('#local-ledger-link').dataset.unavailable = String(!isLocalCampaign);
  $('#local-caveat').hidden = isLocalCampaign;
  $('#local-caveat').textContent = run.caveat;
  downloads();
  renderLocal();
}
function renderLocal() {
  condition = $('#campaign-condition').value;
  const rows = run.rows.filter(row => row.condition === condition).sort(alphabetical);
  const distributions = run.id === 'zz-local-campaign'
    ? rows.map(row => window.RP_DISTRIBUTIONS.find(d => d.condition === condition && d.rmw === row.rmw)).filter(Boolean)
    : [];
  $('#distribution-panels').innerHTML = distributions.length
    ? distributions.map(d => `<figure><img src="${esc(d.asset)}" width="355" height="285" alt="${esc(d.rmw)} latency distribution"></figure>`).join('')
    : '<p>No distribution figures for this run.</p>';

  $('#local-table').innerHTML = table(
    ['Middleware', 'Planned p99<br>ms', 'Send p99<br>ms', 'p99 ratio', 'Never<br>published', 'Received /<br>scheduled'],
    rows.map(row => `<tr><td>${esc(row.rmw)}<small>${esc(row.observer || row.execution_status)}</small></td><td>${fmt(row.planned_p99_ms,3)}</td><td>${fmt(row.send_p99_ms,3)}</td><td>${fmt(row.p99_ratio,2)}×</td><td>${fmt(row.never_attempted,0)}</td><td>${fmt(row.received,0)} / ${fmt(row.scheduled,0)}</td></tr>`),
    'Paired latency and scheduled sample counts'
  );
  $('#local-counts').innerHTML = rows.map(row => `<div class="missing-panel">
    <h4>${esc(row.rmw)}</h4>
    <div class="missing-stack" role="img" aria-label="${fmt(row.received,0)} received, ${fmt(row.published_missing,0)} attempted but missing, ${fmt(row.never_attempted,0)} never published">
      <span class="received" style="width:${row.received/row.scheduled*100}%"></span>
      <span class="published-missing" style="width:${row.published_missing/row.scheduled*100}%"></span>
      <span class="never" style="width:${row.never_attempted/row.scheduled*100}%"></span>
    </div>
    <p>${fmt(row.missing,0)} / ${fmt(row.scheduled,0)} not received<br>${fmt(row.never_attempted,0)} never published, ${fmt(row.published_missing,0)} published but missing</p>
  </div>`).join('');
  renderTrace();
}
function showLocalView() {
  const selected = $('#local-view-picker').value;
  $$('[data-local-view]').forEach(panel => { panel.hidden = panel.id !== selected; });
  renderTrace();
}
$('#campaign-condition').addEventListener('change', renderLocal);
$('#local-view-picker').addEventListener('change', showLocalView);
function svg(w,h,s,label){return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label)}">${s}</svg>`;}
function txt(x,y,s,anchor='start',size=12){return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}">${esc(s)}</text>`;}
function themeColor(name){return getComputedStyle(document.documentElement).getPropertyValue(name).trim();}
function ln(x1,y1,x2,y2,c=themeColor('--chart-grid'),extra=''){return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" ${extra}/>`;}
function renderTrace() {
  if ($('#local-view-trace').hidden) return;
  const traces = (window.AOII_BENCH_TRACES || [])
    .filter(row => row.dataset_id === run.id && row.condition === condition).sort(alphabetical);
  const max = traces.reduce((highest, row) => Math.max(
    highest, ...row.planned.map(([, value]) => value), ...row.send.map(([, value]) => value)
  ), Number.EPSILON) * 1.08;
  $('#trace-chart').innerHTML = traces.length
    ? traces.map(row => tracePlot(row, max)).join('')
    : '<p>No per-sample traces for this condition.</p>';
  $('#trace-description').textContent = traces.length
    ? 'All plots share a latency scale. Display buckets retain measured extrema.'
    : '';
}
function tracePlot(row, max) {
  const duration = row.measure_seconds || run.measure_seconds;
  const w = 360, h = 235, left = 49, right = 17, top = 25, bottom = 46;
  const x = time => left + time / duration * (w - left - right);
  const y = latency => h - bottom - latency / max * (h - top - bottom);
  const digits = max < 1 ? 2 : max < 10 ? 1 : 0;
  let marks = txt(left, 15, 'Latency (ms)');
  for (let i = 0; i < 4; i++) {
    const value = max * i / 3;
    marks += ln(left, y(value), w - right, y(value)) + txt(left - 7, y(value) + 4, fmt(value, digits), 'end');
  }
  for (let i = 0; i <= 4; i++) {
    const time = duration * i / 4;
    marks += txt(x(time), h - 24, fmt(time, Number.isInteger(time) ? 0 : 1) + ' s', i === 4 ? 'end' : 'middle');
  }
  for (const [key, color] of [['planned', themeColor('--planned')], ['send', themeColor('--send')]]) {
    const points = row[key].map(([time, latency]) => x(time) + ',' + y(latency)).join(' ');
    marks += `<polyline class="${key}" fill="none" stroke="${color}" stroke-width="1.2" points="${points}"/>`;
  }
  marks += ln(left, h - 9, left + 18, h - 9, themeColor('--planned'), 'stroke-width="2"') +
    txt(left + 24, h - 5, 'Planned', 'start', 11) +
    ln(left + 100, h - 9, left + 118, h - 9, themeColor('--send'), 'stroke-width="2"') +
    txt(left + 124, h - 5, 'Send-time', 'start', 11);
  return `<figure><figcaption>${esc(row.rmw)}</figcaption>${svg(w, h, marks, row.rmw + ' actual paired latency time series')}</figure>`;
}
const hil = window.RP_FIGURE_STUDY.hil;
$('#consumer-caption').textContent =
  `Preliminary archive · ${hil.date} · ${hil.rows.length - hil.missing_outcomes} outcomes · ${hil.seeds} seeds`;
const wireless=data.runs.find(r=>r.id==='wireless');
function wirelessView(){const rows=[...wireless.rows].sort(alphabetical),w=printing?680:Math.max(320,$('#wireless-chart').clientWidth),h=135,L=95,R=65,x=v=>L+(w-L-R)*v/100;let s='';rows.forEach((r,i)=>{const y=25+i*40,v=r.received/r.scheduled*100;s+=txt(0,y+4,r.rmw)+ln(L,y,w-R,y,themeColor('--chart-grid'),'stroke-width="7"')+ln(L,y,x(v),y,themeColor('--wireless-bar'),'stroke-width="7"')+txt(w,y+4,fmt(v,1)+'%','end');});$('#wireless-chart').innerHTML=svg(w,h,s,'Received as a percentage of all scheduled publications');$('#wireless-table').innerHTML=table(['Middleware','Attempted','Received','Scheduled'],rows.map(r=>`<tr><td>${esc(r.rmw)}</td><td>${fmt(r.attempted,0)}</td><td>${fmt(r.received,0)}</td><td>${fmt(r.scheduled,0)}</td></tr>`),'Historical wireless counts');}
const observer=window.AOII_BENCH_OBSERVER,conditions=[...new Map(observer.conditions.map(r=>[r.platform+'|'+r.workload+'|'+r.rate_hz,r])).entries()];$('#observer-condition').innerHTML=conditions.map(([k,r])=>`<option value="${esc(k)}">${esc(r.platform)} · ${esc(r.workload.replace('image-1280x720-mono8','mono image'))} · ${r.rate_hz} Hz</option>`).join('');
function renderObserver(){const rows=observer.conditions.filter(r=>[r.platform,r.workload,r.rate_hz].join('|')===$('#observer-condition').value).sort(alphabetical),w=printing?680:Math.max(320,$('#observer-chart').clientWidth),h=190,L=96,R=67,min=-.6,max=1.8,x=v=>L+(w-L-R)*(v-min)/(max-min);let s='';for(const v of [-.6,0,.6,1.2,1.8])s+=ln(x(v),10,x(v),145,v===0?themeColor('--chart-connector'):themeColor('--chart-grid'))+txt(x(v),166,fmt(v,1),'middle',10);rows.forEach((r,i)=>{const y=35+i*42;s+=txt(0,y+4,r.rmw,undefined,12);r.cpu_delta_pp.forEach((v,j)=>{s+=`<circle class="dot" cx="${x(v)}" cy="${y+(j-1)*6}" r="3.2" fill="${themeColor('--observer-dot')}"/>`;});s+=txt(w,y+4,fmt(r.cpu_median_pp,1)+' pp','end',12);});$('#observer-chart').innerHTML=svg(w,h,s,'Paired worker CPU differences in percentage points');}
$('#observer-condition').addEventListener('change',renderObserver);
const extraRuns=data.runs.filter(r=>r.metric!=='paired_latency'&&r.id!==wireless.id);
if(extraRuns.length){const target=$('#additional-results');target.hidden=false;target.innerHTML='<h3>Additional measured datasets</h3>'+extraRuns.map(r=>'<h4>'+esc(r.label)+'</h4><p>'+esc(r.date+' · '+r.subtitle)+'</p><p>'+esc(r.conditions.join('. '))+'</p>'+table(['Middleware','Planned p99 (ms)','Received','Scheduled'],[...r.rows].sort(alphabetical).map(row=>`<tr><td>${esc(row.rmw)}</td><td>${fmt(row.planned_p99_ms,3)}</td><td>${fmt(row.received,0)}</td><td>${fmt(row.scheduled,0)}</td></tr>`),r.label)+'<p>'+esc(r.table_note+' '+r.caveat)+'</p><p><a data-download data-href="'+esc(r.data_file)+'" hidden>Download dataset</a></p>').join('');}
const supplementaryDetails=$('#supplementary-results');
supplementaryDetails.addEventListener('toggle',()=>{if(supplementaryDetails.open)requestAnimationFrame(()=>{wirelessView();renderObserver();});});
let supplementaryOpenBeforePrint=null;
window.addEventListener('beforeprint',()=>{if(supplementaryOpenBeforePrint===null)supplementaryOpenBeforePrint=supplementaryDetails.open;supplementaryDetails.open=true;printing=true;wirelessView();renderObserver();});
window.addEventListener('afterprint',()=>{printing=false;if(supplementaryOpenBeforePrint!==null)supplementaryDetails.open=supplementaryOpenBeforePrint;supplementaryOpenBeforePrint=null;wirelessView();renderObserver();});
setupConditions();showLocalView();wirelessView();renderObserver();downloads();window.addEventListener('resize',()=>{wirelessView();renderObserver();});
window.addEventListener('aoii-themechange',()=>{renderTrace();wirelessView();renderObserver();});
