/* Phase 2: existing destinations only. Editorial planning notes, separate from Shiyou's original recommendations. No new claims of personal experience. */
const FREE_GUIDE_NOTES = {
  "alsace": [
    "Use Strasbourg as a base; compare train fares to Colmar and the onward connection to Riquewihr. Reserve time for the return.",
    "ストラスブールを拠点に、コルマールまでの鉄道とリクヴィルへの乗継・帰りの便を確認。",
    "Train tickets and Christmas-market accommodation",
    "鉄道代・クリスマスマーケット時期の宿代",
    "https://www.ter.sncf.com/grand-est/trajet-colmar-strasbourg"
  ],
  "dolomites": [
    "Check the Venice–Cortina coach timetable and book the mountain accommodation before committing to transport. Allow for weather-related disruption.",
    "ヴェネツィア〜コルティナのバス時刻を確認し、移動を確定する前に山間部の宿を確保。天候による運休にも備える。",
    "Coach, mountain lodging and seasonal activities",
    "バス・山間部の宿・季節の体験"
  ],
  "balkans": [
    "Compare each international bus leg and confirm border and entry rules for your passport. Leave time between separately booked tickets.",
    "国境を越えるバスを区間ごとに比較し、自分の国籍に適用される入国条件を確認。別々に買った乗車券の間には余裕を。",
    "International buses, local currency and accommodation",
    "国際バス・現地通貨・宿代"
  ],
  "turkiye": [
    "Compare flights and intercity buses between Istanbul and Cappadocia. Check the accommodation transfer and leave a spare morning for weather-dependent balloon trips.",
    "イスタンブール〜カッパドキアの飛行機と長距離バスを比較。宿への送迎を確認し、天候に左右される気球には予備日を設ける。",
    "Intercity transport, cave hotels and balloon tours separately",
    "都市間移動・洞窟ホテル・気球代を別に計上"
  ],
  "ireland": [
    "Compare Dublin–Galway rail and coach options; confirm the onward journey and return from the Cliffs of Moher before setting off.",
    "ダブリン〜ゴールウェイの鉄道とバスを比較し、モハーの断崖への往復便を事前に確認。",
    "Rail/coach, accommodation and coastal excursions",
    "鉄道・バス・宿・海岸ツアー"
  ],
  "riviera": [
    "Compare train fares for the existing Nice, Monaco and Cannes route. Check the last return train if staying in one base.",
    "ニース・モナコ・カンヌの鉄道運賃を比較。一か所を拠点にする場合は帰りの最終列車を確認。",
    "Train fares and accommodation in the chosen base",
    "鉄道代・拠点の宿代"
  ],
  "north-thailand": [
    "Compare road transport between Chiang Mai, Pai and Chiang Rai. Book a reliable operator, especially for winding mountain roads.",
    "チェンマイ・パーイ・チェンライ間の陸路を比較。山道では信頼できる交通会社を選ぶ。",
    "Intercity vans, lodging and optional activities",
    "都市間バン・宿・体験費"
  ],
  "vietnam-north": [
    "Use Hanoi as the existing route hub. Check each bus or train leg independently; confirm the Ha Giang operator, protective gear, licence requirements and insurance.",
    "既存ルートの拠点はハノイ。バス・鉄道を区間ごとに確認し、ハザンでは運行会社・防具・免許要件・保険を確認。",
    "Ha Giang package inclusions, overnight transport and accommodation",
    "ハザンツアーの含有費用・夜行移動・宿代",
    "https://vietnam.travel/plan-your-trip/transport-within-vietnam/"
  ],
  "vietnam-central": [
    "Check transport from Da Nang to Hoi An; compare onward rail or road options towards Hue. Keep a buffer during wet weather.",
    "ダナン〜ホイアンの移動とフエへの鉄道・陸路を比較。雨天時は日程に余裕を持つ。",
    "Accommodation, local transport and tailoring if planned",
    "宿・市内交通・希望する場合は仕立て代",
    "https://vietnam.travel/place-to-go/central-vietnam/hoi-an/"
  ],
  "laos-slow": [
    "If using the slow boat already described in the guide, confirm its operating schedule and overnight arrangements. Compare road and rail options between Luang Prabang and Vang Vieng.",
    "既存ガイドにあるスローボートを利用する場合は運航日と途中の宿を確認。ルアンパバーン〜バンビエンは陸路・鉄道を比較。",
    "Boat/rail tickets, overnight stops and local transport",
    "船・鉄道・途中の宿・市内移動"
  ],
  "thai-islands": [
    "Confirm the mainland transfer and ferry to Koh Tao together; leave a buffer before onward flights. Compare dive-school packages and insurance coverage.",
    "本土からタオ島への乗継とフェリーをまとめて確認。次の飛行機まで余裕を設け、ダイブスクールの料金と保険内容を比較。",
    "Ferry, island lodging and diving separately",
    "フェリー・島の宿・ダイビングを別計上",
    "https://www.visitkohtao.org/detail-sub/3/19/42/getting-to-koh-tao"
  ],
  "bali-islands": [
    "Check the boat departure port and each island connection before booking rooms. Consider a licensed driver rather than assuming a scooter is required.",
    "宿を予約する前に船の出発港と島間の乗継を確認。バイク必須とは考えず、正規のドライバーも検討。",
    "Boat tickets, port transfers and activities",
    "船代・港への送迎・体験費",
    "https://www.indonesia.travel/id/en/destination/bali-nusa-tenggara/west-nusa-tenggara/lombok"
  ],
  "cambodia": [
    "Compare the airport transfer and bus legs between the existing stops. Confirm Angkor admission and transport separately; use licensed providers.",
    "空港移動と既存ルートの都市間バスを比較。アンコールの入場料と移動費を別に確認し、正規の事業者を利用。",
    "Temple entry, transport and optional guide",
    "遺跡入場料・移動費・希望する場合のガイド代"
  ],
  "kyoto": [
    "Group the existing picks by area; compare rail and bus routes. Check weather and trail conditions before the Kurama–Kibune walk.",
    "既存のおすすめをエリア別にまとめ、鉄道・バスを比較。鞍馬〜貴船は天候と歩道状況を確認。",
    "Local transit, temple admission and meals",
    "市内交通・拝観料・食事"
  ],
  "tokyo": [
    "Group the existing neighbourhoods rather than crossing the city repeatedly. Check airport access and the last train for evening plans.",
    "既存の街をエリアごとにまとめ、何度も横断しないように。空港アクセスと夜の最終電車を確認。",
    "Rail/metro, meals and accommodation",
    "鉄道・地下鉄・食事・宿代"
  ],
  "osaka": [
    "Compare a day trip from Kyoto with a night in Osaka; check the last train if staying out in Namba.",
    "京都からの日帰りと大阪宿泊を比較。難波で夜まで過ごす場合は最終電車を確認。",
    "Local transit, food and optional accommodation",
    "市内交通・食事・必要なら宿代"
  ],
  "kobe": [
    "Plan the existing Chinatown and cafe stops around their current opening hours; compare train fares from your base.",
    "既存の中華街・カフェの営業時間を確認し、拠点からの鉄道運賃を比較。",
    "Return rail fare and food",
    "往復鉄道代・食事"
  ],
  "nara": [
    "Check train connections from your base and allow time to walk between the existing temple and shrine stops.",
    "拠点からの鉄道を確認し、既存の寺社間を徒歩で移動する時間を確保。",
    "Return train, admission and meals",
    "往復鉄道代・拝観料・食事"
  ],
  "ise-shima": [
    "Compare Kintetsu fares and confirm the transfer to the chosen accommodation; check the boat operator's schedule.",
    "近鉄の運賃と宿への移動を確認し、ボートの運航予定も調べる。",
    "Rail, lodging and boat excursion",
    "鉄道・宿・ボート体験"
  ],
  "hakone": [
    "Compare public transport with any pass covering your planned route. Confirm the ryokan meal plan and private-bath conditions before booking.",
    "予定ルートに合う交通パスと個別運賃を比較。旅館の食事条件と貸切・客室風呂の条件を予約前に確認。",
    "Ryokan, local travel and meals not included",
    "旅館・現地交通・宿代に含まれない食事"
  ],
  "kanazawa": [
    "Plan the existing market, tea district and garden stops using walking and local buses; check current opening hours.",
    "既存の市場・茶屋街・庭園を徒歩やバスで巡る計画にし、営業時間を確認。",
    "Rail to Kanazawa, lodging and local fares",
    "金沢までの鉄道・宿・市内交通"
  ],
  "hiroshima": [
    "Compare rail to Hiroshima and ferry arrangements for Miyajima; confirm the last ferry if not staying on the island.",
    "広島までの鉄道と宮島へのフェリーを比較。島に泊まらない場合は最終便を確認。",
    "Rail, ferry, museum admission and accommodation",
    "鉄道・フェリー・資料館入館料・宿"
  ],
  "takayama": [
    "Compare bus reservations for Shirakawa-go with a car rental; check winter road conditions if driving.",
    "白川郷へのバス予約とレンタカーを比較。運転する場合は冬季の道路状況を確認。",
    "Intercity transport, lodging and winter driving costs",
    "都市間交通・宿・冬季の運転費用"
  ],
  "nagano": [
    "Plan separate transfers for Hakuba and Lake Nojiri; check seasonal bus availability and winter road conditions. Never assume lake ice is safe.",
    "白馬と野尻湖の移動を個別に計画。季節運行のバスと冬の道路状況を確認し、湖の氷が安全だと判断しない。",
    "Transfers, lodging and snow activities",
    "移動・宿・雪のアクティビティ"
  ],
  "okinawa": [
    "Check flights and ferry schedules for the islands already planned; allow a weather buffer and confirm marine activity conditions.",
    "予定している島への航空便・フェリーを確認。天候に備え余裕を持ち、海の体験の実施条件を確認。",
    "Flights/ferries, accommodation and marine tours",
    "航空便・フェリー・宿・海のツアー"
  ],
  "hokkaido": [
    "Compare rail and a rental car for the existing Sapporo, Furano, Biei and Niseko plans; check winter driving requirements.",
    "札幌・富良野・美瑛・ニセコの既存の計画に合わせて鉄道とレンタカーを比較。冬の運転条件を確認。",
    "Long-distance transport, lodging and winter activities",
    "長距離交通・宿・冬の体験"
  ],
  "jp-backpack": [
    "This is the existing 2023 route, not a current timetable. Recheck each ferry, rail and night-bus leg, particularly overnight cabin arrangements and connections.",
    "既存の2023年の旅程であり現在の時刻表ではありません。フェリー・鉄道・夜行バスを再確認し、船室と乗継に注意。",
    "Ferry cabins, intercity tickets and nights not covered by transport",
    "船室・都市間交通・移動費に含まれない宿泊",
    "https://www.taiheiyo-ferry.co.jp/"
  ],
  "albisola": [
    "Check rail access to Albisola and arrange the final transfer with the existing host. Work exchange terms, dates and legal permission must be confirmed directly; do not assume a free stay.",
    "アルビソーラへの鉄道とホストへの最終移動を確認。ワークエクスチェンジの条件・日程・法的要件は直接確認し、無料宿泊を前提にしない。",
    "Transport, meals not provided and host fees if any",
    "交通・提供されない食事・必要なホスト費用",
    "https://www.rfi.it/it/stazioni/albisola.html"
  ],
  "chicago": [
    "Use the CTA rail and bus network to plan transport between the existing recommendations; check the river cruise schedule separately.",
    "既存のおすすめを巡る交通はCTAの鉄道・バスで計画し、リバークルーズの運航時間は別途確認。",
    "Transit, lodging, food and river cruise",
    "交通・宿・食事・リバークルーズ",
    "https://www.transitchicago.com/visitors/"
  ],
  "siargao": [
    "Compare domestic flights to Siargao and arrange a reliable airport transfer. Check surf and swimming conditions and avoid riding without the required licence and insurance.",
    "シアルガオへの国内線を比較し、信頼できる空港移動を手配。波・遊泳状況を確認し、必要な免許・保険なしでバイクを運転しない。",
    "Domestic flights, transfers, lodging and surf lessons",
    "国内線・送迎・宿・サーフィンレッスン",
    "https://philippines.travel/destinations/siargao-island/index"
  ],
  "east-java": [
    "Check access to the existing Bromo and Ijen trips from Malang and confirm park openings, weather, tour operator and volcanic alerts before departure. Do not assume blue fire is visible.",
    "既存のマランからブロモ山・イジェンへの移動を確認。出発前に公園の開放状況・天候・ツアー会社・火山情報を確認し、青い炎が見られるとは限らない。",
    "Transport, park fees, guided tours and lodging",
    "交通・入園料・ガイドツアー・宿",
    "https://www.indonesia.travel/gb/en/destination/java/east-java"
  ]
};
const EXISTING_FAVOURITE_GUIDES = {
  "albisola": {
    "id": "albisola",
    "en": {
      "name": "Albisola",
      "country": "Italy"
    },
    "ja": {
      "name": "アルビソーラ",
      "country": "イタリア"
    },
    "img": "assets/img/shots/albisola-2.jpg",
    "note": {
      "en": "A Worldpackers stay: I volunteered at a dog hotel near Albisola, on the Ligurian coast, looking after the dogs in exchange for a place to stay and meals.",
      "ja": "Worldpackersで、リグーリア海岸のアルビソーラ近くにあるドッグホテルのボランティアをしました。犬たちのお世話をして、かわりに泊まる場所とご飯をもらう暮らしです。"
    }
  },
  "chicago": {
    "id": "chicago",
    "en": {
      "name": "Chicago",
      "country": "USA"
    },
    "ja": {
      "name": "シカゴ",
      "country": "アメリカ"
    },
    "img": "assets/img/shots/chicago-4.jpg",
    "note": {
      "en": "The architecture river cruise, deep-dish pizza, and a lakefront path that makes walking the city easy!",
      "ja": "建築を見るリバークルーズ、ディープディッシュピザ、湖沿いを歩ける遊歩道が楽しめます！"
    }
  },
  "siargao": {
    "id": "siargao",
    "en": {
      "name": "Siargao",
      "country": "Philippines"
    },
    "ja": {
      "name": "シアルガオ島",
      "country": "フィリピン"
    },
    "img": "assets/img/shots/siargao-p1.jpg",
    "note": {
      "en": "A surf island in the Philippines. Waves at Cloud 9, rock pools and lagoons for swimming, and scooters to get between small beach towns.",
      "ja": "フィリピンのサーフィンの島。クラウド9の波、泳げる岩のプールやラグーン、小さなビーチの町をスクーターで巡れます。"
    }
  },
  "east-java": {
    "id": "east-java",
    "en": {
      "name": "East Java",
      "country": "Indonesia"
    },
    "ja": {
      "name": "東ジャワ",
      "country": "インドネシア"
    },
    "img": "assets/img/shots/east-java-6.jpg",
    "note": {
      "en": "Sunrise over Mount Bromo and the blue flames of Ijen crater — the most incredible views you can see!",
      "ja": "ブロモ山の日の出と、イジェン火山の青い炎、最高の絶景を見ることができます！"
    }
  }
};
const EXISTING_BUDGET_ESTIMATES = {
  "alsace": [
    "Colmar & Strasbourg",
    "コルマール＆ストラスブール",
    "¥18,000–26,000"
  ],
  "dolomites": [
    "Venice & Cortina",
    "ヴェネツィア＆コルティナ",
    "¥17,000–25,000"
  ],
  "turkiye": [
    "Istanbul / Cappadocia",
    "イスタンブール／カッパドキア",
    "¥9,000–15,000 / ¥10,000–16,000"
  ],
  "ireland": [
    "Dublin",
    "ダブリン",
    "¥16,000–24,000"
  ],
  "north-thailand": [
    "Chiang Mai",
    "チェンマイ",
    "¥6,000–9,000"
  ],
  "vietnam-north": [
    "Ha Giang",
    "ハザン",
    "¥5,000–8,000"
  ],
  "vietnam-central": [
    "Hoi An",
    "ホイアン",
    "¥5,000–8,000"
  ],
  "laos-slow": [
    "Luang Prabang",
    "ルアンパバーン",
    "¥6,000–9,000"
  ],
  "thai-islands": [
    "Koh Tao",
    "タオ島",
    "¥7,000–11,000"
  ],
  "bali-islands": [
    "Bali & Nusa Penida",
    "バリ島＆ヌサペニダ",
    "¥8,000–14,000"
  ],
  "cambodia": [
    "Siem Reap",
    "シェムリアップ",
    "¥6,000–10,000"
  ]
};
const JAPAN_FREE_GUIDES = ["kyoto","tokyo","osaka","kobe","nara","ise-shima","hakone","kanazawa","hiroshima","takayama","nagano","okinawa","hokkaido","jp-backpack"];
