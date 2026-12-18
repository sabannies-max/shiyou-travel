/* Generate the public, script-free site search index from current source files.
   Run from the repository root: node scripts/build-search-index.cjs
   Do not index private notebooks, hidden draft data, or external URLs. */
function makeIndex(read) {
  const PAGES = ['index.html','shop.html','checklist.html','plan.html','map.html','stays.html','tours.html','notes.html','about.html','safety.html','guides.html','recommend.html','backpacking.html','airlines.html'];
  const entities = {amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' ',mdash:'—',ndash:'–',hellip:'…',rsquo:'’',lsquo:'‘',rdquo:'”',ldquo:'“',copy:'©',reg:'®',trade:'™',hearts:'♥',rarr:'→',middot:'·'};
  const norm = s => String(s || '').replace(/\s+/g,' ').trim();
  function decode(s) { return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi,(all,key)=>{if(key[0]!=='#')return entities[key.toLowerCase()]||all;const n=key[1].toLowerCase()==='x'?parseInt(key.slice(2),16):Number(key.slice(1));return n>0&&n<=0x10ffff?String.fromCodePoint(n):all;}); }
  function attr(tag,name) { const r=new RegExp('\\s'+name+'\\s*=\\s*(?:"([^"]*)"|\\x27([^\\x27]*)\\x27|([^\\s>]+))','i').exec(tag);return r?decode(r[1]||r[2]||r[3]||''):''; }
  function add(rows,page,title,id,head,heading,en,ja) { en=norm(en);ja=norm(ja);if(!en&&!ja)return;rows.push([page,title,id||'',head?1:0,heading.en||'',heading.ja||'',en||ja,ja||en]); }
  const blocks=new Set('h1 h2 h3 h4 p li td summary dt dd figcaption'.split(' '));
  const skip=new Set('header nav footer script style svg template noscript iframe'.split(' '));
  const voids=new Set('area base br col embed hr img input link meta param source track wbr'.split(' '));
  function staticRows() {
    let rows=[];
    for(const page of PAGES) {
      let html=read(page), title=norm(decode((/<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)||[])[1]||page).split(/ [—-] /)[0]);
      html=html.replace(/<!--[\s\S]*?-->/g,'').replace(/<(script|style|svg|template|noscript|iframe)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,'');
      let stack=[],heading={en:'',ja:''};
      function close() {const n=stack.pop();if(!n||!n.block||n.childBlock||n.skip)return;let en=norm(n.en.join(' ')),ja=norm(n.ja.join(' '));if(/^h[1-4]$/.test(n.tag))heading={en:en||ja,ja:ja||en};add(rows,page,title,n.id,/^h[1-4]$/.test(n.tag),heading,en,ja);}
      const re=/<(?:[^"'<>]|"[^"]*"|'[^']*')*>|[^<]+|</g;
      for(const match of html.matchAll(re)) {
        const tok=match[0];if(tok[0]!=='<'||tok==='<') {const current=stack[stack.length-1];if(!current||current.skip)continue;const t=norm(decode(tok));if(!t)continue;for(const n of stack)if(n.block&&!n.skip){if(current.lang!=='ja')n.en.push(t);if(current.lang!=='en')n.ja.push(t);}continue;}
        const closing=/^<\/\s*([a-z0-9:-]+)/i.exec(tok);if(closing){const tag=closing[1].toLowerCase(),i=stack.map(n=>n.tag).lastIndexOf(tag);if(i>=0)while(stack.length>i)close();continue;}
        const open=/^<\s*([a-z0-9:-]+)/i.exec(tok);if(!open)continue;const tag=open[1].toLowerCase();if(voids.has(tag)||/\/>$/.test(tok))continue;
        const prev=stack[stack.length-1],classes=attr(tok,'class').split(/\s+/),lang=classes.includes('en')?'en':classes.includes('ja')?'ja':prev?.lang||'',ignored=!!prev?.skip||skip.has(tag)||classes.some(c=>['inspire-bar','skip-link','sitesearch'].includes(c));
        const n={tag,lang,skip:ignored,id:attr(tok,'id')||prev?.id||'',block:blocks.has(tag)||classes.includes('stay-card__name'),childBlock:false,en:[],ja:[]};
        if(n.block&&!n.skip)for(const a of stack)if(a.block)a.childBlock=true;
        stack.push(n);
      }
      while(stack.length)close();
    }
    return unique(rows);
  }
  function unique(rows) {let seen=new Set();return rows.filter(r=>{let key=r[0]+'|'+r[2]+'|'+r[6]+'|'+r[7];if(seen.has(key))return false;seen.add(key);return true;});}
  function dynamicRows() {
    let rows=[];
    const get=(file,names,cut)=>{let src=read('assets/js/'+file);if(cut)src=src.slice(0,src.indexOf(cut));return new Function(src+'\nreturn {'+names.join(',')+'};')();};
    const words=v=>typeof v==='string'?v:Array.isArray(v)?v.map(words).join(' '):v&&typeof v==='object'?Object.values(v).map(words).join(' '):'';
    const pair=(page,title,id,en,ja,extraEn='',extraJa='')=>add(rows,page,title,id,true,{en:'',ja:''},words(en)+' '+extraEn,words(ja)+' '+extraJa);
    const route=get('routes.js',['EUROPE_ROUTES','ASIA_ROUTES','JAPAN_PLACES','JAPAN_ITINERARIES']);
    const free=get('free-guide-notes.js',['EXISTING_FAVOURITE_GUIDES','FREE_GUIDE_NOTES']);
    const pg=get('place-guide.js',['PLACE_GUIDE']).PLACE_GUIDE;
    const guides=[...route.EUROPE_ROUTES,...route.ASIA_ROUTES,...route.JAPAN_PLACES,...route.JAPAN_ITINERARIES,...Object.values(free.EXISTING_FAVOURITE_GUIDES)];
    for(const p of guides){const g=pg[p.id]||{},d=free.FREE_GUIDE_NOTES[p.id]||[],title=p.en.name,page='guide-'+p.id+'.html';const parts=l=>[p[l],p.note?.[l],p.season?.[l],p.stops||[],g.todo?.map(t=>t.t[l])||[],g.note?.[l],g.skip?.[l],d[l==='en'?0:1],d[l==='en'?2:3]];pair(page,title,'',parts('en'),parts('ja'));}
    const home=get('main.js',['DESTINATIONS','HOME_FAVOURITES','FAVOURITES_EXTRA'],'const root = document.documentElement;');
    for(const p of [...home.DESTINATIONS,...home.FAVOURITES_EXTRA])if(!p.check&&(home.HOME_FAVOURITES.includes(p.id)||home.DESTINATIONS.includes(p)))pair('index.html','Shiyou Travel','destinations',p.en,p.ja);
    const shop=get('shop.js',['SHOP_ITEMS']).SHOP_ITEMS;for(const p of shop)if(!p.check)pair('shop.html','Travel preparation','shop-grid',p.en,p.ja);
    const stays=get('hostels.js',['STAYS']).STAYS;for(const p of stays)pair('stays.html','Where to stay','stay-list',p.en,p.ja,[p.name,p.city,p.country,p.kind,p.stayed===true?'Stayed':p.stayed===false?'Wishlist':'Stay unconfirmed'].join(' '),[p.name,p.city,p.country,p.kind,p.stayed===true?'宿泊済み':p.stayed===false?'行きたい':'宿泊歴未確認'].join(' '));
    const tours=get('tours.js',['TOURS']).TOURS;for(const p of tours)if(!p.check)pair('tours.html','Tours','tours-grid',p.en,p.ja);
    const notes=get('notes-free.js',['FREE']).FREE;for(const p of notes)for(const n of p.notes||[])pair('notes.html','The notebook','',n.en,n.ja);
    const recs=get('recs.js',['RECS']).RECS;for(const p of recs)for(const n of p.items||[])pair('recommend.html','My picks','',[n.t.en,n.d.en,p.city.en,p.country.en],[n.t.ja,n.d.ja,p.city.ja,p.country.ja]);
    const map=get('mapdata.js',['MAP_PLACES']).MAP_PLACES;const country={Japan:'日本',Thailand:'タイ',USA:'アメリカ',Italy:'イタリア',France:'フランス','Türkiye':'トルコ',Vietnam:'ベトナム',Croatia:'クロアチア',Serbia:'セルビア',Laos:'ラオス',Indonesia:'インドネシア',Ireland:'アイルランド',Switzerland:'スイス',Bulgaria:'ブルガリア',Cambodia:'カンボジア',Germany:'ドイツ',Australia:'オーストラリア',Canada:'カナダ',Philippines:'フィリピン',Monaco:'モナコ'};
    const cats={food:'食べる・飲む',attraction:'観光',nature:'自然',nightlife:'夜遊び',shopping:'買い物',wellness:'癒し',stay:'泊まる',practical:'実用',other:'未分類'};
    for(const p of map)pair('map.html','The map','mlist',[p.name,p.city,p.country,p.cat,p.list==='want'?'Wishlist':'Visited / recommended'],[p.name,p.city,country[p.country]||p.country,cats[p.type],p.list==='want'?'行きたい':'訪問・おすすめ']);
    const lessons=get('lessons.js',['LESSONS','SHOW_EXAMPLES']);for(const n of lessons.LESSONS)if(!n.example||lessons.SHOW_EXAMPLES)pair('index.html','Shiyou Travel','',n.en,n.ja);
    // Public reviews are already rendered on About; index only review text.
    const reviews=get('reviews.js',['REVIEWS','TOURS']);for(const n of reviews.REVIEWS)if(n.text)pair('about.html','About me','',n.text,n.text);for(const p of reviews.TOURS)pair('about.html','About me','',p.en,p.ja);
    return unique(rows);
  }
  return {staticRows,dynamicRows};
}
if(typeof module!=='undefined'&&module.exports){module.exports=makeIndex;if(require.main===module){const fs=require('node:fs');const index=makeIndex(p=>fs.readFileSync(p,'utf8'));for(const [name,rows] of [['static',index.staticRows()],['dynamic',index.dynamicRows()]]){fs.writeFileSync('assets/search-'+name+'.json',JSON.stringify(rows));console.log(name,rows.length);}}}
