#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ORIGIN = "https://shiyou-travel.pages.dev";
const GUIDES = [
  ["alsace", "Alsace & the Rhine", "アルザスとライン", "europe"],
  ["dolomites", "Venice & the Dolomites", "ヴェネツィアとドロミテ", "europe"],
  ["balkans", "Balkans overland", "バルカン陸路", "europe"],
  ["turkiye", "Istanbul & Cappadocia", "イスタンブールとカッパドキア", "europe"],
  ["ireland", "Dublin to the west coast", "ダブリンから西海岸へ", "europe"],
  ["riviera", "French Riviera by train", "鉄道でめぐる南仏", "europe"],
  ["north-thailand", "Northern Thailand", "タイ北部", "asia"],
  ["vietnam-north", "Northern Vietnam loop", "ベトナム北部ループ", "asia"],
  ["vietnam-central", "Central Vietnam", "ベトナム中部", "asia"],
  ["laos-slow", "Laos, slowly", "ラオスをゆっくり", "asia"],
  ["thai-islands", "Bangkok to the islands", "バンコクから島へ", "asia"],
  ["bali-islands", "Bali & the islands east", "バリと東の島々", "asia"],
  ["cambodia", "Angkor and south", "アンコールから南へ", "asia"],
  ["kyoto", "Kyoto", "京都", "japan"],
  ["tokyo", "Tokyo", "東京", "japan"],
  ["osaka", "Osaka", "大阪", "japan"],
  ["kobe", "Kobe", "神戸", "japan"],
  ["nara", "Nara", "奈良", "japan"],
  ["ise-shima", "Mie — Ise & Shima", "三重 — 伊勢と志摩", "japan"],
  ["hakone", "Hakone & Fuji", "箱根と富士", "japan"],
  ["kanazawa", "Kanazawa", "金沢", "japan"],
  ["hiroshima", "Hiroshima & Miyajima", "広島と宮島", "japan"],
  ["takayama", "Takayama & Shirakawa-go", "高山と白川郷", "japan"],
  ["nagano", "Nagano — Hakuba & Lake Nojiri", "長野 — 白馬と野尻湖", "japan"],
  ["okinawa", "Okinawa", "沖縄", "japan"],
  ["hokkaido", "Hokkaido", "北海道", "japan"],
  ["jp-backpack", "The route I actually did", "私が実際に回ったルート", "japan"],
  ["albisola", "Albisola", "アルビソーラ", "more"],
  ["chicago", "Chicago", "シカゴ", "more"],
  ["siargao", "Siargao", "シアルガオ島", "more"],
  ["east-java", "East Java", "東ジャワ", "more"],
];

const GROUPS = [
  ["europe", "Europe", "ヨーロッパ"],
  ["asia", "Asia", "アジア"],
  ["japan", "Japan", "日本"],
  ["more", "More existing favourites", "その他の既存のお気に入り"],
];

function chrome({ lang, titleEn, titleJa, descEn, descJa, canonical, enPath, jaPath, bodyClass, extraHead = "", main, scripts, navKind = "guides" }) {
  const ja = lang === "ja";
  const asset = ja ? "/assets" : "assets";
  const home = ja ? "/ja/" : "index.html";
  const about = ja ? "/ja/about" : "about.html";
  const finder = ja ? "/ja/finder" : "finder.html";
  const shop = ja ? "/ja/shop" : "shop.html";
  const stays = ja ? "/ja/stays" : "stays.html";
  const safety = ja ? "/ja/#safety" : "index.html#safety";
  const destinations = ja ? "/ja/#destinations" : "index.html#destinations";
  const plan = ja ? "/ja/plan" : "plan.html";
  const recommend = ja ? "/ja/recommend" : "recommend.html";
  const map = ja ? "/ja/map" : "map.html";
  const guides = ja ? "/ja/guides" : "guides.html";
  const notes = ja ? "/ja/notes" : "notes.html";
  const life = ja ? "/ja/life-change" : "life-change.html";
  const privacy = ja ? "/ja/privacy" : "privacy.html";
  const contact = ja ? "/ja/#contact" : "index.html#contact";
  const findCurrent = navKind === "guides" ? ' aria-current="page"' : "";
  const safeCurrent = navKind === "life" ? ' aria-current="page"' : "";
  return `<!DOCTYPE html>
<html lang="${ja ? "ja" : "en"}" data-lang="${ja ? "ja" : "en"}"${extraHead.includes("data-guide-id") ? "" : ""}>
<head>
<script src="${asset}/js/lang-url.js?v=20261225e"></script>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title data-title-en="${titleEn}" data-title-ja="${titleJa}">${ja ? titleJa : titleEn}</title>
<meta name="description" content="${ja ? descJa : descEn}">
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="en" href="${ORIGIN}${enPath}">
<link rel="alternate" hreflang="ja" href="${ORIGIN}${jaPath}">
<link rel="alternate" hreflang="x-default" href="${ORIGIN}${enPath}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Shiyou Travel">
<meta property="og:title" content="${ja ? titleJa : titleEn}">
<meta property="og:description" content="${ja ? descJa : descEn}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ORIGIN}/assets/img/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT,WONK@0,9..144,300..900,0..100,0..1;1,9..144,300..900,0..100,0..1&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Instrument+Sans:wght@400;500;600;700&family=Shippori+Mincho+B1:wght@400;600;700&family=Zen+Kaku+Gothic+New:wght@400;500;700&family=Klee+One:wght@400;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${asset}/css/style.css?v=20261228-guides1">
<link rel="stylesheet" href="${asset}/css/stickers.css?v=20260914e">
<link rel="stylesheet" href="${asset}/css/gallery.css?v=20260914e">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23A03E57'/%3E%3Ctext x='16' y='23' font-family='Georgia,serif' font-size='20' fill='%23FAF6EE' text-anchor='middle'%3ES%3C/text%3E%3C/svg%3E">
<script nowprocket data-noptimize="1" data-cfasync="false" data-wpfc-render="false" seraph-accel-crit="1" data-no-defer="1" data-cmp-ab="2">
(function () {
  var script = document.createElement("script");
  script.async = 1;
  script.setAttribute("data-cmp-ab","2");
  script.src = "https://emrldtp.cc/NTgyNDY2.js?t=582466";
  document.head.appendChild(script);
})();
</script>
<script defer src="https://cloud.umami.is/script.js" data-website-id="b1d9bcc6-1948-4eeb-9cbe-c217370577b3" data-domains="shiyou-travel.pages.dev"></script>
<script defer src="${asset}/js/track.js"></script>
${extraHead}
</head>
<body class="${bodyClass}">
<a class="skip-link" href="#main"><span class="en">Skip to content</span><span class="ja">本文へスキップ</span></a>
<header class="header">
  <div class="container header__inner">
    <a class="logo" href="${home}">
      <svg class="logo__mark" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2c1.6 4 3.4 6 7 7-3.6 1-5.4 3-7 7-1.6-4-3.4-6-7-7 3.6-1 5.4-3 7-7Z" fill="currentColor"/>
        <circle cx="19.5" cy="18.5" r="2" fill="currentColor" opacity=".55"/>
      </svg>
      Shiyou
      <span class="logo__tag"><span class="en">Find your own way to travel</span><span class="ja">自分らしい旅を見つける</span></span>
    </a>
    <nav class="nav" aria-label="Main" data-aria-en="Main" data-aria-ja="メインナビゲーション">
      <ul class="nav__list" id="nav-list">
        <li><a class="nav__link" href="${about}"><span class="en">About me</span><span class="ja">私について</span></a></li>
      </ul>
      <div class="lang" role="group" aria-label="Language" data-aria-en="Language" data-aria-ja="言語選択">
        <button class="lang__btn" data-lang="en" aria-pressed="${ja ? "false" : "true"}">EN</button>
        <button class="lang__btn" data-lang="ja" aria-pressed="${ja ? "true" : "false"}">日本語</button>
      </div>
      <a class="btn btn--primary btn--sm" href="${contact}"><span class="en">Ask Shiyou</span><span class="ja">相談する</span></a>
    </nav>
  </div>
</header>
<nav class="inspire-bar" aria-label="Sections" data-aria-en="Sections" data-aria-ja="サイトメニュー">
  <ul class="inspire-bar__list">
    <li><a class="inspire-bar__btn"${findCurrent} href="${finder}"><span class="quick__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/></svg></span><span><span class="en">Find a place</span><span class="ja">行き先を決める</span></span></a></li>
    <li><a class="inspire-bar__btn" href="${shop}"><span class="quick__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8 12 3 3 5-6"/></svg></span><span><span class="en">Get ready</span><span class="ja">準備する</span></span></a></li>
    <li><a class="inspire-bar__btn" href="${stays}"><span class="quick__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 19V6M3 15h18v4M21 15v-2.5a3 3 0 0 0-3-3h-7V15"/><circle cx="7" cy="11.5" r="1.7"/></svg></span><span><span class="en">Stay & do</span><span class="ja">泊まる・遊ぶ</span></span></a></li>
    <li><a class="inspire-bar__btn"${safeCurrent} href="${safety}"><span class="quick__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3Z"/><path d="m9 12 2 2 4-4"/></svg></span><span><span class="en">Stay safe</span><span class="ja">安心して行く</span></span></a></li>
  </ul>
  <ul class="inspire-bar__list inspire-bar__sub">
    ${navKind === "life"
      ? `<li><a class="inspire-bar__btn inspire-bar__btn--sub" href="${notes}"><span><span class="en">The Notebook</span><span class="ja">ノート</span></span></a></li>
    <li><a class="inspire-bar__btn inspire-bar__btn--sub" aria-current="page" href="${life}"><span><span class="en">How I changed myself</span><span class="ja">自分を変えるためにしたこと</span></span></a></li>`
      : `<li><a class="inspire-bar__btn inspire-bar__btn--sub" href="${finder}"><span><span class="en">Find your destination</span><span class="ja">行き先診断</span></span></a></li>
    <li><a class="inspire-bar__btn inspire-bar__btn--sub" href="${destinations}"><span><span class="en">Destination guides</span><span class="ja">旅先ガイド</span></span></a></li>
    <li><a class="inspire-bar__btn inspire-bar__btn--sub" href="${plan}"><span><span class="en">Travel routes</span><span class="ja">おすすめの旅行ルート</span></span></a></li>
    <li><a class="inspire-bar__btn inspire-bar__btn--sub" href="${recommend}"><span><span class="en">Shiyou’s travel recommendations</span><span class="ja">Shiyouのおすすめ旅行情報</span></span></a></li>
    <li><a class="inspire-bar__btn inspire-bar__btn--sub" href="${map}"><span><span class="en">World travel map</span><span class="ja">世界の旅行マップ</span></span></a></li>
    <li><a class="inspire-bar__btn inspire-bar__btn--sub" aria-current="page" href="${guides}"><span><span class="en">Free travel guides</span><span class="ja">無料旅行ガイド</span></span></a></li>`}
  </ul>
</nav>
${main}
<footer class="footer">
  <div class="container">
    <div class="footer__bottom" style="margin-top:0;border-top:0;padding-top:0">
      <span>© <span id="year">2026</span> Shiyou</span> <a href="${privacy}" style="color:inherit;text-decoration:underline;text-underline-offset:2px"><span class="en">Privacy</span><span class="ja">プライバシー</span></a>
      <span class="socials" style="gap:.6rem">
        <a href="https://www.instagram.com/shiyou_1019/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
        </a>
        <a href="mailto:sabannies@gmail.com" aria-label="Email" data-aria-en="Email" data-aria-ja="メール">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
        </a>
      </span>
    </div>
    <aside class="aff-banner" role="note"><a href="${privacy}#affiliate-links"><span class="en">Advertising disclosure: this page may contain affiliate or referral links. If you make an eligible booking or purchase, I may earn a commission at no extra cost to you.</span><span class="ja">広告：このページにはアフィリエイト・紹介リンクが含まれる場合があります。対象の予約・購入が成立すると、追加費用なしで私に報酬が入ることがあります。</span></a></aside>
  </div>
</footer>
${scripts}
<script src="${asset}/js/search.js?v=20261228-guides1" defer></script>
<script defer src="${asset}/js/qlinks.js?v=20261228-guides1"></script>
<script defer src="${asset}/js/site-language.js?v=20261225e"></script>
${ja ? `<script>(function(){var r=document.documentElement;r.lang='ja';r.dataset.lang='ja';try{localStorage.setItem('shiyou-lang','ja')}catch(e){}document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.lang__btn');if(!b||b.dataset.lang!=='en')return;e.preventDefault();e.stopImmediatePropagation();var p=location.pathname.replace(/^\\/ja(?=\\/|$)/,'')||'/';if(p==='/index.html')p='/';location.assign(p+location.search+location.hash);},true);})();</script>` : ""}
</body>
</html>
`;
}

function write(rel, html) {
  const file = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

function directoryMain(lang) {
  const ja = lang === "ja";
  const href = (id) => (ja ? `/ja/guide-${id}` : `guide-${id}.html`);
  const groups = GROUPS.map(([key, en, jaLabel], i) => {
    const items = GUIDES.filter((g) => g[3] === key).map(([id, nameEn, nameJa]) =>
      `<li><a class="btn btn--ghost" href="${href(id)}"><span class="en">${nameEn}</span><span class="ja">${nameJa}</span><span aria-hidden="true"> →</span></a></li>`
    ).join("");
    return `<section class="guide-directory" id="guide-group-${i}"><h2 class="display display--m"><span class="en">${en}</span><span class="ja">${jaLabel}</span></h2><ul class="guide-directory__list">${items}</ul></section>`;
  }).join("\n");
  return `<main id="main" class="section"><div class="container">
<p><a class="btn btn--ghost btn--sm" href="${ja ? "/ja/#destinations" : "index.html#destinations"}"><span class="en">← Back to favourites</span><span class="ja">← お気に入りに戻る</span></a></p>
<h1 class="display display--l"><span class="en">Free travel guides</span><span class="ja">無料旅行ガイド</span></h1>
<p class="lede"><span class="en">Browse the 31 guides for places and routes already featured on Shiyou Travel. Practical planning notes are separate from personal experiences; prices are references, not quotes.</span><span class="ja">Shiyou Travelに既に掲載されている旅行先・ルートの31ガイド。旅行準備の参考情報と実体験は区別し、予算は見積額ではなく目安として掲載しています。</span></p>
<div class="pitem__btns"><a class="btn btn--ghost" href="${ja ? "/ja/backpacking" : "backpacking.html"}"><span class="en">Long-term backpacking</span><span class="ja">長期バックパッカー旅</span></a><a class="btn btn--ghost" href="${ja ? "/ja/airlines" : "airlines.html"}"><span class="en">Compare airlines</span><span class="ja">航空会社を比較</span></a><a class="btn btn--ghost" href="${ja ? "/ja/plan" : "plan.html"}"><span class="en">Travel routes</span><span class="ja">おすすめの旅行ルート</span></a></div>
${groups}
<p class="pitem__btns"><a class="btn btn--ghost" href="${ja ? "/ja/safety" : "safety.html"}"><span class="en">Safety & emergencies</span><span class="ja">安全・緊急情報</span></a><a class="btn btn--ghost" href="${ja ? "/ja/shop" : "shop.html"}"><span class="en">Travel preparation</span><span class="ja">旅行準備</span></a><a class="btn btn--ghost" href="${ja ? "/ja/map" : "map.html"}"><span class="en">Saved places map</span><span class="ja">保存した場所の地図</span></a></p>
</div></main>`;
}

function guideMain(lang, id, nameEn, nameJa) {
  const ja = lang === "ja";
  const asset = ja ? "/assets" : "assets";
  return `<main id="main">
<section class="section">
  <div class="container place" id="place">
    <p class="place__back"><a href="${ja ? "/ja/guides" : "guides.html"}"><span class="en">← All free travel guides</span><span class="ja">← 無料旅行ガイド一覧へ</span></a></p>
    <div id="place-body"><h1 class="display display--xl"><span class="en">${nameEn}</span><span class="ja">${nameJa}</span></h1></div>
    <noscript><p><span class="en">Enable JavaScript to read the full guide.</span><span class="ja">全文表示にはJavaScriptを有効にしてください。</span> <a href="${ja ? "/ja/guides" : "guides.html"}">${ja ? "無料ガイド一覧" : "All free guides"}</a></p></noscript>
  </div>
</section>
</main>`;
}

function lifeMain(lang) {
  const ja = lang === "ja";
  const asset = ja ? "/assets" : "assets";
  const notes = ja ? "/ja/notes" : "notes.html";
  const shop = ja ? "/ja/shop#digital-products" : "shop.html#digital-products";
  const finder = ja ? "/ja/finder" : "finder.html";
  const safety = ja ? "/ja/safety" : "safety.html";
  return `<main id="main">
<section class="life-hero"><div class="container">
<div class="life-dots" aria-hidden="true"></div>
<h1 class="display display--xl"><span class="en">How I changed myself</span><span class="ja">私が自分を変えるためにしたこと</span></h1>
<p class="lede"><span class="en">Travelling gave me space to look at my life differently. These are the things I want to share with anyone who wants to grow, understand themselves more deeply and become the person they want to be.</span><span class="ja">旅は、自分の人生を違う視点から見つめ直すきっかけになりました。自分をもっと深く知り、なりたい自分に近づきたい方に、私が大切にしてきたことをお伝えします！</span></p>
<figure class="life-hero-photo"><img src="${asset}/img/life/mountains.webp" alt=""></figure>
</div></section>
<section class="section" id="journaling"><div class="container life-grid">
<img src="${asset}/img/life/portrait.webp" alt="" loading="lazy">
<div>
<h2 class="display display--l"><span class="en">Get to know yourself</span><span class="ja">自分と向き合う</span></h2>
<article class="life-card"><h3><span class="en">Find a journal that means something to you</span><span class="ja">思い入れのあるノートを見つける</span></h3><p><span class="en">Look for a notebook at a local bookstore or a place where you can make your own journal. Choose one you will want to keep and return to. A journal does not have to look perfect.</span><span class="ja">旅先の本屋さんやオリジナルのノートを作れるお店で、思い入れのある一冊を見つけてみてください。きれいに書くことより、何度も開きたくなるノートであることを大切にしましょう。</span></p></article>
<article class="life-card"><h3><span class="en">Write honestly about your life</span><span class="ja">自分の人生を振り返る</span></h3><p><span class="en">Ask yourself what you want to change, what you actually want in life and what you are struggling with. You can write unfinished thoughts and come back to them later.</span><span class="ja">何を変えたいのか、どんな人生を送りたいのか、今どんなことで悩んでいるのかを、正直に書き出してみてください。答えがすぐに見つからなくても大丈夫です。</span></p></article>
<article class="life-card" id="journal"><h3>Becoming 2027</h3><p><span class="en">A guided journal I created for self-discovery, meaningful goals, daily reflection, and intentional living. You can use any notebook you love, too.</span><span class="ja">自分を知り、目標や日々の振り返りを通じて、自分らしい生き方を考えるためのジャーナルです。もちろん、ご自身のお気に入りのノートでも始められます！</span></p><p><a class="btn btn--primary btn--sm" href="${shop}"><span class="en">See Becoming 2027 on the shop page</span><span class="ja">ショップページでBecoming 2027を見る</span></a></p></article>
</div></div></section>
<section class="section" id="memories"><div class="container life-grid">
<img src="${asset}/img/life/temple.webp" alt="" loading="lazy">
<div>
<h2 class="display display--l"><span class="en">Keep the moments that matter</span><span class="ja">大切な思い出を残す</span></h2>
<article class="life-card"><h3><span class="en">Look back at your photos often</span><span class="ja">写真を何度も見返す</span></h3><p><span class="en">Look through your travel photos and remember how you felt, not just where you went. Notice the moments you would love to experience again.</span><span class="ja">写真を見返すときは、どこへ行ったのかだけでなく、そのときどんな気持ちだったのかも思い出してみてください。もう一度感じたいと思う瞬間には、自分にとって大切なものが隠れているかもしれません。</span></p></article>
<article class="life-card"><h3><span class="en">Collect memories in your notebook</span><span class="ja">ノートに思い出を集める</span></h3><p><span class="en">Keep little things that remind you of a trip: handwritten notes from people, songs you listened to, photographs and other keepsakes. They give you a way to revisit the feelings and lessons of that time.</span><span class="ja">出会った人からのメッセージ、そのとき聴いていた音楽、写真や小さな記念品をノートに残してみてください。旅で感じた気持ちや学んだことを、いつでも思い出せる一冊になります。</span></p></article>
<p><a class="btn btn--ghost btn--sm" href="${notes}"><span class="en">Read the notes from people I met</span><span class="ja">旅で出会った人々の言葉を読む</span></a></p>
</div></div></section>
<section class="section" id="becoming"><div class="container life-grid">
<img src="${asset}/img/cappadocia.jpg" alt="" loading="lazy">
<div>
<h2 class="display display--l"><span class="en">Meet the version of yourself you want to become</span><span class="ja">なりたい自分に出会う</span></h2>
<article class="life-card"><h3><span class="en">Give yourself permission to be different</span><span class="ja">新しい自分として過ごす</span></h3><p><span class="en">While travelling, imagine the version of yourself you would like to become. Try acting on that vision in small ways: be more curious, start a conversation or make a decision for yourself. You do not need to pretend to be someone else; you can experiment with the qualities you admire.</span><span class="ja">旅先では、なりたい自分を想像し、その自分ならどう行動するかを考えてみてください。好奇心を持つ、自分から話しかける、自分で決めるなど、小さなことから試してみましょう。</span></p></article>
<article class="life-card"><h3><span class="en">Believe in your own strength</span><span class="ja">自分の可能性を信じる</span></h3><p><span class="en">Do not decide what you can or cannot do before you have even tried. Start with a manageable challenge and give yourself the chance to see what you are capable of.</span><span class="ja">挑戦する前から、自分にできることとできないことを決めつけないでください。無理のないことから挑戦し、自分の可能性を知る機会をつくってみましょう。</span></p></article>
</div></div></section>
<section class="section" id="connection"><div class="container life-grid">
<img src="${asset}/img/life/park.webp" alt="" loading="lazy">
<div>
<h2 class="display display--l"><span class="en">Open yourself to people and experiences</span><span class="ja">人や新しい経験に心を開く</span></h2>
<article class="life-card"><h3><span class="en">Talk to people, and talk deeply</span><span class="ja">たくさんの人と深い会話をする</span></h3><p><span class="en">Go beyond small talk when both of you feel comfortable. Ask about what someone values, what they have learned and how they see life. Listen with curiosity instead of assuming everyone thinks the way you do.</span><span class="ja">お互いが心地よく話せるときには、表面的な会話だけでなく、大切にしている価値観や人生で学んだことについても話してみてください。自分とは違う生き方や考え方に触れることができます。</span></p></article>
<article class="life-card"><h3><span class="en">Say yes to new experiences</span><span class="ja">新しい経験にYESと言ってみる</span></h3><p><span class="en">Be open to opportunities that genuinely interest you, even when they are outside your usual routine. Say yes when it is safe, within your budget and respects your boundaries; saying no when you feel uncomfortable is just as important.</span><span class="ja">興味があるのに、いつもと違うという理由だけで諦めていたことには、思い切ってYESと言ってみましょう。ただし、安全や予算、自分の意思を大切にし、違和感があるときは遠慮せずNOと言ってください。</span></p></article>
</div></div></section>
<section class="section" id="presence"><div class="container life-grid">
<img src="${asset}/img/life/sunset.webp" alt="" loading="lazy">
<div>
<h2 class="display display--l"><span class="en">Be honest with yourself, and be present</span><span class="ja">自分の気持ちに正直に、今を大切に</span></h2>
<article class="life-card"><h3><span class="en">Check in with your true feelings</span><span class="ja">本当の気持ちをこまめに確かめる</span></h3><p><span class="en">Pause and ask yourself how you feel, what you need and whether your choices reflect what you truly want. You do not have to keep doing something just because you planned it.</span><span class="ja">ときどき立ち止まり、今どんな気持ちなのか、何が必要なのか、自分が本当に望んでいる選択なのかを確かめてみてください。予定していたことでも、気持ちや状況に合わせて変えて大丈夫です。</span></p></article>
<article class="life-card"><h3><span class="en">Let go of perfection and be present</span><span class="ja">完璧を求めず、今を楽しむ</span></h3><p><span class="en">Not every day has to be productive or memorable. Let yourself enjoy what is in front of you without needing to make every moment look perfect. The experience itself matters more than how it appears.</span><span class="ja">毎日を充実させたり、すべてを完璧な思い出にしたりする必要はありません。どう見えるかよりも、今ここで何を感じているのかを大切にしてみてください。</span></p></article>
</div></div></section>
<section class="section" id="first-step"><div class="container">
<h2 class="display display--l"><span class="en">Start by asking yourself</span><span class="ja">まずは、自分に問いかけてみましょう</span></h2>
<p><span class="en">Choose a quiet moment, open a notebook and write freely. You can revisit these questions throughout your journey, not just once.</span><span class="ja">静かな時間をつくり、ノートを開いて、思うままに書いてみてください。旅の途中でも日常でも、何度もこの質問に戻って大丈夫です。</span></p>
<ol class="life-prompts">
<li><span class="en">What do I want to change?</span><span class="ja">今、何を変えたいですか？</span></li>
<li><span class="en">What do I truly want in my life?</span><span class="ja">どんな人生を送りたいですか？</span></li>
<li><span class="en">What am I struggling with right now?</span><span class="ja">今、何に悩んでいますか？</span></li>
<li><span class="en">What kind of person do I want to become?</span><span class="ja">どんな自分になりたいですか？</span></li>
<li><span class="en">How am I really feeling today?</span><span class="ja">今の自分は、本当はどんな気持ちですか？</span></li>
</ol>
<p class="pitem__btns"><a class="btn btn--primary" href="${finder}"><span class="en">Find your destination</span><span class="ja">あなたにぴったりの旅先は？</span></a><a class="btn btn--ghost" href="${safety}"><span class="en">Travel safely</span><span class="ja">旅の安全対策</span></a></p>
</div></section>
</main>`;
}

for (const lang of ["en", "ja"]) {
  const ja = lang === "ja";
  write(ja ? "ja/guides.html" : "guides.html", chrome({
    lang,
    titleEn: "Free Travel Guides | Shiyou Travel",
    titleJa: "無料旅行ガイド | Shiyou Travel",
    descEn: "Browse Shiyou Travel's free bilingual travel guides for existing destinations in Europe, Asia and Japan, with practical transport, budget references, photos and safety links.",
    descJa: "ヨーロッパ、アジア、日本の既存掲載地について、移動・予算の目安・写真・安全情報をまとめた無料の旅行ガイド一覧です。",
    canonical: ja ? `${ORIGIN}/ja/guides` : `${ORIGIN}/guides`,
    enPath: "/guides",
    jaPath: "/ja/guides",
    bodyClass: "page-plan",
    main: directoryMain(lang),
    scripts: "",
  }));
  write(ja ? "ja/life-change.html" : "life-change.html", chrome({
    lang,
    titleEn: "How I Changed Myself — Shiyou Travel",
    titleJa: "私が自分を変えるためにしたこと — Shiyou Travel",
    descEn: "Ten personal-growth practices from Shiyou's travel notebook: journaling, memories, meaningful conversations and becoming yourself.",
    descJa: "日記、思い出、深い会話、なりたい自分。旅のノートからまとめた、自分を変えるための習慣です。",
    canonical: ja ? `${ORIGIN}/ja/life-change` : `${ORIGIN}/life-change`,
    enPath: "/life-change",
    jaPath: "/ja/life-change",
    bodyClass: "page-life",
    navKind: "life",
    main: lifeMain(lang),
    scripts: "",
  }));
  for (const [id, nameEn, nameJa] of GUIDES) {
    const asset = ja ? "/assets" : "assets";
    write(ja ? `ja/guide-${id}.html` : `guide-${id}.html`, chrome({
      lang,
      titleEn: `${nameEn} | Free travel guide — Shiyou Travel`,
      titleJa: `${nameJa}｜無料旅行ガイド — Shiyou Travel`,
      descEn: `${nameEn}: free travel guide with existing recommendations, photos, transport, budget references and safety information.`,
      descJa: `${nameJa}の無料旅行ガイド。既存のおすすめ、写真、交通、予算の参考、安全情報を掲載。`,
      canonical: ja ? `${ORIGIN}/ja/guide-${id}` : `${ORIGIN}/guide-${id}`,
      enPath: `/guide-${id}`,
      jaPath: `/ja/guide-${id}`,
      bodyClass: "page-plan",
      extraHead: `<script>document.documentElement.setAttribute("data-guide-id","${id}")</script>`,
      main: guideMain(lang, id, nameEn, nameJa),
      scripts: `<script src="${asset}/js/routes.js?v=20261222copy4"></script>
<script src="${asset}/js/place-guide.js?v=20261228-int1"></script>
<script src="${asset}/js/free-guide-notes.js?v=20261228-guides1"></script>
<script src="${asset}/js/place.js?v=20261228-guides1"></script>`,
    }).replace("<html lang=", `<html data-guide-id="${id}" lang=`));
  }
}

console.log(`Wrote guides directory, ${GUIDES.length} destination guides, and life-change pages in English and Japanese.`);
