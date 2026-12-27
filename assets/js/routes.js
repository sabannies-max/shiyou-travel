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
      desc: 'Storybook villages about an hour apart by train. I find this one of the easier European routes to explore on your own once you get used to the French transport system.',
      note: "I recommend using Strasbourg as a base to explore nearby towns. Colmar is an easy day trip by train!"
    },
    ja: {
      name: 'アルザスとライン',
      country: 'フランス',
      desc: '絵本のような村々が電車で約1時間の距離にあります。フランスの交通機関に慣れれば、一人でも比較的周りやすいヨーロッパのルートだと思います。',
      note: "ストラスブールを拠点に、周辺の街を巡るのがおすすめです。コルマールへも電車で日帰り旅行を楽しめます！"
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
      desc: '2時間の距離で、まったく別の景色を見ることができます！ただバスの時間には頼らず、ドロミテで一泊する予定でプランを組んでください！',
      note: 'サンマルコではなくカンナレージョに滞在し、日帰り船が来る前の朝7時に外へ。'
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
      desc: 'Three countries by bus and train, with the potential to spend less than in Western Europe. It offers a different side of Europe and tends to be less crowded with tourists.',
      note: "When touring the Balkans, consider long-distance buses as well as trains. Check schedules and how to buy tickets before travelling."
    },
    ja: {
      name: 'バルカン陸路',
      country: 'クロアチア・セルビア・ブルガリア',
      desc: 'バスと鉄道で3か国を巡る旅。西ヨーロッパより予算を抑えやすく、観光客の比較的少ない場所で、また違ったヨーロッパの一面を楽しめます。',
      note: "バルカン半島を周遊する際は、鉄道だけでなく長距離バスもチェックしてみてください。移動前に運行情報やチケットの購入方法を確認しておくと安心です。"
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
      note: 'Be aware of pickpocketing, scams and sexual harassment in tourist areas and crowded places. If you want to take a balloon ride, book early in your stay and allow a backup day in case of weather cancellations.'
    },
    ja: {
      name: 'イスタンブールとカッパドキア',
      country: 'トルコ',
      desc: 'ヨーロッパとアジア、イスラムの文化が混ざり合った世界でトップレベルに綺麗な街イスタンブールと、写真のままの非現実感のカッパドキア。日の出の気球はとても綺麗です！',
      note: '観光地や混雑した場所では、スリや詐欺、性的な嫌がらせなどにも注意しましょう。気球に乗りたい方は、滞在の早い段階で予約し、天候による欠航に備えて予備日を設けておきましょう。'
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
      desc: 'If you’re nervous about the language barrier, Dublin is worth considering. I loved the friendly atmosphere and the pub culture.',
      note: 'If you’d like to meet fellow travellers, check whether your accommodation organises pub crawls or other social events!'
    },
    ja: {
      name: 'ダブリンから西海岸へ',
      country: 'アイルランド',
      desc: '言葉の壁が不安な人も、ダブリンを候補に入れてみてね。親しみやすい雰囲気とパブ文化が魅力でした。',
      note: '旅仲間と交流したい方は、宿泊先のパブ巡りなどの交流イベントもチェックしてみてください！'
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
      note: "Use Nice as a base for nearby places such as Monaco and Cannes! Enjoy a morning overlooking the sea, too."
    },
    ja: {
      name: '鉄道でめぐる南仏',
      country: 'フランス・モナコ',
      desc: '海沿いの1本の路線に3つの町、それぞれ15分間隔で移動がとても簡単な区間です！',
      note: "ニースを拠点に、モナコやカンヌなど周辺の街を巡るのがおすすめです！海を眺めながら迎える朝も、ぜひ楽しんでみてください。"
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
      desc: 'Northern Thailand is a welcoming option for a first solo trip: cafés, walkable areas, elephant experiences and hostels where you can meet other travellers.',
      note: "Pai is also great for meeting fellow travellers and enjoying parties!",
      dos: ['Take the slow boat to Laos']
    },
    ja: {
      name: 'タイ北部',
      country: 'タイ',
      desc: 'タイ北部は初めての一人旅にもおすすめ。歩いて回れるエリアやカフェ、ゾウと出会える体験、旅仲間と交流しやすいホステルがあります。',
      note: "パイは、旅仲間との交流やパーティーを楽しみたい方にもおすすめです！",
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
      note: "If you’re not used to riding motorbikes, I recommend an easy rider. I used one myself. Since you’ll travel on mountain roads, wear a helmet and check your travel insurance coverage."
    },
    ja: {
      name: 'ベトナム北部ループ',
      country: 'ベトナム',
      desc: 'バイクの後ろに乗ってベトナムの田舎を3〜4日回ります！グループでパーティーをしたり、美味しい伝統料理を食べたり人生を変える経験です。',
      note: "バイクの運転に慣れていない方には、イージーライダーがおすすめです。私自身も利用しました。山道を走るため、ヘルメットの着用や海外旅行保険の補償内容も確認しておきましょう。"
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
      desc: 'Lantern-lit streets, a beach about fifteen minutes away, affordable food and made-to-order clothes and accessories. Hoi An is a lovely place to slow down.',
      note: 'If you need a break, rent a bicycle, have clothes made or simply enjoy a few relaxing days!'
    },
    ja: {
      name: 'ベトナム中部',
      country: 'ベトナム',
      desc: 'ランタンが灯る旧市街、約15分で行けるビーチ、手頃な食事やオーダーメイドの服・小物。ホイアンはのんびり過ごすのにぴったりです。',
      note: '少し休みたい方にもおすすめです！自転車で街を巡ったり、服を仕立てたり、ゆっくり過ごす日も楽しんでみてください。'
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
      desc: 'At the end of the slow boat journey, explore Luang Prabang’s mix of Lao and French-influenced architecture and make time for the waterfalls.',
      note: 'If you have time, I recommend the two-day slow boat down the Mekong! Enjoy the journey itself while meeting travellers from around the world.'
    },
    ja: {
      name: 'ラオスをゆっくり',
      country: 'ラオス',
      desc: 'スローボートの終点、ルアンパバーンでは、ラオスとフランスの文化が混ざった街並みを楽しめます。滝を見に行く時間も作ってみてね。',
      note: '時間に余裕がある方には、2日間かけてメコン川を下るスローボートがおすすめです！移動そのものを楽しみながら、世界中の旅人と交流できます。'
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
      desc: 'An island worth considering for affordable diving courses — the kind of place where you suddenly realise you’ve stayed three weeks!',
      note: "If you’re interested in diving, I recommend earning an Open Water certification! Courses also offer opportunities to meet fellow travellers."
    },
    ja: {
      name: 'バンコクから島へ',
      country: 'タイ',
      desc: 'ダイビングの資格を予算を抑えて取りたい人におすすめ。気づいたら3週間も滞在してしまうような島です！',
      note: "ダイビングに興味がある方には、オープンウォーターの資格取得がおすすめです！講習を通じて、旅仲間と出会える機会もあります。"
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
      desc: 'If you visit Bali, explore beyond Kuta too. Tourist areas can be more expensive and busy. If your schedule allows, compare boat routes and leave some time to explore at your own pace.',
      note: 'Some roads on Nusa Penida are in poor condition. If you’re not used to riding motorbikes, consider hiring a local driver.'
    },
    ja: {
      name: 'バリと東の島々',
      country: 'インドネシア',
      desc: 'バリに行くならクタ以外の場所にも足を延ばしてみてね。観光地は混みやすく、料金も高いことがあります。時間に余裕があれば、船のルートを比較しながら自分のペースで旅しよう。',
      note: 'ヌサペニダ島には路面状況の悪い道もあります。バイクの運転に慣れていない方は、現地のドライバーに移動を任せることもおすすめです。'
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
      desc: 'Sunrise at Angkor Wat is a highlight. I enjoyed meeting people in Cambodia, and hiring a local guide is a great way to learn more about the places you visit.',
      note: 'A clear sunrise isn’t guaranteed, but I’d still make time for Angkor Wat. Plan how to get around the temples before you go.',
      dos: ['Café culture', 'Croissant and iced coffee, most mornings', 'Lunch for next to nothing']
    },
    ja: {
      name: 'アンコールから南へ',
      country: 'カンボジア',
      desc: 'アンコールワットの朝日は見どころの一つ。カンボジアでの人との出会いも素敵でした。現地ガイドに案内してもらうと、訪れる場所をもっと深く知ることができるよ。',
      note: 'きれいな朝日が見られるとは限りませんが、アンコールワットはぜひ訪れてほしい場所です。遺跡を巡る移動手段も事前に確認しておきましょう。',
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
      skip: "Visit Kiyomizu-dera early in the morning to avoid crowds. Take your time enjoying Kyoto’s streets!"
    },
    ja: {
      name: '京都', region: '関西',
      desc: '私の地元で、ガイドをしている大好きな街、京都！千年の歴史も、おいしいごはんも、自然もぎゅっと詰まっています。',
      dos: ['朝7時前の伏見稲荷',
            '昼の錦市場で食べ歩き',
            '夜の祇園と先斗町をお散歩',
            '鞍馬から貴船へ、山越えの先で川床を楽しめます！'],
      skip: "清水寺の混雑を避けたい方には、早朝の観光がおすすめです。ゆっくりと京都の街並みを楽しんでみてください！"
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
      skip: "If Tokyo’s crowds and urban atmosphere leave you feeling tired, explore nearby cities such as Yokohama!"
    },
    ja: {
      name: '東京', region: '関東',
      desc: '東京は、個性の違う街が集まった巨大な街。全部回ろうとせず、気になる3つの街をじっくり楽しもう！',
      dos: ['下北沢で古着とライブ',
            '朝8時の築地場外で朝ごはん',
            '谷中で昔ながらの東京を散策',
            '有楽町のガード下で立ち飲み'],
      skip: "東京の人混みや都会の雰囲気に少し疲れたら、横浜など周辺の街にも足を延ばしてみてください！"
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
      skip: "If you’re staying in Kyoto, a day trip to Osaka is a great option. Enjoy different parts of Kansai without changing accommodation!"
    },
    ja: {
      name: '大阪', region: '関西',
      desc: '京都から約30分、雰囲気はまるで別世界！にぎやかで、気取らなくて、食い倒れるためだけに行く価値がある街、大阪。',
      dos: ['朝の黒門市場で食べ歩き',
            '新世界で串カツ',
            '難波で夜遊びして大阪を満喫！'],
      skip: "京都に滞在している方は、大阪への日帰り旅行もおすすめです。宿を移動せずに、関西のさまざまな魅力を楽しめます！"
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
      desc: '大阪から30分の港町。中華街と、昔ながらのカフェがある街です。',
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
      skip: "Deer may gather around you if you have deer crackers. If you prefer to keep your distance, there’s no need to buy them."
    },
    ja: {
      name: '奈良', region: '関西',
      desc: '京都から約40分。日本の古都で、鹿たちが自由に歩き回る、自然と歴史が楽しめる街！',
      dos: ['朝早くの東大寺',
            'そのあとは人混みを離れて、春日大社の森の小道を散策'],
      skip: "鹿せんべいを持っていると、鹿が集まってくることがあります。鹿との距離を保ちたい方は、無理に購入する必要はありません。"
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
      desc: '伊勢神宮と門前町、そして穏やかな湾と島々の志摩。京都・大阪から近鉄電車で行けます。',
      dos: ['伊勢神宮のおかげ横丁で、松阪牛コロッケの食べ歩き',
            '英虞湾をボートで',
            '都リゾート 志摩 ベイサイドテラスに一泊。湾を見下ろすプール'],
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
      skip: "If time allows, I recommend staying overnight in Hakone. Relax and take your time enjoying the hot springs."
    },
    ja: {
      name: '箱根と富士', region: '中部',
      desc: '東京からちょっとひと休み。温泉に癒やされて、湖を眺めて、運がよければ富士山にも会える箱根！',
      dos: ['一人旅なら、露天風呂付きの部屋がある旅館に一泊して自分だけの温泉時間を満喫するのがお勧め'],
      skip: "時間に余裕があれば、箱根では一泊するのがおすすめです。温泉に入りながら、ゆったりとした時間を楽しんでみてください。"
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
      desc: '京都のような歴史ある街並みを、もう少し落ち着いて楽しみたいなら金沢へ！武家屋敷や茶屋街、美しい庭園が待っています。',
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
      skip: "If you want to explore Hiroshima and Miyajima in depth, I recommend staying overnight rather than taking a day trip."
    },
    ja: {
      name: '広島と宮島', region: '中国',
      desc: '広島では平和の大切さに向き合い、宮島では自然と静けさに癒やされる。心に残る旅をしたい人におすすめの組み合わせです。',
      dos: ['平和記念資料館は半日かけてじっくりと',
            '宮島に一泊して、最終フェリー後の静かな島を楽しもう'],
      skip: "広島や宮島をじっくり観光したい方には、日帰りよりも宿泊を伴う旅行がおすすめです。"
    }
  },
  {
    id: 'takayama', mapCity: 'Takayama', days: '2–3', tier: 'second',
    season: { en: 'Apr–Oct; Shirakawa-go in Jan for snow', ja: '4〜10月。白川郷は1月の雪景色' },
    en: {
      name: 'Takayama & Shirakawa-go', region: 'Chubu',
      desc: 'Mountain town with an intact Edo-period street, and an hour away, thatched farmhouses that look impossible in snow.',
      dos: ['Morning markets by the river',
            'Hida beef, standing, from a street stall'],
      skip: "If you want to explore the areas around Takayama, consider renting a car for more flexibility."
    },
    ja: {
      name: '高山と白川郷', region: '中部',
      desc: '江戸の町並みがそのまま残る山あいの町。そこから1時間、雪の中では現実離れして見える合掌造りの集落があります。',
      dos: ['川沿いの朝市',
            '屋台の飛騨牛を立ったまま'],
      skip: "高山の周辺エリアまで観光したい方は、レンタカーも検討してみてください。移動の自由度が広がります！"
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
      desc: '雪ならここ。白馬は北アルプスの真下にあり、さらに北の野尻湖は冬になると凍り、背後に妙高山がそびえます。',
      dos: ['白馬村の Hakuba Coffee Stand と OTTO donuts',
            'From P のグランピングドームに一泊。朝日でアルプスがピンクに染まります',
            '冬の野尻湖。凍った湖の向こうに妙高山',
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
      skip: "Typhoons can affect travel in August and September, so check your travel dates and booking cancellation conditions."
    },
    ja: {
      name: '沖縄', region: '琉球諸島',
      desc: '本土とはひと味違う日本、沖縄。独自の文化や言葉、おいしい郷土料理、そして息をのむほど美しい海が待っています！',
      dos: ['那覇だけでなく離島へ足を延ばそう',
            'ダイビングやシュノーケリングで沖縄の海を満喫！'],
      skip: "8〜9月は台風の影響を受けることもあるため、旅行時期や予約のキャンセル条件を確認しておくと安心です。"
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
      skip: "Hokkaido is vast, so choose transport according to the places you want to visit. A rental car can be useful for attractions outside cities."
    },
    ja: {
      name: '北海道', region: '北日本',
      desc: '広大な大地と大自然が魅力の北海道！冬は極上のパウダースノー、夏は涼しい気候と美しい花畑を楽しめます。',
      dos: ['札幌を拠点にレンタカーで巡ろう',
            '夏は富良野・美瑛の花畑、冬はニセコで雪を満喫！'],
      skip: "北海道は広いため、行きたい場所に合わせて移動手段を選びましょう。郊外の観光地を巡るなら、レンタカーも便利です！"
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
      desc: '2023年3月に実際に回ったルートです。名古屋からフェリーで北海道へ渡り、札幌で乗馬。帰りもフェリーで仙台へ、そこから東京・横浜・熱海と南下して、最後は夜行バスで京都に戻りました。',
      note: '名古屋〜苫小牧の太平洋フェリーは船内で2泊。移動と宿が一緒に済みます。'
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
