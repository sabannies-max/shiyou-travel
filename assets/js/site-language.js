/* Shared interface localization. Individual page renderers keep their own language hooks. */
(function(){
  const root=document.documentElement;
  const lang=()=>root.dataset.lang==='ja'?'ja':'en';
  function refresh(){
    const l=lang(),suffix=l==='ja'?'Ja':'En';
    root.lang=l;
    document.querySelectorAll('[data-label-en][data-label-ja]').forEach(el=>{el.textContent=el.dataset['label'+suffix];});
    document.querySelectorAll('[data-placeholder-en][data-placeholder-ja]').forEach(el=>{el.placeholder=el.dataset['placeholder'+suffix];});
    document.querySelectorAll('[data-aria-en][data-aria-ja]').forEach(el=>{el.setAttribute('aria-label',el.dataset['aria'+suffix]);});
    const title=document.querySelector('title[data-title-en][data-title-ja]');
    if(title)document.title=title.dataset['title'+suffix];
    const dialog=document.querySelector('.trail-map-preview');
    if(dialog)dialog.setAttribute('aria-label',l==='ja'?'ルート地図の拡大表示':'Enlarged trail map');
  }
  function setFallback(value){
    const l=value==='ja'?'ja':'en';
    root.dataset.lang=l;
    try{localStorage.setItem('shiyou-lang',l);}catch(e){}
    document.querySelectorAll('.lang__btn').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.lang===l)));
    refresh();
  }
  function init(){
    if(root.hasAttribute('data-lang-fallback')){
      let saved='en';try{saved=localStorage.getItem('shiyou-lang')||(navigator.language.toLowerCase().startsWith('ja') ? 'ja' : 'en');}catch(e){}
      document.querySelectorAll('.lang__btn').forEach(btn=>btn.addEventListener('click',()=>setFallback(btn.dataset.lang)));
      setFallback(saved);
    }
    refresh();
    const quick=document.querySelector('.quick-directory__row');
    if(quick){
      const planner=document.createElement('a');planner.className='global-planner-link';planner.href='planner.html';planner.innerHTML='<span class="en">Trip planner</span><span class="ja">旅の計画ツール</span>';if(location.pathname.match(/\/planner(?:\.html)?\/?$/))planner.setAttribute('aria-current','page');quick.insertBefore(planner,quick.firstChild);
      const button=document.createElement('button');
      button.type='button';button.className='quick-directory__expand';button.setAttribute('aria-expanded','false');
      button.innerHTML='<span class="en">Quick links</span><span class="ja">よく使うページ</span><span aria-hidden="true" class="quick-directory__chevron">⌄</span>';
      const simple=quick.querySelector('.simple-view');
      quick.insertBefore(button,quick.firstChild);
      quick.classList.add('quick-directory__compact');
      button.addEventListener('click',()=>{const open=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',String(open));quick.classList.toggle('quick-directory__expanded',open);});
    }
    const toggle=document.querySelector('.simple-view');
    if(toggle){let simple=false;try{simple=localStorage.getItem('shiyou-simple')==='1';}catch(e){} function apply(){root.classList.toggle('simple-view-on',simple);toggle.setAttribute('aria-pressed',String(simple));} apply();toggle.addEventListener('click',()=>{simple=!simple;try{localStorage.setItem('shiyou-simple',simple?'1':'0');}catch(e){}apply();});}
    new MutationObserver(refresh).observe(root,{attributes:true,attributeFilter:['data-lang']});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
/* Shared traveller favourites — separate from Shiyou's curated recommendations. */
(function(){const key='shiyou-traveller-favourites-v1';let ids=[];let available=true;try{const stored=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(stored))ids=stored.filter(x=>typeof x==='string');}catch{available=false;}
function sync(){document.querySelectorAll('[data-traveller-save]').forEach(b=>{const on=ids.includes(b.dataset.travellerSave);b.setAttribute('aria-pressed',String(on));const ja=document.documentElement.dataset.lang==='ja';b.textContent=ja?(on?'♥ 保存済み':'♡ お気に入りに保存'):(on?'♥ Saved':'♡ Save place');});}
function update(id){ids=ids.includes(id)?ids.filter(x=>x!==id):[...ids,id];try{localStorage.setItem(key,JSON.stringify(ids));}catch{available=false;}sync();window.dispatchEvent(new Event('shiyou-favourites-changed'));return ids.includes(id);}
window.ShiyouSaves={list:()=>ids.slice(),toggle:update,available:()=>available,sync};document.addEventListener('click',e=>{const b=e.target.closest?.('[data-traveller-save]');if(b){update(b.dataset.travellerSave);if(!available){const status=document.getElementById('home-save-status');if(status)status.textContent=document.documentElement.dataset.lang==='ja'?'ブラウザに保存できませんでした':'Browser storage is unavailable';}}});
function init(){sync();const grid=document.getElementById('destination-grid');if(grid)new MutationObserver(sync).observe(grid,{childList:true});new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['data-lang']});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();window.addEventListener('storage',e=>{if(e.key===key||e.key===null){try{const next=JSON.parse(localStorage.getItem(key)||'[]');ids=Array.isArray(next)?next.filter(x=>typeof x==='string'):[];sync();window.dispatchEvent(new Event('shiyou-favourites-changed'));}catch{}}});})();
