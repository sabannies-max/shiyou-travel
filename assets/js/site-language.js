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