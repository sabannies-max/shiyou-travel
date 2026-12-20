/* ==========================================================================
   SHIYOU — site behaviour
   1. Language toggle (EN / JA)
   2. Mobile navigation
   3. Destination Finder quiz
   4. FAQ accordion
   5. Scroll reveal
   ========================================================================== */

/* --------------------------------------------------------------------------
   DESTINATION DATA
   Every destination here is a place Shiyou has actually travelled solo.
   To add one, copy a block and edit it. `vibes`, `budget`, `days` and
   `seasons` are what the quiz matches against.
   -------------------------------------------------------------------------- */

const DESTINATIONS = [
  {
    id: 'chiang-mai',
    img: 'assets/img/chiang-mai.jpg',
    vibes: ['chill', 'social'],
    beginner: 3,          // 3 = great first solo trip, 1 = needs experience
    budget: 'low',
    days: [7, 14],
    seasons: ['winter', 'autumn'],
    en: {
      name: 'Chiang Mai', country: 'Thailand',
      blurb: 'The softest possible landing for a first solo trip. Rental bikes are everywhere even without a scooter, a walkable old city, cafés you can relax alone in, and a hostel scene that makes friends for you.',
      daily: '¥6,000–9,000', transport: 'Very easy', accom: 'Social hostels & guesthouses',
      route: 'Chiang Mai → Chiang Rai → Pai', best: 'Nov–Feb (cool, dry)',
      verdict: 'If you have never travelled alone before, start here. It is a city that is very easy to get around on your own, and cheap.'
    },
    ja: {
      name: 'チェンマイ', country: 'タイ',
      blurb: '初めての一人旅に、これ以上ないやさしい場所です。バイクがなくてもレンタル自転車が沢山あり、歩ける旧市街、一人でもリラックスできるカフェ、勝手に友達ができるホステル文化。',
      daily: '6,000〜9,000円', transport: 'とても簡単', accom: 'ソーシャルホステル・ゲストハウス',
      route: 'チェンマイ → チェンライ → パーイ', best: '11〜2月（涼しく乾燥）',
      verdict: '一人旅が初めてなら、まずここ。一人でもとても行きやすく安い都市です'
    }
  },
  {
    id: 'ha-giang',
    img: 'assets/img/ha-giang.jpg',
    vibes: ['adventure'],
    beginner: 1,
    budget: 'low',
    days: [4, 7],
    seasons: ['autumn', 'spring'],
    en: {
      name: 'Ha Giang Loop', country: 'Vietnam',
      blurb: 'Three to four days riding on the back of a bike through the Vietnamese countryside! Parties with the group, delicious traditional food — a life-changing experience.',
      daily: '¥5,000–8,000', transport: 'Hard — easy rider recommended', accom: 'Homestays',
      route: 'Hanoi → Ha Giang → Dong Van → Meo Vac', best: 'Sep–Nov (rice terraces, dry roads)',
      verdict: 'If you are not confident riding, do not drive Ha Giang yourself. The easy riders were very safe — I never felt scared!'
    },
    ja: {
      name: 'ハザン・ループ', country: 'ベトナム',
      blurb: 'バイクの後ろに乗ってベトナムの田舎を3〜4日回ります！グループでパーティーをしたり、美味しい伝統料理を食べたり人生を変える経験です。',
      daily: '5,000〜8,000円', transport: '難しい（イージーライダー推奨）', accom: 'ホームステイ',
      route: 'ハノイ → ハザン → ドンヴァン → メオヴァック', best: '9〜11月（棚田・乾いた道）',
      verdict: '運転に自信がなければハザンを自分で運転しないこと。イージーライダーはとても安全で怖い思いはしなかったです！'
    }
  },
  {
    id: 'hoi-an',
    img: 'assets/img/hoi-an.jpg',
    vibes: ['chill', 'culture'],
    beginner: 3,
    budget: 'low',
    days: [4, 8],
    seasons: ['spring', 'summer'],
    en: {
      name: 'Hoi An', country: 'Vietnam',
      blurb: 'Lantern-lit old town, a beach fifteen minutes away, and the best food-per-yen in Southeast Asia. You can have made-to-order clothes and accessories for less than anywhere in the world.',
      daily: '¥5,000–8,000', transport: 'Easy', accom: 'Family homestays with pools',
      route: 'Da Nang → Hoi An → Hue', best: 'Feb–May (before the rain)',
      verdict: 'Great for anyone who is tired, too! Rent a bicycle, get clothes made, and even four days of doing nothing is fun.'
    },
    ja: {
      name: 'ホイアン', country: 'ベトナム',
      blurb: 'ランタンの旧市街、15分でビーチ、東南アジア最高のコスパ飯。世界格安のオーダーメイド洋服と小物が作れちゃいます',
      daily: '5,000〜8,000円', transport: '簡単', accom: 'プール付き家族経営ホームステイ',
      route: 'ダナン → ホイアン → フエ', best: '2〜5月（雨季の前）',
      verdict: '疲れている人にもオススメ！自転車を借りて、服を仕立てて、4日間何もしなくても楽しめます'
    }
  },
  {
    id: 'luang-prabang',
    img: 'assets/img/shots/luang-prabang-a07.jpg',
    vibes: ['chill', 'culture'],
    beginner: 2,
    budget: 'low',
    days: [4, 7],
    seasons: ['winter', 'autumn'],
    en: {
      name: 'Luang Prabang', country: 'Laos',
      blurb: 'At the end of the slow boat, enjoy a lovely mix of French and Lao streets! And the waterfalls are packed with things to see!',
      daily: '¥6,000–9,000', transport: 'Moderate — slow boat or short flight', accom: 'Riverside guesthouses',
      route: 'Luang Prabang → Vang Vieng', best: 'Nov–Feb (dry, cool nights)',
      verdict: 'Take the two-day slow boat in if you have the time. It is not just transport but a trip in itself, and you get to meet lots of people.'
    },
    ja: {
      name: 'ルアンパバーン', country: 'ラオス',
      blurb: 'スローボートの終点でフランスとラオスの街並みの可愛いコンビネーションが堪能できます！滝は見どころ沢山！',
      daily: '6,000〜9,000円', transport: '普通（スローボートか短距離フライト）', accom: '川沿いのゲストハウス',
      route: 'ルアンパバーン → バンビエン', best: '11〜2月（乾季・涼しい夜）',
      verdict: '時間があるなら2日間のスローボートで。移動ではなく、それ自体が旅になり、沢山の人に会うことができます。'
    }
  },
  {
    id: 'koh-tao',
    img: 'assets/img/koh-tao.jpg',
    vibes: ['social', 'adventure'],
    beginner: 2,
    budget: 'low',
    days: [5, 10],
    seasons: ['summer', 'spring'],
    en: {
      name: 'Koh Tao', country: 'Thailand',
      blurb: 'The cheapest place in the world to get your diving licence — the island where you suddenly realise you\'ve stayed three weeks!',
      daily: '¥7,000–11,000', transport: 'Moderate — night boat or ferry', accom: 'Dive school dorms',
      route: 'Bangkok → Chumphon → Koh Tao', best: 'Mar–Sep (best visibility)',
      verdict: 'The cheapest place in the world to get your diving certification, and an island that competes for the top spot among all the islands I have been to.'
    },
    ja: {
      name: 'タオ島', country: 'タイ',
      blurb: 'ダイビングのライセンスが世界で一番安い場所。気づいたら3週間いる島です！',
      daily: '7,000〜11,000円', transport: '普通（ナイトボート・フェリー）', accom: 'ダイブスクールのドミトリー',
      route: 'バンコク → チュムポン → タオ島', best: '3〜9月（透明度が最高）',
      verdict: 'ダイビング資格を取るのが世界で一番安い場所、私が行った島の中でトップを競う島です'
    }
  },
  {
    id: 'cappadocia',
    img: 'assets/img/cappadocia.jpg',
    vibes: ['adventure', 'culture'],
    beginner: 2,
    budget: 'mid',
    days: [3, 5],
    seasons: ['spring', 'autumn'],
    en: {
      name: 'Cappadocia', country: 'Türkiye',
      blurb: 'Yes, it is as unreal as the photos. The balloons at sunrise are so beautiful!',
      daily: '¥10,000–16,000', transport: 'Moderate — night bus or fly to Kayseri', accom: 'Cave hotels in Göreme',
      route: 'Istanbul → Göreme → Istanbul', best: 'Apr–Jun, Sep–Oct',
      verdict: 'Book the balloon for your first morning! If it is cancelled for wind, you still have a spare day.'
    },
    ja: {
      name: 'カッパドキア', country: 'トルコ',
      blurb: '写真のままの非現実感。日の出の気球はとても綺麗です！',
      daily: '10,000〜16,000円', transport: '普通（夜行バス・カイセリ空港）', accom: 'ギョレメの洞窟ホテル',
      route: 'イスタンブール → ギョレメ → イスタンブール', best: '4〜6月・9〜10月',
      verdict: '気球は初日の朝に予約を！風で欠航しても予備日が残ります。'
    }
  },
  {
    id: 'istanbul',
    img: 'assets/img/istanbul.jpg',
    vibes: ['culture', 'social'],
    beginner: 1,
    budget: 'mid',
    days: [4, 7],
    seasons: ['spring', 'autumn'],
    en: {
      name: 'Istanbul', country: 'Türkiye',
      blurb: 'Europe, Asia and Islamic culture all mixed together — one of the most beautiful cities in the world!',
      daily: '¥9,000–15,000', transport: 'Easy — excellent metro & ferries', accom: 'Kadıköy or Beyoğlu, not Sultanahmet',
      route: 'Sultanahmet → Beyoğlu → Kadıköy (Asian side)', best: 'Apr–May, Sep–Oct',
      verdict: 'Read my scam guide before you land. The carpet, the shoeshine and the taxi meter scams all really happen — but the city is very beautiful.'
    },
    ja: {
      name: 'イスタンブール', country: 'トルコ',
      blurb: 'ヨーロッパとアジア、イスラムの文化が混ざり合った世界でトップレベルに綺麗な街！',
      daily: '9,000〜15,000円', transport: '簡単（地下鉄・フェリーが優秀）', accom: 'カドゥキョイかベイオール（スルタンアフメットは避ける）',
      route: 'スルタンアフメット → ベイオール → カドゥキョイ（アジア側）', best: '4〜5月・9〜10月',
      verdict: '到着前に詐欺ガイドを読んで。絨毯・靴磨き・タクシーメーターは全部本当に起きますが街はとても綺麗です'
    }
  },
  {
    id: 'venice',
    img: 'assets/img/venice.jpg',
    vibes: ['culture', 'chill'],
    beginner: 3,
    budget: 'high',
    days: [3, 6],
    seasons: ['autumn', 'spring'],
    en: {
      name: 'Venice & Cortina', country: 'Italy',
      blurb: 'Two hours apart and completely different trips. Venice at 7am before the day-trippers, then the Dolomites when you need air.',
      daily: '¥17,000–25,000', transport: 'Easy — train + bus', accom: 'Cannaregio, not San Marco',
      route: 'Venice → Cortina d\'Ampezzo → Venice', best: 'Sep–Oct, or Feb for snow',
      verdict: 'Stay in Cannaregio and walk out at 7am. It is a completely different city before the cruise ships arrive.'
    },
    ja: {
      name: 'ヴェネツィア＆コルティナ', country: 'イタリア',
      blurb: '2時間の距離で、まったく別の旅。日帰り客が来る前の朝7時のヴェネツィア、そして空気が必要になったらドロミテへ。',
      daily: '17,000〜25,000円', transport: '簡単（鉄道＋バス）', accom: 'カンナレージョ（サンマルコは避ける）',
      route: 'ヴェネツィア → コルティナ・ダンペッツォ → ヴェネツィア', best: '9〜10月、雪なら2月',
      verdict: 'カンナレージョに泊まって朝7時に外へ。クルーズ船が着く前は、まったく別の街です。'
    }
  },
  {
    id: 'nusa-penida',
    img: 'assets/img/nusa-penida.jpg',
    vibes: ['adventure', 'chill'],
    beginner: 2,
    budget: 'mid',
    days: [7, 14],
    seasons: ['summer', 'winter'],
    en: {
      name: 'Bali & Nusa Penida', country: 'Indonesia',
      blurb: 'If you go to Bali, please go somewhere other than Kuta too! Kuta is the biggest tourist spot, so everything is expensive and it isn\'t very safe. Go without a fixed plan and take the slow boat to where you\'re heading — it\'s the easiest way to travel without worrying about time!',
      daily: '¥8,000–14,000', transport: 'Moderate — fast boat, scooter needed', accom: 'Ubud homestays, Penida guesthouses',
      route: 'Ubud → Nusa Penida → Lombok', best: 'Apr–Oct (dry season)',
      verdict: 'Penida roads are genuinely rough — hire a driver for the day instead of a scooter.'
    },
    ja: {
      name: 'バリ島＆ヌサペニダ', country: 'インドネシア',
      blurb: 'バリに行ったらクタ以外の場所にも行ってください！クタは一番の観光地なので全てが高く治安もあまり良くありません。予定を立てずに行って、スローボートで目的地に行くのが一番時間を気にせずに行きやすいです！',
      daily: '8,000〜14,000円', transport: '普通（ファストボート・バイク必須）', accom: 'ウブドのホームステイ、ペニダのゲストハウス',
      route: 'ウブド → ヌサペニダ → ロンボク', best: '4〜10月（乾季）',
      verdict: 'ペニダの道は本当に悪いので、バイクではなく1日ドライバーを雇うこと。'
    }
  },
  {
    id: 'colmar',
    img: 'assets/img/colmar.jpg',
    vibes: ['chill', 'culture'],
    beginner: 3,
    budget: 'high',
    days: [3, 6],
    seasons: ['winter', 'autumn'],
    en: {
      name: 'Colmar & Strasbourg', country: 'France',
      blurb: 'Storybook Alsace. Expensive, extremely safe, and the easiest place on this list to travel alone as a woman without thinking about it once.',
      daily: '¥18,000–26,000', transport: 'Very easy — trains everywhere', accom: 'Small hotels in the old town',
      route: 'Strasbourg → Colmar → Riquewihr', best: 'Dec (Christmas markets) or Sep',
      verdict: 'Go in December for the markets, or September for the wine harvest. Avoid August — it is hot and full.'
    },
    ja: {
      name: 'コルマール＆ストラスブール', country: 'フランス',
      blurb: '絵本のようなアルザス。高いけれど圧倒的に安全で、女性が一人でいることを一度も意識せずに済む場所。',
      daily: '18,000〜26,000円', transport: 'とても簡単（鉄道網が充実）', accom: '旧市街の小さなホテル',
      route: 'ストラスブール → コルマール → リクヴィル', best: '12月（クリスマスマーケット）か9月',
      verdict: '12月のマーケットか、9月の収穫期に。8月は暑くて混むので避けて。'
    }
  },
  {
    id: 'dublin',
    img: 'assets/img/dublin.jpg',
    vibes: ['social', 'culture'],
    beginner: 3,
    budget: 'high',
    days: [3, 6],
    seasons: ['summer', 'spring'],
    en: {
      name: 'Dublin', country: 'Ireland',
      blurb: 'Fine even if the language barrier scares you! The people are so kind, and enjoying the pubs is a must!',
      daily: '¥16,000–24,000', transport: 'Easy', accom: 'Central hostels & B&Bs',
      route: 'Dublin → Galway → Cliffs of Moher', best: 'May–Sep (long evenings)',
      verdict: 'Book the hostel pub crawl!'
    },
    ja: {
      name: 'ダブリン', country: 'アイルランド',
      blurb: '言語の壁が怖い方でも大丈夫！みんな優しいお国柄で、パブを堪能するのは外せない！',
      daily: '16,000〜24,000円', transport: '簡単', accom: '中心部のホステル・B&B',
      route: 'ダブリン → ゴールウェイ → モハーの断崖', best: '5〜9月（夜が長い）',
      verdict: 'ホステルのpub crawl を予約!'
    }
  },
  {
    id: 'siem-reap',
    img: 'assets/img/siem-reap.jpg',
    vibes: ['culture', 'adventure'],
    beginner: 2,
    budget: 'low',
    days: [3, 5],
    seasons: ['winter', 'autumn'],
    en: {
      name: 'Siem Reap', country: 'Cambodia',
      blurb: 'Sunrise at Angkor Wat is stunning! Even if you miss it, the people of Cambodia are so kind! Pay a local guide privately and you\'ll have a really great experience.',
      daily: '¥6,000–10,000', transport: 'Easy — tuk-tuk everywhere', accom: 'Guesthouses with pools',
      route: 'Siem Reap → Battambang → Phnom Penh', best: 'Nov–Feb (dry, cooler)',
      verdict: 'Sunrise at Angkor Wat isn’t guaranteed to be beautiful, but it is absolutely worth going! Maybe even ride around by scooter on your own?'
    },
    ja: {
      name: 'シェムリアップ', country: 'カンボジア',
      blurb: 'アンコールワットの朝日は絶景！見れなくてもカンボジアの人たちはとても優しいです！個人でお金を払ってツアーガイドをローカルの人に頼んだら、とてもいい経験ができます。',
      daily: '6,000〜10,000円', transport: '簡単（トゥクトゥク）', accom: 'プール付きゲストハウス',
      route: 'シェムリアップ → バタンバン → プノンペン', best: '11〜2月（乾季・涼しい）',
      verdict: 'アンコールワットの日の出は綺麗に見れるとは限らないけど、行く価値絶対にあり！バイクで一人で回ってもいいかも？'
    }
  },
  /* DRAFT — added from your Izmit photos (Jun 2025), not your words yet.
     I don't know the farm's name, how many hours a day you worked, exact
     cost, or whether you'd send someone else there specifically vs. just
     to Worldpackers in general. Fill in the bracketed bits and this stops
     being a draft. safety/beginner/days below are my guesses, not yours —
     check those numbers especially before this goes live. */
  {
    id: 'izmit', check: true,
    img: 'assets/img/izmit.jpg',
    vibes: ['social', 'chill'],
    beginner: 3,
    budget: 'low',
    days: [7, 14],
    seasons: ['summer'],
    en: {
      name: 'Izmit farm stay', country: 'Türkiye',
      blurb: 'A Worldpackers placement on an organic farm outside Izmit — a few hours of work a day in exchange for a bed and meals, living alongside fifteen-odd strangers from everywhere at once.',
      daily: '[Add — work exchange, so this is mostly just spending money]',
      transport: '[Add how you got there from Istanbul/Izmit]',
      accom: 'Shared farm dorms, arranged through Worldpackers',
      route: '[Add — e.g. Istanbul → Izmit → the farm]',
      best: 'Jun–Aug [based on when I went — confirm if the farm runs other seasons]',
      verdict: 'If travelling alone still feels scary, come here and meet lots of people!'
    },
    ja: {
      name: 'イズミットの農場ステイ', country: 'トルコ',
      blurb: 'イズミット郊外のオーガニック農場でのWorldpackers。1日数時間働くかわりに、寝床と食事つき。世界中から集まった十数人と一緒に暮らします。',
      daily: '[追記してください — ワークエクスチェンジなのでほぼ実費のみ]',
      transport: '[イスタンブール／イズミットからの行き方を追記]',
      accom: 'Worldpackers経由の農場の共同部屋',
      route: '[例：イスタンブール → イズミット → 農場、を追記]',
      best: '6〜8月［私が行った時期に基づく推測。他の季節も受け入れているか要確認］',
      verdict: 'もし一人で旅行するのがまだ怖いなら、ここで沢山の人に会って！'
    }
  }
];

/* --------------------------------------------------------------------------
   HOME PAGE FAVOURITES (index.html "お気に入りの場所")
   HOME_FAVOURITES is the exact order of the cards. An id is looked up in
   DESTINATIONS first, then in FAVOURITES_EXTRA below. FAVOURITES_EXTRA are
   places she loves but that are NOT in the quiz, so they carry no
   days/budget/vibes and show no price tags. The Finder quiz still runs on
   DESTINATIONS alone.
   DRAFT: the FAVOURITES_EXTRA blurbs (2026-10-10) are general place facts I
   wrote from her list — not her own words yet. `img: null` shows a "photo
   coming" tile when a place has no photo.
   -------------------------------------------------------------------------- */
const HOME_FAVOURITES = [
  'albisola', 'ha-giang', 'hoi-an', 'luang-prabang', 'chicago', 'dublin',
  'strasbourg', 'siargao', 'koh-tao', 'hanoi', 'siem-reap', 'east-java',
  'lombok', 'istanbul', 'cappadocia'
];

const FAVOURITES_EXTRA = [
  {
    id: 'albisola', img: 'assets/img/shots/albisola-2.jpg',
    en: {
      name: 'Albisola', country: 'Italy',
      blurb: 'A Worldpackers stay: I volunteered at a dog hotel near Albisola, on the Ligurian coast, looking after the dogs in exchange for a place to stay and meals.'
    },
    ja: {
      name: 'アルビソーラ', country: 'イタリア',
      blurb: 'Worldpackersで、リグーリア海岸のアルビソーラ近くにあるドッグホテルのボランティアをしました。犬たちのお世話をして、かわりに泊まる場所とご飯をもらう暮らしです。'
    }
  },
  {
    id: 'chicago', img: 'assets/img/shots/chicago-4.jpg',
    en: {
      name: 'Chicago', country: 'USA',
      blurb: 'The architecture river cruise, deep-dish pizza, and a lakefront path that makes walking the city easy!'
    },
    ja: {
      name: 'シカゴ', country: 'アメリカ',
      blurb: '建築を見るリバークルーズ、ディープディッシュピザ、湖沿いを歩ける遊歩道が楽しめます！'
    }
  },
  {
    id: 'strasbourg', img: 'assets/img/shots/strasbourg-a01.jpg',
    en: {
      name: 'Strasbourg', country: 'France',
      blurb: 'The capital of Alsace, right on the German border. A red-sandstone cathedral, canals and half-timbered houses in Petite France, and Alsatian food like tarte flambée!'
    },
    ja: {
      name: 'ストラスブール', country: 'フランス',
      blurb: 'ドイツ国境に近いアルザスの中心都市。赤い砂岩の大聖堂、プティット・フランスの運河と木組みの家、タルト・フランベなどアルザス料理が楽しめます！'
    }
  },
  {
    id: 'siargao', img: 'assets/img/shots/siargao-p1.jpg',
    en: {
      name: 'Siargao', country: 'Philippines',
      blurb: 'A surf island in the Philippines. Waves at Cloud 9, rock pools and lagoons for swimming, and scooters to get between small beach towns.'
    },
    ja: {
      name: 'シアルガオ島', country: 'フィリピン',
      blurb: 'フィリピンのサーフィンの島。クラウド9の波、泳げる岩のプールやラグーン、小さなビーチの町をスクーターで巡れます。'
    }
  },
  {
    id: 'hanoi', img: 'assets/img/shots/hanoi-a07.jpg',
    en: {
      name: 'Hanoi', country: 'Vietnam',
      blurb: 'Street food and egg coffee. The starting point for the Ha Giang Loop, Sapa and Ninh Binh!'
    },
    ja: {
      name: 'ハノイ', country: 'ベトナム',
      blurb: '屋台の食べ物、エッグコーヒー。ハザンループ、サパ、ニンビンへの出発点です！'
    }
  },
  {
    id: 'east-java', img: 'assets/img/shots/east-java-6.jpg',
    en: {
      name: 'East Java', country: 'Indonesia',
      blurb: 'Sunrise over Mount Bromo and the blue flames of Ijen crater — the most incredible views you can see!'
    },
    ja: {
      name: '東ジャワ', country: 'インドネシア',
      blurb: 'ブロモ山の日の出と、イジェン火山の青い炎、最高の絶景を見ることができます！'
    }
  },
  {
    id: 'lombok', img: 'assets/img/shots/lombok-a08.jpg',
    en: {
      name: 'Lombok', country: 'Indonesia',
      blurb: 'Long empty beaches in the south, surf at Kuta Lombok and Mount Rinjani. The Gili islands, a short boat ride away, are the best place to party!'
    },
    ja: {
      name: 'ロンボク島', country: 'インドネシア',
      blurb: '南部の人の少ない長いビーチ、クタ・ロンボクのサーフィン、リンジャニ山。船ですぐのギリ諸島はパーティに最高の場所です！'
    }
  }
];

function homeFavourites() {
  const all = DESTINATIONS.concat(FAVOURITES_EXTRA);
  return HOME_FAVOURITES
    .map(function (id) { return all.filter(function (d) { return d.id === id; })[0]; })
    .filter(Boolean);
}

/* PASSPORT and paintPassportCounts() live in passport.js (loaded first). */

const QUESTIONS = [
  {
    key: 'vibe',
    en: { q: 'What do you want this trip to feel like?', hint: 'Pick the one you would choose on a bad week.' },
    ja: { q: 'どんな旅にしたいですか？', hint: '' },
    options: [
      { value: 'chill',     en: ['Slow and quiet', 'Cafés, long walks, nowhere to be'],       ja: ['ゆっくり静か', 'カフェ、散歩、予定詰め込まない'] },
      { value: 'social',    en: ['People and nights out', 'Hostels, dive schools, new friends'], ja: ['ソーシャル', 'ホステル、ダイビング、新しい友達作り'] },
      { value: 'adventure', en: ['Something that scares me', 'Mountains, bikes, water, effort'], ja: ['冒険', '山、バイク、海、体を動かす'] },
      { value: 'culture',   en: ['History and food', 'Temples, markets, eating everything'],   ja: ['歴史と食', '寺院、市場、食べ歩き'] }
    ]
  },
  {
    key: 'level',
    en: { q: 'Have you travelled alone before?', hint: 'Be honest — this changes the recommendation the most.' },
    ja: { q: '一人旅の経験はありますか？', hint: '' },
    options: [
      { value: 'first',       en: ['This would be my first', 'I want somewhere forgiving'],   ja: ['今回が初めて', '失敗しにくい場所がいい'] },
      { value: 'some',        en: ['One or two trips', 'I can handle an airport alone'],       ja: ['1〜2回ある', '空港は一人で大丈夫'] },
      { value: 'experienced', en: ['Many — I want harder', 'Give me something with friction'], ja: ['何度もある', 'もっと冒険に出たい'] }
    ]
  },
  {
    key: 'budget',
    en: { q: 'What can you spend per day?', hint: 'Accommodation, food and getting around — not flights.' },
    ja: { q: '1日あたりの予算は？', hint: '宿・食事・移動の合計。（航空券除外）' },
    options: [
      { value: 'low',  en: ['Under ¥9,000', 'Hostels and street food'],       ja: ['9,000円以下', 'ホステルと屋台'] },
      { value: 'mid',  en: ['¥9,000–16,000', 'Private rooms, some comfort'],  ja: ['9,000〜16,000円', '個室、そこそこ快適に'] },
      { value: 'high', en: ['¥16,000+', 'Hotels, trains, no compromises'],    ja: ['16,000円以上', 'ホテル・鉄道・妥協なし'] }
    ]
  },
  {
    key: 'length',
    en: { q: 'How many days do you actually have?', hint: 'Including travel days.' },
    ja: { q: '何日間とれますか？', hint: '移動日も含む' },
    options: [
      { value: 'short', en: ['3–5 days', 'A long weekend'],           ja: ['3〜5日', '連休で行ける範囲'] },
      { value: 'week',  en: ['6–9 days', 'A standard trip'],          ja: ['6〜9日', '標準的な旅行'] },
      { value: 'long',  en: ['10–16 days', 'Enough to slow down'],    ja: ['10〜16日', 'ゆっくりできる長さ'] },
      { value: 'slow',  en: ['17+ days', 'I have real time'],         ja: ['17日以上', '本当に時間がある'] }
    ]
  },
  {
    key: 'season',
    en: { q: 'When are you going?', hint: 'Season matters more than most people expect.' },
    ja: { q: 'いつ行きますか？', hint: '' },
    options: [
      { value: 'spring', en: ['Spring', 'Mar – May'],  ja: ['春', '3〜5月'] },
      { value: 'summer', en: ['Summer', 'Jun – Aug'],  ja: ['夏', '6〜8月'] },
      { value: 'autumn', en: ['Autumn', 'Sep – Nov'],  ja: ['秋', '9〜11月'] },
      { value: 'winter', en: ['Winter', 'Dec – Feb'],  ja: ['冬', '12〜2月'] }
    ]
  }
];

const LENGTH_RANGE = { short: [3, 5], week: [6, 9], long: [10, 16], slow: [17, 30] };
const BUDGET_ORDER = ['low', 'mid', 'high'];

/* --------------------------------------------------------------------------
   1. LANGUAGE
   -------------------------------------------------------------------------- */

const root = document.documentElement;

function setLang(lang) {
  root.setAttribute('data-lang', lang);
  root.setAttribute('lang', lang === 'ja' ? 'ja' : 'en');
  try { localStorage.setItem('shiyou-lang', lang); } catch (e) { /* private mode */ }

  document.querySelectorAll('.lang__btn').forEach(function (btn) {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
  });

  // Re-render anything JS built, so it picks up the new language
  renderDestinations();
  renderPassport();
  renderHomeReviews();
  renderWorldMap();
  const sel = document.querySelector('#world-svg .is-active');
  selectMapCountry(sel ? sel.getAttribute('data-country') : 'Japan');
  if (quiz.finished) showResult(); else renderQuestion();
}

function currentLang() {
  return root.getAttribute('data-lang') === 'ja' ? 'ja' : 'en';
}

/* --------------------------------------------------------------------------
   2. NAVIGATION
   -------------------------------------------------------------------------- */

function initNav() {
  const toggle = document.querySelector('.nav-toggle');
  const list = document.querySelector('.nav__list');
  if (!toggle || !list) return;

  toggle.addEventListener('click', function () {
    const open = list.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  list.addEventListener('click', function (e) {
    if (e.target.closest('a')) {
      list.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

/* --------------------------------------------------------------------------
   3. DESTINATION FINDER
   -------------------------------------------------------------------------- */

const quiz = { step: 0, answers: {}, finished: false, results: [] };

const els = {};

function initFinder() {
  els.progress = document.querySelector('.finder__bar span');
  els.count    = document.querySelector('.finder__count');
  els.question = document.querySelector('#finder-question');
  els.options  = document.querySelector('#finder-options');
  els.nav      = document.querySelector('.finder__nav');
  els.back     = document.querySelector('#finder-back');
  els.next     = document.querySelector('#finder-next');
  els.form     = document.querySelector('#finder-form');
  els.result   = document.querySelector('#finder-result');
  if (!els.question) return;

  els.back.addEventListener('click', function () {
    if (quiz.step > 0) { quiz.step--; renderQuestion(); }
  });

  els.next.addEventListener('click', function () {
    const key = QUESTIONS[quiz.step].key;
    if (!quiz.answers[key]) return;
    if (quiz.step < QUESTIONS.length - 1) { quiz.step++; renderQuestion(); }
    else { finish(); }
  });

  els.options.addEventListener('click', function (e) {
    const btn = e.target.closest('.option');
    if (!btn) return;
    if (quiz.step === 0 && !quiz.answers[QUESTIONS[0].key] && window.umami) window.umami.track('finder-start');
    if (!quiz.answers[QUESTIONS[quiz.step].key] && window.umami) window.umami.track('finder-step', { step: quiz.step + 1 });
    quiz.answers[QUESTIONS[quiz.step].key] = btn.dataset.value;
    els.options.querySelectorAll('.option').forEach(function (o) {
      o.setAttribute('aria-pressed', String(o === btn));
    });
    els.next.disabled = false;
    // Auto-advance after a beat so the selection is visible
    window.setTimeout(function () {
      if (quiz.answers[QUESTIONS[quiz.step].key] !== btn.dataset.value) return;
      if (quiz.step < QUESTIONS.length - 1) { quiz.step++; renderQuestion(); }
      else { finish(); }
    }, 340);
  });

  const restart = document.querySelector('#finder-restart');
  if (restart) {
    restart.addEventListener('click', function () {
      quiz.step = 0; quiz.answers = {}; quiz.finished = false;
      els.result.classList.remove('is-visible');
      els.form.style.display = '';
      renderQuestion();
      document.querySelector('#finder').scrollIntoView({ block: 'start' });
    });
  }

  renderQuestion();
}

function renderQuestion() {
  if (!els.question) return;
  const L = currentLang();
  const q = QUESTIONS[quiz.step];
  const copy = q[L];

  els.question.innerHTML =
    '<span class="label">' + (L === 'ja' ? '質問' : 'Question') + ' 0' + (quiz.step + 1) +
    ' / 0' + QUESTIONS.length + '</span>' +
    '<h3 class="display display--m">' + copy.q + '</h3>' +
    '<p class="lede" style="margin-top:.6rem">' + copy.hint + '</p>';

  els.options.innerHTML = q.options.map(function (o) {
    const t = o[L];
    const on = quiz.answers[q.key] === o.value;
    return '<button type="button" class="option" data-value="' + o.value + '" aria-pressed="' + on + '">' +
             '<span class="option__title">' + t[0] + '</span>' +
             '<span class="option__sub">' + t[1] + '</span>' +
           '</button>';
  }).join('');

  const pct = (quiz.step / QUESTIONS.length) * 100;
  els.progress.style.width = pct + '%';
  els.count.textContent = (quiz.step + 1) + ' / ' + QUESTIONS.length;

  els.back.disabled = quiz.step === 0;
  els.next.disabled = !quiz.answers[q.key];
  els.next.querySelector('.en').textContent =
    quiz.step === QUESTIONS.length - 1 ? 'See my match' : 'Next';
  els.next.querySelector('.ja').textContent =
    quiz.step === QUESTIONS.length - 1 ? '結果を見る' : '次へ';
}

function score(dest) {
  const a = quiz.answers;
  let s = 0;

  if (dest.vibes.indexOf(a.vibe) > -1) s += 4;

  if (a.level === 'first')       s += dest.beginner * 2;
  else if (a.level === 'some')   s += 2;
  else                           s += (4 - dest.beginner) * 1.5;

  const gap = Math.abs(BUDGET_ORDER.indexOf(dest.budget) - BUDGET_ORDER.indexOf(a.budget));
  s += gap === 0 ? 3 : gap === 1 ? 1 : -1;

  const want = LENGTH_RANGE[a.length];
  if (want && dest.days[0] <= want[1] && dest.days[1] >= want[0]) s += 3;

  if (dest.seasons.indexOf(a.season) > -1) s += 3;

  return s;
}

function finish() {
  /* drafts (check: true) still have "[Add …]" placeholders — keep them out of results */
  quiz.results = DESTINATIONS
    .filter(function (d) { return !d.check; })
    .map(function (d) { return { d: d, s: score(d) }; })
    .sort(function (x, y) { return y.s - x.s; });
  quiz.finished = true;
  if (window.umami) window.umami.track('finder-complete', { top: quiz.results[0] && quiz.results[0].d.id });
  els.form.style.display = 'none';
  showResult();
  els.result.scrollIntoView({ block: 'center', behavior: 'smooth' });
}

/* Official safety sources, kept apart from Shiyou's personal notes (2026-11-01:
   the 1–5 safety score was removed — no numerical safety ratings on this site). */
const OFFICIAL_SAFETY = {
  ja: [['外務省 海外安全ホームページ', 'https://www.anzen.mofa.go.jp/']],
  en: [['U.S. State Department travel advisories', 'https://travel.state.gov/content/travel/en/traveladvisories/traveladvisories.html'],
       ['Government of Canada travel advice', 'https://travel.gc.ca/travelling/advisories']]
};

/* Finder destination → its place page (place.html?id=…). The finder works per city,
   the guides per region, so several cities share one guide. */
const GUIDE_FOR = {
  'chiang-mai': 'north-thailand', 'ha-giang': 'vietnam-north', 'hoi-an': 'vietnam-central',
  'luang-prabang': 'laos-slow', 'koh-tao': 'thai-islands', 'cappadocia': 'turkiye',
  'istanbul': 'turkiye', 'izmit': 'turkiye', 'venice': 'dolomites', 'nusa-penida': 'bali-islands',
  'colmar': 'alsace', 'dublin': 'ireland', 'siem-reap': 'cambodia'
};
function guideHref(d) {
  return GUIDE_FOR[d.id] ? 'place.html?id=' + GUIDE_FOR[d.id] : '';
}

function showResult() {
  if (!els.result || !quiz.results.length) return;
  const L = currentLang();
  const top = quiz.results[0].d;
  const c = top[L];
  const t = L === 'ja'
    ? { head: 'あなたに合う場所', notes: 'Shiyouの体験メモ', days: 'おすすめ日数', daily: '1日の予算',
        trans: '移動のしやすさ', best: 'ベストシーズン', route: 'おすすめルート',
        disclaimer: '個人の体験であり、公式の安全評価ではありません。Shiyouの個人的な旅行体験にもとづくもので、安全を保証するものではありません。状況は場所や時期によって変わります。',
        official: '公式の安全情報（出発前に確認してください）', guide: 'ガイドを見る（おすすめ・写真・予約）', more: 'ガイドへ',
        accom: '宿のスタイル', also: 'ほかの候補', cta: 'この旅について相談する', again: 'もう一度やる' }
    : { head: 'Your match', notes: 'Shiyou\'s Travel Notes', days: 'Recommended days', daily: 'Daily budget',
        trans: 'Transport', best: 'Best season', route: 'Suggested route',
        disclaimer: 'Personal experience, not an official safety rating. This reflects Shiyou\'s personal travel experience and is not a guarantee of safety. Conditions can vary by location and time.',
        official: 'Official safety information (check before you go)', guide: 'Read the guide (picks, photos, booking)', more: 'Guide',
        accom: 'Accommodation', also: 'Also worth considering', cta: 'Ask Shiyou about this trip', again: 'Start over' };
  const gTop = guideHref(top);

  els.result.innerHTML =
    '<span class="label">' + t.head + '</span>' +
    '<div class="result__hero">' +
      '<div class="result__photo"><img src="' + top.img + '" alt=""></div>' +
      '<div>' +
        '<h3 class="display display--l">' + c.name + '</h3>' +
        '<span class="card__country">' + c.country + '</span>' +
        '<p style="margin-top:.9rem">' + c.blurb + '</p>' +
        '<div class="result__facts">' +
          fact(t.days,  c.route ? top.days[0] + '–' + top.days[1] : '') +
          fact(t.daily, c.daily) +
          fact(t.trans, c.transport) +
          fact(t.best,  c.best) +
          fact(t.accom, c.accom) +
        '</div>' +
        '<div class="result__notes">' +
          '<span class="label">' + t.notes + '</span>' +
          '<p style="font-family:var(--font-display);font-size:1.15rem;line-height:1.45;font-variation-settings:var(--wonk-on)">' +
            '“' + c.verdict + '”</p>' +
          '<p class="result__disclaimer">' + t.disclaimer + '</p>' +
        '</div>' +
        '<div class="result__official">' +
          '<span class="label">' + t.official + '</span>' +
          '<ul>' + OFFICIAL_SAFETY[L].map(function (s) {
            return '<li><a href="' + s[1] + '" target="_blank" rel="noopener">' + s[0] + '</a></li>';
          }).join('') + '</ul>' +
        '</div>' +
        '<div class="result__ctas">' +
          (gTop ? '<a class="btn btn--primary" href="' + gTop + '" data-umami-event="guide-click" data-umami-event-id="' + GUIDE_FOR[top.id] + '" data-umami-event-from="finder-top">' + t.guide + '</a>' : '') +
          '<a class="btn btn--ghost" href="#contact">' + t.cta + '</a>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<span class="label">' + t.also + '</span>' +
    '<div class="runners">' +
      quiz.results.slice(1, 5).map(function (r) {
        const g = guideHref(r.d);
        const inner = '<strong>' + r.d[L].name + '</strong>' +
               '<span>' + r.d[L].country + ' · ' + r.d[L].daily + '</span>' +
               (g ? '<span class="runner__go">' + t.more + ' →</span>' : '');
        return g
          ? '<a class="runner runner--link" href="' + g + '" data-umami-event="guide-click" data-umami-event-id="' + GUIDE_FOR[r.d.id] + '" data-umami-event-from="finder-runner">' + inner + '</a>'
          : '<div class="runner">' + inner + '</div>';
      }).join('') +
    '</div>' +
    '<div style="margin-top:2rem;padding-top:1.5rem;border-top:1px solid var(--border)">' +
      '<button type="button" class="btn btn--ghost btn--sm" id="finder-restart">' + t.again + '</button>' +
    '</div>';

  els.result.classList.add('is-visible');
  els.progress.style.width = '100%';
  els.count.textContent = QUESTIONS.length + ' / ' + QUESTIONS.length;

  els.result.querySelector('#finder-restart').addEventListener('click', function () {
    quiz.step = 0; quiz.answers = {}; quiz.finished = false;
    els.result.classList.remove('is-visible');
    els.form.style.display = '';
    renderQuestion();
    document.querySelector('#finder').scrollIntoView({ block: 'start', behavior: 'smooth' });
  });
}

function fact(k, v) {
  return '<div><span class="fact__k">' + k + '</span><span class="fact__v">' + v + '</span></div>';
}

/* --------------------------------------------------------------------------
   4. DESTINATION CARDS + PASSPORT
   -------------------------------------------------------------------------- */

/* ADHD-friendly cards (2026-10-24): first sentence up front, the rest behind a button */
function splitShortHome(text) {
  const t = String(text || '');
  const m = t.match(/^(.+?[。！？!?]|.+?\.(?=\s|$))\s*(.*)$/);
  return m ? { head: m[1], rest: m[2] } : { head: t, rest: '' };
}

function renderDestinations() {
  const grid = document.querySelector('#destination-grid');
  if (!grid) return;
  const L = currentLang();
  const labels = L === 'ja'
    ? { days: '日', budget: '/日', first: '初心者OK', noPhoto: '写真は準備中' }
    : { days: 'days', budget: '/day', first: 'First-timer friendly', noPhoto: 'Photo coming soon' };

  grid.innerHTML = homeFavourites().map(function (d) {
    const c = d[L];
    const sp = splitShortHome(c.blurb);
    const T = L === 'ja'
      ? { tip: '私からひとこと', route: 'ルート', best: 'おすすめの時期', accom: '泊まるなら' }
      : { tip: 'My tip', route: 'Route', best: 'Best time', accom: 'Where to stay' };
    const row = function (k, v) { return v ? '<p class="card__row"><b>' + k + '</b> ' + v + '</p>' : ''; };
    const moreHtml =
      (sp.rest ? '<p class="card__desc">' + sp.rest + '</p>' : '') +
      row(T.tip, c.verdict) + row(T.route, c.route) + row(T.best, c.best) + row(T.accom, c.accom);
    /* data-album lets gallery.js hang a "Photos (n)" button on this card
       when Shiyou actually has photos from there. */
    const album = (typeof Gallery !== 'undefined')
      ? Gallery.albumFor('destination', d.id) : undefined;
    /* FAVOURITES_EXTRA cards have no days/price/transport, so only draw
       the tags that exist. A null img gets a gradient "photo coming" tile. */
    const tags =
      (d.days ? '<span class="tag">' + d.days[0] + '–' + d.days[1] + ' ' + labels.days + '</span>' : '') +
      (c.daily ? '<span class="tag">' + c.daily + '</span>' : '') +
      (c.transport ? '<span class="tag tag--moss">' + c.transport + '</span>' : '');
    return '<article class="card" id="dest-' + d.id + '"' +
      (album ? ' data-album="' + album + '"' : '') + '>' +
      '<div class="card__media' + (d.img ? '' : ' card__media--empty') + '">' +
        (d.img
          ? '<img src="' + d.img + '" alt="' + c.name + ', ' + c.country + '" loading="lazy">'
          : '<span class="card__empty">' + labels.noPhoto + '</span>') +
        (d.beginner === 3 ? '<span class="card__badge">' + labels.first + '</span>' : '') +
      '</div>' +
      '<div class="card__body">' +
        '<span class="card__country">' + c.country + '</span>' +
        '<h3 class="card__title">' + c.name + '</h3>' +
        '<p class="card__desc">' + sp.head + '</p>' +
        (tags ? '<div class="tags">' + tags + '</div>' : '') +
        (moreHtml ? '<details class="more"><summary>' + (L === 'ja' ? '詳しく見る' : 'See the details') + '</summary>' + moreHtml + '</details>' : '') +
      '</div>' +
    '</article>';
  }).join('');

  if (typeof Gallery !== 'undefined') Gallery.decorate(grid);
  renderShortlist(grid,L);
}

/* Real guest reviews from the Kyoto tours (data lives in reviews.js) */
function renderHomeReviews() {
  const grid = document.querySelector('#review-grid');
  if (!grid || typeof REVIEWS === 'undefined') return;
  const L = currentLang();

  // Pick the ones that speak to a solo traveller deciding whether to trust her
  const wanted = ['Michael Sanchez', 'Erin', 'Yulin', 'Eugene', 'Gilbert Trill', 'Anita'];
  const picked = wanted
    .map(function (n) { return REVIEWS.filter(function (r) { return r.name === n; })[0]; })
    .filter(Boolean)
    .slice(0, 3);

  grid.innerHTML = picked.map(function (r) {
    // Long reviews get trimmed on the homepage; the portfolio shows them in full
    let t = r.text.split('\n\n')[0];
    if (t.length > 260) t = t.slice(0, 255).replace(/\s+\S*$/, '') + '…';
    return '<figure class="quote">' +
      reviewStars() +
      '<blockquote>“' + escapeHtml(t) + '”</blockquote>' +
      '<figcaption>' + escapeHtml(reviewByline(r, L)) + '</figcaption>' +
    '</figure>';
  }).join('');
}

function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
                  .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function renderPassport() {
  const wrap = document.querySelector('#passport-list');
  if (!wrap) return;
  const L = currentLang();
  wrap.innerHTML = PASSPORT.map(function (p) {
    return '<li><button type="button" class="passport-chip" data-country="' + escapeHtml(p.en) + '">' +
           escapeHtml(p[L]) + '</button></li>';
  }).join('');
}

/* --------------------------------------------------------------------------
   WORLD MAP
   Country outlines come from Natural Earth (public domain) via worldmap.js,
   already projected to SVG paths. Visited countries are interactive; the rest
   are inert scenery, hidden from the accessibility tree.
   -------------------------------------------------------------------------- */

const MAP_W = 1000, MAP_LAT_MAX = 84, MAP_K = MAP_W / 360;

function mapProject(lon, lat) {
  return [(lon + 180) * MAP_K, (MAP_LAT_MAX - lat) * MAP_K];
}

function visitedByMapName() {
  const byName = {};
  PASSPORT.forEach(function (p) { if (p.map) byName[p.map] = p; });
  return byName;
}

function renderWorldMap() {
  const svg = document.querySelector('#world-svg');
  if (!svg || typeof WORLD_COUNTRIES === 'undefined') return;
  const L = currentLang();
  const visited = visitedByMapName();

  const shapes = WORLD_COUNTRIES.map(function (c) {
    const p = visited[c.n];
    if (!p) {
      return '<path class="wm__land" d="' + c.d + '"/>';
    }
    return '<path class="wm__land wm__land--visited" d="' + c.d + '"' +
           ' data-country="' + escapeHtml(p.en) + '"' +
           ' tabindex="0" role="button"' +
           ' aria-label="' + escapeHtml(p[L]) + '"><title>' + escapeHtml(p[L]) + '</title></path>';
  }).join('');

  // Countries too small to draw at this scale get a pin instead
  const pins = PASSPORT.filter(function (p) { return p.pin; }).map(function (p) {
    const xy = mapProject(p.pin[0], p.pin[1]);
    return '<circle class="wm__pin" cx="' + xy[0].toFixed(1) + '" cy="' + xy[1].toFixed(1) + '" r="5"' +
           ' data-country="' + escapeHtml(p.en) + '" tabindex="0" role="button"' +
           ' aria-label="' + escapeHtml(p[L]) + '"><title>' + escapeHtml(p[L]) + '</title></circle>';
  }).join('');

  svg.setAttribute('viewBox', WORLD_VIEWBOX);
  svg.innerHTML = shapes + pins;
}

function selectMapCountry(nameEn) {
  const panel = document.querySelector('#map-panel');
  if (!panel) return;
  const L = currentLang();
  const p = PASSPORT.filter(function (x) { return x.en === nameEn; })[0];
  if (!p) return;

  document.querySelectorAll('#world-svg [data-country]').forEach(function (el) {
    el.classList.toggle('is-active', el.getAttribute('data-country') === nameEn);
  });
  document.querySelectorAll('.passport-chip').forEach(function (el) {
    el.setAttribute('aria-pressed', String(el.getAttribute('data-country') === nameEn));
  });

  // Destination guides are matched on the country name shown on the card
  const guides = (typeof DESTINATIONS === 'undefined' ? [] : homeFavourites()).filter(function (d) {
    return d.en.country === p.en;
  });

  const places = p.places.length
    ? '<p class="map-panel__places">' + p.places.map(escapeHtml).join(' · ') + '</p>'
    : '<p class="map-panel__places map-panel__places--none">' +
      (L === 'ja' ? '訪問済み。詳しいガイドは準備中です。' : 'Visited — a full guide is still to come.') + '</p>';

  const links = guides.length
    ? '<div class="map-panel__links">' + guides.map(function (d) {
        return '<a class="btn btn--ghost btn--sm" href="#dest-' + d.id + '">' +
               escapeHtml(d[L].name) + ' →</a>';
      }).join('') + '</div>'
    : '';

  panel.innerHTML =
    '<span class="label">' + (L === 'ja' ? '訪問した国' : 'Visited') + '</span>' +
    '<h3 class="map-panel__name">' + escapeHtml(p[L]) + '</h3>' +
    places + links;
}

function initWorldMap() {
  const svg = document.querySelector('#world-svg');
  if (!svg) return;

  function handle(e) {
    const el = e.target.closest('[data-country]');
    if (el) selectMapCountry(el.getAttribute('data-country'));
  }
  svg.addEventListener('click', handle);
  svg.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handle(e); }
  });

  const list = document.querySelector('#passport-list');
  if (list) list.addEventListener('click', handle);

  renderWorldMap();
  selectMapCountry('Japan');
}

/* --------------------------------------------------------------------------
   5. FAQ + REVEAL
   -------------------------------------------------------------------------- */

function initFaq() {
  document.querySelectorAll('.faq__q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      document.getElementById(btn.getAttribute('aria-controls')).classList.toggle('is-open', !open);
    });
  });
}

function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (i) { i.classList.add('is-in'); });
    return;
  }
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  items.forEach(function (i) { io.observe(i); });
}

/* Missing photos fall back to the gradient behind them, with no broken icon */
document.addEventListener('error', function (e) {
  if (e.target.tagName === 'IMG') e.target.style.display = 'none';
}, true);

/* --------------------------------------------------------------------------
   BOOT
   -------------------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', function () {
  if(document.querySelector('#saved-list')){initSavedList();return;}
  let saved = 'en';
  try { saved = localStorage.getItem('shiyou-lang') || 'en'; } catch (e) { /* ignore */ }

  document.querySelectorAll('.lang__btn').forEach(function (btn) {
    btn.addEventListener('click', function () { setLang(btn.dataset.lang); });
  });

  initNav();
  initFinder();
  initFaq();
  initReveal();
  initWorldMap();
  setLang(saved);

  document.querySelector('#year').textContent = new Date().getFullYear();
});

/* Saved destinations stay in this browser. Comparison uses the same data as the cards. */
const tripKey='shiyou.saved.v1';
let comparing=false,lastRemoved=null;
let savedTrips=[], compareTrips=[], memoryOnly=false;
try{
  const stored=JSON.parse(localStorage.getItem(tripKey)||'[]');
  if(Array.isArray(stored)) savedTrips=[...new Set(stored)];
}catch{memoryOnly=true;}
function renderShortlist(grid,L){
  const panel=document.getElementById('my-trips');
  if(!panel)return;
  const t=(en,ja)=>L==='ja'?ja:en;
  const places=new Map([...homeFavourites(),...DESTINATIONS].map(d=>[d.id,d]));
  savedTrips=savedTrips.filter(id=>places.has(id));
  const make=(tag,label,parent)=>{
    const el=document.createElement(tag);el.textContent=label;parent.append(el);return el;
  };
  function toggle(id){
    if(savedTrips.includes(id)){
      savedTrips=savedTrips.filter(x=>x!==id);
      compareTrips=compareTrips.filter(x=>x!==id);
    }else{
      savedTrips.push(id);
      if(compareTrips.length<3)compareTrips.push(id);
    }
    persist();draw();
  }
  function persist(){
    try{localStorage.setItem(tripKey,JSON.stringify(savedTrips));memoryOnly=false;}catch{memoryOnly=true;}
  }
  grid.querySelectorAll('.card').forEach(card=>{
    const id=card.id.slice(5);
    if(!places.has(id))return;
    const btn=make('button','',card.querySelector('.card__body'));
    btn.className='save-trip';
    btn.onclick=()=>toggle(id);
  });
  function draw(){
    grid.querySelectorAll('.save-trip').forEach(btn=>{
      const id=btn.closest('.card').id.slice(5),active=savedTrips.includes(id);
      btn.textContent=active?t('♥ Saved','♥ 保存済み'):t('♡ Save','♡ 保存');
      btn.setAttribute('aria-pressed',String(active));
      btn.setAttribute('aria-label',btn.textContent+' · '+places.get(id)[L].name);
    });
    panel.replaceChildren();
    const dedicated=!!document.querySelector('#saved-list');
    const info=make('p',memoryOnly?t('Saved on this page only. Browser storage unavailable.','ブラウザに保存できないため、このページ内のみ有効です。'):t('Saved in this browser','このブラウザに保存されます'),panel);
    info.setAttribute('role','status');
    if(!dedicated){
      const link=make('a',t('♥ Saved places','♥ 保存リスト')+' ('+savedTrips.length+') →',panel);
      link.href='saved.html';
      panel.prepend(link);
    }else{
      document.querySelector('#saved-count').textContent=savedTrips.length;
    }
    const add=make('select','',panel);
    const prompt=t('+ Save a destination','＋ 旅先を追加');
    add.setAttribute('aria-label',prompt);
    add.add(new Option(prompt,''));
    for(const [id,d] of places)if(!savedTrips.includes(id))add.add(new Option(d[L].name+' · '+d[L].country,id));
    add.disabled=add.options.length===1;
    add.onchange=()=>{if(add.value){lastRemoved=null;toggle(add.value);panel.querySelector('select').focus({preventScroll:true});}};
    if(!dedicated)return;
    const actions=make('div','',panel);actions.className='saved-tools';
    actions.append(add);
    if(savedTrips.length>1){
      const mode=make('button',comparing?t('Done','比較を終了'):t('Compare','比較する'),actions);
      mode.className='compare-mode';
      mode.setAttribute('aria-pressed',String(comparing));
      mode.onclick=()=>{comparing=!comparing;compareTrips=[];draw();panel.querySelector('.compare-mode').focus({preventScroll:true});};
    }else comparing=false;
    if(lastRemoved){
      info.textContent=places.get(lastRemoved.id)[L].name+t(' removed. ','を削除しました。');
      const undo=make('button',t('Undo','元に戻す'),info);
      undo.onclick=()=>{
        savedTrips.splice(lastRemoved.index,0,lastRemoved.id);
        lastRemoved=null;persist();draw();panel.querySelector('select').focus({preventScroll:true});
      };
    }
    if(!savedTrips.length){
      const empty=make('div','',panel);empty.className='saved-empty';
      make('h2',t('Where would you like to go?','次はどこに行きたい？'),empty);
      make('p',t('Add a place above or tap ♡ Save on a destination card.','上の「旅先を追加」か、ホームの旅先カードの「♡ 保存」から追加できます。'),empty);
      make('a',t('Explore places →','旅先を探す →'),empty).href='index.html#destinations';
      return;
    }
    if(comparing)make('p',t('Choose 2 or 3 places to compare below.','2〜3件選ぶと、リストの下に比較表が表示されます。'),panel);
    const list=make('ul','',panel);list.className='saved-rows';
    savedTrips.forEach((id,i)=>{
      const d=places.get(id),c=d[L];
      const row=make('li','',list);
      const photo=make('div',c.name.slice(0,1),row);photo.className='saved-photo';photo.setAttribute('aria-hidden','true');
      if(d.img){
        const img=make('img','',photo);img.alt='';img.loading='lazy';img.src=d.img;
      }
      const item=make('details','',row);
      const summary=make('summary','',item);
      make('strong',c.name,summary);
      make('span',c.country,summary);
      make('p',c.blurb,item);
      if(c.best)make('p',t('Best time · ','おすすめの時期　')+c.best,item);
      if(c.daily)make('p',t('Daily budget · ','1日の予算　')+c.daily,item);
      if(c.route)make('p',c.route,item);
      if(comparing){
        const select=make('button',compareTrips.includes(id)?'✓':'＋',row);
        select.setAttribute('aria-label',t('Compare ','比較　')+c.name);
        select.setAttribute('aria-pressed',String(compareTrips.includes(id)));
        select.onclick=()=>{
          if(!compareTrips.includes(id)&&compareTrips.length===3){
            const hint=panel.querySelector('.compare-hint');
            hint.textContent=t('Deselect one place first.','選択中の旅先を1つ外してください。');return;
          }
          compareTrips=compareTrips.includes(id)?compareTrips.filter(x=>x!==id):compareTrips.concat(id);
          draw();panel.querySelectorAll('.saved-rows button')[i].focus({preventScroll:true});
        };
      }else{
        const remove=make('button','♥',row);
        remove.setAttribute('aria-label',t('Remove ','保存を解除　')+c.name);
        remove.title=t('Remove from saved','保存を解除');
        remove.onclick=()=>{
          lastRemoved={id,index:i};toggle(id);
          panel.querySelector('[role=status] button').focus({preventScroll:true});
        };
      }
    });
    const comparison=make('div','',panel);
    if(comparing){
      const hint=make('p',compareTrips.length+' / 3',comparison);
      hint.className='compare-hint';hint.setAttribute('role','status');
    }
    if(comparing&&compareTrips.length>=2){
      const wrap=make('div','',comparison);wrap.className='compare-scroll';wrap.tabIndex=0;
      const table=make('table','',wrap);
      table.setAttribute('aria-label',t('Compare destinations','旅先を比較'));
      const head=table.createTHead().insertRow();
      make('th',t('Compare','比較'),head);
      const selected=compareTrips.map(id=>places.get(id));
      for(const d of selected)make('th',d[L].name,head).scope='col';
      const body=table.createTBody();
      for(const [label,get] of [
        [t('Country','国'),d=>d[L].country],
        [t('Days','日数'),d=>d.days?.join('–')],
        [t('Daily cost','1日の費用'),d=>d[L].daily],
        [t('Best time','時期'),d=>d[L].best],
        [t('Transport','移動'),d=>d[L].transport],
        [t('Stay','宿泊'),d=>d[L].accom],
        [t('Route','ルート'),d=>d[L].route],
        [t('Highlights','特徴'),d=>splitShortHome(d[L].blurb).head]
      ]){
        if(!selected.some(get))continue;
        const row=body.insertRow();make('th',label,row).scope='row';
        for(const d of selected)make('td',get(d)||'—',row);
      }
    }

    const links=make('div','',panel);links.className='saved-links';
    make('a',t('Travel budget →','旅行予算 →'),links).href=t('budget.html','budget-ja.html');
    make('a',t('Checklist →','持ち物チェック →'),links).href='checklist.html';
  }
  draw();
}

function initSavedList(){
  const render=l=>{
    root.lang=root.dataset.lang=l;
    try{localStorage.setItem('shiyou-lang',l);}catch{}
    document.querySelectorAll('.lang__btn').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===l)));
    renderShortlist(document.createElement('div'),l);
  };
  document.querySelectorAll('.lang__btn').forEach(b=>b.onclick=()=>render(b.dataset.lang));
  let l='en';
  try{if(localStorage.getItem('shiyou-lang')==='ja')l='ja';}catch{}
  render(l);
}
function syncSaved(){
  if(!document.querySelector('#my-trips')||memoryOnly)return;
  try{
    const next=JSON.parse(localStorage.getItem(tripKey)||'[]');
    if(!Array.isArray(next)||JSON.stringify(next)===JSON.stringify(savedTrips))return;
    savedTrips=[...new Set(next)];lastRemoved=null;compareTrips=[];
    if(document.querySelector('#saved-list'))renderShortlist(document.createElement('div'),currentLang());
    else renderDestinations();
  }catch{}
}
window.addEventListener('pageshow',syncSaved);
window.addEventListener('storage',e=>{if(e.key===tripKey||e.key===null)syncSaved();});
