document.addEventListener('DOMContentLoaded', () => {
  const key='shiyou-wishlist-v1', $=s=>document.querySelector(s);
  const tr=(en,ja)=>document.documentElement.dataset.lang==='ja'?ja:en;
  const list=$('#wish-list'), kind=$('#kind'), country=$('#country'), city=$('#city');
  const items=new Map(), extras=[
  {
    "id": "experience-full-moon-party",
    "en": "Full Moon Party",
    "ja": "フルムーンパーティー",
    "country": "Thailand",
    "city": "Koh Phangan"
  },
  {
    "id": "experience-vang-vieng-tubing",
    "en": "Vang Vieng Tubing",
    "ja": "バンビエン・チュービング",
    "country": "Laos",
    "city": "Vang Vieng"
  },
  {
    "id": "experience-jungle-parties",
    "en": "Jungle parties",
    "ja": "ジャングルパーティー",
    "country": "Thailand",
    "city": "Koh Phangan"
  },
  {
    "id": "experience-party-hostel-pub-crawls",
    "en": "Party hostel pub crawls",
    "ja": "パーティーホステルのパブクロール",
    "country": "Thailand",
    "city": "Bangkok & Chiang Mai"
  },
  {
    "id": "experience-hai-van-pass",
    "en": "Hai Van Pass",
    "ja": "ハイヴァン峠",
    "country": "Vietnam",
    "city": "Hai Van Pass"
  },
  {
    "id": "experience-ha-giang-loop",
    "en": "Ha Giang Loop",
    "ja": "ハザン・ループ",
    "country": "Vietnam",
    "city": "Ha Giang"
  },
  {
    "id": "experience-thakhek-loop",
    "en": "Thakhek Loop",
    "ja": "ターケーク・ループ",
    "country": "Laos",
    "city": "Thakhek"
  },
  {
    "id": "experience-laos-vietnam-mountain-passes",
    "en": "Laos–Vietnam mountain passes",
    "ja": "ラオス・ベトナムの山岳峠",
    "country": "Laos / Vietnam",
    "city": "Border region"
  }
];
  const stayId=s=>s.savedId||'stay-'+(s.city+'-'+s.name).toLowerCase().replace(/[^a-z0-9]+/g,'-');
  if(typeof STAYS!=='undefined') for(const s of STAYS){
    const id=stayId(s);
    items.set(id,{id,kind:'stay',en:s.name,ja:s.name,city:s.city,country:s.country});
  }
  if(typeof TOURS!=='undefined') for(const t of TOURS){
    const id='tour-'+t.id;
    items.set(id,{id,kind:'play',en:t.en.name,ja:t.ja.name,city:t.en.where.split(',')[0].replace('Ha Giang City','Ha Giang'),country:TOUR_REGIONS.find(r=>r.k===t.region)?.en||t.region});
  }
  extras.forEach(x=>items.set(x.id,{...x,kind:'play'}));
  const notice=$('#notice')||document.createElement('p');
  if(!list){
    const bar=document.createElement('nav');
    bar.className='wish-row container';
    bar.innerHTML='<a href="stays.html"><span class="en">Stays</span><span class="ja">泊まる</span></a><a href="tours.html"><span class="en">Activities</span><span class="ja">遊ぶ</span></a><button type="button" onclick="event.stopPropagation();location.assign(&quot;saved.html&quot;)">♥ <span class="en">Saved</span><span class="ja">保存済み</span> <span data-total></span></button>';
    notice.setAttribute('role','status');
    bar.append(notice);
    $('#main').prepend(bar);
  }
  const retiredStayIds = new Set([
    "stay-bali-lay-day-uluwatu-surf-party-hostel",
    "stay-gili-lombok-atlas-gili-trawangan",
    "stay-bali-rhythm-rumble",
    "stay-kurokawa-kurokawaso",
    "stay-kurokawa-shinmei-kan",
    "stay-kurokawa-ikoi-ryokan"
  ]);
  const activeSavedId = id => typeof id === 'string' && !retiredStayIds.has(id);
  function read(){
    try{
      const ids=JSON.parse(localStorage.getItem(key)||'[]');
      if(Array.isArray(ids))return new Set(ids.filter(activeSavedId));
    }catch{}
    return null;
  }
  function warn(){
    notice.textContent=tr('Storage unavailable. Enable site data to save.','保存できません。ブラウザでサイトデータを許可してください。');
    notice.scrollIntoView({block:'center'});
  }
  function heart(card,x){
    if(!x)return;
    let b=card.querySelector('.wish-heart');
    if(!b){
      b=document.createElement('button');
      b.type='button';
      b.className='wish-heart';
      card.append(b);
      b.onclick=e=>{
        e.stopPropagation();
        const ids=read();
        if(!ids)return warn();
        if(ids.has(x.id))ids.delete(x.id);else ids.add(x.id);
        try{localStorage.setItem(key,JSON.stringify([...ids]));}catch{return warn()}
        const next=card.nextElementSibling||card.previousElementSibling;
        refresh();
        if(list)(document.getElementById(next?.id)?.querySelector('button')||kind).focus({preventScroll:true});
      };
    }
    const on=saved.has(x.id);
    b.textContent=on?'♥':'♡';
    b.setAttribute('aria-pressed',String(on));
    b.setAttribute('aria-label',(on?tr('Remove ','保存解除 '):tr('Save ','保存 '))+tr(x.en,x.ja));
  }
  const label=k=>k==='stay'?tr('Stay','泊まる'):tr('Activity','遊ぶ');
  function options(el,title,values,format=v=>v){
    const previous=el.value;
    el.setAttribute('aria-label',title);
    el.replaceChildren(new Option(title,''),...[...new Set(values)].sort().map(v=>new Option(format(v),v)));
    el.value=values.includes(previous)?previous:'';
  }
  function draw(){
    let rows=[...saved].reverse().map(id=>items.get(id)).filter(Boolean);
    options(kind,tr('All types','すべて'),['stay','play'],label);
    if(kind.value)rows=rows.filter(x=>x.kind===kind.value);
    options(country,tr('All countries','すべての国'),rows.map(x=>x.country));
    if(country.value)rows=rows.filter(x=>x.country===country.value);
    options(city,tr('All cities & areas','すべての都市・地域'),rows.map(x=>x.city));
    if(city.value)rows=rows.filter(x=>x.city===city.value);
    list.replaceChildren();
    notice.textContent=rows.length?'':saved.size?tr('No matches. Try all types.','該当なし。「すべて」を選んでください。'):tr('Tap ♡ on a stay or activity to start your list.','宿や体験の ♡ を押すと、ここに保存されます。');
    for(const x of rows){
      const card=document.createElement('article');
      card.id='saved-'+x.id;
      card.className='wish-card '+x.kind;
      const a=document.createElement('a'), tag=document.createElement('small'), place=document.createElement('p');
      tag.textContent=label(x.kind);
      a.href=(x.kind==='stay'?'stays.html':'tours.html')+'#'+x.id;
      a.textContent=tr(x.en,x.ja)+' ↗';
      place.textContent=x.city+' · '+x.country;
      card.append(tag,a,place);
      heart(card,x);
      list.append(card);
    }
  }
  let saved;
  function refresh(){
    saved=read();
    const failed=!saved;
    saved ||= new Set();
    document.querySelectorAll('[data-total]').forEach(n=>n.textContent=' '+saved.size);
    if(list)draw();
    else document.querySelectorAll('.stay-card,.tour[data-region],.social-card').forEach(c=>{
      if(c.matches('.stay-card'))c.id=stayId(STAYS[c.dataset.i]);
      heart(c,items.get(c.id));
    });
    if(failed)warn();
  }
  if(list){
    kind.onchange=()=>{country.value=city.value='';draw()};
    country.onchange=()=>{city.value='';draw()};
    city.onchange=draw;
  }
  for(const el of document.querySelectorAll('#stay-list,#tours-grid'))new MutationObserver(refresh).observe(el,{childList:true});
  new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['data-lang']});
  addEventListener('storage',refresh);
  addEventListener('pageshow',refresh);
  refresh();
  if(items.has(location.hash.slice(1)))requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView({block:'center'}));
});