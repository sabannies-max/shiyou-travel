document.addEventListener('DOMContentLoaded', () => {
  const key='shiyou-wishlist-v1', $=s=>document.querySelector(s);
  const tr=(en,ja)=>document.documentElement.dataset.lang==='ja'?ja:en;
  const list=$('#wish-list'), kind=$('#kind'), country=$('#country'), city=$('#city');
  // Translate display labels without changing stored IDs or filter values.
  const placeJa={"Bali":"バリ","Bangkok":"バンコク","Belgrade":"ベオグラード","Canggu":"チャングー","Cappadocia (Uçhisar)":"カッパドキア（ウチヒサル）","Chiang Rai":"チェンライ","Chicago":"シカゴ","Da Nang":"ダナン","Dublin":"ダブリン","Geneva":"ジュネーブ","Genoa":"ジェノヴァ","Ha Giang":"ハザン","Ha Giang City":"ハザン市","Hakuba":"白馬","Hoi An":"ホイアン","Istanbul":"イスタンブール","Khao Sok":"カオソック","Koh Tao":"タオ島","Kyoto":"京都","Maihama":"舞浜","Makati":"マカティ","Malang":"マラン","Nagano":"長野","Nice":"ニース","Nusa Penida":"ヌサペニダ島","Osaka":"大阪","Paris":"パリ","Sapa":"サパ","Shima":"志摩","Siem Reap":"シェムリアップ","Sofia":"ソフィア","Tokyo":"東京","Venice (Mestre)":"ヴェネツィア（メストレ）","Vientiane":"ビエンチャン","Zagreb":"ザグレブ","Bulgaria":"ブルガリア","Cambodia":"カンボジア","Croatia":"クロアチア","France":"フランス","Indonesia":"インドネシア","Ireland":"アイルランド","Italy":"イタリア","Japan":"日本","Laos":"ラオス","Philippines":"フィリピン","Serbia":"セルビア","Switzerland":"スイス","Thailand":"タイ","Türkiye":"トルコ","USA":"アメリカ","Vietnam":"ベトナム","Albisola":"アルビソーラ","Bangkok & Chiang Mai":"バンコク・チェンマイ","Border region":"国境地域","Cappadocia":"カッパドキア","East Java":"東ジャワ","Ha Giang Loop":"ハザンループ","Hai Van Pass":"ハイヴァン峠","Hanoi":"ハノイ","Koh Phangan":"パンガン島","Lombok":"ロンボク島","Luang Prabang":"ルアンパバーン","Siargao":"シアルガオ島","Strasbourg":"ストラスブール","Thakhek":"ターケーク","Vang Vieng":"バンビエン","Argentina":"アルゼンチン","Austria":"オーストリア","Brazil":"ブラジル","Chile":"チリ","China":"中国","Colombia":"コロンビア","Costa Rica":"コスタリカ","Europe":"ヨーロッパ","Greece":"ギリシャ","Laos / Vietnam":"ラオス・ベトナム","Mexico":"メキシコ","Panama":"パナマ","Peru":"ペルー","Portugal":"ポルトガル","Qatar":"カタール","Singapore":"シンガポール","Spain":"スペイン","UK":"イギリス","United States":"アメリカ","Vatican City":"バチカン市国","Worldwide":"世界各地","Huay Xai → Pakbeng → Luang Prabang":"フエサイ → パークベン → ルアンパバーン","Lombok & Flores":"ロンボク・フローレス"};
  const placeLabel=v=>tr(v,placeJa[v]||v);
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
  for (const x of [{"id":"dest-albisola","kind":"destination","en":"Albisola","ja":"アルビソーラ","country":"Italy","city":"Albisola","href":"index.html#dest-albisola"},{"id":"dest-ha-giang","kind":"destination","en":"Ha Giang Loop","ja":"ハザン・ループ","country":"Vietnam","city":"Ha Giang Loop","href":"index.html#dest-ha-giang"},{"id":"dest-hoi-an","kind":"destination","en":"Hoi An","ja":"ホイアン","country":"Vietnam","city":"Hoi An","href":"index.html#dest-hoi-an"},{"id":"dest-luang-prabang","kind":"destination","en":"Luang Prabang","ja":"ルアンパバーン","country":"Laos","city":"Luang Prabang","href":"index.html#dest-luang-prabang"},{"id":"dest-chicago","kind":"destination","en":"Chicago","ja":"シカゴ","country":"USA","city":"Chicago","href":"index.html#dest-chicago"},{"id":"dest-dublin","kind":"destination","en":"Dublin","ja":"ダブリン","country":"Ireland","city":"Dublin","href":"index.html#dest-dublin"},{"id":"dest-strasbourg","kind":"destination","en":"Strasbourg","ja":"ストラスブール","country":"France","city":"Strasbourg","href":"index.html#dest-strasbourg"},{"id":"dest-siargao","kind":"destination","en":"Siargao","ja":"シアルガオ島","country":"Philippines","city":"Siargao","href":"index.html#dest-siargao"},{"id":"dest-koh-tao","kind":"destination","en":"Koh Tao","ja":"タオ島","country":"Thailand","city":"Koh Tao","href":"index.html#dest-koh-tao"},{"id":"dest-hanoi","kind":"destination","en":"Hanoi","ja":"ハノイ","country":"Vietnam","city":"Hanoi","href":"index.html#dest-hanoi"},{"id":"dest-siem-reap","kind":"destination","en":"Siem Reap","ja":"シェムリアップ","country":"Cambodia","city":"Siem Reap","href":"index.html#dest-siem-reap"},{"id":"dest-east-java","kind":"destination","en":"East Java","ja":"東ジャワ","country":"Indonesia","city":"East Java","href":"index.html#dest-east-java"},{"id":"dest-lombok","kind":"destination","en":"Lombok","ja":"ロンボク島","country":"Indonesia","city":"Lombok","href":"index.html#dest-lombok"},{"id":"dest-istanbul","kind":"destination","en":"Istanbul","ja":"イスタンブール","country":"Türkiye","city":"Istanbul","href":"index.html#dest-istanbul"},{"id":"dest-cappadocia","kind":"destination","en":"Cappadocia","ja":"カッパドキア","country":"Türkiye","city":"Cappadocia","href":"index.html#dest-cappadocia"},{"id":"airline-peach-aviation","kind":"airline","en":"Peach Aviation","ja":"ピーチ","country":"Japan","city":"","href":"airlines.html#airline-peach-aviation"},{"id":"airline-japan-airlines-jal","kind":"airline","en":"Japan Airlines (JAL)","ja":"日本航空","country":"Japan","city":"","href":"airlines.html#airline-japan-airlines-jal"},{"id":"airline-jetstar-japan","kind":"airline","en":"Jetstar Japan","ja":"ジェットスター・ジャパン","country":"Japan","city":"","href":"airlines.html#airline-jetstar-japan"},{"id":"airline-spring-airlines","kind":"airline","en":"Spring Airlines","ja":"春秋航空","country":"China","city":"","href":"airlines.html#airline-spring-airlines"},{"id":"airline-qatar-airways","kind":"airline","en":"Qatar Airways","ja":"カタール航空","country":"Qatar","city":"","href":"airlines.html#airline-qatar-airways"},{"id":"airline-american-airlines","kind":"airline","en":"American Airlines","ja":"アメリカン航空","country":"USA","city":"","href":"airlines.html#airline-american-airlines"},{"id":"airline-aer-lingus","kind":"airline","en":"Aer Lingus","ja":"エアリンガス","country":"Ireland","city":"","href":"airlines.html#airline-aer-lingus"},{"id":"airline-vietnam-airlines","kind":"airline","en":"Vietnam Airlines","ja":"ベトナム航空","country":"Vietnam","city":"","href":"airlines.html#airline-vietnam-airlines"},{"id":"airline-vietjet-air","kind":"airline","en":"VietJet Air","ja":"ベトジェットエア","country":"Vietnam","city":"","href":"airlines.html#airline-vietjet-air"},{"id":"airline-lion-air","kind":"airline","en":"Lion Air","ja":"ライオン・エア","country":"Indonesia","city":"","href":"airlines.html#airline-lion-air"},{"id":"airline-cebu-pacific","kind":"airline","en":"Cebu Pacific","ja":"セブパシフィック航空","country":"Philippines","city":"","href":"airlines.html#airline-cebu-pacific"},{"id":"airline-cebgo","kind":"airline","en":"Cebgo","ja":"セブゴー","country":"Philippines","city":"","href":"airlines.html#airline-cebgo"},{"id":"airline-philippine-airlines-pal-express","kind":"airline","en":"Philippine Airlines / PAL Express","ja":"フィリピン航空 / PALエクスプレス","country":"Philippines","city":"","href":"airlines.html#airline-philippine-airlines-pal-express"},{"id":"airline-philippines-airasia","kind":"airline","en":"Philippines AirAsia","ja":"フィリピン・エアアジア","country":"Philippines","city":"","href":"airlines.html#airline-philippines-airasia"},{"id":"airline-sunlight-air","kind":"airline","en":"Sunlight Air","ja":"サンライトエア","country":"Philippines","city":"","href":"airlines.html#airline-sunlight-air"},{"id":"discount-eurail-youth-pass","kind":"discount","en":"Eurail Youth Pass","ja":"ユーレイル・ユースパス","country":"Europe","city":"","href":"discounts.html#discount-eurail-youth-pass"},{"id":"discount-european-youth-card","kind":"discount","en":"European Youth Card","ja":"ヨーロピアン・ユースカード","country":"Europe","city":"","href":"discounts.html#discount-european-youth-card"},{"id":"discount-flixbus-student-offers","kind":"discount","en":"FlixBus student offers","ja":"FlixBus学生割引","country":"Europe","city":"","href":"discounts.html#discount-flixbus-student-offers"},{"id":"discount-sas-young","kind":"discount","en":"SAS Young","ja":"SASユース運賃","country":"Europe","city":"","href":"discounts.html#discount-sas-young"},{"id":"discount-hostelling-international","kind":"discount","en":"Hostelling International","ja":"ホステリング・インターナショナル","country":"Europe","city":"","href":"discounts.html#discount-hostelling-international"},{"id":"discount-guruwalk","kind":"discount","en":"GuruWalk","ja":"GuruWalk街歩き","country":"Europe","city":"","href":"discounts.html#discount-guruwalk"},{"id":"discount-bb-vorteilscard-jugend","kind":"discount","en":"ÖBB Vorteilscard Jugend","ja":"ÖBBユースカード","country":"Austria","city":"","href":"discounts.html#discount-bb-vorteilscard-jugend"},{"id":"discount-sncf-carte-avantage-jeune","kind":"discount","en":"SNCF Carte Avantage Jeune","ja":"SNCFユース割引カード","country":"France","city":"","href":"discounts.html#discount-sncf-carte-avantage-jeune"},{"id":"discount-louvre","kind":"discount","en":"Louvre","ja":"ルーヴル美術館","country":"France","city":"","href":"discounts.html#discount-louvre"},{"id":"discount-paris-opera-youth-previews","kind":"discount","en":"Paris Opera youth previews","ja":"パリ・オペラ座","country":"France","city":"","href":"discounts.html#discount-paris-opera-youth-previews"},{"id":"discount-paris-mus-es","kind":"discount","en":"Paris Musées","ja":"パリ市立美術館","country":"France","city":"","href":"discounts.html#discount-paris-mus-es"},{"id":"discount-grimaldi-lines-young","kind":"discount","en":"Grimaldi Lines Young","ja":"Grimaldiユース","country":"Greece","city":"","href":"discounts.html#discount-grimaldi-lines-young"},{"id":"discount-superfast-ferries-youth","kind":"discount","en":"Superfast Ferries Youth","ja":"Superfastユース","country":"Greece","city":"","href":"discounts.html#discount-superfast-ferries-youth"},{"id":"discount-acropolis-museum","kind":"discount","en":"Acropolis Museum","ja":"アクロポリス博物館","country":"Greece","city":"","href":"discounts.html#discount-acropolis-museum"},{"id":"discount-colosseum","kind":"discount","en":"Colosseum","ja":"コロッセオ","country":"Italy","city":"","href":"discounts.html#discount-colosseum"},{"id":"discount-italo-young","kind":"discount","en":"Italo Young","ja":"Italoユース","country":"Italy","city":"","href":"discounts.html#discount-italo-young"},{"id":"discount-trenitalia-frecciayoung","kind":"discount","en":"Trenitalia FrecciaYOUNG","ja":"Trenitaliaユース","country":"Italy","city":"","href":"discounts.html#discount-trenitalia-frecciayoung"},{"id":"discount-colosseum-free-days","kind":"discount","en":"Colosseum free days","ja":"コロッセオ無料開放日","country":"Italy","city":"","href":"discounts.html#discount-colosseum-free-days"},{"id":"discount-cp-youth","kind":"discount","en":"CP Youth","ja":"CPユース","country":"Portugal","city":"","href":"discounts.html#discount-cp-youth"},{"id":"discount-cp-european-youth-card","kind":"discount","en":"CP European Youth Card","ja":"CPユースカード","country":"Portugal","city":"","href":"discounts.html#discount-cp-european-youth-card"},{"id":"discount-prado-museum","kind":"discount","en":"Prado Museum","ja":"プラド美術館","country":"Spain","city":"","href":"discounts.html#discount-prado-museum"},{"id":"discount-renfe-youth-offers","kind":"discount","en":"Renfe youth offers","ja":"Renfeユース割引","country":"Spain","city":"","href":"discounts.html#discount-renfe-youth-offers"},{"id":"discount-alsa-isic","kind":"discount","en":"ALSA ISIC","ja":"ALSA学生割引","country":"Spain","city":"","href":"discounts.html#discount-alsa-isic"},{"id":"discount-sagrada-fam-lia-under-30","kind":"discount","en":"Sagrada Família under 30","ja":"サグラダ・ファミリア","country":"Spain","city":"","href":"discounts.html#discount-sagrada-fam-lia-under-30"},{"id":"discount-16-25-railcard","kind":"discount","en":"16–25 Railcard","ja":"16〜25歳レイルカード","country":"UK","city":"","href":"discounts.html#discount-16-25-railcard"},{"id":"discount-vatican-museums-student-ticket","kind":"discount","en":"Vatican Museums student ticket","ja":"バチカン美術館","country":"Vatican City","city":"","href":"discounts.html#discount-vatican-museums-student-ticket"},{"id":"discount-sosoro-museum-phnom-penh","kind":"discount","en":"SOSORO Museum, Phnom Penh","ja":"SOSORO経済・貨幣博物館","country":"Cambodia","city":"","href":"discounts.html#discount-sosoro-museum-phnom-penh"},{"id":"discount-angkor-archaeological-park","kind":"discount","en":"Angkor Archaeological Park","ja":"アンコール遺跡群","country":"Cambodia","city":"","href":"discounts.html#discount-angkor-archaeological-park"},{"id":"discount-saka-museum-bali","kind":"discount","en":"SAKA Museum, Bali","ja":"バリ・SAKA博物館","country":"Indonesia","city":"","href":"discounts.html#discount-saka-museum-bali"},{"id":"discount-national-museum-of-the-philippines","kind":"discount","en":"National Museum of the Philippines","ja":"フィリピン国立博物館","country":"Philippines","city":"","href":"discounts.html#discount-national-museum-of-the-philippines"},{"id":"discount-singapore-airlines-student-fares","kind":"discount","en":"Singapore Airlines student fares","ja":"シンガポール航空学生運賃","country":"Singapore","city":"","href":"discounts.html#discount-singapore-airlines-student-fares"},{"id":"discount-national-gallery-singapore-local-student-free-entry","kind":"discount","en":"National Gallery Singapore — local student free entry","ja":"シンガポール国立美術館・現地学生無料","country":"Singapore","city":"","href":"discounts.html#discount-national-gallery-singapore-local-student-free-entry"},{"id":"discount-bangkok-art-and-culture-centre","kind":"discount","en":"Bangkok Art and Culture Centre","ja":"バンコク芸術文化センター","country":"Thailand","city":"","href":"discounts.html#discount-bangkok-art-and-culture-centre"},{"id":"discount-vietnam-museum-of-ethnology","kind":"discount","en":"Vietnam Museum of Ethnology","ja":"ベトナム民族学博物館","country":"Vietnam","city":"","href":"discounts.html#discount-vietnam-museum-of-ethnology"},{"id":"discount-amtrak-national-student-discount","kind":"discount","en":"Amtrak national student discount","ja":"Amtrak全米学生割引","country":"United States","city":"","href":"discounts.html#discount-amtrak-national-student-discount"},{"id":"discount-moma-new-york","kind":"discount","en":"MoMA, New York","ja":"ニューヨーク近代美術館","country":"United States","city":"","href":"discounts.html#discount-moma-new-york"},{"id":"discount-smithsonian-museums-washington-dc","kind":"discount","en":"Smithsonian museums, Washington DC","ja":"ワシントンDC・スミソニアン博物館","country":"United States","city":"","href":"discounts.html#discount-smithsonian-museums-washington-dc"},{"id":"discount-the-met-pay-what-you-wish","kind":"discount","en":"The Met — pay what you wish","ja":"メトロポリタン美術館・任意料金","country":"United States","city":"","href":"discounts.html#discount-the-met-pay-what-you-wish"},{"id":"discount-national-museum-of-costa-rica","kind":"discount","en":"National Museum of Costa Rica","ja":"コスタリカ国立博物館","country":"Costa Rica","city":"","href":"discounts.html#discount-national-museum-of-costa-rica"},{"id":"discount-central-bank-museums-san-jos","kind":"discount","en":"Central Bank Museums, San José","ja":"サンホセ中央銀行博物館","country":"Costa Rica","city":"","href":"discounts.html#discount-central-bank-museums-san-jos"},{"id":"discount-inah-archaeological-sites-and-museums","kind":"discount","en":"INAH archaeological sites and museums","ja":"メキシコINAH遺跡・博物館","country":"Mexico","city":"","href":"discounts.html#discount-inah-archaeological-sites-and-museums"},{"id":"discount-biomuseo-panama-city","kind":"discount","en":"Biomuseo, Panama City","ja":"パナマシティ・バイオ博物館","country":"Panama","city":"","href":"discounts.html#discount-biomuseo-panama-city"},{"id":"discount-malba-buenos-aires","kind":"discount","en":"MALBA, Buenos Aires","ja":"ブエノスアイレス・MALBA","country":"Argentina","city":"","href":"discounts.html#discount-malba-buenos-aires"},{"id":"discount-museum-of-tomorrow-rio","kind":"discount","en":"Museum of Tomorrow, Rio","ja":"リオ・ミュージアム・オブ・トゥモロー","country":"Brazil","city":"","href":"discounts.html#discount-museum-of-tomorrow-rio"},{"id":"discount-national-museum-of-fine-arts-santiago","kind":"discount","en":"National Museum of Fine Arts, Santiago","ja":"サンティアゴ国立美術館","country":"Chile","city":"","href":"discounts.html#discount-national-museum-of-fine-arts-santiago"},{"id":"discount-gold-museum-bogot","kind":"discount","en":"Gold Museum, Bogotá","ja":"ボゴタ黄金博物館","country":"Colombia","city":"","href":"discounts.html#discount-gold-museum-bogot"},{"id":"discount-machu-picchu-student-tickets","kind":"discount","en":"Machu Picchu student tickets","ja":"マチュピチュ学生券","country":"Peru","city":"","href":"discounts.html#discount-machu-picchu-student-tickets"},{"id":"discount-isic-student-card","kind":"discount","en":"ISIC student card","ja":"ISIC国際学生証","country":"Worldwide","city":"","href":"discounts.html#discount-isic-student-card"},{"id":"discount-international-youth-travel-card-iytc","kind":"discount","en":"International Youth Travel Card (IYTC)","ja":"国際ユーストラベルカード（IYTC）","country":"Worldwide","city":"","href":"discounts.html#discount-international-youth-travel-card-iytc"},{"id":"discount-student-fare-search","kind":"discount","en":"Student fare search","ja":"学生航空券検索","country":"Worldwide","city":"","href":"discounts.html#discount-student-fare-search"}]) items.set(x.id,x);
  const notice=$('#notice')||document.createElement('p');
  if(!list && !$('#destination-grid')){
    const bar=document.createElement('nav');
    bar.className='wish-row container';
    bar.innerHTML='<a href="stays.html"><span class="en">Stays</span><span class="ja">泊まる</span></a><a href="tours.html"><span class="en">Activities</span><span class="ja">遊ぶ</span></a><button type="button" onclick="event.stopPropagation();location.assign(&quot;saved.html&quot;)">♥ <span class="en">Saved</span><span class="ja">保存済み</span> <span data-total></span></button>';
    notice.setAttribute('role','status');
    bar.append(notice);
    $('#main')?.prepend(bar);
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
    if(!notice.isConnected) $('#main')?.prepend(notice);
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
  const label=k=>({stay:tr('Stay','宿'),play:tr('Activity','体験'),destination:tr('Destination','旅先'),airline:tr('Airline','航空会社'),discount:tr('Discount','割引')})[k]||k;
  function options(el,title,values,format=v=>v){
    const previous=el.value;
    el.setAttribute('aria-label',title);
    el.replaceChildren(new Option(title,''),...[...new Set(values)].sort().map(v=>new Option(format(v),v)));
    el.value=values.includes(previous)?previous:'';
  }
  function draw(){
    let rows=[...saved].reverse().map(id=>items.get(id)).filter(Boolean);
    options(kind,tr('All types','すべて'),['stay','play','destination','airline','discount'],label);
    if(kind.value)rows=rows.filter(x=>x.kind===kind.value);
    options(country,tr('All countries','すべての国'),rows.map(x=>x.country).filter(Boolean),placeLabel);
    if(country.value)rows=rows.filter(x=>x.country===country.value);
    options(city,tr('All cities & areas','すべての都市・地域'),rows.map(x=>x.city).filter(Boolean),placeLabel);
    if(city.value)rows=rows.filter(x=>x.city===city.value);
    list.replaceChildren();
    notice.textContent=rows.length?'':saved.size?tr('No matches. Try all types.','該当なし。「すべて」を選んでください。'):tr('Tap ♡ to save stays, activities, destinations, airlines or discounts.','宿・体験・旅先・航空会社・割引の ♡ を押すと、ここに保存されます。');
    for(const x of rows){
      const card=document.createElement('article');
      card.id='saved-'+x.id;
      card.className='wish-card '+x.kind;
      const a=document.createElement('a'), tag=document.createElement('small'), place=document.createElement('p');
      tag.textContent=label(x.kind);
      a.href=x.href||(x.kind==='stay'?'stays.html':'tours.html')+'#'+x.id;
      a.textContent=tr(x.en,x.ja)+' ↗';
      place.textContent=[x.city,x.country].filter(Boolean).map(placeLabel).join(tr(' · ','・'));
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
    else document.querySelectorAll('.stay-card,.tour[data-region],.social-card,.airline-card,.deal-card,#destination-grid article.card').forEach(c=>{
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
  for(const el of document.querySelectorAll('#stay-list,#tours-grid,#destination-grid'))new MutationObserver(refresh).observe(el,{childList:true});
  new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['data-lang']});
  addEventListener('storage',refresh);
  addEventListener('pageshow',refresh);
  refresh();
  if(items.has(location.hash.slice(1)))requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView({block:'center'}));
});
