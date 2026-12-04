'use strict';
document.addEventListener('DOMContentLoaded',()=>document.querySelectorAll('[data-download]').forEach(a=>{
 const enabled=window.AOII_BENCH_CONFIG?.DATA_DOWNLOADS===true;a.hidden=!enabled;
 if(enabled)a.href=a.dataset.href;else a.removeAttribute('href');
}));
