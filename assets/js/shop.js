/* ==========================================================================
   SHOP — the apps, sites and gear Shiyou actually uses, sold through
   affiliate links.

   This is deliberately separate from tours.js/stays.js: the "no commission"
   promise on Tours and Stays does NOT apply here. Say so on the page itself,
   not just in this comment.

   Two kinds of entry here:
   - Named services (Hostelworld, Osprey, Airalo, etc.) — "what" is a factual
     one-liner I already know; "why" is still yours to write (which one you
     actually reach for, and when).
   - A few still-generic placeholders (packing cubes, power bank, etc.) —
     name AND why are both bracketed, waiting on your specific pick.

   Every named entry has a real  url  now — but it's the plain public site,
   not an affiliate link, because I don't have your tracking IDs and can't
   sign you up for affiliate programs myself. Those show an "Add your
   affiliate tag" flag. Once you have the real tracking link for a service,
   just replace its  url  with that link and delete the  affiliate: false
   line — the flag disappears on its own.

   An entry with  url: ''  (the remaining generic placeholders, and Epos
   card) has no destination yet at all — those show "needs your link"
   instead. `check: true` flags one I'm not confident I described
   correctly — confirm before publishing.

   category : 'bag' | 'tech' | 'wear' | 'stay' | 'move' | 'money' | 'food' | 'fly'
   icon     : key into SHOP_ICONS in shop-page.js — the drawn picture shown on the card.
   img      : the company logo (assets/img/brands/*.png) — shown instead of the drawn icon.
              Items with no logo keep the drawn icon. Amazon's own product photos can't be
              copied or hot-linked under the Associates terms, so logos or your own photos only.
   ========================================================================== */

const SHOP_CATEGORIES = [
  { k: 'stay',  en: 'Booking a bed',    ja: '宿の予約' },
  { k: 'fly',   en: 'Flights',          ja: 'フライト' },
  { k: 'move',  en: 'Getting around',   ja: '移動手段' },
  { k: 'money', en: 'Money',            ja: 'お金' },
  { k: 'food',  en: 'Food delivery',    ja: 'フードデリバリー' },
  { k: 'bag',   en: 'Bag & packing',    ja: 'バッグ・パッキング' },
  { k: 'tech',  en: 'Tech',             ja: 'テック' },
  { k: 'wear',  en: 'Wear & safety',    ja: 'ウェア・安全' }
];

const SHOP_ITEMS = [
  /* --- Booking a bed --- */
  {
    id: 'hostelworld', icon: 'bed', img: 'assets/img/brands/hostelworld.png', category: 'stay', price: '', url: 'https://hostelworld.prf.hn/click/camref:1011l5R6LD',
    en: { name: 'Hostelworld',
      what: 'The biggest hostel-booking site — strongest for dorms, mixed rooms and reading other solo travellers’ reviews before you commit.',
      why: 'You can check all the reviews and events, and connect with people staying at the same hostel, or in the same city or country. Sometimes you can get a discount on it too!' },
    ja: { name: 'Hostelworld',
      what: '最大手のホステル予約サイト\u2028ドミトリーや相部屋に強く、他の一人旅行者のレビューを事前に読めます',
      why: '口コミもイベントも全部チェックできて、同じホステルや同じ街・同じ国に泊まっている人ともつながれます\u2028割引になることもあります！' }
  },
  {
    id: 'agoda', icon: 'hotel', img: 'assets/img/brands/agoda.png', category: 'stay', price: '', url: 'https://www.agoda.com/', affiliate: false,
    en: { name: 'Agoda',
      what: 'Hotel and hostel booking that’s usually cheapest specifically in Asia, with same-day and last-minute deals.',
      why: 'It’s often cheaper. I recommend it for booking hotels rather than hostels!' },
    ja: { name: 'Agoda',
      what: 'ホテル・ホステル予約サイト\u2028特にアジアで最安値になることが多く、当日・直前予約にも強いです',
      why: '安くなっていることが多いです\u2028ホステルより、ホテルの予約におすすめです！' }
  },
  {
    id: 'triptcom', icon: 'hotel', img: 'assets/img/brands/triptcom.png', category: 'stay', price: '', url: 'https://www.trip.com/?Allianceid=10931222&SID=332915878&trip_sub1=shop',
    en: { name: 'Trip.com',
      what: 'Flights, hotels and trains in one app — particularly strong for booking trains and flights within Asia.',
      why: 'When it’s cheap, it’s really cheap. I especially recommend it for flights!' },
    ja: { name: 'Trip.com',
      what: '航空券・ホテル・鉄道をまとめて予約できるアプリ\u2028特にアジア域内の鉄道・航空券予約に強いです',
      why: '安いときは、とても安いです\u2028特に航空券におすすめです！' }
  },

  /* --- Flights --- */
  {
    id: 'google-flights', icon: 'plane', img: 'assets/img/brands/google-flights.png', category: 'fly', price: '', url: 'https://www.google.com/travel/flights',
    en: { name: 'Google Flights',
      what: 'Flight search and price-tracking — it doesn’t sell tickets itself, it points you to the airline or agent with the fare.',
      why: 'You can see when and where is cheap, and the cheapest options show up first!' },
    ja: { name: 'Google Flights',
      what: '航空券の検索・価格追跡ツール\u2028予約自体は行わず、航空会社や代理店のページへ案内します',
      why: 'いつ、どこが格安かが見られて、一番安いものが出てきます！' }
  },

  /* --- Getting around --- */
  {
    id: '12go', icon: 'bus', img: 'assets/img/brands/12go.png', category: 'move', price: '', url: 'https://12go.asia/', affiliate: false,
    en: { name: '12Go',
      what: 'Buses, trains, ferries and minivans across Southeast Asia — bookable ahead of time in English, seat numbers included.',
      why: 'Handy for booking buses, trains and boats in Southeast Asia. But always check online first what kind of boat it is!' },
    ja: { name: '12Go',
      what: '東南アジア各国のバス・鉄道・フェリー・ミニバンを英語で事前予約できるサイト\u2028座席指定も可能です',
      why: '東南アジアのバスや電車、船を予約するのに便利です\u2028でも、どんな船かは、ちゃんとオンラインで先に確認すること！' }
  },
  {
    id: 'flixbus', icon: 'bus', img: 'assets/img/brands/flixbus.png', category: 'move', price: '', url: 'https://www.flixbus.com/', affiliate: false,
    en: { name: 'FlixBus',
      what: 'Long-distance coach network across Europe (and the US) — usually the cheapest way to move between cities.',
      why: 'Cheap, safe overnight buses!' },
    ja: { name: 'FlixBus',
      what: 'ヨーロッパ（と米国）を結ぶ長距離バス網\u2028都市間移動では大抵最安の手段です',
      why: '安くて安心な夜行バス！' }
  },
  {
    id: 'grab', icon: 'taxi', img: 'assets/img/brands/grab.png', category: 'move', price: '', url: 'https://www.grab.com/', affiliate: false,
    en: { name: 'Grab',
      what: 'Southeast Asia’s ride-hailing and delivery super-app — taxis, bikes and food all through one account.',
      why: 'A taxi app that shows the price before you ride, so you don’t get ripped off. When it rains everyone uses it, so it’s safer to have a few taxi apps!' },
    ja: { name: 'Grab',
      what: '東南アジアの配車・デリバリーアプリ\u2028タクシー、バイクタクシー、フードデリバリーを1つのアプリで',
      why: 'タクシーアプリで、配車の値段が先にわかるので、ぼったくりに合いません\u2028雨が降っているときはみんなが使うので、タクシーアプリは何個か持っておいたほうが安心です！' }
  },

  /* --- Money --- */
  {
    id: 'wise', icon: 'card', img: 'assets/img/brands/wise.png', category: 'money', price: '', url: 'https://wise.com/invite/dic/ohtakes', affiliate: true,
    en: { name: 'Wise',
      what: 'A multi-currency card and international transfers at the real exchange rate, without the usual card markup.',
      why: 'Hardly any fees get taken, and it’s a debit card, so you can use it with peace of mind!' },
    ja: { name: 'Wise',
      what: '実際の為替レートで使える多通貨カード・海外送金サービス\u2028通常のカードにある為替手数料の上乗せがありません',
      why: '手数料がほぼほぼ取られず、デビットカードなので安心して使えます！' }
  },
  {
    /* Added 2026-10-23 — she uses SafetyWing for travel medical insurance and wants the affiliate.
       Her SafetyWing Ambassador link (referenceID 26503728), from the Ambassador dashboard → Campaigns. */
    id: 'safetywing', icon: 'shield', img: 'assets/img/brands/safetywing.png', category: 'money', price: '', url: 'https://safetywing.com/nomad-insurance?referenceID=26503728&utm_source=26503728&utm_medium=Ambassador',
    en: { name: 'SafetyWing',
      what: 'Travel medical insurance made for long trips — you can sign up even after you have left home, and it is billed every 4 weeks.',
      why: 'For trips of a month or longer, one of the cheapest travel insurances out there. You pay every 4 weeks, so you only pay for the time you are actually away, you can stop whenever you like, and you can even sign up after you have already left!' },
    ja: { name: 'SafetyWing',
      what: '長期旅行向けの海外旅行医療保険\u2028出発したあとからでも入れて、4週間ごとの支払いです',
      why: '1か月以上の長期の旅なら、一番安い部類の海外旅行保険\u20284週間ごとの支払いなので旅をしている分だけ払えて、いつでも止められるし、出発したあとからでも入れます！' }
  },
  {
    id: 'epos-card', icon: 'card', img: 'assets/img/brands/epos.png', category: 'money', price: '', url: 'https://www.eposcard.co.jp/',
    en: { name: 'Epos card',
      what: 'A Japanese credit card from the Marui group.',
      why: 'Overseas travel insurance comes with it, and points are easy to collect!' },
    ja: { name: 'エポスカード',
      what: '丸井グループのクレジットカード',
      why: '海外保険がついてきます\u2028ポイントが貯まりやすいです！' }
  },

  /* --- Food delivery --- */
  {
    id: 'foodpanda', icon: 'food', img: 'assets/img/brands/foodpanda.png', category: 'food', price: '', url: 'https://www.foodpanda.com/', affiliate: false,
    en: { name: 'foodpanda',
      what: 'Food delivery across Asia and parts of Europe — useful on a night you don’t want to go back out.',
      why: 'It’s like Uber Eats in Southeast Asia, and sometimes the discounts are really big!' },
    ja: { name: 'foodpanda',
      what: 'アジアとヨーロッパ一部で使えるフードデリバリーアプリ\u2028もう外に出たくない夜に',
      why: '東南アジアのウーバーイーツのようなアプリです\u2028たまに、割引がとても大きいです！' }
  },

  /* --- Bag & packing --- */
  {
    id: 'osprey-backpack', icon: 'backpack', img: 'assets/img/brands/osprey.png', category: 'bag', price: '', url: 'https://www.amazon.co.jp/Osprey-Fairview-%E3%83%AC%E3%83%87%E3%82%A3%E3%83%BC%E3%82%B9-%E3%83%88%E3%83%A9%E3%83%99%E3%83%AB%E3%83%90%E3%83%83%E3%82%AF%E3%83%91%E3%83%83%E3%82%AF-%E3%83%96%E3%83%A9%E3%83%83%E3%82%AF/dp/B09KQ1TH49?linkCode=ll2&tag=shiyoutrave0d-22&linkId=61e4a560d9c65f20b57ed13779bfa07a&ref_=as_li_ss_tl',
    en: { name: 'Osprey Fairview backpack',
      what: 'Osprey’s women’s-fit travel backpack, with a zip that opens it flat like a suitcase.',
      why: 'It fits the body easily and is easy to carry. The back is adjustable, so it works for women and shorter people. Even at 148 cm, I can carry it easily!' },
    ja: { name: 'Osprey Fairview バックパック',
      what: 'Ospreyの女性向けトラベルバックパック\u2028スーツケースのように大きく開けるタイプです',
      why: '体にフィットしやすくて、持ち運びが楽です\u2028背中が調整できるので、女性や身長が低い人にもおすすめです\u2028148cmの私でも、簡単に持ち運びできます！' }
  },
  {
    id: 'osprey-daylite-plus', icon: 'daypack', img: 'assets/img/brands/osprey.png', category: 'bag', price: '', url: 'https://www.amazon.co.jp/OSPREY-%E3%82%AA%E3%82%B9%E3%83%97%E3%83%AC%E3%83%BC-%E3%83%87%E3%82%A4%E3%83%A9%E3%82%A4%E3%83%88%E3%83%97%E3%83%A9%E3%82%B9-OS57176-%E3%83%AF%E3%83%B3%E3%82%B5%E3%82%A4%E3%82%BA/dp/B08LP1WWPT?linkCode=ll2&tag=shiyoutrave0d-22&linkId=6f50c175d08b851b4ae6cba0dc0546cd&ref_=as_li_ss_tl',
    en: { name: 'Osprey Daylite Plus',
      what: 'A compact 20-litre daypack with a padded back — for day trips, markets and carrying a water bottle and a jacket.',
      why: 'It’s easy on both your shoulders and your back, it’s good for day-trip luggage, and it goes well with the Fairview!' },
    ja: { name: 'Osprey デイライトプラス',
      what: '20リットルのコンパクトなデイパック\u2028背面にクッション付きで、日帰りの外出や、水筒と上着を持ち歩くのに',
      why: '肩にも背中にも負担が少ないから、日帰りの荷物に向いています\u2028Fairviewとも合いやすいです！' }
  },
  {
    id: 'travel-packing-pouch', icon: 'pouch', img: 'assets/img/brands/amazon.png', category: 'bag', price: '', url: 'https://www.amazon.co.jp/%E3%83%88%E3%83%A9%E3%83%99%E3%83%AB%E3%83%9D%E3%83%BC%E3%83%81-%E3%82%B9%E3%83%9A%E3%83%BC%E3%82%B9%E7%AF%80%E7%B4%8450%EF%BC%85-%E3%80%902024%E6%96%B0%E8%A8%AD%E8%A8%88%E3%80%91%E6%97%85%E8%A1%8C%E7%94%A8%E5%9C%A7%E7%B8%AE%E8%A2%8B-%E4%BE%BF%E5%88%A9%E6%97%85%E8%A1%8C%E5%9C%A7%E7%B8%AE%E3%83%90%E3%83%83%E3%82%B0-%E3%83%91%E3%83%83%E3%82%AD%E3%83%B3%E3%82%B0%E3%83%9D%E3%83%BC%E3%83%81/dp/B0CQLWZQL7?linkCode=ll2&tag=shiyoutrave0d-22&linkId=37f37f7e9b4b612c1807a6f086ba265e&ref_=as_li_ss_tl',
    en: { name: 'Travel packing pouches',
      what: 'Compression packing pouches — you zip or roll the air out, so more clothes fit in the bag and it stays sorted.',
      why: 'You push the air out and pack your clothes down small!' },
    ja: { name: 'トラベルポーチ（圧縮袋）',
      what: '圧縮タイプのトラベルポーチ\u2028空気を抜いて、衣類を小さくまとめられます\u2028バッグの中の整理にも',
      why: '空気を抜いて、衣類を小さくまとめられます！' }
  },
  {
    id: 'uniqlo-round-mini-shoulder-bag', icon: 'daypack', img: 'assets/img/brands/uniqlo.png', category: 'bag', price: '', url: 'https://www.uniqlo.com/us/en/products/E481610-000/00?colorDisplayCode=75&sizeDisplayCode=999',
    en: { name: 'UNIQLO Round Mini Shoulder Bag',
      what: 'A small round shoulder bag from UNIQLO. My day bag.',
      why: 'Really handy when you don’t need a backpack. Almost every traveller has one!',
      url: 'https://www.uniqlo.com/us/en/products/E481610-000/00?colorDisplayCode=75&sizeDisplayCode=999' },
    ja: { name: 'ユニクロ ラウンドミニショルダーバッグ',
      what: 'ユニクロの小さな丸いショルダーバッグ\u2028私のデイバッグです',
      why: 'リュックほどいらないときに、とても便利です\u2028旅行者のみんなと言っていいほど、持っています！',
      url: 'https://www.uniqlo.com/jp/ja/products/E481610-000/00?colorDisplayCode=75&sizeDisplayCode=999' }
  },
  {
    id: 'airalo', icon: 'esim', img: 'assets/img/brands/airalo.png', category: 'tech', price: '', url: 'https://airalo.tp.st/2HxIwP2I',
    en: { name: 'Airalo',
      what: 'An eSIM marketplace — buy a data plan for your destination before you land, no physical SIM swap or airport queue.',
      why: 'The connection is easy to get, and with the packs it’s easy to get connected anywhere. I recommend it!' },
    ja: { name: 'Airalo',
      what: 'eSIMのマーケットプレイス\u2028着陸前に行き先のデータプランを購入でき、物理SIMの入れ替えや空港での行列が不要です',
      why: 'つながりやすく、パックでどこでもつながりやすいので、おすすめです！' }
  },
  {
    id: 'apple-airtag', icon: 'airtag', img: 'assets/img/brands/apple.png', category: 'tech', price: '', url: 'https://www.amazon.co.jp/Apple-AirTag%EF%BC%88%E7%AC%AC2%E4%B8%96%E4%BB%A3%EF%BC%89%EF%BC%9A%E7%B4%9B%E5%A4%B1%E9%98%B2%E6%AD%A2%E3%82%BF%E3%82%B0%E3%80%81%E9%9F%B3%E3%81%A7%E6%8E%A2%E3%81%9B%E3%82%8B%E3%80%81%E8%80%90%E6%B0%B4-iPhone-iPad%E3%80%8C%E6%8E%A2%E3%81%99%E3%80%8D%E3%83%8D%E3%83%83%E3%83%88%E3%83%AF%E3%83%BC%E3%82%AF%E5%AF%BE%E5%BF%9C%E3%80%81%E6%8E%A2%E3%81%9B%E3%82%8B%E7%AF%84%E5%9B%B2%E3%81%8C%E6%9C%80%E5%A4%A71-5-%E5%80%8D%E3%81%AB%E5%BA%83%E3%81%8C%E3%81%A3%E3%81%9F%E3%80%8C%E6%AD%A3%E7%A2%BA%E3%81%AA%E5%A0%B4%E6%89%80%E3%82%92%E8%A6%8B%E3%81%A4%E3%81%91%E3%82%8B%E3%80%8D%E6%A9%9F%E8%83%BD%E6%90%AD%E8%BC%89/dp/B0GJTW9CL8?linkCode=ll2&tag=shiyoutrave0d-22&linkId=694c2058f176e5c40a983c23a97c1249&ref_=as_li_ss_tl',
    en: { name: 'Apple AirTag',
      what: 'Apple’s coin-sized tracker. Drop it in a bag and see where it is on the Find My map if it goes missing.',
      why: 'So you can check where your bag is if it’s lost or stolen!' },
    ja: { name: 'Apple AirTag',
      what: 'Appleのコイン型の紛失防止タグ\u2028バッグに入れておけば、なくしたときに「探す」アプリの地図で場所が分かります',
      why: '荷物をなくしたときや、盗まれたときも、位置確認ができるように！' }
  },
  {
    id: 'apple-earpods', icon: 'headphones', img: 'assets/img/brands/apple.png', category: 'tech', price: '', url: 'https://www.amazon.co.jp/Apple-%E3%82%A2%E3%83%83%E3%83%97%E3%83%AB-MYQY3FE-A-EarPods/dp/B0DCJGJ1K8?linkCode=ll2&tag=shiyoutrave0d-22&linkId=3748075a3c5297c5e4b4c147b86a7212&ref_=as_li_ss_tl',
    en: { name: 'Apple EarPods',
      what: 'Apple’s wired earphones — no battery to charge, and a plug that fits the phone directly.',
      why: 'The battery never runs out, and they’re cheap, so it’s fine if you lose them. They don’t fly off when you’re on a motorbike, either. If you do the Ha Giang Loop and love music, definitely bring a pair!' },
    ja: { name: 'Apple EarPods',
      what: 'Appleの有線イヤホン\u2028充電が要らず、スマホに直接つなげます',
      why: '電池が切れず、なくしても値段が安いので安心できます\u2028バイクに乗っていても飛んでいかないので、おすすめです\u2028ハザンループをする方で音楽好きな方は、絶対に持っていたほうがいいです！' }
  },
  {
    id: 'kindle-paperwhite', icon: 'ereader', img: 'assets/img/brands/amazon.png', category: 'tech', price: '', url: 'https://www.amazon.co.jp/Kindle-Paperwhite-7%E3%82%A4%E3%83%B3%E3%83%81%E3%83%87%E3%82%A3%E3%82%B9%E3%83%97%E3%83%AC%E3%82%A4-%E9%9B%BB%E5%AD%90%E6%9B%B8%E7%B1%8D%E3%83%AA%E3%83%BC%E3%83%80%E3%83%BC-16GB-%E8%89%B2%E8%AA%BF%E8%AA%BF%E7%AF%80%E3%83%A9%E3%82%A4%E3%83%88-12%E9%80%B1%E9%96%93%E6%8C%81%E7%B6%9A%E3%83%90%E3%83%83%E3%83%86%E3%83%AA%E3%83%BC-%E3%83%96%E3%83%A9%E3%83%83%E3%82%AF%E5%BA%83%E5%91%8A%E3%81%AA%E3%81%97-%E3%83%87%E3%83%B3%E3%82%B7%E3%82%B7%E3%83%A7%E3%82%BB%E3%82%AD/dp/B0CFPL6CFY?linkCode=ll2&tag=shiyoutrave0d-22&linkId=9cf36733015043130913fdd08253d664&ref_=as_li_ss_tl',
    en: { name: 'Kindle Paperwhite',
      what: 'A 7-inch e-reader with a glare-free screen — hundreds of books at the weight of a thin paperback.',
      why: 'Books are bulky to carry, so I recommend an e-reader over paper books!' },
    ja: { name: 'Kindle Paperwhite',
      what: '7インチの電子書籍リーダー\u2028画面が反射しにくく、何百冊もの本を薄い文庫本ほどの重さで持ち歩けます',
      why: '本を持っていくとかさばるので、紙の本じゃないほうがおすすめ！' }
  },
  {
    id: 'anker-nano-ii-65w', icon: 'charger', img: 'assets/img/brands/anker.png', category: 'tech', price: '', url: 'https://www.amazon.co.jp/Anker-AMZ-A2663-Nano-II-65W/dp/B08X11GD52?linkCode=ll2&tag=shiyoutrave0d-22&linkId=0701dd43ad735bd3cc8fa44194b0d42d&ref_=as_li_ss_tl',
    en: { name: 'Anker Nano II 65W charger',
      what: 'A small 65W wall charger that can power a laptop, a phone and a tablet from one plug.',
      why: 'A fast charger is useful in a pinch, so I recommend bringing one with a solid wattage!' },
    ja: { name: 'Anker Nano II 65W 充電器',
      what: '小型の65W充電器\u20281つのコンセントから、ノートPC・スマホ・タブレットを充電できます',
      why: '充電が早くできるものを持っていたほうが、いざというときに役に立つので、ワット数がしっかりしているものを持っていくのをおすすめします！' }
  },
  {
    id: 'anker-magsafe-power-bank', icon: 'powerbank', img: 'assets/img/brands/anker.png', category: 'tech', price: '', url: 'https://www.anker.com/products/a1654-maggo-10000mah-qi2-power-bank-magsafe-compatible',
    en: { name: 'Anker 10,000mAh MagSafe power bank',
      what: 'A 10,000mAh power bank with wireless charging. It clips onto a MagSafe phone with a magnet, so there is no cable to carry.',
      why: 'A power bank is a must! It’s reassuring to be able to charge whenever your battery runs out!' },
    ja: { name: 'Anker 10,000mAh モバイルバッテリー（MagSafe対応）',
      what: '10,000mAhのワイヤレス充電対応バッテリー\u2028MagSafe対応のスマホに磁石でくっつくので、ケーブルがいりません',
      why: 'モバイルバッテリーは必須\u2028いつ充電がなくなっても、チャージできるようにしておくのが安心です！' }
  },
  {
    id: 'tessan-adapter', icon: 'plug', img: 'assets/img/brands/tessan.png', category: 'tech', price: '', url: 'https://www.amazon.co.jp/TESSAN-%E8%B6%85%E8%96%84%E5%9E%8B%E6%97%85%E8%A1%8C%E7%94%A8%E3%82%B3%E3%83%B3%E3%82%BB%E3%83%B3%E3%83%88-2%E3%81%A4USB-C%E3%81%A81%E3%81%A4USB-A%E3%83%9D%E3%83%BC%E3%83%88%E4%BB%98%E3%81%8D-%E9%9B%BB%E6%BA%90%E5%A4%89%E6%8F%9B%E3%82%A2%E3%83%80%E3%83%97%E3%82%BF%E3%83%BC-%E4%B8%AD%E5%9B%BD%E3%81%AA%E3%81%A9%E3%81%AE%E5%9B%BD%E3%81%AB%E5%AF%BE%E5%BF%9C/dp/B0FZJYRLZW?linkCode=ll2&tag=shiyoutrave0d-22&linkId=fa2475406f255f51ce4a50abd416975c&ref_=as_li_ss_tl',
    en: { name: 'TESSAN travel adapter',
      what: 'A slim travel plug adapter with USB-C and USB ports, so one adapter covers the wall socket and your chargers.',
      why: 'The plug type is different on each continent, so make sure you can plug in anywhere!' },
    ja: { name: 'TESSAN 変換プラグ',
      what: '薄型の旅行用変換プラグ\u2028USB-CとUSBの差し込み口が付いていて、コンセントと充電をこれ1つで',
      why: '行く大陸によってプラグが違うので、どこでもさせるようにしておきましょう！' }
  },

  /* --- Wear & safety --- */
  {
    id: 'mediqtto-compression-socks', icon: 'socks', img: 'assets/img/brands/amazon.png', category: 'wear', price: '', url: 'https://www.amazon.co.jp/%E3%80%90Amazon-co-jp-%E9%99%90%E5%AE%9A%E3%80%91%E7%9D%80%E5%9C%A7%E3%82%BD%E3%83%83%E3%82%AF%E3%82%B9-%E3%83%A1%E3%83%87%E3%82%A3%E3%82%AD%E3%83%A5%E3%83%83%E3%83%88-%E5%AF%9D%E3%81%AA%E3%81%8C%E3%82%89-%E3%81%8A%E3%81%BE%E3%81%91%E4%BB%98%E3%81%8D/dp/B0BSTXBHXN?linkCode=ll2&tag=shiyoutrave0d-22&linkId=29ca1432f6ecb8793e89c055d3234bb5&ref_=as_li_ss_tl',
    en: { name: 'MediQttO compression socks (overnight)',
      what: 'Overnight compression socks (Medi Qtto) that gently squeeze the legs to ease swelling after long flights.',
      why: 'If your legs get tired easily, or you get worn out from travelling, the swelling goes down quickly. I recommend them!' },
    ja: { name: 'メディキュット 着圧ソックス（寝ながら）',
      what: 'メディキュットの着圧ソックス（寝ながらタイプ）\u2028足を軽く締めて、長時間フライト後のむくみをやわらげます',
      why: '足が疲れやすい方や、移動で疲れやすい方は、むくみがすぐ取れるのでおすすめです！' }
  },
  {
    id: '4monster-quick-dry-towel', icon: 'towel', img: 'assets/img/brands/amazon.png', category: 'wear', price: '', url: 'https://www.amazon.co.jp/4Monster-%E3%82%B3%E3%83%B3%E3%83%91%E3%82%AF%E3%83%88%E3%82%BF%E3%82%AA%E3%83%AB-%E3%83%9E%E3%82%A4%E3%82%AF%E3%83%AD%E3%83%95%E3%82%A1%E3%82%A4%E3%83%90%E3%83%BC%E3%82%BF%E3%82%AA%E3%83%AB-%E5%8F%8E%E7%B4%8D%E3%83%9C%E3%83%83%E3%82%AF%E3%82%B9%E4%BB%98%E3%81%8D-%E3%82%B8%E3%83%A0%E3%83%BB%E3%83%90%E3%83%83%E3%82%AF%E3%83%91%E3%83%83%E3%82%AD%E3%83%B3%E3%82%B0%E3%83%BB%E6%97%85%E8%A1%8C%E3%83%BB%E6%B0%B4%E6%B3%B3%E3%83%BB%E7%99%BB%E5%B1%B1%E9%81%8B%E5%8B%95%E3%83%BB%E3%83%95%E3%82%A3%E3%83%83%E3%83%88%E3%83%8D%E3%82%B9%E3%83%BB%E3%82%AD%E3%83%A3%E3%83%B3%E3%83%97%E3%81%AB%E6%9C%80%E9%81%A9/dp/B081C239C6?linkCode=ll2&tag=shiyoutrave0d-22&linkId=70d90fafa6de35ea2947694931028d21&ref_=as_li_ss_tl',
    en: { name: '4Monster compact microfiber towel',
      what: 'A compact microfiber towel — dries quickly and packs small, for hostels with no towel, waterfalls or overnight trains.',
      why: 'Microfibre towels dry quickly, and the kind that folds down small is easy to use at the beach too. I recommend it!' },
    ja: { name: '4Monster コンパクトタオル（マイクロファイバー）',
      what: 'コンパクトなマイクロファイバータオル\u2028すぐ乾いて小さくなるので、タオルのないホステルや滝、夜行列車に',
      why: 'マイクロファイバーのタオルは乾きやすく、小さく折りたたみできるタイプは、ビーチにも使いやすいのでおすすめ！' }
  }
];
