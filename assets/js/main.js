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
      blurb: 'Lantern-lit old town, a nearby beach, and plenty of good-value food. You can also shop for made-to-order clothes and accessories; compare prices with individual tailors.',
      daily: '¥5,000–8,000', transport: 'Easy', accom: 'Family homestays with pools',
      route: 'Da Nang → Hoi An → Hue', best: 'Feb–May (before the rain)',
      verdict: 'Great for anyone who is tired, too! Rent a bicycle, get clothes made, and even four days of doing nothing is fun.'
    },
    ja: {
      name: 'ホイアン', country: 'ベトナム',
      blurb: 'ランタンの旧市街、近くのビーチ、コスパのいいごはん。オーダーメイドの洋服や小物も楽しめます。料金はお店ごとに比較してください。',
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
      blurb: 'A place to compare affordable diving certification courses — the island where you suddenly realise you\'ve stayed three weeks!',
      daily: '¥7,000–11,000', transport: 'Moderate — night boat or ferry', accom: 'Dive school dorms',
      route: 'Bangkok → Chumphon → Koh Tao', best: 'Mar–Sep (visibility depends on conditions)',
      verdict: 'A destination worth comparing for diving certification prices, and an island that competes for the top spot among all the islands I have been to.'
    },
    ja: {
      name: 'タオ島', country: 'タイ',
      blurb: 'ダイビングのライセンス取得費用を比較したい場所。気づいたら3週間いる島です！',
      daily: '7,000〜11,000円', transport: '普通（ナイトボート・フェリー）', accom: 'ダイブスクールのドミトリー',
      route: 'バンコク → チュムポン → タオ島', best: '3〜9月（透明度は天候・海況によって変動）',
      verdict: 'ダイビング資格の取得費用を比較したい場所、私が行った島の中でトップを競う島です'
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
      blurb: 'If you go to Bali, please go somewhere other than Kuta too! Kuta is a busy tourist area; check prices and current safety advice before your stay. For island transfers, compare boat schedules, operating conditions and travel time.',
      daily: '¥8,000–14,000', transport: 'Moderate — boat transfers; arrange local transport', accom: 'Ubud homestays, Penida guesthouses',
      route: 'Ubud → Nusa Penida → Lombok', best: 'Apr–Oct (dry season)',
      verdict: 'Penida roads are genuinely rough — hire a driver for the day instead of a scooter.'
    },
    ja: {
      name: 'バリ島＆ヌサペニダ', country: 'インドネシア',
      blurb: 'バリに行ったらクタ以外の場所にも行ってください！クタは観光客の多いエリアです。料金や安全情報は滞在前に確認してください。島間の移動は船の時刻・運航状況・所要時間を比較してください。',
      daily: '8,000〜14,000円', transport: '普通（船での移動・現地交通の手配）', accom: 'ウブドのホームステイ、ペニダのゲストハウス',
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

/* Existing site guides and favourites only. Editorial matching tags are derived from their descriptions; unknown travel costs, solo difficulty, dates and images are not guessed. */
const ADDITIONAL_FINDER_DESTINATIONS = [
  {
    "id": "kyoto",
    "img": null,
    "guideId": "kyoto",
    "vibes": [
      "culture",
      "chill"
    ],
    "beginner": null,
    "budget": null,
    "days": [
      3,
      5
    ],
    "seasons": [
      "spring",
      "autumn"
    ],
    "editorial": true,
    "en": {
      "name": "Kyoto",
      "country": "Japan",
      "blurb": "My hometown, and the city I love and guide in — Kyoto! A thousand years of history, great food and nature, all packed in together.",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Group the existing picks by area; compare rail and bus routes. Check weather and trail conditions before the Kurama–Kibune walk.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Apr, or Nov for maples",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "京都",
      "country": "日本",
      "blurb": "私の地元で、ガイドをしている大好きな街、京都！千年の歴史も、おいしいごはんも、自然もぎゅっと詰まっています。",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "既存のおすすめをエリア別にまとめ、鉄道・バスを比較。鞍馬〜貴船は天候と歩道状況を確認。",
      "accom": "未確認",
      "route": "",
      "best": "4月、紅葉なら11月",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "tokyo",
    "img": null,
    "guideId": "tokyo",
    "vibes": [
      "culture",
      "social"
    ],
    "beginner": null,
    "budget": null,
    "days": [
      4,
      6
    ],
    "seasons": [
      "spring",
      "autumn"
    ],
    "editorial": true,
    "en": {
      "name": "Tokyo",
      "country": "Japan",
      "blurb": "Tokyo is a huge city made of neighbourhoods that each have their own personality. Don't try to see it all — pick three that catch your eye and really enjoy them!",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Group the existing neighbourhoods rather than crossing the city repeatedly. Check airport access and the last train for evening plans.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Mar–May, Oct–Nov",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "東京",
      "country": "日本",
      "blurb": "東京は、個性の違う街が集まった巨大な街。全部回ろうとせず、気になる3つの街をじっくり楽しもう！",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "既存の街をエリアごとにまとめ、何度も横断しないように。空港アクセスと夜の最終電車を確認。",
      "accom": "未確認",
      "route": "",
      "best": "3〜5月・10〜11月",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "osaka",
    "img": null,
    "guideId": "osaka",
    "vibes": [
      "culture",
      "social"
    ],
    "beginner": null,
    "budget": null,
    "days": [
      2,
      3
    ],
    "seasons": [
      "spring",
      "summer",
      "autumn",
      "winter"
    ],
    "editorial": true,
    "en": {
      "name": "Osaka",
      "country": "Japan",
      "blurb": "About thirty minutes from Kyoto, and the vibe is a whole different world! Lively, down-to-earth, and worth going just to eat until you drop — that's Osaka.",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Compare a day trip from Kyoto with a night in Osaka; check the last train if staying out in Namba.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Any — indoors-heavy city",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "大阪",
      "country": "日本",
      "blurb": "京都から約30分、雰囲気はまるで別世界！にぎやかで、気取らなくて、食い倒れるためだけに行く価値がある街、大阪。",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "京都からの日帰りと大阪宿泊を比較。難波で夜まで過ごす場合は最終電車を確認。",
      "accom": "未確認",
      "route": "",
      "best": "通年（屋内が多い街）",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "kobe",
    "img": null,
    "guideId": "kobe",
    "vibes": [
      "culture",
      "chill"
    ],
    "beginner": null,
    "budget": null,
    "days": [
      1,
      1
    ],
    "seasons": [
      "spring",
      "summer",
      "autumn",
      "winter"
    ],
    "editorial": true,
    "en": {
      "name": "Kobe",
      "country": "Japan",
      "blurb": "A harbour city half an hour from Osaka, with its own Chinatown and old-fashioned cafés.",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Plan the existing Chinatown and cafe stops around their current opening hours; compare train fares from your base.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Year-round",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "神戸",
      "country": "日本",
      "blurb": "大阪から30分の港町。中華街と、昔ながらのカフェがある街です。",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "既存の中華街・カフェの営業時間を確認し、拠点からの鉄道運賃を比較。",
      "accom": "未確認",
      "route": "",
      "best": "通年",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "nara",
    "img": null,
    "guideId": "nara",
    "vibes": [
      "culture",
      "chill"
    ],
    "beginner": null,
    "budget": null,
    "days": [
      1,
      1
    ],
    "seasons": [
      "spring",
      "summer",
      "autumn",
      "winter"
    ],
    "editorial": true,
    "en": {
      "name": "Nara",
      "country": "Japan",
      "blurb": "About forty minutes from Kyoto. An ancient capital of Japan where deer roam free — a town for enjoying nature and history together!",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Check train connections from your base and allow time to walk between the existing temple and shrine stops.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Any",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "奈良",
      "country": "日本",
      "blurb": "京都から約40分。日本の古都で、鹿たちが自由に歩き回る、自然と歴史が楽しめる街！",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "拠点からの鉄道を確認し、既存の寺社間を徒歩で移動する時間を確保。",
      "accom": "未確認",
      "route": "",
      "best": "通年",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "ise-shima",
    "img": null,
    "guideId": "ise-shima",
    "vibes": [
      "culture",
      "chill"
    ],
    "beginner": null,
    "budget": null,
    "days": [
      2,
      2
    ],
    "seasons": [
      "summer"
    ],
    "editorial": true,
    "en": {
      "name": "Mie — Ise & Shima",
      "country": "Japan",
      "blurb": "Ise Jingu and the old street in front of it, then the calm bays and islands of Shima. Reachable by Kintetsu train from Kyoto or Osaka.",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Compare Kintetsu fares and confirm the transfer to the chosen accommodation; check the boat operator's schedule.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Summer, for the pool and the sea",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "三重 — 伊勢と志摩",
      "country": "日本",
      "blurb": "伊勢神宮と門前町、そして穏やかな湾と島々の志摩。京都・大阪から近鉄電車で行けます。",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "近鉄の運賃と宿への移動を確認し、ボートの運航予定も調べる。",
      "accom": "未確認",
      "route": "",
      "best": "夏（プールと海）",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "hakone",
    "img": null,
    "guideId": "hakone",
    "vibes": [
      "chill"
    ],
    "beginner": null,
    "budget": null,
    "days": [
      2,
      2
    ],
    "seasons": [
      "autumn",
      "winter"
    ],
    "editorial": true,
    "en": {
      "name": "Hakone & Fuji",
      "country": "Japan",
      "blurb": "A little break from Tokyo. Soak in the onsen, gaze at the lake, and if you're lucky, even see Mt Fuji — that's Hakone!",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Compare public transport with any pass covering your planned route. Confirm the ryokan meal plan and private-bath conditions before booking.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Oct–Nov, or clear winter days",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "箱根と富士",
      "country": "日本",
      "blurb": "東京からちょっとひと休み。温泉に癒やされて、湖を眺めて、運がよければ富士山にも会える箱根！",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "予定ルートに合う交通パスと個別運賃を比較。旅館の食事条件と貸切・客室風呂の条件を予約前に確認。",
      "accom": "未確認",
      "route": "",
      "best": "10〜11月、または冬の晴れた日",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "kanazawa",
    "img": null,
    "guideId": "kanazawa",
    "vibes": [
      "culture",
      "chill"
    ],
    "beginner": null,
    "budget": null,
    "days": [
      2,
      3
    ],
    "seasons": [
      "spring",
      "summer",
      "autumn"
    ],
    "editorial": true,
    "en": {
      "name": "Kanazawa",
      "country": "Japan",
      "blurb": "If you want historic streets like Kyoto's but a little calmer, go to Kanazawa! Samurai houses, teahouse districts and beautiful gardens are waiting for you.",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Plan the existing market, tea district and garden stops using walking and local buses; check current opening hours.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Apr–Jun, Sep–Nov",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "金沢",
      "country": "日本",
      "blurb": "京都のような歴史ある街並みを、もう少し落ち着いて楽しみたいなら金沢へ！武家屋敷や茶屋街、美しい庭園が待っています。",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "既存の市場・茶屋街・庭園を徒歩やバスで巡る計画にし、営業時間を確認。",
      "accom": "未確認",
      "route": "",
      "best": "4〜6月・9〜11月",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "hiroshima",
    "img": null,
    "guideId": "hiroshima",
    "vibes": [
      "culture",
      "chill"
    ],
    "beginner": null,
    "budget": null,
    "days": [
      2,
      2
    ],
    "seasons": [
      "spring",
      "summer",
      "autumn",
      "winter"
    ],
    "editorial": true,
    "en": {
      "name": "Hiroshima & Miyajima",
      "country": "Japan",
      "blurb": "In Hiroshima you face how precious peace is, and on Miyajima you're soothed by nature and quiet. A pairing I recommend for anyone who wants a trip that stays with them.",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Compare rail to Hiroshima and ferry arrangements for Miyajima; confirm the last ferry if not staying on the island.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Any",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "広島と宮島",
      "country": "日本",
      "blurb": "広島では平和の大切さに向き合い、宮島では自然と静けさに癒やされる。心に残る旅をしたい人におすすめの組み合わせです。",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "広島までの鉄道と宮島へのフェリーを比較。島に泊まらない場合は最終便を確認。",
      "accom": "未確認",
      "route": "",
      "best": "通年",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "takayama",
    "img": null,
    "guideId": "takayama",
    "vibes": [
      "culture",
      "chill"
    ],
    "beginner": null,
    "budget": null,
    "days": [
      2,
      3
    ],
    "seasons": [
      "spring",
      "summer",
      "autumn",
      "winter"
    ],
    "editorial": true,
    "en": {
      "name": "Takayama & Shirakawa-go",
      "country": "Japan",
      "blurb": "Mountain town with an intact Edo-period street, and an hour away, thatched farmhouses that look impossible in snow.",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Compare bus reservations for Shirakawa-go with a car rental; check winter road conditions if driving.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Apr–Oct; Shirakawa-go in Jan for snow",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "高山と白川郷",
      "country": "日本",
      "blurb": "江戸の町並みがそのまま残る山あいの町。そこから1時間、雪の中では現実離れして見える合掌造りの集落があります。",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "白川郷へのバス予約とレンタカーを比較。運転する場合は冬季の道路状況を確認。",
      "accom": "未確認",
      "route": "",
      "best": "4〜10月。白川郷は1月の雪景色",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "nagano",
    "img": null,
    "guideId": "nagano",
    "vibes": [
      "adventure",
      "chill"
    ],
    "beginner": null,
    "budget": null,
    "days": [
      2,
      3
    ],
    "seasons": [
      "winter",
      "spring"
    ],
    "editorial": true,
    "en": {
      "name": "Nagano — Hakuba & Lake Nojiri",
      "country": "Japan",
      "blurb": "Where the snow is. Hakuba sits right under the Northern Alps, and further north Lake Nojiri freezes over with Mt Myoko standing behind it.",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Plan separate transfers for Hakuba and Lake Nojiri; check seasonal bus availability and winter road conditions. Never assume lake ice is safe.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Jan–Mar for snow",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "長野 — 白馬と野尻湖",
      "country": "日本",
      "blurb": "雪ならここ。白馬は北アルプスの真下にあり、さらに北の野尻湖は冬になると凍り、背後に妙高山がそびえます。",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "白馬と野尻湖の移動を個別に計画。季節運行のバスと冬の道路状況を確認し、湖の氷が安全だと判断しない。",
      "accom": "未確認",
      "route": "",
      "best": "雪なら1〜3月",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "okinawa",
    "img": null,
    "guideId": "okinawa",
    "vibes": [
      "adventure",
      "culture",
      "chill"
    ],
    "beginner": null,
    "budget": null,
    "days": [
      4,
      7
    ],
    "seasons": [
      "spring",
      "summer",
      "autumn"
    ],
    "editorial": true,
    "en": {
      "name": "Okinawa",
      "country": "Japan",
      "blurb": "Okinawa — a side of Japan that feels different from the mainland. Its own culture and language, delicious local food, and breathtakingly beautiful seas are waiting for you!",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Check flights and ferry schedules for the islands already planned; allow a weather buffer and confirm marine activity conditions.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Apr–Jun, Oct (avoid typhoons)",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "沖縄",
      "country": "日本",
      "blurb": "本土とはひと味違う日本、沖縄。独自の文化や言葉、おいしい郷土料理、そして息をのむほど美しい海が待っています！",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "予定している島への航空便・フェリーを確認。天候に備え余裕を持ち、海の体験の実施条件を確認。",
      "accom": "未確認",
      "route": "",
      "best": "4〜6月・10月（台風を避けて）",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "hokkaido",
    "img": "assets/img/route/p22.jpg",
    "guideId": "hokkaido",
    "vibes": [
      "adventure",
      "chill"
    ],
    "beginner": null,
    "budget": null,
    "days": [
      5,
      8
    ],
    "seasons": [
      "winter",
      "summer"
    ],
    "editorial": true,
    "en": {
      "name": "Hokkaido",
      "country": "Japan",
      "blurb": "Hokkaido — all about wide-open land and big nature! Top-quality powder snow in winter, and cool weather and beautiful flower fields in summer.",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Compare rail and a rental car for the existing Sapporo, Furano, Biei and Niseko plans; check winter driving requirements.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Feb for snow, Jun–Aug for hiking",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "北海道",
      "country": "日本",
      "blurb": "広大な大地と大自然が魅力の北海道！冬は極上のパウダースノー、夏は涼しい気候と美しい花畑を楽しめます。",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "札幌・富良野・美瑛・ニセコの既存の計画に合わせて鉄道とレンタカーを比較。冬の運転条件を確認。",
      "accom": "未確認",
      "route": "",
      "best": "2月は雪、6〜8月は登山",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "balkans",
    "img": null,
    "guideId": "balkans",
    "vibes": [
      "adventure",
      "culture"
    ],
    "beginner": 1,
    "budget": null,
    "days": [
      12,
      16
    ],
    "seasons": [
      "spring",
      "summer",
      "autumn"
    ],
    "editorial": true,
    "en": {
      "name": "Balkans overland",
      "country": "Croatia · Serbia · Bulgaria",
      "blurb": "Three countries by bus and train, at a fraction of Western European prices. The least touristed route on this list and the one that changes how people think about Europe.",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Compare each international bus leg and confirm border and entry rules for your passport. Leave time between separately booked tickets.",
      "accom": "Not yet verified",
      "route": "Croatia → Serbia → Bulgaria",
      "best": "May–Jun, Sep",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "バルカン陸路",
      "country": "クロアチア・セルビア・ブルガリア",
      "blurb": "バスと鉄道で3か国を、西欧の何分の一かの費用で。このリストで最も観光地化されておらず、ヨーロッパの見方が変わるルートです。",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "国境を越えるバスを区間ごとに比較し、自分の国籍に適用される入国条件を確認。別々に買った乗車券の間には余裕を。",
      "accom": "未確認",
      "route": "Croatia → Serbia → Bulgaria",
      "best": "5〜6月、9月",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "riviera",
    "img": null,
    "guideId": "riviera",
    "vibes": [
      "chill",
      "culture"
    ],
    "beginner": 3,
    "budget": null,
    "days": [
      4,
      6
    ],
    "seasons": [
      "spring",
      "summer",
      "autumn"
    ],
    "editorial": true,
    "en": {
      "name": "French Riviera by train",
      "country": "France · Monaco",
      "blurb": "Three towns on one coastal train line, each fifteen minutes from the next — a really easy stretch to get around!",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Compare train fares for the existing Nice, Monaco and Cannes route. Check the last return train if staying in one base.",
      "accom": "Not yet verified",
      "route": "Nice → Monaco → Cannes",
      "best": "May–Jun, Sep",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "鉄道でめぐる南仏",
      "country": "フランス・モナコ",
      "blurb": "海沿いの1本の路線に3つの町、それぞれ15分間隔で移動がとても簡単な区間です！",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "ニース・モナコ・カンヌの鉄道運賃を比較。一か所を拠点にする場合は帰りの最終列車を確認。",
      "accom": "未確認",
      "route": "Nice → Monaco → Cannes",
      "best": "5〜6月、9月",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "jp-backpack",
    "img": "assets/img/route/p14.jpg",
    "guideId": "jp-backpack",
    "vibes": [
      "adventure",
      "culture"
    ],
    "beginner": null,
    "budget": null,
    "days": [
      9,
      9
    ],
    "seasons": [],
    "editorial": true,
    "en": {
      "name": "The route I actually did",
      "country": "Japan",
      "blurb": "The route I really travelled in March 2023. A ferry from Nagoya up to Hokkaido and horse riding in Sapporo, then a ferry back down to Sendai, south through Tokyo, Yokohama and Atami, and a night bus home to Kyoto.",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "This is the existing 2023 route, not a current timetable. Recheck each ferry, rail and night-bus leg, particularly overnight cabin arrangements and connections.",
      "accom": "Not yet verified",
      "route": "Kyoto → Nagoya → ferry to Hokkaido (Sapporo) → ferry to Sendai → Utsunomiya → Tokyo & Disney → Yokohama → Shonan → Atami → night bus to Kyoto",
      "best": "Not yet verified",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "私が実際に回ったルート",
      "country": "日本",
      "blurb": "2023年3月に実際に回ったルートです。名古屋からフェリーで北海道へ渡り、札幌で乗馬。帰りもフェリーで仙台へ、そこから東京・横浜・熱海と南下して、最後は夜行バスで京都に戻りました。",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "既存の2023年の旅程であり現在の時刻表ではありません。フェリー・鉄道・夜行バスを再確認し、船室と乗継に注意。",
      "accom": "未確認",
      "route": "京都 → 名古屋 → フェリーで北海道（札幌） → フェリーで仙台 → 宇都宮 → 東京・ディズニー → 横浜 → 湘南 → 熱海 → 夜行バスで京都",
      "best": "未確認",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "albisola",
    "img": "assets/img/shots/albisola-2.jpg",
    "guideId": "albisola",
    "vibes": [
      "chill",
      "social"
    ],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "editorial": true,
    "en": {
      "name": "Albisola",
      "country": "Italy",
      "blurb": "A Worldpackers stay: I volunteered at a dog hotel near Albisola, on the Ligurian coast, looking after the dogs in exchange for a place to stay and meals.",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Check rail access to Albisola and arrange the final transfer with the existing host. Work exchange terms, dates and legal permission must be confirmed directly; do not assume a free stay.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Not yet verified",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "アルビソーラ",
      "country": "イタリア",
      "blurb": "Worldpackersで、リグーリア海岸のアルビソーラ近くにあるドッグホテルのボランティアをしました。犬たちのお世話をして、かわりに泊まる場所とご飯をもらう暮らしです。",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "アルビソーラへの鉄道とホストへの最終移動を確認。ワークエクスチェンジの条件・日程・法的要件は直接確認し、無料宿泊を前提にしない。",
      "accom": "未確認",
      "route": "",
      "best": "未確認",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "chicago",
    "img": "assets/img/shots/chicago-4.jpg",
    "guideId": "chicago",
    "vibes": [
      "culture",
      "chill"
    ],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "editorial": true,
    "en": {
      "name": "Chicago",
      "country": "USA",
      "blurb": "The architecture river cruise, deep-dish pizza, and a lakefront path that makes walking the city easy!",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Use the CTA rail and bus network to plan transport between the existing recommendations; check the river cruise schedule separately.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Not yet verified",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "シカゴ",
      "country": "アメリカ",
      "blurb": "建築を見るリバークルーズ、ディープディッシュピザ、湖沿いを歩ける遊歩道が楽しめます！",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "既存のおすすめを巡る交通はCTAの鉄道・バスで計画し、リバークルーズの運航時間は別途確認。",
      "accom": "未確認",
      "route": "",
      "best": "未確認",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "siargao",
    "img": "assets/img/shots/siargao-p1.jpg",
    "guideId": "siargao",
    "vibes": [
      "adventure",
      "chill"
    ],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "editorial": true,
    "en": {
      "name": "Siargao",
      "country": "Philippines",
      "blurb": "A surf island in the Philippines. Waves at Cloud 9, rock pools and lagoons for swimming.",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Compare domestic flights to Siargao and arrange a reliable airport transfer. Check surf and swimming conditions and avoid riding without the required licence and insurance.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Not yet verified",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "シアルガオ島",
      "country": "フィリピン",
      "blurb": "フィリピンのサーフィンの島。クラウド9の波、泳げる岩のプールやラグーン。",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "シアルガオへの国内線を比較し、信頼できる空港移動を手配。波・遊泳状況を確認し、必要な免許・保険なしでバイクを運転しない。",
      "accom": "未確認",
      "route": "",
      "best": "未確認",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "hanoi",
    "img": "assets/img/shots/hanoi-a07.jpg",
    "guideId": "vietnam-north",
    "vibes": [
      "culture",
      "social"
    ],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "editorial": true,
    "en": {
      "name": "Hanoi",
      "country": "Vietnam",
      "blurb": "Street food and egg coffee. The starting point for the Ha Giang Loop, Sapa and Ninh Binh!",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Use Hanoi as the existing route hub. Check each bus or train leg independently; confirm the Ha Giang operator, protective gear, licence requirements and insurance.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Not yet verified",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "ハノイ",
      "country": "ベトナム",
      "blurb": "屋台の食べ物、エッグコーヒー。ハザンループ、サパ、ニンビンへの出発点です！",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "既存ルートの拠点はハノイ。バス・鉄道を区間ごとに確認し、ハザンでは運行会社・防具・免許要件・保険を確認。",
      "accom": "未確認",
      "route": "",
      "best": "未確認",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "east-java",
    "img": "assets/img/shots/east-java-6.jpg",
    "guideId": "east-java",
    "vibes": [
      "adventure"
    ],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "editorial": true,
    "en": {
      "name": "East Java",
      "country": "Indonesia",
      "blurb": "Sunrise over Mount Bromo and the blue flames of Ijen crater — the most incredible views you can see!",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Check access to the existing Bromo and Ijen trips from Malang and confirm park openings, weather, tour operator and volcanic alerts before departure. Do not assume blue fire is visible.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Not yet verified",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "東ジャワ",
      "country": "インドネシア",
      "blurb": "ブロモ山の日の出と、イジェン火山の青い炎、最高の絶景を見ることができます！",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "既存のマランからブロモ山・イジェンへの移動を確認。出発前に公園の開放状況・天候・ツアー会社・火山情報を確認し、青い炎が見られるとは限らない。",
      "accom": "未確認",
      "route": "",
      "best": "未確認",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "lombok",
    "img": "assets/img/shots/lombok-a08.jpg",
    "guideId": "bali-islands",
    "vibes": [
      "adventure",
      "chill",
      "social"
    ],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "editorial": true,
    "en": {
      "name": "Lombok",
      "country": "Indonesia",
      "blurb": "Long empty beaches in the south, surf at Kuta Lombok and Mount Rinjani. The Gili islands, a short boat ride away, are the best place to party!",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Check the boat departure port and each island connection before booking rooms. Consider a licensed driver rather than assuming a scooter is required.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Not yet verified",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "ロンボク島",
      "country": "インドネシア",
      "blurb": "南部の人の少ない長いビーチ、クタ・ロンボクのサーフィン、リンジャニ山。船ですぐのギリ諸島はパーティに最高の場所です！",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "宿を予約する前に船の出発港と島間の乗継を確認。バイク必須とは考えず、正規のドライバーも検討。",
      "accom": "未確認",
      "route": "",
      "best": "未確認",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  }
];
/* Finder directory: only geographical names already present in passport, map city fields, routes or guides. No venue names. Unverified matching data is not fabricated. */
const FINDER_DESTINATIONS = [
  {
    "id": "chiang-mai",
    "img": "assets/img/chiang-mai.jpg",
    "vibes": [
      "chill",
      "social"
    ],
    "beginner": 3,
    "budget": "low",
    "days": [
      7,
      14
    ],
    "seasons": [
      "winter",
      "autumn"
    ],
    "en": {
      "name": "Chiang Mai",
      "country": "Thailand",
      "blurb": "The softest possible landing for a first solo trip. Rental bikes are everywhere even without a scooter, a walkable old city, cafés you can relax alone in, and a hostel scene that makes friends for you.",
      "daily": "¥6,000–9,000",
      "transport": "Very easy",
      "accom": "Social hostels & guesthouses",
      "route": "Chiang Mai → Chiang Rai → Pai",
      "best": "Nov–Feb (cool, dry)",
      "verdict": "If you have never travelled alone before, start here. It is a city that is very easy to get around on your own, and cheap."
    },
    "ja": {
      "name": "チェンマイ",
      "country": "タイ",
      "blurb": "初めての一人旅に、これ以上ないやさしい場所です。バイクがなくてもレンタル自転車が沢山あり、歩ける旧市街、一人でもリラックスできるカフェ、勝手に友達ができるホステル文化。",
      "daily": "6,000〜9,000円",
      "transport": "とても簡単",
      "accom": "ソーシャルホステル・ゲストハウス",
      "route": "チェンマイ → チェンライ → パーイ",
      "best": "11〜2月（涼しく乾燥）",
      "verdict": "一人旅が初めてなら、まずここ。一人でもとても行きやすく安い都市です"
    }
  },
  {
    "id": "ha-giang",
    "img": "assets/img/ha-giang.jpg",
    "vibes": [
      "adventure"
    ],
    "beginner": 1,
    "budget": "low",
    "days": [
      4,
      7
    ],
    "seasons": [
      "autumn",
      "spring"
    ],
    "en": {
      "name": "Ha Giang",
      "country": "Vietnam",
      "blurb": "Three to four days riding on the back of a bike through the Vietnamese countryside! Parties with the group, delicious traditional food — a life-changing experience.",
      "daily": "¥5,000–8,000",
      "transport": "Hard — easy rider recommended",
      "accom": "Homestays",
      "route": "Hanoi → Ha Giang → Dong Van → Meo Vac",
      "best": "Sep–Nov (rice terraces, dry roads)",
      "verdict": "If you are not confident riding, do not drive Ha Giang yourself. The easy riders were very safe — I never felt scared!"
    },
    "ja": {
      "name": "ハザン",
      "country": "ベトナム",
      "blurb": "バイクの後ろに乗ってベトナムの田舎を3〜4日回ります！グループでパーティーをしたり、美味しい伝統料理を食べたり人生を変える経験です。",
      "daily": "5,000〜8,000円",
      "transport": "難しい（イージーライダー推奨）",
      "accom": "ホームステイ",
      "route": "ハノイ → ハザン → ドンヴァン → メオヴァック",
      "best": "9〜11月（棚田・乾いた道）",
      "verdict": "運転に自信がなければハザンを自分で運転しないこと。イージーライダーはとても安全で怖い思いはしなかったです！"
    }
  },
  {
    "id": "hoi-an",
    "img": "assets/img/hoi-an.jpg",
    "vibes": [
      "chill",
      "culture"
    ],
    "beginner": 3,
    "budget": "low",
    "days": [
      4,
      8
    ],
    "seasons": [
      "spring",
      "summer"
    ],
    "en": {
      "name": "Hoi An",
      "country": "Vietnam",
      "blurb": "Lantern-lit old town, a nearby beach, and plenty of good-value food. You can also shop for made-to-order clothes and accessories; compare prices with individual tailors.",
      "daily": "¥5,000–8,000",
      "transport": "Easy",
      "accom": "Family homestays with pools",
      "route": "Da Nang → Hoi An → Hue",
      "best": "Feb–May (before the rain)",
      "verdict": "Great for anyone who is tired, too! Rent a bicycle, get clothes made, and even four days of doing nothing is fun."
    },
    "ja": {
      "name": "ホイアン",
      "country": "ベトナム",
      "blurb": "ランタンの旧市街、近くのビーチ、コスパのいいごはん。オーダーメイドの洋服や小物も楽しめます。料金はお店ごとに比較してください。",
      "daily": "5,000〜8,000円",
      "transport": "簡単",
      "accom": "プール付き家族経営ホームステイ",
      "route": "ダナン → ホイアン → フエ",
      "best": "2〜5月（雨季の前）",
      "verdict": "疲れている人にもオススメ！自転車を借りて、服を仕立てて、4日間何もしなくても楽しめます"
    }
  },
  {
    "id": "luang-prabang",
    "img": "assets/img/shots/luang-prabang-a07.jpg",
    "vibes": [
      "chill",
      "culture"
    ],
    "beginner": 2,
    "budget": "low",
    "days": [
      4,
      7
    ],
    "seasons": [
      "winter",
      "autumn"
    ],
    "en": {
      "name": "Luang Prabang",
      "country": "Laos",
      "blurb": "At the end of the slow boat, enjoy a lovely mix of French and Lao streets! And the waterfalls are packed with things to see!",
      "daily": "¥6,000–9,000",
      "transport": "Moderate — slow boat or short flight",
      "accom": "Riverside guesthouses",
      "route": "Luang Prabang → Vang Vieng",
      "best": "Nov–Feb (dry, cool nights)",
      "verdict": "Take the two-day slow boat in if you have the time. It is not just transport but a trip in itself, and you get to meet lots of people."
    },
    "ja": {
      "name": "ルアンパバーン",
      "country": "ラオス",
      "blurb": "スローボートの終点でフランスとラオスの街並みの可愛いコンビネーションが堪能できます！滝は見どころ沢山！",
      "daily": "6,000〜9,000円",
      "transport": "普通（スローボートか短距離フライト）",
      "accom": "川沿いのゲストハウス",
      "route": "ルアンパバーン → バンビエン",
      "best": "11〜2月（乾季・涼しい夜）",
      "verdict": "時間があるなら2日間のスローボートで。移動ではなく、それ自体が旅になり、沢山の人に会うことができます。"
    }
  },
  {
    "id": "koh-tao",
    "img": "assets/img/koh-tao.jpg",
    "vibes": [
      "social",
      "adventure"
    ],
    "beginner": 2,
    "budget": "low",
    "days": [
      5,
      10
    ],
    "seasons": [
      "summer",
      "spring"
    ],
    "en": {
      "name": "Koh Tao",
      "country": "Thailand",
      "blurb": "A place to compare affordable diving certification courses — the island where you suddenly realise you've stayed three weeks!",
      "daily": "¥7,000–11,000",
      "transport": "Moderate — night boat or ferry",
      "accom": "Dive school dorms",
      "route": "Bangkok → Chumphon → Koh Tao",
      "best": "Mar–Sep (visibility depends on conditions)",
      "verdict": "A destination worth comparing for diving certification prices, and an island that competes for the top spot among all the islands I have been to."
    },
    "ja": {
      "name": "タオ島",
      "country": "タイ",
      "blurb": "ダイビングのライセンス取得費用を比較したい場所。気づいたら3週間いる島です！",
      "daily": "7,000〜11,000円",
      "transport": "普通（ナイトボート・フェリー）",
      "accom": "ダイブスクールのドミトリー",
      "route": "バンコク → チュムポン → タオ島",
      "best": "3〜9月（透明度は天候・海況によって変動）",
      "verdict": "ダイビング資格の取得費用を比較したい場所、私が行った島の中でトップを競う島です"
    }
  },
  {
    "id": "cappadocia",
    "img": "assets/img/cappadocia.jpg",
    "vibes": [
      "adventure",
      "culture"
    ],
    "beginner": 2,
    "budget": "mid",
    "days": [
      3,
      5
    ],
    "seasons": [
      "spring",
      "autumn"
    ],
    "en": {
      "name": "Cappadocia",
      "country": "Türkiye",
      "blurb": "Yes, it is as unreal as the photos. The balloons at sunrise are so beautiful!",
      "daily": "¥10,000–16,000",
      "transport": "Moderate — night bus or fly to Kayseri",
      "accom": "Cave hotels in Göreme",
      "route": "Istanbul → Göreme → Istanbul",
      "best": "Apr–Jun, Sep–Oct",
      "verdict": "Book the balloon for your first morning! If it is cancelled for wind, you still have a spare day."
    },
    "ja": {
      "name": "カッパドキア",
      "country": "トルコ",
      "blurb": "写真のままの非現実感。日の出の気球はとても綺麗です！",
      "daily": "10,000〜16,000円",
      "transport": "普通（夜行バス・カイセリ空港）",
      "accom": "ギョレメの洞窟ホテル",
      "route": "イスタンブール → ギョレメ → イスタンブール",
      "best": "4〜6月・9〜10月",
      "verdict": "気球は初日の朝に予約を！風で欠航しても予備日が残ります。"
    }
  },
  {
    "id": "istanbul",
    "img": "assets/img/istanbul.jpg",
    "vibes": [
      "culture",
      "social"
    ],
    "beginner": 1,
    "budget": "mid",
    "days": [
      4,
      7
    ],
    "seasons": [
      "spring",
      "autumn"
    ],
    "en": {
      "name": "Istanbul",
      "country": "Türkiye",
      "blurb": "Europe, Asia and Islamic culture all mixed together — one of the most beautiful cities in the world!",
      "daily": "¥9,000–15,000",
      "transport": "Easy — excellent metro & ferries",
      "accom": "Kadıköy or Beyoğlu, not Sultanahmet",
      "route": "Sultanahmet → Beyoğlu → Kadıköy (Asian side)",
      "best": "Apr–May, Sep–Oct",
      "verdict": "Read my scam guide before you land. The carpet, the shoeshine and the taxi meter scams all really happen — but the city is very beautiful."
    },
    "ja": {
      "name": "イスタンブール",
      "country": "トルコ",
      "blurb": "ヨーロッパとアジア、イスラムの文化が混ざり合った世界でトップレベルに綺麗な街！",
      "daily": "9,000〜15,000円",
      "transport": "簡単（地下鉄・フェリーが優秀）",
      "accom": "カドゥキョイかベイオール（スルタンアフメットは避ける）",
      "route": "スルタンアフメット → ベイオール → カドゥキョイ（アジア側）",
      "best": "4〜5月・9〜10月",
      "verdict": "到着前に詐欺ガイドを読んで。絨毯・靴磨き・タクシーメーターは全部本当に起きますが街はとても綺麗です"
    }
  },
  {
    "id": "venice",
    "img": "assets/img/venice.jpg",
    "vibes": [
      "culture",
      "chill"
    ],
    "beginner": 3,
    "budget": "high",
    "days": [
      3,
      6
    ],
    "seasons": [
      "autumn",
      "spring"
    ],
    "en": {
      "name": "Venice & Cortina",
      "country": "Italy",
      "blurb": "Two hours apart and completely different trips. Venice at 7am before the day-trippers, then the Dolomites when you need air.",
      "daily": "¥17,000–25,000",
      "transport": "Easy — train + bus",
      "accom": "Cannaregio, not San Marco",
      "route": "Venice → Cortina d'Ampezzo → Venice",
      "best": "Sep–Oct, or Feb for snow",
      "verdict": "Stay in Cannaregio and walk out at 7am. It is a completely different city before the cruise ships arrive."
    },
    "ja": {
      "name": "ヴェネツィア＆コルティナ",
      "country": "イタリア",
      "blurb": "2時間の距離で、まったく別の旅。日帰り客が来る前の朝7時のヴェネツィア、そして空気が必要になったらドロミテへ。",
      "daily": "17,000〜25,000円",
      "transport": "簡単（鉄道＋バス）",
      "accom": "カンナレージョ（サンマルコは避ける）",
      "route": "ヴェネツィア → コルティナ・ダンペッツォ → ヴェネツィア",
      "best": "9〜10月、雪なら2月",
      "verdict": "カンナレージョに泊まって朝7時に外へ。クルーズ船が着く前は、まったく別の街です。"
    }
  },
  {
    "id": "nusa-penida",
    "img": "assets/img/nusa-penida.jpg",
    "vibes": [
      "adventure",
      "chill"
    ],
    "beginner": 2,
    "budget": "mid",
    "days": [
      7,
      14
    ],
    "seasons": [
      "summer",
      "winter"
    ],
    "en": {
      "name": "Bali & Nusa Penida",
      "country": "Indonesia",
      "blurb": "If you go to Bali, please go somewhere other than Kuta too! Kuta is a busy tourist area; check prices and current safety advice before your stay. For island transfers, compare boat schedules, operating conditions and travel time.",
      "daily": "¥8,000–14,000",
      "transport": "Moderate — boat transfers; arrange local transport",
      "accom": "Ubud homestays, Penida guesthouses",
      "route": "Ubud → Nusa Penida → Lombok",
      "best": "Apr–Oct (dry season)",
      "verdict": "Penida roads are genuinely rough — hire a driver for the day instead of a scooter."
    },
    "ja": {
      "name": "バリ島＆ヌサペニダ",
      "country": "インドネシア",
      "blurb": "バリに行ったらクタ以外の場所にも行ってください！クタは観光客の多いエリアです。料金や安全情報は滞在前に確認してください。島間の移動は船の時刻・運航状況・所要時間を比較してください。",
      "daily": "8,000〜14,000円",
      "transport": "普通（船での移動・現地交通の手配）",
      "accom": "ウブドのホームステイ、ペニダのゲストハウス",
      "route": "ウブド → ヌサペニダ → ロンボク",
      "best": "4〜10月（乾季）",
      "verdict": "ペニダの道は本当に悪いので、バイクではなく1日ドライバーを雇うこと。"
    }
  },
  {
    "id": "colmar",
    "img": "assets/img/colmar.jpg",
    "vibes": [
      "chill",
      "culture"
    ],
    "beginner": 3,
    "budget": "high",
    "days": [
      3,
      6
    ],
    "seasons": [
      "winter",
      "autumn"
    ],
    "en": {
      "name": "Colmar & Strasbourg",
      "country": "France",
      "blurb": "Storybook Alsace. Expensive, extremely safe, and the easiest place on this list to travel alone as a woman without thinking about it once.",
      "daily": "¥18,000–26,000",
      "transport": "Very easy — trains everywhere",
      "accom": "Small hotels in the old town",
      "route": "Strasbourg → Colmar → Riquewihr",
      "best": "Dec (Christmas markets) or Sep",
      "verdict": "Go in December for the markets, or September for the wine harvest. Avoid August — it is hot and full."
    },
    "ja": {
      "name": "コルマール＆ストラスブール",
      "country": "フランス",
      "blurb": "絵本のようなアルザス。高いけれど圧倒的に安全で、女性が一人でいることを一度も意識せずに済む場所。",
      "daily": "18,000〜26,000円",
      "transport": "とても簡単（鉄道網が充実）",
      "accom": "旧市街の小さなホテル",
      "route": "ストラスブール → コルマール → リクヴィル",
      "best": "12月（クリスマスマーケット）か9月",
      "verdict": "12月のマーケットか、9月の収穫期に。8月は暑くて混むので避けて。"
    }
  },
  {
    "id": "dublin",
    "img": "assets/img/dublin.jpg",
    "vibes": [
      "social",
      "culture"
    ],
    "beginner": 3,
    "budget": "high",
    "days": [
      3,
      6
    ],
    "seasons": [
      "summer",
      "spring"
    ],
    "en": {
      "name": "Dublin",
      "country": "Ireland",
      "blurb": "Fine even if the language barrier scares you! The people are so kind, and enjoying the pubs is a must!",
      "daily": "¥16,000–24,000",
      "transport": "Easy",
      "accom": "Central hostels & B&Bs",
      "route": "Dublin → Galway → Cliffs of Moher",
      "best": "May–Sep (long evenings)",
      "verdict": "Book the hostel pub crawl!"
    },
    "ja": {
      "name": "ダブリン",
      "country": "アイルランド",
      "blurb": "言語の壁が怖い方でも大丈夫！みんな優しいお国柄で、パブを堪能するのは外せない！",
      "daily": "16,000〜24,000円",
      "transport": "簡単",
      "accom": "中心部のホステル・B&B",
      "route": "ダブリン → ゴールウェイ → モハーの断崖",
      "best": "5〜9月（夜が長い）",
      "verdict": "ホステルのpub crawl を予約!"
    }
  },
  {
    "id": "siem-reap",
    "img": "assets/img/siem-reap.jpg",
    "vibes": [
      "culture",
      "adventure"
    ],
    "beginner": 2,
    "budget": "low",
    "days": [
      3,
      5
    ],
    "seasons": [
      "winter",
      "autumn"
    ],
    "en": {
      "name": "Siem Reap",
      "country": "Cambodia",
      "blurb": "Sunrise at Angkor Wat is stunning! Even if you miss it, the people of Cambodia are so kind! Pay a local guide privately and you'll have a really great experience.",
      "daily": "¥6,000–10,000",
      "transport": "Easy — tuk-tuk everywhere",
      "accom": "Guesthouses with pools",
      "route": "Siem Reap → Battambang → Phnom Penh",
      "best": "Nov–Feb (dry, cooler)",
      "verdict": "Sunrise at Angkor Wat isn’t guaranteed to be beautiful, but it is absolutely worth going! Maybe even ride around by scooter on your own?"
    },
    "ja": {
      "name": "シェムリアップ",
      "country": "カンボジア",
      "blurb": "アンコールワットの朝日は絶景！見れなくてもカンボジアの人たちはとても優しいです！個人でお金を払ってツアーガイドをローカルの人に頼んだら、とてもいい経験ができます。",
      "daily": "6,000〜10,000円",
      "transport": "簡単（トゥクトゥク）",
      "accom": "プール付きゲストハウス",
      "route": "シェムリアップ → バタンバン → プノンペン",
      "best": "11〜2月（乾季・涼しい）",
      "verdict": "アンコールワットの日の出は綺麗に見れるとは限らないけど、行く価値絶対にあり！バイクで一人で回ってもいいかも？"
    }
  },
  {
    "id": "kyoto",
    "img": null,
    "guideId": "kyoto",
    "vibes": [
      "culture",
      "chill"
    ],
    "beginner": null,
    "budget": null,
    "days": [
      3,
      5
    ],
    "seasons": [
      "spring",
      "autumn"
    ],
    "editorial": true,
    "en": {
      "name": "Kyoto",
      "country": "Japan",
      "blurb": "My hometown, and the city I love and guide in — Kyoto! A thousand years of history, great food and nature, all packed in together.",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Group the existing picks by area; compare rail and bus routes. Check weather and trail conditions before the Kurama–Kibune walk.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Apr, or Nov for maples",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "京都",
      "country": "日本",
      "blurb": "私の地元で、ガイドをしている大好きな街、京都！千年の歴史も、おいしいごはんも、自然もぎゅっと詰まっています。",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "既存のおすすめをエリア別にまとめ、鉄道・バスを比較。鞍馬〜貴船は天候と歩道状況を確認。",
      "accom": "未確認",
      "route": "",
      "best": "4月、紅葉なら11月",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "tokyo",
    "img": null,
    "guideId": "tokyo",
    "vibes": [
      "culture",
      "social"
    ],
    "beginner": null,
    "budget": null,
    "days": [
      4,
      6
    ],
    "seasons": [
      "spring",
      "autumn"
    ],
    "editorial": true,
    "en": {
      "name": "Tokyo",
      "country": "Japan",
      "blurb": "Tokyo is a huge city made of neighbourhoods that each have their own personality. Don't try to see it all — pick three that catch your eye and really enjoy them!",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Group the existing neighbourhoods rather than crossing the city repeatedly. Check airport access and the last train for evening plans.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Mar–May, Oct–Nov",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "東京",
      "country": "日本",
      "blurb": "東京は、個性の違う街が集まった巨大な街。全部回ろうとせず、気になる3つの街をじっくり楽しもう！",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "既存の街をエリアごとにまとめ、何度も横断しないように。空港アクセスと夜の最終電車を確認。",
      "accom": "未確認",
      "route": "",
      "best": "3〜5月・10〜11月",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "osaka",
    "img": null,
    "guideId": "osaka",
    "vibes": [
      "culture",
      "social"
    ],
    "beginner": null,
    "budget": null,
    "days": [
      2,
      3
    ],
    "seasons": [
      "spring",
      "summer",
      "autumn",
      "winter"
    ],
    "editorial": true,
    "en": {
      "name": "Osaka",
      "country": "Japan",
      "blurb": "About thirty minutes from Kyoto, and the vibe is a whole different world! Lively, down-to-earth, and worth going just to eat until you drop — that's Osaka.",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Compare a day trip from Kyoto with a night in Osaka; check the last train if staying out in Namba.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Any — indoors-heavy city",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "大阪",
      "country": "日本",
      "blurb": "京都から約30分、雰囲気はまるで別世界！にぎやかで、気取らなくて、食い倒れるためだけに行く価値がある街、大阪。",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "京都からの日帰りと大阪宿泊を比較。難波で夜まで過ごす場合は最終電車を確認。",
      "accom": "未確認",
      "route": "",
      "best": "通年（屋内が多い街）",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "kobe",
    "img": null,
    "guideId": "kobe",
    "vibes": [
      "culture",
      "chill"
    ],
    "beginner": null,
    "budget": null,
    "days": [
      1,
      1
    ],
    "seasons": [
      "spring",
      "summer",
      "autumn",
      "winter"
    ],
    "editorial": true,
    "en": {
      "name": "Kobe",
      "country": "Japan",
      "blurb": "A harbour city half an hour from Osaka, with its own Chinatown and old-fashioned cafés.",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Plan the existing Chinatown and cafe stops around their current opening hours; compare train fares from your base.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Year-round",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "神戸",
      "country": "日本",
      "blurb": "大阪から30分の港町。中華街と、昔ながらのカフェがある街です。",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "既存の中華街・カフェの営業時間を確認し、拠点からの鉄道運賃を比較。",
      "accom": "未確認",
      "route": "",
      "best": "通年",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "nara",
    "img": null,
    "guideId": "nara",
    "vibes": [
      "culture",
      "chill"
    ],
    "beginner": null,
    "budget": null,
    "days": [
      1,
      1
    ],
    "seasons": [
      "spring",
      "summer",
      "autumn",
      "winter"
    ],
    "editorial": true,
    "en": {
      "name": "Nara",
      "country": "Japan",
      "blurb": "About forty minutes from Kyoto. An ancient capital of Japan where deer roam free — a town for enjoying nature and history together!",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Check train connections from your base and allow time to walk between the existing temple and shrine stops.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Any",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "奈良",
      "country": "日本",
      "blurb": "京都から約40分。日本の古都で、鹿たちが自由に歩き回る、自然と歴史が楽しめる街！",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "拠点からの鉄道を確認し、既存の寺社間を徒歩で移動する時間を確保。",
      "accom": "未確認",
      "route": "",
      "best": "通年",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "ise-shima",
    "img": null,
    "guideId": "ise-shima",
    "vibes": [
      "culture",
      "chill"
    ],
    "beginner": null,
    "budget": null,
    "days": [
      2,
      2
    ],
    "seasons": [
      "summer"
    ],
    "editorial": true,
    "en": {
      "name": "Mie — Ise & Shima",
      "country": "Japan",
      "blurb": "Ise Jingu and the old street in front of it, then the calm bays and islands of Shima. Reachable by Kintetsu train from Kyoto or Osaka.",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Compare Kintetsu fares and confirm the transfer to the chosen accommodation; check the boat operator's schedule.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Summer, for the pool and the sea",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "三重 — 伊勢と志摩",
      "country": "日本",
      "blurb": "伊勢神宮と門前町、そして穏やかな湾と島々の志摩。京都・大阪から近鉄電車で行けます。",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "近鉄の運賃と宿への移動を確認し、ボートの運航予定も調べる。",
      "accom": "未確認",
      "route": "",
      "best": "夏（プールと海）",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "hakone",
    "img": null,
    "guideId": "hakone",
    "vibes": [
      "chill"
    ],
    "beginner": null,
    "budget": null,
    "days": [
      2,
      2
    ],
    "seasons": [
      "autumn",
      "winter"
    ],
    "editorial": true,
    "en": {
      "name": "Hakone & Fuji",
      "country": "Japan",
      "blurb": "A little break from Tokyo. Soak in the onsen, gaze at the lake, and if you're lucky, even see Mt Fuji — that's Hakone!",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Compare public transport with any pass covering your planned route. Confirm the ryokan meal plan and private-bath conditions before booking.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Oct–Nov, or clear winter days",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "箱根と富士",
      "country": "日本",
      "blurb": "東京からちょっとひと休み。温泉に癒やされて、湖を眺めて、運がよければ富士山にも会える箱根！",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "予定ルートに合う交通パスと個別運賃を比較。旅館の食事条件と貸切・客室風呂の条件を予約前に確認。",
      "accom": "未確認",
      "route": "",
      "best": "10〜11月、または冬の晴れた日",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "kanazawa",
    "img": null,
    "guideId": "kanazawa",
    "vibes": [
      "culture",
      "chill"
    ],
    "beginner": null,
    "budget": null,
    "days": [
      2,
      3
    ],
    "seasons": [
      "spring",
      "summer",
      "autumn"
    ],
    "editorial": true,
    "en": {
      "name": "Kanazawa",
      "country": "Japan",
      "blurb": "If you want historic streets like Kyoto's but a little calmer, go to Kanazawa! Samurai houses, teahouse districts and beautiful gardens are waiting for you.",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Plan the existing market, tea district and garden stops using walking and local buses; check current opening hours.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Apr–Jun, Sep–Nov",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "金沢",
      "country": "日本",
      "blurb": "京都のような歴史ある街並みを、もう少し落ち着いて楽しみたいなら金沢へ！武家屋敷や茶屋街、美しい庭園が待っています。",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "既存の市場・茶屋街・庭園を徒歩やバスで巡る計画にし、営業時間を確認。",
      "accom": "未確認",
      "route": "",
      "best": "4〜6月・9〜11月",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "hiroshima",
    "img": null,
    "guideId": "hiroshima",
    "vibes": [
      "culture",
      "chill"
    ],
    "beginner": null,
    "budget": null,
    "days": [
      2,
      2
    ],
    "seasons": [
      "spring",
      "summer",
      "autumn",
      "winter"
    ],
    "editorial": true,
    "en": {
      "name": "Hiroshima & Miyajima",
      "country": "Japan",
      "blurb": "In Hiroshima you face how precious peace is, and on Miyajima you're soothed by nature and quiet. A pairing I recommend for anyone who wants a trip that stays with them.",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Compare rail to Hiroshima and ferry arrangements for Miyajima; confirm the last ferry if not staying on the island.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Any",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "広島と宮島",
      "country": "日本",
      "blurb": "広島では平和の大切さに向き合い、宮島では自然と静けさに癒やされる。心に残る旅をしたい人におすすめの組み合わせです。",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "広島までの鉄道と宮島へのフェリーを比較。島に泊まらない場合は最終便を確認。",
      "accom": "未確認",
      "route": "",
      "best": "通年",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "takayama",
    "img": null,
    "guideId": "takayama",
    "vibes": [
      "culture",
      "chill"
    ],
    "beginner": null,
    "budget": null,
    "days": [
      2,
      3
    ],
    "seasons": [
      "spring",
      "summer",
      "autumn",
      "winter"
    ],
    "editorial": true,
    "en": {
      "name": "Takayama & Shirakawa-go",
      "country": "Japan",
      "blurb": "Mountain town with an intact Edo-period street, and an hour away, thatched farmhouses that look impossible in snow.",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Compare bus reservations for Shirakawa-go with a car rental; check winter road conditions if driving.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Apr–Oct; Shirakawa-go in Jan for snow",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "高山と白川郷",
      "country": "日本",
      "blurb": "江戸の町並みがそのまま残る山あいの町。そこから1時間、雪の中では現実離れして見える合掌造りの集落があります。",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "白川郷へのバス予約とレンタカーを比較。運転する場合は冬季の道路状況を確認。",
      "accom": "未確認",
      "route": "",
      "best": "4〜10月。白川郷は1月の雪景色",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "nagano",
    "img": null,
    "guideId": "nagano",
    "vibes": [
      "adventure",
      "chill"
    ],
    "beginner": null,
    "budget": null,
    "days": [
      2,
      3
    ],
    "seasons": [
      "winter",
      "spring"
    ],
    "editorial": true,
    "en": {
      "name": "Nagano — Hakuba & Lake Nojiri",
      "country": "Japan",
      "blurb": "Where the snow is. Hakuba sits right under the Northern Alps, and further north Lake Nojiri freezes over with Mt Myoko standing behind it.",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Plan separate transfers for Hakuba and Lake Nojiri; check seasonal bus availability and winter road conditions. Never assume lake ice is safe.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Jan–Mar for snow",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "長野 — 白馬と野尻湖",
      "country": "日本",
      "blurb": "雪ならここ。白馬は北アルプスの真下にあり、さらに北の野尻湖は冬になると凍り、背後に妙高山がそびえます。",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "白馬と野尻湖の移動を個別に計画。季節運行のバスと冬の道路状況を確認し、湖の氷が安全だと判断しない。",
      "accom": "未確認",
      "route": "",
      "best": "雪なら1〜3月",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "okinawa",
    "img": null,
    "guideId": "okinawa",
    "vibes": [
      "adventure",
      "culture",
      "chill"
    ],
    "beginner": null,
    "budget": null,
    "days": [
      4,
      7
    ],
    "seasons": [
      "spring",
      "summer",
      "autumn"
    ],
    "editorial": true,
    "en": {
      "name": "Okinawa",
      "country": "Japan",
      "blurb": "Okinawa — a side of Japan that feels different from the mainland. Its own culture and language, delicious local food, and breathtakingly beautiful seas are waiting for you!",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Check flights and ferry schedules for the islands already planned; allow a weather buffer and confirm marine activity conditions.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Apr–Jun, Oct (avoid typhoons)",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "沖縄",
      "country": "日本",
      "blurb": "本土とはひと味違う日本、沖縄。独自の文化や言葉、おいしい郷土料理、そして息をのむほど美しい海が待っています！",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "予定している島への航空便・フェリーを確認。天候に備え余裕を持ち、海の体験の実施条件を確認。",
      "accom": "未確認",
      "route": "",
      "best": "4〜6月・10月（台風を避けて）",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "hokkaido",
    "img": "assets/img/route/p22.jpg",
    "guideId": "hokkaido",
    "vibes": [
      "adventure",
      "chill"
    ],
    "beginner": null,
    "budget": null,
    "days": [
      5,
      8
    ],
    "seasons": [
      "winter",
      "summer"
    ],
    "editorial": true,
    "en": {
      "name": "Hokkaido",
      "country": "Japan",
      "blurb": "Hokkaido — all about wide-open land and big nature! Top-quality powder snow in winter, and cool weather and beautiful flower fields in summer.",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Compare rail and a rental car for the existing Sapporo, Furano, Biei and Niseko plans; check winter driving requirements.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Feb for snow, Jun–Aug for hiking",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "北海道",
      "country": "日本",
      "blurb": "広大な大地と大自然が魅力の北海道！冬は極上のパウダースノー、夏は涼しい気候と美しい花畑を楽しめます。",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "札幌・富良野・美瑛・ニセコの既存の計画に合わせて鉄道とレンタカーを比較。冬の運転条件を確認。",
      "accom": "未確認",
      "route": "",
      "best": "2月は雪、6〜8月は登山",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "balkans",
    "img": null,
    "guideId": "balkans",
    "vibes": [
      "adventure",
      "culture"
    ],
    "beginner": 1,
    "budget": null,
    "days": [
      12,
      16
    ],
    "seasons": [
      "spring",
      "summer",
      "autumn"
    ],
    "editorial": true,
    "en": {
      "name": "Balkans",
      "country": "Croatia · Serbia · Bulgaria",
      "blurb": "Three countries by bus and train, at a fraction of Western European prices. The least touristed route on this list and the one that changes how people think about Europe.",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Compare each international bus leg and confirm border and entry rules for your passport. Leave time between separately booked tickets.",
      "accom": "Not yet verified",
      "route": "Croatia → Serbia → Bulgaria",
      "best": "May–Jun, Sep",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "バルカン半島",
      "country": "クロアチア・セルビア・ブルガリア",
      "blurb": "バスと鉄道で3か国を、西欧の何分の一かの費用で。このリストで最も観光地化されておらず、ヨーロッパの見方が変わるルートです。",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "国境を越えるバスを区間ごとに比較し、自分の国籍に適用される入国条件を確認。別々に買った乗車券の間には余裕を。",
      "accom": "未確認",
      "route": "Croatia → Serbia → Bulgaria",
      "best": "5〜6月、9月",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "riviera",
    "img": null,
    "guideId": "riviera",
    "vibes": [
      "chill",
      "culture"
    ],
    "beginner": 3,
    "budget": null,
    "days": [
      4,
      6
    ],
    "seasons": [
      "spring",
      "summer",
      "autumn"
    ],
    "editorial": true,
    "en": {
      "name": "French Riviera",
      "country": "France · Monaco",
      "blurb": "Three towns on one coastal train line, each fifteen minutes from the next — a really easy stretch to get around!",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Compare train fares for the existing Nice, Monaco and Cannes route. Check the last return train if staying in one base.",
      "accom": "Not yet verified",
      "route": "Nice → Monaco → Cannes",
      "best": "May–Jun, Sep",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "南仏リヴィエラ",
      "country": "フランス・モナコ",
      "blurb": "海沿いの1本の路線に3つの町、それぞれ15分間隔で移動がとても簡単な区間です！",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "ニース・モナコ・カンヌの鉄道運賃を比較。一か所を拠点にする場合は帰りの最終列車を確認。",
      "accom": "未確認",
      "route": "Nice → Monaco → Cannes",
      "best": "5〜6月、9月",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "jp-backpack",
    "img": "assets/img/route/p14.jpg",
    "guideId": "jp-backpack",
    "vibes": [
      "adventure",
      "culture"
    ],
    "beginner": null,
    "budget": null,
    "days": [
      9,
      9
    ],
    "seasons": [],
    "editorial": true,
    "en": {
      "name": "Japan",
      "country": "Japan",
      "blurb": "The route I really travelled in March 2023. A ferry from Nagoya up to Hokkaido and horse riding in Sapporo, then a ferry back down to Sendai, south through Tokyo, Yokohama and Atami, and a night bus home to Kyoto.",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "This is the existing 2023 route, not a current timetable. Recheck each ferry, rail and night-bus leg, particularly overnight cabin arrangements and connections.",
      "accom": "Not yet verified",
      "route": "Kyoto → Nagoya → ferry to Hokkaido (Sapporo) → ferry to Sendai → Utsunomiya → Tokyo & Disney → Yokohama → Shonan → Atami → night bus to Kyoto",
      "best": "Not yet verified",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "日本",
      "country": "日本",
      "blurb": "2023年3月に実際に回ったルートです。名古屋からフェリーで北海道へ渡り、札幌で乗馬。帰りもフェリーで仙台へ、そこから東京・横浜・熱海と南下して、最後は夜行バスで京都に戻りました。",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "既存の2023年の旅程であり現在の時刻表ではありません。フェリー・鉄道・夜行バスを再確認し、船室と乗継に注意。",
      "accom": "未確認",
      "route": "京都 → 名古屋 → フェリーで北海道（札幌） → フェリーで仙台 → 宇都宮 → 東京・ディズニー → 横浜 → 湘南 → 熱海 → 夜行バスで京都",
      "best": "未確認",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "albisola",
    "img": "assets/img/shots/albisola-2.jpg",
    "guideId": "albisola",
    "vibes": [
      "chill",
      "social"
    ],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "editorial": true,
    "en": {
      "name": "Albisola",
      "country": "Italy",
      "blurb": "A Worldpackers stay: I volunteered at a dog hotel near Albisola, on the Ligurian coast, looking after the dogs in exchange for a place to stay and meals.",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Check rail access to Albisola and arrange the final transfer with the existing host. Work exchange terms, dates and legal permission must be confirmed directly; do not assume a free stay.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Not yet verified",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "アルビソーラ",
      "country": "イタリア",
      "blurb": "Worldpackersで、リグーリア海岸のアルビソーラ近くにあるドッグホテルのボランティアをしました。犬たちのお世話をして、かわりに泊まる場所とご飯をもらう暮らしです。",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "アルビソーラへの鉄道とホストへの最終移動を確認。ワークエクスチェンジの条件・日程・法的要件は直接確認し、無料宿泊を前提にしない。",
      "accom": "未確認",
      "route": "",
      "best": "未確認",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "chicago",
    "img": "assets/img/shots/chicago-4.jpg",
    "guideId": "chicago",
    "vibes": [
      "culture",
      "chill"
    ],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "editorial": true,
    "en": {
      "name": "Chicago",
      "country": "USA",
      "blurb": "The architecture river cruise, deep-dish pizza, and a lakefront path that makes walking the city easy!",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Use the CTA rail and bus network to plan transport between the existing recommendations; check the river cruise schedule separately.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Not yet verified",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "シカゴ",
      "country": "アメリカ",
      "blurb": "建築を見るリバークルーズ、ディープディッシュピザ、湖沿いを歩ける遊歩道が楽しめます！",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "既存のおすすめを巡る交通はCTAの鉄道・バスで計画し、リバークルーズの運航時間は別途確認。",
      "accom": "未確認",
      "route": "",
      "best": "未確認",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "siargao",
    "img": "assets/img/shots/siargao-p1.jpg",
    "guideId": "siargao",
    "vibes": [
      "adventure",
      "chill"
    ],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "editorial": true,
    "en": {
      "name": "Siargao",
      "country": "Philippines",
      "blurb": "A surf island in the Philippines. Waves at Cloud 9, rock pools and lagoons for swimming.",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Compare domestic flights to Siargao and arrange a reliable airport transfer. Check surf and swimming conditions and avoid riding without the required licence and insurance.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Not yet verified",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "シアルガオ島",
      "country": "フィリピン",
      "blurb": "フィリピンのサーフィンの島。クラウド9の波、泳げる岩のプールやラグーン。",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "シアルガオへの国内線を比較し、信頼できる空港移動を手配。波・遊泳状況を確認し、必要な免許・保険なしでバイクを運転しない。",
      "accom": "未確認",
      "route": "",
      "best": "未確認",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "hanoi",
    "img": "assets/img/shots/hanoi-a07.jpg",
    "guideId": "vietnam-north",
    "vibes": [
      "culture",
      "social"
    ],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "editorial": true,
    "en": {
      "name": "Hanoi",
      "country": "Vietnam",
      "blurb": "Street food and egg coffee. The starting point for the Ha Giang Loop, Sapa and Ninh Binh!",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Use Hanoi as the existing route hub. Check each bus or train leg independently; confirm the Ha Giang operator, protective gear, licence requirements and insurance.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Not yet verified",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "ハノイ",
      "country": "ベトナム",
      "blurb": "屋台の食べ物、エッグコーヒー。ハザンループ、サパ、ニンビンへの出発点です！",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "既存ルートの拠点はハノイ。バス・鉄道を区間ごとに確認し、ハザンでは運行会社・防具・免許要件・保険を確認。",
      "accom": "未確認",
      "route": "",
      "best": "未確認",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "east-java",
    "img": "assets/img/shots/east-java-6.jpg",
    "guideId": "east-java",
    "vibes": [
      "adventure"
    ],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "editorial": true,
    "en": {
      "name": "East Java",
      "country": "Indonesia",
      "blurb": "Sunrise over Mount Bromo and the blue flames of Ijen crater — the most incredible views you can see!",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Check access to the existing Bromo and Ijen trips from Malang and confirm park openings, weather, tour operator and volcanic alerts before departure. Do not assume blue fire is visible.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Not yet verified",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "東ジャワ",
      "country": "インドネシア",
      "blurb": "ブロモ山の日の出と、イジェン火山の青い炎、最高の絶景を見ることができます！",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "既存のマランからブロモ山・イジェンへの移動を確認。出発前に公園の開放状況・天候・ツアー会社・火山情報を確認し、青い炎が見られるとは限らない。",
      "accom": "未確認",
      "route": "",
      "best": "未確認",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "lombok",
    "img": "assets/img/shots/lombok-a08.jpg",
    "guideId": "bali-islands",
    "vibes": [
      "adventure",
      "chill",
      "social"
    ],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "editorial": true,
    "en": {
      "name": "Lombok",
      "country": "Indonesia",
      "blurb": "Long empty beaches in the south, surf at Kuta Lombok and Mount Rinjani. The Gili islands, a short boat ride away, are the best place to party!",
      "daily": "Not yet verified — compare actual costs for your dates.",
      "transport": "Check the boat departure port and each island connection before booking rooms. Consider a licensed driver rather than assuming a scooter is required.",
      "accom": "Not yet verified",
      "route": "",
      "best": "Not yet verified",
      "verdict": "Explore the existing free guide for recommendations and transport information. Check dates, costs and current safety advice before booking."
    },
    "ja": {
      "name": "ロンボク島",
      "country": "インドネシア",
      "blurb": "南部の人の少ない長いビーチ、クタ・ロンボクのサーフィン、リンジャニ山。船ですぐのギリ諸島はパーティに最高の場所です！",
      "daily": "未確認：希望日程の実際の料金を比較してください。",
      "transport": "宿を予約する前に船の出発港と島間の乗継を確認。バイク必須とは考えず、正規のドライバーも検討。",
      "accom": "未確認",
      "route": "",
      "best": "未確認",
      "verdict": "既存の無料ガイドで見どころや交通情報を確認し、日程・予算・安全情報は予約前に確かめてください。"
    }
  },
  {
    "id": "geo-japan-aomori",
    "img": null,
    "guideId": null,
    "mapHref": null,
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Aomori",
      "country": "Japan"
    },
    "ja": {
      "name": "青森",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-iwate",
    "img": null,
    "guideId": null,
    "mapHref": null,
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Iwate",
      "country": "Japan"
    },
    "ja": {
      "name": "岩手",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-miyagi",
    "img": null,
    "guideId": null,
    "mapHref": null,
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Miyagi",
      "country": "Japan"
    },
    "ja": {
      "name": "宮城",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-saitama",
    "img": null,
    "guideId": null,
    "mapHref": null,
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Saitama",
      "country": "Japan"
    },
    "ja": {
      "name": "埼玉",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-chiba",
    "img": null,
    "guideId": null,
    "mapHref": null,
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Chiba",
      "country": "Japan"
    },
    "ja": {
      "name": "千葉",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-kanagawa",
    "img": null,
    "guideId": null,
    "mapHref": null,
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Kanagawa",
      "country": "Japan"
    },
    "ja": {
      "name": "神奈川",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-niigata",
    "img": null,
    "guideId": null,
    "mapHref": null,
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Niigata",
      "country": "Japan"
    },
    "ja": {
      "name": "新潟",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-fukui",
    "img": null,
    "guideId": null,
    "mapHref": null,
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Fukui",
      "country": "Japan"
    },
    "ja": {
      "name": "福井",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-nagano",
    "img": null,
    "guideId": "nagano",
    "mapHref": "map.html?country=Japan&city=Nagano",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Nagano",
      "country": "Japan"
    },
    "ja": {
      "name": "長野",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-gifu",
    "img": null,
    "guideId": null,
    "mapHref": null,
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Gifu",
      "country": "Japan"
    },
    "ja": {
      "name": "岐阜",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-aichi",
    "img": null,
    "guideId": null,
    "mapHref": null,
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Aichi",
      "country": "Japan"
    },
    "ja": {
      "name": "愛知",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-mie",
    "img": null,
    "guideId": null,
    "mapHref": null,
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Mie",
      "country": "Japan"
    },
    "ja": {
      "name": "三重",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-shiga",
    "img": null,
    "guideId": null,
    "mapHref": null,
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Shiga",
      "country": "Japan"
    },
    "ja": {
      "name": "滋賀",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-hyogo",
    "img": null,
    "guideId": null,
    "mapHref": null,
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Hyogo",
      "country": "Japan"
    },
    "ja": {
      "name": "兵庫",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-wakayama",
    "img": null,
    "guideId": null,
    "mapHref": null,
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Wakayama",
      "country": "Japan"
    },
    "ja": {
      "name": "和歌山",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-tottori",
    "img": null,
    "guideId": null,
    "mapHref": null,
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Tottori",
      "country": "Japan"
    },
    "ja": {
      "name": "鳥取",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-shimane",
    "img": null,
    "guideId": null,
    "mapHref": null,
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Shimane",
      "country": "Japan"
    },
    "ja": {
      "name": "島根",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-okayama",
    "img": null,
    "guideId": null,
    "mapHref": null,
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Okayama",
      "country": "Japan"
    },
    "ja": {
      "name": "岡山",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-fukuoka",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Japan&city=Fukuoka",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Fukuoka",
      "country": "Japan"
    },
    "ja": {
      "name": "福岡",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-kagoshima",
    "img": null,
    "guideId": null,
    "mapHref": null,
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Kagoshima",
      "country": "Japan"
    },
    "ja": {
      "name": "鹿児島",
      "country": "日本"
    }
  },
  {
    "id": "geo-thailand-bangkok",
    "img": null,
    "guideId": "thai-islands",
    "mapHref": "map.html?country=Thailand&city=Bangkok",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Bangkok",
      "country": "Thailand"
    },
    "ja": {
      "name": "バンコク",
      "country": "タイ"
    }
  },
  {
    "id": "geo-thailand-chiang-rai",
    "img": null,
    "guideId": "north-thailand",
    "mapHref": "map.html?country=Thailand&city=Chiang%20Rai",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Chiang Rai",
      "country": "Thailand"
    },
    "ja": {
      "name": "チェンライ",
      "country": "タイ"
    }
  },
  {
    "id": "geo-thailand-khao-sok",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Thailand&city=Khao%20Sok",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Khao Sok",
      "country": "Thailand"
    },
    "ja": {
      "name": "カオソック",
      "country": "タイ"
    }
  },
  {
    "id": "geo-vietnam-sapa",
    "img": null,
    "guideId": "vietnam-north",
    "mapHref": "map.html?country=Vietnam&city=Sapa",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Sapa",
      "country": "Vietnam"
    },
    "ja": {
      "name": "サパ",
      "country": "ベトナム"
    }
  },
  {
    "id": "geo-vietnam-ninh-binh",
    "img": null,
    "guideId": "vietnam-north",
    "mapHref": null,
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Ninh Binh",
      "country": "Vietnam"
    },
    "ja": {
      "name": "ニンビン",
      "country": "ベトナム"
    }
  },
  {
    "id": "geo-laos-vang-vieng",
    "img": null,
    "guideId": "laos-slow",
    "mapHref": "map.html?country=Laos&city=Vang%20Vieng",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Vang Vieng",
      "country": "Laos"
    },
    "ja": {
      "name": "バンビエン",
      "country": "ラオス"
    }
  },
  {
    "id": "geo-laos-vientiane",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Laos&city=Vientiane",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Vientiane",
      "country": "Laos"
    },
    "ja": {
      "name": "ビエンチャン",
      "country": "ラオス"
    }
  },
  {
    "id": "geo-indonesia-bali",
    "img": null,
    "guideId": "bali-islands",
    "mapHref": "map.html?country=Indonesia&city=Bali",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Bali",
      "country": "Indonesia"
    },
    "ja": {
      "name": "バリ島",
      "country": "インドネシア"
    }
  },
  {
    "id": "geo-indonesia-nusa-penida",
    "img": null,
    "guideId": "bali-islands",
    "mapHref": null,
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Nusa Penida",
      "country": "Indonesia"
    },
    "ja": {
      "name": "ヌサペニダ",
      "country": "インドネシア"
    }
  },
  {
    "id": "geo-indonesia-malang",
    "img": null,
    "guideId": "east-java",
    "mapHref": "map.html?country=Indonesia&city=Malang",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Malang",
      "country": "Indonesia"
    },
    "ja": {
      "name": "マラン",
      "country": "インドネシア"
    }
  },
  {
    "id": "geo-philippines-manila",
    "img": null,
    "guideId": null,
    "mapHref": null,
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Manila",
      "country": "Philippines"
    },
    "ja": {
      "name": "マニラ",
      "country": "フィリピン"
    }
  },
  {
    "id": "geo-philippines-cebu",
    "img": null,
    "guideId": null,
    "mapHref": null,
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Cebu",
      "country": "Philippines"
    },
    "ja": {
      "name": "セブ",
      "country": "フィリピン"
    }
  },
  {
    "id": "geo-turkiye-izmit",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=T%C3%BCrkiye&city=Izmit",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Izmit",
      "country": "Türkiye"
    },
    "ja": {
      "name": "イズミット",
      "country": "トルコ"
    }
  },
  {
    "id": "geo-france-paris",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=France&city=Paris",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Paris",
      "country": "France"
    },
    "ja": {
      "name": "パリ",
      "country": "フランス"
    }
  },
  {
    "id": "geo-france-nice",
    "img": null,
    "guideId": "riviera",
    "mapHref": "map.html?country=France&city=Nice",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Nice",
      "country": "France"
    },
    "ja": {
      "name": "ニース",
      "country": "フランス"
    }
  },
  {
    "id": "geo-france-cannes",
    "img": null,
    "guideId": "riviera",
    "mapHref": "map.html?country=France&city=Cannes",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Cannes",
      "country": "France"
    },
    "ja": {
      "name": "カンヌ",
      "country": "フランス"
    }
  },
  {
    "id": "geo-france-strasbourg",
    "img": null,
    "guideId": "alsace",
    "mapHref": "map.html?country=France&city=Strasbourg",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Strasbourg",
      "country": "France"
    },
    "ja": {
      "name": "ストラスブール",
      "country": "フランス"
    }
  },
  {
    "id": "geo-france-colmar",
    "img": null,
    "guideId": "alsace",
    "mapHref": "map.html?country=France&city=Colmar",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Colmar",
      "country": "France"
    },
    "ja": {
      "name": "コルマール",
      "country": "フランス"
    }
  },
  {
    "id": "geo-italy-venice",
    "img": null,
    "guideId": "dolomites",
    "mapHref": "map.html?country=Italy&city=Venice",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Venice",
      "country": "Italy"
    },
    "ja": {
      "name": "ヴェネツィア",
      "country": "イタリア"
    }
  },
  {
    "id": "geo-italy-cortina",
    "img": null,
    "guideId": "dolomites",
    "mapHref": null,
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Cortina",
      "country": "Italy"
    },
    "ja": {
      "name": "コルティナ・ダンペッツォ",
      "country": "イタリア"
    }
  },
  {
    "id": "geo-italy-savona",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Italy&city=Savona",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Savona",
      "country": "Italy"
    },
    "ja": {
      "name": "サヴォーナ",
      "country": "イタリア"
    }
  },
  {
    "id": "geo-italy-genoa",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Italy&city=Genoa",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Genoa",
      "country": "Italy"
    },
    "ja": {
      "name": "ジェノヴァ",
      "country": "イタリア"
    }
  },
  {
    "id": "geo-italy-milan",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Italy&city=Milan",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Milan",
      "country": "Italy"
    },
    "ja": {
      "name": "ミラノ",
      "country": "イタリア"
    }
  },
  {
    "id": "geo-italy-turin",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Italy&city=Turin",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Turin",
      "country": "Italy"
    },
    "ja": {
      "name": "トリノ",
      "country": "イタリア"
    }
  },
  {
    "id": "geo-croatia-zagreb",
    "img": null,
    "guideId": "balkans",
    "mapHref": "map.html?country=Croatia&city=Zagreb",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Zagreb",
      "country": "Croatia"
    },
    "ja": {
      "name": "ザグレブ",
      "country": "クロアチア"
    }
  },
  {
    "id": "geo-serbia-belgrade",
    "img": null,
    "guideId": "balkans",
    "mapHref": "map.html?country=Serbia&city=Belgrade",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Belgrade",
      "country": "Serbia"
    },
    "ja": {
      "name": "ベオグラード",
      "country": "セルビア"
    }
  },
  {
    "id": "geo-bulgaria-sofia",
    "img": null,
    "guideId": "balkans",
    "mapHref": "map.html?country=Bulgaria&city=Sofia",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Sofia",
      "country": "Bulgaria"
    },
    "ja": {
      "name": "ソフィア",
      "country": "ブルガリア"
    }
  },
  {
    "id": "geo-monaco-monaco",
    "img": null,
    "guideId": "riviera",
    "mapHref": "map.html?country=France&city=Monaco",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Monaco",
      "country": "Monaco"
    },
    "ja": {
      "name": "モナコ",
      "country": "モナコ"
    }
  },
  {
    "id": "geo-usa-charlotte",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=USA&city=Charlotte",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Charlotte",
      "country": "USA"
    },
    "ja": {
      "name": "シャーロット",
      "country": "アメリカ"
    }
  },
  {
    "id": "geo-usa-minneapolis",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=USA&city=Minneapolis",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Minneapolis",
      "country": "USA"
    },
    "ja": {
      "name": "ミネアポリス",
      "country": "アメリカ"
    }
  },
  {
    "id": "geo-canada-vancouver",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Canada&city=Vancouver",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Vancouver",
      "country": "Canada"
    },
    "ja": {
      "name": "バンクーバー",
      "country": "カナダ"
    }
  },
  {
    "id": "geo-switzerland-montreux",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Switzerland&city=Montreux",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Montreux",
      "country": "Switzerland"
    },
    "ja": {
      "name": "モントルー",
      "country": "スイス"
    }
  },
  {
    "id": "geo-switzerland-geneva",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=France&city=Geneva",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Geneva",
      "country": "Switzerland"
    },
    "ja": {
      "name": "ジュネーブ",
      "country": "スイス"
    }
  },
  {
    "id": "geo-japan-nagoya",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Japan&city=Nagoya",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Nagoya",
      "country": "Japan"
    },
    "ja": {
      "name": "名古屋",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-hakuba",
    "img": null,
    "guideId": "nagano",
    "mapHref": "map.html?country=Japan&city=Hakuba",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Hakuba",
      "country": "Japan"
    },
    "ja": {
      "name": "白馬",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-atami",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Japan&city=Atami",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Atami",
      "country": "Japan"
    },
    "ja": {
      "name": "熱海",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-amanohashidate",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Japan&city=Amanohashidate",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Amanohashidate",
      "country": "Japan"
    },
    "ja": {
      "name": "天橋立",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-komagane",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Japan&city=Komagane",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Komagane",
      "country": "Japan"
    },
    "ja": {
      "name": "駒ヶ根",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-maizuru",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Japan&city=Maizuru",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Maizuru",
      "country": "Japan"
    },
    "ja": {
      "name": "舞鶴",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-ise",
    "img": null,
    "guideId": "ise-shima",
    "mapHref": "map.html?country=Japan&city=Ise",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Ise",
      "country": "Japan"
    },
    "ja": {
      "name": "伊勢",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-sapporo",
    "img": null,
    "guideId": "hokkaido",
    "mapHref": "map.html?country=Japan&city=Sapporo",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Sapporo",
      "country": "Japan"
    },
    "ja": {
      "name": "札幌",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-kamakura",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Japan&city=Kamakura",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Kamakura",
      "country": "Japan"
    },
    "ja": {
      "name": "鎌倉",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-yokohama",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Japan&city=Yokohama",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Yokohama",
      "country": "Japan"
    },
    "ja": {
      "name": "横浜",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-nikko",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Japan&city=Nikko",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Nikko",
      "country": "Japan"
    },
    "ja": {
      "name": "日光",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-sendai",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Japan&city=Sendai",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Sendai",
      "country": "Japan"
    },
    "ja": {
      "name": "仙台",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-takayama",
    "img": null,
    "guideId": "takayama",
    "mapHref": "map.html?country=Japan&city=Takayama",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Takayama",
      "country": "Japan"
    },
    "ja": {
      "name": "高山",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-matsuyama",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Japan&city=Matsuyama",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Matsuyama",
      "country": "Japan"
    },
    "ja": {
      "name": "松山",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-hirakata",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Japan&city=Hirakata",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Hirakata",
      "country": "Japan"
    },
    "ja": {
      "name": "枚方",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-tomakomai",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Japan&city=Tomakomai",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Tomakomai",
      "country": "Japan"
    },
    "ja": {
      "name": "苫小牧",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-sennan",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Japan&city=Sennan",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Sennan",
      "country": "Japan"
    },
    "ja": {
      "name": "泉南",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-shima",
    "img": null,
    "guideId": "ise-shima",
    "mapHref": "map.html?country=Japan&city=Shima",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Shima",
      "country": "Japan"
    },
    "ja": {
      "name": "志摩",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-lake-biwa",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Japan&city=Lake%20Biwa",
    "status": "travelled",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Lake Biwa",
      "country": "Japan"
    },
    "ja": {
      "name": "琵琶湖",
      "country": "日本"
    }
  },
  {
    "id": "geo-vietnam-da-nang",
    "img": null,
    "guideId": "vietnam-central",
    "mapHref": "map.html?country=Vietnam&city=Da%20Nang",
    "status": "listed",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Da Nang",
      "country": "Vietnam"
    },
    "ja": {
      "name": "ダナン",
      "country": "ベトナム"
    }
  },
  {
    "id": "geo-japan-hiroshima",
    "img": null,
    "guideId": "hiroshima",
    "mapHref": "map.html?country=Japan&city=Hiroshima",
    "status": "listed",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Hiroshima",
      "country": "Japan"
    },
    "ja": {
      "name": "広島",
      "country": "日本"
    }
  },
  {
    "id": "geo-france-riquewihr",
    "img": null,
    "guideId": "alsace",
    "mapHref": null,
    "status": "listed",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Riquewihr",
      "country": "France"
    },
    "ja": {
      "name": "リクヴィル",
      "country": "フランス"
    }
  },
  {
    "id": "geo-turkiye-goreme",
    "img": null,
    "guideId": "turkiye",
    "mapHref": null,
    "status": "listed",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Göreme",
      "country": "Türkiye"
    },
    "ja": {
      "name": "ギョレメ",
      "country": "トルコ"
    }
  },
  {
    "id": "geo-ireland-galway",
    "img": null,
    "guideId": "ireland",
    "mapHref": null,
    "status": "listed",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Galway",
      "country": "Ireland"
    },
    "ja": {
      "name": "ゴールウェイ",
      "country": "アイルランド"
    }
  },
  {
    "id": "geo-thailand-pai",
    "img": null,
    "guideId": "north-thailand",
    "mapHref": null,
    "status": "listed",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Pai",
      "country": "Thailand"
    },
    "ja": {
      "name": "パーイ",
      "country": "タイ"
    }
  },
  {
    "id": "geo-vietnam-hue",
    "img": null,
    "guideId": "vietnam-central",
    "mapHref": null,
    "status": "listed",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Hue",
      "country": "Vietnam"
    },
    "ja": {
      "name": "フエ",
      "country": "ベトナム"
    }
  },
  {
    "id": "geo-thailand-chumphon",
    "img": null,
    "guideId": "thai-islands",
    "mapHref": null,
    "status": "listed",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Chumphon",
      "country": "Thailand"
    },
    "ja": {
      "name": "チュムポーン",
      "country": "タイ"
    }
  },
  {
    "id": "geo-indonesia-ubud",
    "img": null,
    "guideId": "bali-islands",
    "mapHref": null,
    "status": "listed",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Ubud",
      "country": "Indonesia"
    },
    "ja": {
      "name": "ウブド",
      "country": "インドネシア"
    }
  },
  {
    "id": "geo-cambodia-battambang",
    "img": null,
    "guideId": "cambodia",
    "mapHref": null,
    "status": "listed",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Battambang",
      "country": "Cambodia"
    },
    "ja": {
      "name": "バッタンバン",
      "country": "カンボジア"
    }
  },
  {
    "id": "geo-cambodia-phnom-penh",
    "img": null,
    "guideId": "cambodia",
    "mapHref": null,
    "status": "listed",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Phnom Penh",
      "country": "Cambodia"
    },
    "ja": {
      "name": "プノンペン",
      "country": "カンボジア"
    }
  },
  {
    "id": "geo-japan-utsunomiya",
    "img": null,
    "guideId": "jp-backpack",
    "mapHref": null,
    "status": "listed",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Utsunomiya",
      "country": "Japan"
    },
    "ja": {
      "name": "宇都宮",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-shonan",
    "img": null,
    "guideId": "jp-backpack",
    "mapHref": null,
    "status": "listed",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Shonan",
      "country": "Japan"
    },
    "ja": {
      "name": "湘南",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-miyajima",
    "img": null,
    "guideId": "hiroshima",
    "mapHref": null,
    "status": "listed",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Miyajima",
      "country": "Japan"
    },
    "ja": {
      "name": "宮島",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-shirakawa-go",
    "img": null,
    "guideId": "takayama",
    "mapHref": null,
    "status": "listed",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Shirakawa-go",
      "country": "Japan"
    },
    "ja": {
      "name": "白川郷",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-lake-nojiri",
    "img": null,
    "guideId": "nagano",
    "mapHref": null,
    "status": "listed",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Lake Nojiri",
      "country": "Japan"
    },
    "ja": {
      "name": "野尻湖",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-fuji",
    "img": null,
    "guideId": "hakone",
    "mapHref": null,
    "status": "listed",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Fuji",
      "country": "Japan"
    },
    "ja": {
      "name": "富士",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-hakone",
    "img": null,
    "guideId": "hakone",
    "mapHref": null,
    "status": "listed",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Hakone",
      "country": "Japan"
    },
    "ja": {
      "name": "箱根",
      "country": "日本"
    }
  },
  {
    "id": "geo-france-alsace",
    "img": null,
    "guideId": "alsace",
    "mapHref": null,
    "status": "listed",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Alsace",
      "country": "France"
    },
    "ja": {
      "name": "アルザス",
      "country": "フランス"
    }
  },
  {
    "id": "geo-italy-dolomites",
    "img": null,
    "guideId": "dolomites",
    "mapHref": null,
    "status": "listed",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Dolomites",
      "country": "Italy"
    },
    "ja": {
      "name": "ドロミテ",
      "country": "イタリア"
    }
  }
];
const FINDER_WISHLIST = [
  {
    "id": "geo-usa-duluth",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=USA&city=Duluth",
    "status": "wishlist",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Duluth",
      "country": "USA"
    },
    "ja": {
      "name": "ダルース",
      "country": "アメリカ"
    }
  },
  {
    "id": "geo-usa-asheville",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=USA&city=Asheville",
    "status": "wishlist",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Asheville",
      "country": "USA"
    },
    "ja": {
      "name": "アシュビル",
      "country": "アメリカ"
    }
  },
  {
    "id": "geo-indonesia-gili-islands",
    "img": null,
    "guideId": "bali-islands",
    "mapHref": "map.html?country=Indonesia&city=Gili%20%26%20Lombok",
    "status": "wishlist",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Gili Islands",
      "country": "Indonesia"
    },
    "ja": {
      "name": "ギリ諸島",
      "country": "インドネシア"
    }
  },
  {
    "id": "geo-cambodia-ratanakiri",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Cambodia&city=Ratanakiri",
    "status": "wishlist",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Ratanakiri",
      "country": "Cambodia"
    },
    "ja": {
      "name": "ラタナキリ",
      "country": "カンボジア"
    }
  },
  {
    "id": "geo-laos-pakse",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Laos&city=Pakse",
    "status": "wishlist",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Pakse",
      "country": "Laos"
    },
    "ja": {
      "name": "パクセー",
      "country": "ラオス"
    }
  },
  {
    "id": "geo-australia-brisbane",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Australia&city=Brisbane",
    "status": "wishlist",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Brisbane",
      "country": "Australia"
    },
    "ja": {
      "name": "ブリスベン",
      "country": "オーストラリア"
    }
  },
  {
    "id": "geo-france-vosges",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=France&city=Vosges",
    "status": "wishlist",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Vosges",
      "country": "France"
    },
    "ja": {
      "name": "ヴォージュ",
      "country": "フランス"
    }
  },
  {
    "id": "geo-france-saverne",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=France&city=Saverne",
    "status": "wishlist",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Saverne",
      "country": "France"
    },
    "ja": {
      "name": "サヴェルヌ",
      "country": "フランス"
    }
  },
  {
    "id": "geo-germany-freiburg",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Germany&city=Freiburg",
    "status": "wishlist",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Freiburg",
      "country": "Germany"
    },
    "ja": {
      "name": "フライブルク",
      "country": "ドイツ"
    }
  },
  {
    "id": "geo-switzerland-zurich",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Switzerland&city=Z%C3%BCrich",
    "status": "wishlist",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Zürich",
      "country": "Switzerland"
    },
    "ja": {
      "name": "チューリッヒ",
      "country": "スイス"
    }
  },
  {
    "id": "geo-switzerland-swiss-alps",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Switzerland&city=Swiss%20Alps",
    "status": "wishlist",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Swiss Alps",
      "country": "Switzerland"
    },
    "ja": {
      "name": "スイスアルプス",
      "country": "スイス"
    }
  },
  {
    "id": "geo-italy-florence",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Italy&city=Florence",
    "status": "wishlist",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Florence",
      "country": "Italy"
    },
    "ja": {
      "name": "フィレンツェ",
      "country": "イタリア"
    }
  },
  {
    "id": "geo-italy-cinque-terre",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Italy&city=Cinque%20Terre",
    "status": "wishlist",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Cinque Terre",
      "country": "Italy"
    },
    "ja": {
      "name": "チンクエ・テッレ",
      "country": "イタリア"
    }
  },
  {
    "id": "geo-japan-kurokawa",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Japan&city=Kurokawa",
    "status": "wishlist",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Kurokawa",
      "country": "Japan"
    },
    "ja": {
      "name": "黒川",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-miyazaki",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Japan&city=Miyazaki",
    "status": "wishlist",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Miyazaki",
      "country": "Japan"
    },
    "ja": {
      "name": "宮崎",
      "country": "日本"
    }
  },
  {
    "id": "geo-japan-makino",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=Japan&city=Makino",
    "status": "wishlist",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Makino",
      "country": "Japan"
    },
    "ja": {
      "name": "マキノ",
      "country": "日本"
    }
  },
  {
    "id": "geo-usa-orlando",
    "img": null,
    "guideId": null,
    "mapHref": "map.html?country=USA&city=Orlando",
    "status": "wishlist",
    "editorial": true,
    "geoOnly": true,
    "vibes": [],
    "beginner": null,
    "budget": null,
    "days": null,
    "seasons": [],
    "en": {
      "name": "Orlando",
      "country": "USA"
    },
    "ja": {
      "name": "オーランド",
      "country": "アメリカ"
    }
  }
];
const FINDER_COUNTRIES = {"Japan":"日本","Thailand":"タイ","Vietnam":"ベトナム","Laos":"ラオス","Cambodia":"カンボジア","Indonesia":"インドネシア","Philippines":"フィリピン","Türkiye":"トルコ","France":"フランス","Italy":"イタリア","Ireland":"アイルランド","Croatia":"クロアチア","Serbia":"セルビア","Bulgaria":"ブルガリア","Monaco":"モナコ","USA":"アメリカ","Canada":"カナダ","Switzerland":"スイス","Australia":"オーストラリア","Germany":"ドイツ"};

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
  renderFinderGeography();
  renderPassport();
  renderHomeReviews();
  const sel = document.querySelector('#world-svg .is-active');
  const selectedCountry = sel ? sel.getAttribute('data-country') : 'Japan';
  renderWorldMap();
  selectMapCountry(selectedCountry);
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

const quiz = { step: 0, answers: {}, finished: false, results: [], advanceTimer: null };

function cancelQuizAdvance() {
  if (quiz.advanceTimer !== null) window.clearTimeout(quiz.advanceTimer);
  quiz.advanceTimer = null;
}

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
    cancelQuizAdvance();
    if (quiz.finished) return;
    if (quiz.step > 0) { quiz.step--; renderQuestion(); }
  });

  els.next.addEventListener('click', function () {
    cancelQuizAdvance();
    if (quiz.finished) return;
    const key = QUESTIONS[quiz.step].key;
    if (!quiz.answers[key]) return;
    if (quiz.step < QUESTIONS.length - 1) { quiz.step++; renderQuestion(); }
    else { finish(); }
  });

  els.options.addEventListener('click', function (e) {
    const btn = e.target.closest('.option');
    if (!btn || quiz.finished) return;
    cancelQuizAdvance();
    if (quiz.step === 0 && !quiz.answers[QUESTIONS[0].key] && window.umami) window.umami.track('finder-start');
    if (!quiz.answers[QUESTIONS[quiz.step].key] && window.umami) window.umami.track('finder-step', { step: quiz.step + 1 });
    quiz.answers[QUESTIONS[quiz.step].key] = btn.dataset.value;
    els.options.querySelectorAll('.option').forEach(function (o) {
      o.setAttribute('aria-pressed', String(o === btn));
    });
    els.next.disabled = false;
    // Auto-advance after a beat so the selection is visible
    const selectedStep = quiz.step;
    quiz.advanceTimer = window.setTimeout(function () {
      quiz.advanceTimer = null;
      if (quiz.finished || quiz.step !== selectedStep || quiz.answers[QUESTIONS[selectedStep].key] !== btn.dataset.value) return;
      if (quiz.step < QUESTIONS.length - 1) { quiz.step++; renderQuestion(); }
      else { finish(); }
    }, 340);
  });

  const restart = document.querySelector('#finder-restart');
  if (restart) {
    restart.addEventListener('click', function () {
      cancelQuizAdvance();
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
  if (dest.geoOnly) return -100; // listed geographically, not scored without matching evidence
  let s = dest.vibes.includes(a.vibe) ? 4 : 0;
  // Unknown fields contribute neutral evidence, never a confirmed match.
  if (dest.beginner == null) s += 2;
  else if (a.level === 'first') s += dest.beginner * 2;
  else if (a.level === 'some') s += 2;
  else s += (4 - dest.beginner) * 1.5;

  if (dest.budget == null) s += 1;
  else {
    const gap = BUDGET_ORDER.indexOf(dest.budget) - BUDGET_ORDER.indexOf(a.budget);
    s += gap <= 0 ? 3 : gap === 1 ? -1 : -4;
  }
  const want = LENGTH_RANGE[a.length];
  if (!dest.days) s += 1;
  else if (want && dest.days[0] <= want[1] && dest.days[1] >= want[0]) s += 3;
  else if (dest.days[1] < 3) s -= 1; // short add-ons, not full trips
  if (!dest.seasons.length) s += 1;
  else if (dest.seasons.includes(a.season)) s += 3;
  // Prefer a relevant candidate with supported facts when scores tie.
  return s + (dest.budget != null ? .02 : 0) + (dest.days ? .01 : 0);
}

function finish() {
  cancelQuizAdvance();
  if (quiz.finished) return;
  /* drafts (check: true) still have "[Add …]" placeholders — keep them out of results */
  quiz.results = FINDER_DESTINATIONS
    .filter(function (d) { return !d.check && !d.geoOnly; })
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
  'colmar': 'alsace', 'dublin': 'ireland', 'siem-reap': 'cambodia',
  'albisola': 'albisola', 'chicago': 'chicago', 'strasbourg': 'alsace', 'siargao': 'siargao',
  'hanoi': 'vietnam-north', 'east-java': 'east-java', 'lombok': 'bali-islands'
};
function guideHref(d) {
  const id = d.guideId || GUIDE_FOR[d.id];
  return id ? 'guide-' + id + '.html' : (d.mapHref || '');
}


function geographicDirectory(L) {
  const all = FINDER_DESTINATIONS.concat(FINDER_WISHLIST);
  const title = L === 'ja' ? '国・都市・地域から探す' : 'Explore by country and place';
  const countryCards = Object.keys(FINDER_COUNTRIES).map(function(country) {
    const rows = all.filter(d => d.en.country === country || (d.en.country || '').split(' · ').includes(country));
    if (!rows.length) return '';
    function link(d) {
      const url = guideHref(d), name = escapeHtml(d[L].name);
      const label = d.status === 'wishlist' ? (L === 'ja' ? '行きたい場所' : 'Wishlist') : d.geoOnly ? (L === 'ja' ? '診断情報未確認' : 'Match details to check') : (L === 'ja' ? '診断候補' : 'Finder option');
      return '<li>' + (url ? '<a href="' + escapeHtml(url) + '">' + name + '</a>' : '<span>' + name + '</span>') + ' <small>（' + label + '）</small></li>';
    }
    return '<details class="more" style="margin:.5rem 0"><summary>' + escapeHtml(L === 'ja' ? FINDER_COUNTRIES[country] : country) + ' (' + rows.length + ')</summary><ul class="todo__list">' + rows.map(link).join('') + '</ul></details>';
  }).join('');
  return '<div class="finder-geography"><h3 class="display display--s">' + title + '</h3><p class="result__disclaimer">' + (L === 'ja' ? '既存の旅行歴・地図・ガイドの国と地名のみ。行きたい場所は別表示し、診断情報が不足している場所は順位付けしていません。' : 'Countries and geographic places from the existing travel history, map and guides. Wishlist places are labelled; places without matching data are not ranked.') + '</p>' + countryCards + '</div>';
}
function renderFinderGeography() {
  const el = document.querySelector('#finder-geography');
  if (el) el.innerHTML = geographicDirectory(currentLang());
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

  function runner(r) {
    const g = guideHref(r.d);
    const country = r.d[L].country;
    const budget = r.d.geoOnly ? (L === 'ja' ? '診断情報未確認' : 'Match details not verified') : r.d.editorial ? (L === 'ja' ? '予算要確認' : 'Budget to check') : r.d[L].daily;
    const sideTrip = r.d.days && r.d.days[1] < 3 ? (L === 'ja' ? ' · 旅の途中に' : ' · Side trip') : '';
    const inner = '<strong>' + escapeHtml(r.d[L].name) + '</strong>' +
      '<span>' + escapeHtml(country + ' · ' + budget + sideTrip) + '</span>' +
      (g ? '<span class="runner__go">' + (r.d.guideId || GUIDE_FOR[r.d.id] ? t.more : (L === 'ja' ? '地図へ' : 'Map')) + ' →</span>' : '');
    return g ? '<a class="runner runner--link" href="' + escapeHtml(g) + '"' + ((r.d.guideId || GUIDE_FOR[r.d.id]) ? ' data-umami-event="guide-click" data-umami-event-id="' + (r.d.guideId || GUIDE_FOR[r.d.id]) + '" data-umami-event-from="finder-runner"' : '') + '>' + inner + '</a>' : '<div class="runner">' + inner + '</div>';
  }

  els.result.innerHTML =
    '<span class="label">' + t.head + '</span>' +
    '<div class="result__hero"' + (top.img ? '' : ' style="grid-template-columns:minmax(0,1fr)"') + '>' +
      (top.img ? '<div class="result__photo"><img src="' + top.img + '" alt=""></div>' : '') +
      '<div>' +
        '<h3 class="display display--l">' + c.name + '</h3>' +
        '<span class="card__country">' + c.country + '</span>' +
        '<p style="margin-top:.9rem">' + c.blurb + '</p>' +
        '<div class="result__facts">' +
          fact(t.days, top.days ? (top.days[0] === top.days[1] ? String(top.days[0]) : top.days[0] + '–' + top.days[1]) + (L === 'ja' ? '日' : ' days') + (top.days[1] < 3 ? (L === 'ja' ? '（旅の途中に）' : ' (side trip)') : '') : (L === 'ja' ? '未確認' : 'Not yet verified')) +
          fact(t.daily, c.daily + (top.editorial ? '' : (L === 'ja' ? '（既存の概算）' : ' (existing estimate)'))) +
          fact(t.trans, c.transport) +
          fact(t.best,  c.best) +
          fact(t.accom, c.accom) +
        '</div>' +
        '<div class="result__notes">' +
          '<span class="label">' + (top.editorial ? (L === 'ja' ? '旅行計画の参考情報' : 'Planning information') : t.notes) + '</span>' +
          '<p style="font-family:var(--font-display);font-size:1.15rem;line-height:1.45;font-variation-settings:var(--wonk-on)">' +
            (top.editorial ? c.verdict : '“' + c.verdict + '”') + '</p>' +
          '<p class="result__disclaimer">' + (top.editorial ? (L === 'ja' ? '既存掲載地から旅の好みに基づき選定しています。未確認項目は一致を保証しません。' : 'Matched by travel preferences using existing site information. Unverified fields are not confirmed matches.') : t.disclaimer) + '</p>' +
        '</div>' +
        '<div class="result__official">' +
          '<span class="label">' + t.official + '</span>' +
          '<ul>' + OFFICIAL_SAFETY[L].map(function (s) {
            return '<li><a href="' + s[1] + '" target="_blank" rel="noopener">' + s[0] + '</a></li>';
          }).join('') + '</ul>' +
        '</div>' +
        '<div class="result__ctas">' +
          (gTop ? '<a class="btn btn--primary" href="' + gTop + '" data-umami-event="guide-click" data-umami-event-id="' + (top.guideId || GUIDE_FOR[top.id]) + '" data-umami-event-from="finder-top">' + t.guide + '</a>' : '') +
          '<a class="btn btn--ghost" href="#contact">' + t.cta + '</a>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<span class="label">' + t.also + '</span>' +
    '<div class="runners">' + quiz.results.slice(1, 5).map(runner).join('') + '</div>' +
    '<details class="more" style="margin-top:1.25rem"><summary>' +
      (L === 'ja' ? 'ほかの候補もすべて見る（' : 'See all remaining options (') +
      Math.max(0, quiz.results.filter(r => !r.d.geoOnly).length - 5) + (L === 'ja' ? '件）' : ')') +
      '</summary><p class="result__disclaimer">' +
      (L === 'ja' ? '診断順位の順に表示しています。1〜2日の行き先は旅の途中に組み合わせる候補です。予算・時期・滞在日数が未確認の場合があります。' : 'Shown in match order. One- or two-day destinations are side-trip ideas. Some budgets, seasons and durations are not yet verified.') +
      '</p><div class="runners">' + quiz.results.slice(5).filter(r => !r.d.geoOnly).map(runner).join('') + '</div></details>' +
    '<div style="margin-top:2rem;padding-top:1.5rem;border-top:1px solid var(--border)">' +
      '<button type="button" class="btn btn--ghost btn--sm" id="finder-restart">' + t.again + '</button>' +
    '</div>';

  els.result.classList.add('is-visible');
  els.progress.style.width = '100%';
  els.count.textContent = QUESTIONS.length + ' / ' + QUESTIONS.length;

  els.result.querySelector('#finder-restart').addEventListener('click', function () {
    cancelQuizAdvance();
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
    const guide = guideHref(d);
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
      (c.daily ? '<span class="tag">' + c.daily + ' ' + labels.budget + '</span>' : '') +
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
         (guide ? '<p><a class="btn btn--ghost btn--sm" href="' + guide + '" data-umami-event="guide-click" data-umami-event-id="' + GUIDE_FOR[d.id] + '" data-umami-event-from="favourite">' + (L === 'ja' ? '無料ガイドを見る' : 'Read free guide') + ' →</a></p>' : '') +
      '</div>' +
    '</article>';
  }).join('');

  if (typeof Gallery !== 'undefined') Gallery.decorate(grid);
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
        return '<a class="btn btn--ghost btn--sm" href="' + (guideHref(d) || '#dest-' + d.id) + '">' +
               escapeHtml(d[L].name) + ' →</a>';
      }).join('') + '</div>'
    : '';

  panel.innerHTML =
    '<span class="label">' + (p.en === 'Japan' ? (L === 'ja' ? '地元・国内旅行' : 'Home & domestic travel') : (L === 'ja' ? '訪問した国' : 'Visited abroad')) + '</span>' +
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
