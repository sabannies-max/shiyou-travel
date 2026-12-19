/* ==========================================================================
   ROUTES & JAPAN PLANNING
   Routes are built only from places Shiyou has actually travelled, so every
   one of them can be answered honestly when a client asks a follow-up.
   Edit freely — the page rebuilds itself from this file.
   ========================================================================== */

/* --- Europe --------------------------------------------------------------- */

const EUROPE_ROUTES = [
  {
    id: 'alsace',
    days: '5–7',
    level: 'easy',
    season: { en: 'Dec for the markets, or Sep', ja: '12月（マーケット）か9月' },
    stops: ['Strasbourg', 'Colmar', 'Riquewihr'],
    en: {
      name: 'Alsace & the Rhine',
      country: 'France',
      desc: 'Storybook villages an hour apart by train, and the single easiest route in Europe to do alone as a woman. Once you get the hang of it, French public transport is really easy.',
      note: 'Base yourself in Strasbourg rather than Colmar — Colmar is an easy day trip by train from there.'
    },
    ja: {
      name: 'アルザスとライン',
      country: 'フランス',
      desc: '絵本のような村々が電車で1時間ずつの距離\u2028ヨーロッパで女性が一人で回るのに最も簡単なルートです\u2028コツさえ掴めばフランスの交通機関はとても簡単です',
      note: 'コルマールよりストラスブールを拠点にするのがおすすめ\u2028コルマールへは電車で日帰りできます'
    }
  },
  {
    id: 'dolomites',
    days: '6–9',
    level: 'moderate',
    season: { en: 'Sep–Oct, or Feb for snow', ja: '9〜10月、雪なら2月' },
    stops: ['Venice', "Cortina d'Ampezzo", 'Venice'],
    en: {
      name: 'Venice & the Dolomites',
      country: 'Italy',
      desc: 'Just two hours apart, and you get completely different scenery! But don\'t rely on the bus times — plan your trip around staying a night in the Dolomites!',
      note: 'Stay in Cannaregio, not San Marco, and walk out at 7am before the day boats arrive.'
    },
    ja: {
      name: 'ヴェネツィアとドロミテ',
      country: 'イタリア',
      desc: '2時間の距離で、まったく別の景色を見ることができます\u2028ただバスの時間には頼らず、ドロミテで一泊する予定でプランを組んでください！',
      note: 'サンマルコではなくカンナレージョに滞在し、日帰り船が来る前の朝7時に外へ'
    }
  },
  {
    id: 'balkans',
    days: '12–16',
    level: 'harder',
    season: { en: 'May–Jun, Sep', ja: '5〜6月、9月' },
    stops: ['Croatia', 'Serbia', 'Bulgaria'],
    en: {
      name: 'Balkans overland',
      country: 'Croatia · Serbia · Bulgaria',
      desc: 'Three countries by bus and train, at a fraction of Western European prices. The least touristed route on this list and the one that changes how people think about Europe.',
      note: 'Buses are better than trains here. Book the long legs a day ahead in person at the station, not online.'
    },
    ja: {
      name: 'バルカン陸路',
      country: 'クロアチア・セルビア・ブルガリア',
      desc: 'バスと鉄道で3か国を、西欧の何分の一かの費用で\u2028このリストで最も観光地化されておらず、ヨーロッパの見方が変わるルートです',
      note: 'ここでは鉄道よりバスが便利\u2028長距離区間はオンラインではなく、前日に駅の窓口で押さえるのが確実です'
    }
  },
  {
    id: 'turkiye',
    days: '7–10',
    level: 'moderate',
    season: { en: 'Apr–May, Sep–Oct', ja: '4〜5月・9〜10月' },
    stops: ['Istanbul', 'Göreme', 'Istanbul'],
    en: {
      name: 'Istanbul & Cappadocia',
      country: 'Türkiye',
      desc: 'Istanbul, where Europe, Asia and Islamic culture all mix together — one of the most beautiful cities in the world — and Cappadocia, as unreal as the photos. The balloons at sunrise are so beautiful!',
      note: 'Read my scam guide before you land. The carpet, the shoeshine and the taxi meter scams all really happen — but the city is very beautiful. Book the balloon for your first morning! If it is cancelled for wind, you still have a spare day.'
    },
    ja: {
      name: 'イスタンブールとカッパドキア',
      country: 'トルコ',
      desc: 'ヨーロッパとアジア、イスラムの文化が混ざり合った世界でトップレベルに綺麗な街イスタンブールと、写真のままの非現実感のカッパドキア\u2028日の出の気球はとても綺麗です！',
      note: '到着前に詐欺ガイドを読んで\u2028絨毯・靴磨き・タクシーメーターは全部本当に起きますが街はとても綺麗です\u2028気球は初日の朝に予約を！風で欠航しても予備日が残ります'
    }
  },
  {
    id: 'ireland',
    days: '5–8',
    level: 'easy',
    season: { en: 'May–Sep (long evenings)', ja: '5〜9月（夜が長い）' },
    stops: ['Dublin', 'Galway', 'Cliffs of Moher'],
    en: {
      name: 'Dublin to the west coast',
      country: 'Ireland',
      desc: 'Fine even if the language barrier scares you! The people are so kind, and enjoying the pubs is a must!',
      note: 'Book the hostel pub crawl!'
    },
    ja: {
      name: 'ダブリンから西海岸へ',
      country: 'アイルランド',
      desc: '言語の壁が怖い方でも大丈夫\u2028みんな優しいお国柄で、パブを堪能するのは外せない！',
      note: 'ホステルのpub crawl を予約!'
    }
  },
  {
    id: 'riviera',
    days: '4–6',
    level: 'easy',
    season: { en: 'May–Jun, Sep', ja: '5〜6月、9月' },
    stops: ['Nice', 'Monaco', 'Cannes'],
    en: {
      name: 'French Riviera by train',
      country: 'France · Monaco',
      desc: 'Three towns on one coastal train line, each fifteen minutes from the next — a really easy stretch to get around!',
      note: 'I recommend basing yourself in Nice and heading out to different places from there! And I recommend enjoying the sunrise while looking out over the sea!'
    },
    ja: {
      name: '鉄道でめぐる南仏',
      country: 'フランス・モナコ',
      desc: '海沿いの1本の路線に3つの町、それぞれ15分間隔で移動がとても簡単な区間です！',
      note: 'ニースを拠点に色々な場所に行くのがおすすめ\u2028海を見ながら朝日を堪能するのをお勧めします！'
    }
  }
];

/* --- Southeast Asia ------------------------------------------------------- */

const ASIA_ROUTES = [
  {
    id: 'north-thailand',
    days: '7–10',
    level: 'easy',
    season: { en: 'Nov–Feb (cool, dry)', ja: '11〜2月（涼しく乾燥）' },
    stops: ['Chiang Mai', 'Pai', 'Chiang Rai'],
    en: {
      name: 'Northern Thailand',
      country: 'Thailand',
      desc: 'A very gentle place for a first solo trip. You can meet elephants, get around within walking distance, find plenty of cafés, and the hostel culture makes friends for you.',
      note: 'Pai is for people who want to party.',
      dos: ['Take the slow boat to Laos']
    },
    ja: {
      name: 'タイ北部',
      country: 'タイ',
      desc: '初めての一人旅に、とても優しい場所、ゾウに会えたり、徒歩範囲での移動が可能、沢山のカフェ、勝手に友達ができるホステル文化です',
      note: 'パイはパーティーをしたい方向けです',
      dos: ['ラオスへスローボートで行く']
    }
  },
  {
    id: 'vietnam-north',
    days: '10–14',
    level: 'harder',
    season: { en: 'Sep–Nov (rice terraces)', ja: '9〜11月（棚田）' },
    stops: ['Hanoi', 'Ha Giang', 'Sapa', 'Hanoi', 'Ninh Binh'],
    en: {
      name: 'Northern Vietnam loop',
      country: 'Vietnam',
      desc: 'The hardest and best route I have done. Three to four days through limestone mountains on the back of a bike, then rice terraces and the quiet of Ninh Binh to recover.',
      note: 'If you are not confident riding, do not drive Ha Giang yourself. The easy riders were very safe — I never felt scared!'
    },
    ja: {
      name: 'ベトナム北部ループ',
      country: 'ベトナム',
      desc: 'バイクの後ろに乗ってベトナムの田舎を3〜4日回ります！グループでパーティーをしたり、美味しい伝統料理を食べたり人生を変える経験です',
      note: '運転に自信がなければハザンを自分で運転しないこと\u2028イージーライダーはとても安全で怖い思いはしなかったです！'
    }
  },
  {
    id: 'vietnam-central',
    days: '5–8',
    level: 'easy',
    season: { en: 'Feb–May (before the rain)', ja: '2〜5月（雨季の前）' },
    stops: ['Da Nang', 'Hoi An', 'Hue'],
    en: {
      name: 'Central Vietnam',
      country: 'Vietnam',
      desc: 'Lantern-lit old town, a beach fifteen minutes away, and the best food-per-yen in Southeast Asia. You can have made-to-order clothes and accessories for less than anywhere in the world.',
      note: 'Great for anyone who is tired, too! Rent a bicycle, get clothes made, and even four days of doing nothing is fun.'
    },
    ja: {
      name: 'ベトナム中部',
      country: 'ベトナム',
      desc: 'ランタンの旧市街、15分でビーチ、東南アジア最高のコスパ飯\u2028世界格安のオーダーメイド洋服と小物が作れちゃいます',
      note: '疲れている人にもオススメ！自転車を借りて、服を仕立てて、4日間何もしなくても楽しめます'
    }
  },
  {
    id: 'laos-slow',
    days: '8–12',
    level: 'moderate',
    season: { en: 'Nov–Feb (dry, cool nights)', ja: '11〜2月（乾季・涼しい夜）' },
    stops: ['Luang Prabang', 'Vang Vieng'],
    en: {
      name: 'Laos, slowly',
      country: 'Laos',
      desc: 'At the end of the slow boat, enjoy a lovely mix of French and Lao streets! And the waterfalls are packed with things to see!',
      note: 'Take the two-day slow boat in if you have the time. It is not just transport but a trip in itself, and you get to meet lots of people.'
    },
    ja: {
      name: 'ラオスをゆっくり',
      country: 'ラオス',
      desc: 'スローボートの終点でフランスとラオスの街並みの可愛いコンビネーションが堪能できます\u2028滝は見どころ沢山！',
      note: '時間があるなら2日間のスローボートで\u2028移動ではなく、それ自体が旅になり、沢山の人に会うことができます'
    }
  },
  {
    id: 'thai-islands',
    days: '7–12',
    level: 'moderate',
    season: { en: 'Mar–Sep (best visibility)', ja: '3〜9月（透明度が最高）' },
    stops: ['Bangkok', 'Chumphon', 'Koh Tao'],
    en: {
      name: 'Bangkok to the islands',
      country: 'Thailand',
      desc: 'The cheapest place in the world to get your diving licence — the island where you suddenly realise you\'ve stayed three weeks!',
      note: 'I really recommend doing the Open Water course — it makes it easy to make friends too!'
    },
    ja: {
      name: 'バンコクから島へ',
      country: 'タイ',
      desc: 'ダイビングのライセンスが世界で一番安い場所\u2028気づいたら3週間いる島です！',
      note: 'オープンウォーターを取るのがとてもお勧め、友達も作りやすいです！'
    }
  },
  {
    id: 'bali-islands',
    days: '10–16',
    level: 'moderate',
    season: { en: 'Apr–Oct (dry season)', ja: '4〜10月（乾季）' },
    stops: ['Ubud', 'Nusa Penida', 'Lombok'],
    en: {
      name: 'Bali & the islands east',
      country: 'Indonesia',
      desc: 'If you go to Bali, please go somewhere other than Kuta too! Kuta is the biggest tourist spot, so everything is expensive and it isn\'t very safe. Go without a fixed plan and take the slow boat to where you\'re heading — it\'s the easiest way to travel without worrying about time!',
      note: 'Penida roads are genuinely rough — hire a driver for the day instead of a scooter.'
    },
    ja: {
      name: 'バリと東の島々',
      country: 'インドネシア',
      desc: 'バリに行ったらクタ以外の場所にも行ってください\u2028クタは一番の観光地なので全てが高く治安もあまり良くありません\u2028予定を立てずに行って、スローボートで目的地に行くのが一番時間を気にせずに行きやすいです！',
      note: 'ペニダの道は本当に悪いので、バイクではなく1日ドライバーを雇うこと'
    }
  },
  {
    id: 'cambodia',
    days: '7–10',
    level: 'moderate',
    season: { en: 'Nov–Feb (dry, cooler)', ja: '11〜2月（乾季・涼しい）' },
    stops: ['Siem Reap', 'Battambang', 'Phnom Penh'],
    en: {
      name: 'Angkor and south',
      country: 'Cambodia',
      desc: 'Sunrise at Angkor Wat is stunning! Even if you miss it, the people of Cambodia are so kind! Pay a local guide privately and you\'ll have a really great experience.',
      note: 'Sunrise at Angkor Wat isn’t guaranteed to be beautiful, but it is absolutely worth going! Maybe even ride around by scooter on your own?',
      dos: ['Café culture', 'Croissant and iced coffee, most mornings', 'Lunch for next to nothing']
    },
    ja: {
      name: 'アンコールから南へ',
      country: 'カンボジア',
      desc: 'アンコールワットの朝日は絶景\u2028見れなくてもカンボジアの人たちはとても優しいです！個人でお金を払ってツアーガイドをローカルの人に頼んだら、とてもいい経験ができます',
      note: 'アンコールワットの日の出は綺麗に見れるとは限らないけど、行く価値絶対にあり！バイクで一人で回ってもいいかも？',
      dos: ['カフェ文化', 'ほぼ毎朝、クロワッサンとアイスコーヒー', 'ほとんどお金のかからないランチ']
    }
  }
];

/* --- Japan ----------------------------------------------------------------
   Shiyou is from Kyoto and guides there professionally, so this is the part
   of the site written from daily knowledge rather than from trips.
   -------------------------------------------------------------------------- */

const JAPAN_PLACES = [
  {
    id: 'kyoto', mapCity: 'Kyoto', days: '3–5', tier: 'first',
    season: { en: 'Apr, or Nov for maples', ja: '4月、紅葉なら11月' },
    en: {
      name: 'Kyoto', region: 'Kansai',
      desc: 'My hometown, and the city I love and guide in — Kyoto! A thousand years of history, great food and nature, all packed in together.',
      dos: ['Fushimi Inari before 7am',
            'Eating your way through Nishiki Market at lunchtime',
            'An evening stroll through Gion and Pontocho',
            'Kurama to Kibune — over the mountain, then enjoy a riverside kawadoko!'],
      skip: 'Kiyomizu-dera in the middle of the day! To avoid the crowds, first thing in the morning is by far the best.'
    },
    ja: {
      name: '京都', region: '関西',
      desc: '私の地元で、ガイドをしている大好きな街、京都！千年の歴史も、おいしいごはんも、自然もぎゅっと詰まっています',
      dos: ['朝7時前の伏見稲荷',
            '昼の錦市場で食べ歩き',
            '夜の祇園と先斗町をお散歩',
            '鞍馬から貴船へ、山越えの先で川床を楽しめます！'],
      skip: '昼の清水寺！混雑を避けるなら、朝イチが断然おすすめ'
    }
  },
  {
    id: 'tokyo', mapCity: 'Tokyo', days: '4–6', tier: 'first',
    season: { en: 'Mar–May, Oct–Nov', ja: '3〜5月・10〜11月' },
    en: {
      name: 'Tokyo', region: 'Kanto',
      desc: 'Tokyo is a huge city made of neighbourhoods that each have their own personality. Don\'t try to see it all — pick three that catch your eye and really enjoy them!',
      dos: ['Vintage shopping and live music in Shimokitazawa',
            'Breakfast at Tsukiji outer market at 8am',
            'A wander through old-style Tokyo in Yanaka',
            'A standing bar under the Yurakucho train tracks'],
      skip: 'Lots of people get tired if they stay in Tokyo too long, so I recommend heading out to places like Yokohama soon!'
    },
    ja: {
      name: '東京', region: '関東',
      desc: '東京は、個性の違う街が集まった巨大な街\u2028全部回ろうとせず、気になる3つの街をじっくり楽しもう！',
      dos: ['下北沢で古着とライブ',
            '朝8時の築地場外で朝ごはん',
            '谷中で昔ながらの東京を散策',
            '有楽町のガード下で立ち飲み'],
      skip: '東京は長くいたら疲れる方が多いので、横浜などにすぐに行くことがお勧め！'
    }
  },
  {
    id: 'osaka', mapCity: 'Osaka', days: '2–3', tier: 'first',
    season: { en: 'Any — indoors-heavy city', ja: '通年（屋内が多い街）' },
    en: {
      name: 'Osaka', region: 'Kansai',
      desc: 'About thirty minutes from Kyoto, and the vibe is a whole different world! Lively, down-to-earth, and worth going just to eat until you drop — that\'s Osaka.',
      dos: ['Eating your way through Kuromon Market in the morning',
            'Kushikatsu in Shinsekai',
            'A night out in Namba to really enjoy Osaka!'],
      skip: 'If you\'re staying in Kyoto, you don\'t need to book a night in Osaka. A day trip is plenty of fun!'
    },
    ja: {
      name: '大阪', region: '関西',
      desc: '京都から約30分、雰囲気はまるで別世界！にぎやかで、気取らなくて、食い倒れるためだけに行く価値がある街、大阪',
      dos: ['朝の黒門市場で食べ歩き',
            '新世界で串カツ',
            '難波で夜遊びして大阪を満喫！'],
      skip: '京都に泊まっているなら、大阪にわざわざ宿泊しなくてもOK\u2028日帰りでも十分楽しめます！'
    }
  },
  {
    /* Added 2026-10-15 from her Kobe photos. DRAFT wording built from her saved
       "been" places in mapdata.js (Nankinmachi, Roshoki, Alliance Graphique) — she may reword. */
    id: 'kobe', mapCity: 'Kobe', days: '1', tier: 'first',
    season: { en: 'Year-round', ja: '通年' },
    en: {
      name: 'Kobe', region: 'Kansai',
      desc: 'A harbour city half an hour from Osaka, with its own Chinatown and old-fashioned cafés.',
      dos: ['Nankinmachi, Kobe’s Chinatown',
            'Pork buns from Roshoki',
            'Lunch at the retro café Alliance Graphique'],
      skip: ''
    },
    ja: {
      name: '神戸', region: '関西',
      desc: '大阪から30分の港町\u2028中華街と、昔ながらのカフェがある街です',
      dos: ['神戸の中華街、南京町',
            '老祥記の豚まん',
            'レトロなカフェ、アリアンス・グラフィックでランチ'],
      skip: ''
    }
  },
  {
    id: 'nara', mapCity: 'Nara', days: '1', tier: 'first',
    season: { en: 'Any', ja: '通年' },
    en: {
      name: 'Nara', region: 'Kansai',
      desc: 'About forty minutes from Kyoto. An ancient capital of Japan where deer roam free — a town for enjoying nature and history together!',
      dos: ['Todai-ji early in the morning',
            'Then get away from the crowds and wander the forest paths of Kasuga Taisha'],
      skip: 'If you don\'t want to be surrounded by deer, don\'t buy the deer crackers!'
    },
    ja: {
      name: '奈良', region: '関西',
      desc: '京都から約40分\u2028日本の古都で、鹿たちが自由に歩き回る、自然と歴史が楽しめる街！',
      dos: ['朝早くの東大寺',
            'そのあとは人混みを離れて、春日大社の森の小道を散策'],
      skip: '鹿に囲まれたくないなら、鹿せんべいは買わないこと！'
    }
  },
  {
    /* Added 2026-10-15/17 from her Mie photos (Aug 2023). DRAFT wording from her photos
       and saved Ise places — she may reword. */
    id: 'ise-shima', mapCity: 'Ise', days: '2', tier: 'second',
    season: { en: 'Summer, for the pool and the sea', ja: '夏（プールと海）' },
    en: {
      name: 'Mie — Ise & Shima', region: 'Kansai',
      desc: 'Ise Jingu and the old street in front of it, then the calm bays and islands of Shima. Reachable by Kintetsu train from Kyoto or Osaka.',
      dos: ['Okage Yokocho by Ise Jingu — a Matsusaka beef croquette from a street stall',
            'A boat out on Ago Bay',
            'A night at Miyako Resort Shima Bayside Terrace, with the pool above the bay'],
      skip: ''
    },
    ja: {
      name: '三重 — 伊勢と志摩', region: '関西',
      desc: '伊勢神宮と門前町、そして穏やかな湾と島々の志摩\u2028京都・大阪から近鉄電車で行けます',
      dos: ['伊勢神宮のおかげ横丁で、松阪牛コロッケの食べ歩き',
            '英虞湾をボートで',
            '都リゾート 志摩 ベイサイドテラスに一泊\u2028湾を見下ろすプール'],
      skip: ''
    }
  },
  {
    id: 'hakone', days: '2', tier: 'second',
    season: { en: 'Oct–Nov, or clear winter days', ja: '10〜11月、または冬の晴れた日' },
    en: {
      name: 'Hakone & Fuji', region: 'Chubu',
      desc: 'A little break from Tokyo. Soak in the onsen, gaze at the lake, and if you\'re lucky, even see Mt Fuji — that\'s Hakone!',
      dos: ['If you\'re travelling alone, I recommend a night at a ryokan with a private open-air bath, so you can enjoy onsen time all to yourself'],
      skip: 'Doing it as a day trip. In Hakone you can enjoy the calm, slow pace of Japanese time!'
    },
    ja: {
      name: '箱根と富士', region: '中部',
      desc: '東京からちょっとひと休み\u2028温泉に癒やされて、湖を眺めて、運がよければ富士山にも会える箱根！',
      dos: ['一人旅なら、露天風呂付きの部屋がある旅館に一泊して自分だけの温泉時間を満喫するのがお勧め'],
      skip: '日帰りで済ませること\u2028箱根では落ち着いた日本の時間の流れを楽しむことができます！'
    }
  },
  {
    id: 'kanazawa', days: '2–3', tier: 'second',
    season: { en: 'Apr–Jun, Sep–Nov', ja: '4〜6月・9〜11月' },
    en: {
      name: 'Kanazawa', region: 'Hokuriku',
      desc: 'If you want historic streets like Kyoto\'s but a little calmer, go to Kanazawa! Samurai houses, teahouse districts and beautiful gardens are waiting for you.',
      dos: ['Fresh seafood at Omicho Market',
            'An evening walk through the Higashi Chaya district',
            'Kenrokuen right after it opens!'],
      skip: ''
    },
    ja: {
      name: '金沢', region: '北陸',
      desc: '京都のような歴史ある街並みを、もう少し落ち着いて楽しみたいなら金沢へ！武家屋敷や茶屋街、美しい庭園が待っています',
      dos: ['近江町市場で新鮮な海鮮',
            '夕方のひがし茶屋街を散策',
            '開園直後の兼六園へ!'],
      skip: ''
    }
  },
  {
    id: 'hiroshima', mapCity: 'Hiroshima', days: '2', tier: 'second',
    season: { en: 'Any', ja: '通年' },
    en: {
      name: 'Hiroshima & Miyajima', region: 'Chugoku',
      desc: 'In Hiroshima you face how precious peace is, and on Miyajima you\'re soothed by nature and quiet. A pairing I recommend for anyone who wants a trip that stays with them.',
      dos: ['Take a half day to go through the Peace Memorial Museum slowly',
            'Stay a night on Miyajima and enjoy the quiet island after the last ferry'],
      skip: 'I don\'t really recommend doing it as a day trip from Kyoto.'
    },
    ja: {
      name: '広島と宮島', region: '中国',
      desc: '広島では平和の大切さに向き合い、宮島では自然と静けさに癒やされる\u2028心に残る旅をしたい人におすすめの組み合わせです',
      dos: ['平和記念資料館は半日かけてじっくりと',
            '宮島に一泊して、最終フェリー後の静かな島を楽しもう'],
      skip: '京都からの日帰り旅行はあまりお勧めしません'
    }
  },
  {
    id: 'takayama', mapCity: 'Takayama', days: '2–3', tier: 'second',
    season: { en: 'Apr–Oct; Shirakawa-go in Jan for snow', ja: '4〜10月\u2028白川郷は1月の雪景色' },
    en: {
      name: 'Takayama & Shirakawa-go', region: 'Chubu',
      desc: 'Mountain town with an intact Edo-period street, and an hour away, thatched farmhouses that look impossible in snow.',
      dos: ['Morning markets by the river',
            'Hida beef, standing, from a street stall'],
      skip: 'Going without a car! You\'ll enjoy it much more if you go by car!'
    },
    ja: {
      name: '高山と白川郷', region: '中部',
      desc: '江戸の町並みがそのまま残る山あいの町\u2028そこから1時間、雪の中では現実離れして見える合掌造りの集落があります',
      dos: ['川沿いの朝市',
            '屋台の飛騨牛を立ったまま'],
      skip: '車で行かないこと\u2028車で行ったほうがもっと楽しめます！'
    }
  },
  /* DRAFT — built from her own photos (Hakuba, Jan 2024; Lake Nojiri &
     Iizuna, Mar 2025). The "dos" are places she actually went and
     photographed. `days` and the whole `skip` line are guesses/placeholders —
     replace with her own words before this goes live. */
  {
    id: 'nagano', mapCity: 'Nagano', days: '2–3', tier: 'second',
    season: { en: 'Jan–Mar for snow', ja: '雪なら1〜3月' },
    en: {
      name: 'Nagano — Hakuba & Lake Nojiri', region: 'Chubu',
      desc: 'Where the snow is. Hakuba sits right under the Northern Alps, and further north Lake Nojiri freezes over with Mt Myoko standing behind it.',
      dos: ['Hakuba Coffee Stand, then OTTO donuts, in Hakuba village',
            'A night in a glamping dome at From P — the alps turn pink at sunrise',
            'Lake Nojiri in winter, frozen, with Mt Myoko behind',
            'Lunch at the St. Cousair winery in Iizuna'],
      skip: ''
    },
    ja: {
      name: '長野 — 白馬と野尻湖', region: '中部',
      desc: '雪ならここ\u2028白馬は北アルプスの真下にあり、さらに北の野尻湖は冬になると凍り、背後に妙高山がそびえます',
      dos: ['白馬村の Hakuba Coffee Stand と OTTO donuts',
            'From P のグランピングドームに一泊\u2028朝日でアルプスがピンクに染まります',
            '冬の野尻湖\u2028凍った湖の向こうに妙高山',
            '飯綱町のサンクゼール・ワイナリーでランチ'],
      skip: ''
    }
  },
  {
    id: 'okinawa', mapCity: 'Okinawa', days: '4–7', tier: 'second',
    season: { en: 'Apr–Jun, Oct (avoid typhoons)', ja: '4〜6月・10月（台風を避けて）' },
    en: {
      name: 'Okinawa', region: 'Ryukyu Islands',
      desc: 'Okinawa — a side of Japan that feels different from the mainland. Its own culture and language, delicious local food, and breathtakingly beautiful seas are waiting for you!',
      dos: ['Go beyond Naha and head out to the outer islands',
            'Enjoy Okinawa\'s sea with diving or snorkelling!'],
      skip: 'If you can adjust your dates, avoid August–September, the typhoon season. Your long-awaited trip can end up at the mercy of the weather.'
    },
    ja: {
      name: '沖縄', region: '琉球諸島',
      desc: '本土とはひと味違う日本、沖縄\u2028独自の文化や言葉、おいしい郷土料理、そして息をのむほど美しい海が待っています！',
      dos: ['那覇だけでなく離島へ足を延ばそう',
            'ダイビングやシュノーケリングで沖縄の海を満喫！'],
      skip: '日程を調整できるなら台風シーズンの8〜9月は避けて\u2028せっかくの旅が天候に左右されることも'
    }
  },
  {
    id: 'hokkaido', mapCity: 'Sapporo', days: '5–8', tier: 'second',
    season: { en: 'Feb for snow, Jun–Aug for hiking', ja: '2月は雪、6〜8月は登山' },
    en: {
      name: 'Hokkaido', region: 'Northern Japan',
      desc: 'Hokkaido — all about wide-open land and big nature! Top-quality powder snow in winter, and cool weather and beautiful flower fields in summer.',
      dos: ['Base yourself in Sapporo and get around by rental car',
            'The flower fields of Furano and Biei in summer, and snow in Niseko in winter!'],
      skip: 'Trying to cover the whole island by train alone. Depending on where you want to go, a car makes your trip so much more flexible!'
    },
    ja: {
      name: '北海道', region: '北日本',
      desc: '広大な大地と大自然が魅力の北海道！冬は極上のパウダースノー、夏は涼しい気候と美しい花畑を楽しめます',
      dos: ['札幌を拠点にレンタカーで巡ろう',
            '夏は富良野・美瑛の花畑、冬はニセコで雪を満喫！'],
      skip: '鉄道だけで全域を回ろうとすること\u2028行きたい場所によっては、車があると旅の自由度がぐっと上がります！'
    }
  }
];

/* Ready-made Japan itineraries, keyed to how long someone actually has */
const JAPAN_ITINERARIES = [
  {
    /* Her own March 2023 trip, from her Notion "trip planner" day schedule (2023-03-05 → 03-13). */
    id: 'jp-backpack', days: '9',
    en: {
      name: 'The route I actually did',
      line: 'Kyoto → Nagoya → ferry to Hokkaido (Sapporo) → ferry to Sendai → Utsunomiya → Tokyo & Disney → Yokohama → Shonan → Atami → night bus to Kyoto',
      desc: 'The route I really travelled in March 2023. A ferry from Nagoya up to Hokkaido and horse riding in Sapporo, then a ferry back down to Sendai, south through Tokyo, Yokohama and Atami, and a night bus home to Kyoto.',
      note: 'The Taiheiyo Ferry from Nagoya to Tomakomai is two nights on board — your travel and your bed in one.'
    },
    ja: {
      name: '私が実際に回ったルート',
      line: '京都 → 名古屋 → フェリーで北海道（札幌） → フェリーで仙台 → 宇都宮 → 東京・ディズニー → 横浜 → 湘南 → 熱海 → 夜行バスで京都',
      desc: '2023年3月に実際に回ったルートです\u2028名古屋からフェリーで北海道へ渡り、札幌で乗馬\u2028帰りもフェリーで仙台へ、そこから東京・横浜・熱海と南下して、最後は夜行バスで京都に戻りました',
      note: '名古屋〜苫小牧の太平洋フェリーは船内で2泊\u2028移動と宿が一緒に済みます'
    },
    /* Route map drawn on the card. box = viewBox [x, y, w, h] in plan.js's world
       projection; legs are [lon, lat] points (ferry legs are routed offshore by hand). */
    map: {
      box: [870.5, 108, 32, 31.5],
      stops: [
        { lon: 135.768, lat: 35.012, en: 'Kyoto',      ja: '京都',   dx: -0.9, dy: 1.6, anchor: 'end' },
        { lon: 136.906, lat: 35.181, en: 'Nagoya',     ja: '名古屋', dx: 0.2,  dy: 2.0, anchor: 'middle' },
        { lon: 141.354, lat: 43.062, en: 'Sapporo',    ja: '札幌',   dx: -0.9, dy: 0.5, anchor: 'end' },
        { lon: 140.872, lat: 38.268, en: 'Sendai',     ja: '仙台',   dx: -0.9, dy: 0.5, anchor: 'end' },
        { lon: 139.883, lat: 36.555, en: 'Utsunomiya', ja: '宇都宮', dx: -0.9, dy: 0.2, anchor: 'end' },
        { lon: 139.767, lat: 35.681, en: 'Tokyo',      ja: '東京',   dx: 0.9,  dy: -0.4, anchor: 'start' },
        { lon: 139.638, lat: 35.444 },
        { lon: 139.480, lat: 35.300 },
        { lon: 139.070, lat: 35.096, en: 'Atami',      ja: '熱海',   dx: -0.6, dy: 1.9, anchor: 'end' }
      ],
      legs: [
        { mode: 'train', pts: [[135.768, 35.012], [136.906, 35.181]] },
        { mode: 'ferry', pts: [[136.85, 34.95], [136.95, 34.45], [138.6, 34.25], [139.9, 34.6], [140.95, 35.3],
                               [141.25, 36.6], [141.35, 38.0], [142.1, 39.4], [142.0, 41.1], [141.7, 42.05], [141.62, 42.6]] },
        { mode: 'train', pts: [[141.62, 42.6], [141.354, 43.062]] },
        { mode: 'ferry', pts: [[141.62, 42.6], [141.95, 41.6], [142.45, 40.0], [141.75, 38.5], [141.05, 38.25]] },
        { mode: 'train', pts: [[141.05, 38.25], [140.872, 38.268], [139.883, 36.555], [139.767, 35.681],
                               [139.638, 35.444], [139.480, 35.300], [139.070, 35.096]] },
        { mode: 'bus',   pts: [[139.070, 35.096], [137.6, 35.35], [135.768, 35.012]] }
      ]
    }
  }
];
