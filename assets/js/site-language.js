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
    document.querySelectorAll('a[href="index.html#finder"],a[href="/#finder"]').forEach(a=>a.href='finder.html');
    if(!/^\/ja(?:\/|$)/.test(location.pathname)){
      document.querySelectorAll('.lang__btn[data-lang="ja"]').forEach(btn=>btn.addEventListener('click',event=>{
        event.preventDefault();
        event.stopImmediatePropagation();
        const path=location.pathname.replace(/\.html$/,'');
        const stem=path==='/'||path==='/index'?'':path.replace(/^\//,'');
        const next=stem?('/ja/'+stem):'/ja/';
        try{localStorage.setItem('shiyou-lang','ja');}catch(e){}
        location.assign(next+location.search+location.hash);
      },true));
    }
    if(root.hasAttribute('data-lang-fallback')){
      let saved=(/^\/ja(?:\/|$)/.test(location.pathname)||/(?:^|\/)budget-ja(?:\.html)?$/.test(location.pathname))?'ja':'en';
      document.querySelectorAll('.lang__btn').forEach(btn=>btn.addEventListener('click',()=>setFallback(btn.dataset.lang)));
      setFallback(saved);
    }
    refresh();
    new MutationObserver(refresh).observe(root,{attributes:true,attributeFilter:['data-lang']});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();