/* Shared interface localization. Individual page renderers keep their own language hooks. */
(function(){
  const root=document.documentElement;
  const lang=()=>root.dataset.lang==='ja'?'ja':'en';
  function refresh(){
    const l=lang(),suffix=l==='ja'?'Ja':'En';
    root.lang=l;
    const list=document.querySelector('.inspire-bar__list');
    if(list && !list.querySelector('a[href^="budget"]:not([data-budget])')){
      let a=list.querySelector('a[data-budget]');
      if(!a){
        a=document.createElement('a');
        a.className='inspire-bar__btn';
        a.dataset.budget='true';
        const item=document.createElement('li');
        item.append(a);
        list.prepend(item);
      }
      a.href=l==='ja'?'budget-ja.html':'budget.html';
      a.textContent=l==='ja'?'旅行予算':'Travel Budget';
    }
    if(list){
      let a=list.querySelector('a[href="saved.html"]');
      if(!a){
        const item=document.createElement('li');
        a=document.createElement('a');a.className='inspire-bar__btn';a.href='saved.html';
        item.append(a);list.firstElementChild.after(item);
      }
      a.textContent=l==='ja'?'♥ 保存リスト':'♥ Saved';
      if(document.querySelector('#saved-list'))a.setAttribute('aria-current','page');
    }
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
      let saved='en';try{saved=localStorage.getItem('shiyou-lang')||'en';}catch(e){}
      document.querySelectorAll('.lang__btn').forEach(btn=>btn.addEventListener('click',()=>setFallback(btn.dataset.lang)));
      setFallback(saved);
    }
    refresh();
    new MutationObserver(refresh).observe(root,{attributes:true,attributeFilter:['data-lang']});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();