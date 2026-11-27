"use strict";
const $ = selector => document.querySelector(selector);
const escapeHTML = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg>';
const state = {query:'',category:'全部赛事',level:'all'};
const localCoverReview = location.protocol === 'file:' || ['localhost','127.0.0.1','[::1]'].includes(location.hostname);
const grid = $('#competition-grid'), dialog = $('#detail-dialog');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let lastTrigger = null, savedScroll = 0, closeTimer;
function coverMarkup(c){
 const cover=officialCovers[c.id];
 if(cover.license==='approved'||cover.kind==='text'||localCoverReview)return `<img class="official-cover" src="assets/competition-covers/${cover.file}" alt="${escapeHTML(c.name)}常设封面" width="1200" height="900" loading="lazy" decoding="sync">`;
 return `<span class="cover-placeholder"><strong>${escapeHTML(cover.shortLabel)}</strong><span>${escapeHTML(cover.theme)}</span></span>`;
}
// Frame the existing art using its measured logo bounds. Keep public fallback text intact.
function framedCover(c) {
 const markup=coverMarkup(c), cover=officialCovers[c.id];
 if (!markup.startsWith('<img')) return markup;
 const [width,height]=cover.visualBounds, [x,y]=cover.visualCenter;
 return `<span class="archive-mark" style="--ratio:${width/height};--sheet:${100*cover.width/width}%;--cx:${-100*x/cover.width}%;--cy:${-100*y/cover.height}%"><span>${markup}</span></span>`;
}
function officialEntry(c,detail=false){
 if(c.id==='huacan')return detail?'<button type="button" class="button" disabled>官网连接异常 · 暂停访问</button>':'<button class="official-status" data-detail="huacan">官网安全说明 !</button>';
 return `<a ${detail?'class="button primary"':''} href="${escapeHTML(c.url)}" target="_blank" rel="noopener noreferrer" aria-label="打开${escapeHTML(c.name)}${c.id==='beijing'?'历史官方通知':'官网'}（新标签页）">${c.id==='beijing'?'历史官方通知':detail?'前往官方网站':'官方网站'} ${arrow}</a>`;
}
function filteredCompetitions(){const terms=state.query.toLowerCase().trim().split(/\s+/).filter(Boolean);return competitions.filter(c=>(state.category==='全部赛事'||c.tags.includes(state.category))&&(state.level==='all'||state.level==='unverified')&&terms.every(t=>[c.name,c.short,c.keywords,c.intro,...c.tags].join(' ').toLowerCase().includes(t)));}
function render(animateLayout = false){
 grid.dispatchEvent(new Event("archive-before-render"));
 grid.querySelectorAll(".leaving").forEach(card=>card.remove());
 const oldCards = [...grid.children];
 const previous = new Map();
 if (animateLayout === true && !reduced.matches) {
  for (const card of grid.querySelectorAll(".competition:not(.leaving)")) {
   previous.set(card.dataset.id, card.getBoundingClientRect());
  }
 }
 const results=filteredCompetitions();
 grid.innerHTML=results.map(c=>{
  const number=String(competitions.indexOf(c)+1).padStart(2,'0');
  return `<article class="competition" data-id="${c.id}">
   <div class="archive-index"><b>${number}</b><small>/ ${String(competitions.length).padStart(2,'0')}</small></div>
   <div class="card-info"><div class="card-topline">${c.tags.slice(0,2).map(escapeHTML).join(' · ')}${c.extension?' · 扩展赛事':''}</div>
   <h3>${escapeHTML(c.name)}</h3><div class="card-summary"><p>${escapeHTML(c.short)}</p>${c.id==='huacan'?'<p class="card-safety">官网证书异常 · 请勿绕过安全警告</p>':''}</div>
   <div class="card-bottom"><button type="button" class="archive-detail" data-detail="${c.id}" aria-label="了解赛事：${escapeHTML(c.name)}">了解赛事 <span aria-hidden="true">→</span></button>${officialEntry(c)}</div></div>
   <div class="archive-art" aria-hidden="true">${framedCover(c)}</div></article>`;
 }).join('');
 $('#result-count').innerHTML=`<strong>${String(results.length).padStart(2,'0')}</strong> 项赛事`;
 $('#empty-state').hidden=results.length!==0;
 document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===state.category)));
 if (animateLayout === true && !reduced.matches && typeof Element.prototype.animate === 'function') {
  const placements = Array.from(grid.children, card => ({
   card, old: previous.get(card.dataset.id), next: card.getBoundingClientRect()
  }));
  const remaining = new Set(results.map(c=>c.id));
  const origin = grid.getBoundingClientRect();
  for (const card of oldCards) {
   if (remaining.has(card.dataset.id)) continue;
   const box = previous.get(card.dataset.id);
   if (!box || box.bottom < 0 || box.top > innerHeight) continue;
   card.inert = true;
   card.setAttribute('aria-hidden','true');
   card.classList.add('leaving');
   Object.assign(card.style,{position:'absolute',left:(box.left-origin.left)+'px',top:(box.top-origin.top)+'px',width:box.width+'px',height:box.height+'px',pointerEvents:'none',zIndex:1});
   grid.append(card);
   const exit=card.animate([{opacity:1},{opacity:0,transform:'translateY(5px)'}],{duration:180,fill:'forwards'});
   exit.onfinish=()=>card.remove();
  }
  for (const {card, old, next} of placements) {
   if (next.bottom < 0 || next.top > innerHeight) continue;
   const dx = old ? old.left - next.left : 0;
   const dy = old ? old.top - next.top : 12;
   if (old && !dx && !dy) continue;
   card.animate([
    {transform: `translate(${dx}px,${dy}px)`, opacity: old ? 1 : .35},
    {transform: 'none', opacity: 1}
   ], {duration: 240, easing: 'cubic-bezier(.2,.75,.22,1)'});
  }
 }

}
function reset(animateLayout = false){Object.assign(state,{query:'',category:'全部赛事',level:'all'});$('#search').value='';$('#level').value='all';render(animateLayout);}
function openDetails(id,trigger){
 const c=competitions.find(c=>c.id===id);if(!c)return;
 lastTrigger=trigger;savedScroll=scrollY;clearTimeout(closeTimer);dialog.classList.remove('closing');
 const cover=officialCovers[id];
 $('#detail-content').innerHTML=`<div class="detail-heading"><span class="mono">${escapeHTML(c.en)}${c.extension?' / 扩展赛事':''}</span><h2 id="detail-title">${escapeHTML(c.name)}</h2><p class="detail-tags">${c.tags.map(escapeHTML).join(' / ')}</p></div><div class="detail-body">${id==='huacan'?'<p class="link-health"><strong>官网安全提示</strong><br>原工程 2026.10.20 核验：官网证书域名不匹配，访问安全性待核实。请勿绕过浏览器证书警告；确认安全入口前，暂停通过此网站报名或提交信息。此处保留历史记录，不表示当前已重新验证。</p>':''}<p class="detail-intro">${escapeHTML(c.intro)}</p><dl class="detail-fields"><div><dt>01 / 主要竞赛方向</dt><dd>${escapeHTML(c.directions)}</dd></div><div><dt>02 / 参考赛事等级</dt><dd>待原始汇总文档核对。本站不推定 A / B 类或校内认定等级；赛事等级以当届官方要求及所在学校认定为准。</dd></div><div><dt>03 / 时间与历史日程</dt><dd>${escapeHTML(c.time)}</dd></div><div><dt>04 / 备赛建议</dt><dd>${escapeHTML(c.prep)}</dd></div></dl><p class="detail-note">本页不是实时招募信息，方向标签不等同于官方赛道。具体时间、赛制、资格、AIGC 工具使用及版权要求请核对当届规则。</p>${officialEntry(c,true)}<p class="detail-check">原工程链接核验记录（2026.10.19）：${escapeHTML(c.status)}。<br>原始地址：${escapeHTML(c.url)}</p><details class="cover-provenance"><summary>封面来源与使用说明</summary><p>${escapeHTML(cover.description)}。<a href="${escapeHTML(cover.page)}" target="_blank" rel="noopener noreferrer">来源网页 ↗</a><br>${cover.license==='pending'?'转载许可待确认，仅在本机预览时显示第三方标识；公开域名自动使用文字展板。':cover.license==='approved'?'本站已获授权展示此封面。':'无年份、届次或报名日期的原创文字展板。'}</p></details></div>`;
 document.body.style.top=`-${savedScroll}px`;document.body.style.position='fixed';document.body.style.width='100%';document.body.classList.add('modal-open');dialog.showModal();dialog.scrollTop=0;$('.dialog-close').focus({preventScroll:true});
}
function closeDetails(){if(!dialog.open||dialog.classList.contains('closing'))return;dialog.classList.add('closing');closeTimer=setTimeout(()=>dialog.close(),reduced.matches?0:180);}
grid.addEventListener('click',e=>{const b=e.target.closest('[data-detail]');if(b)openDetails(b.dataset.detail,b);});
grid.addEventListener('error',e=>{if(e.target.matches('.official-cover'))e.target.outerHTML='<span class="cover-placeholder"><strong>封面暂不可用</strong><span>赛事资料仍可查看</span></span>';},true);
$('.dialog-close').addEventListener('click',closeDetails);
dialog.addEventListener('cancel',e=>{e.preventDefault();closeDetails();});
dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDetails();});
dialog.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();closeDetails();}if(e.key==='Tab'){const controls=[...dialog.querySelectorAll('button:not(:disabled),a[href],summary')].filter(el=>el.getClientRects().length&&(!el.closest('details:not([open])')||el.tagName==='SUMMARY'));const first=controls[0],last=controls.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}});
dialog.addEventListener('close',()=>{dialog.classList.remove('closing');document.body.classList.remove('modal-open');document.body.style.position='';document.body.style.top='';document.body.style.width='';scrollTo({top:savedScroll,behavior:'instant'});lastTrigger?.focus({preventScroll:true});});
$('#search').addEventListener('input',e=>{state.query=e.target.value;render(true);});
$('#level').addEventListener('change',e=>{state.level=e.target.value;render(true);});
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{state.category=b.dataset.filter;render(true);}));
function selectDirection(category){
 Object.assign(state,{category,level:'all',query:''});$('#search').value='';$('#level').value='all';render(true);$('#competitions').scrollIntoView({behavior:reduced.matches?'instant':'smooth'});
}
$('#reset-filters').addEventListener('click',()=>reset(true));$('#empty-reset').addEventListener('click',()=>{reset();$('#search').focus();});
render();
