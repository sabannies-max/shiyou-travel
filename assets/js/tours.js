/* ==========================================================================
   TOURS & OPERATORS Shiyou recommends

   Facts (what each place is, and where) were taken from the operators' own
   sites. The "why" lines are DRAFTS written from her existing route notes —
   read them and make them yours before this goes public, because these are
   personal recommendations and they should sound like her.

   Entries marked  check: true  are ones the site would not load for, so the
   detail is unverified. Confirm those two before publishing.

   region : 'vietnam' | 'thailand' | 'laos' | 'indonesia' | 'philippines'
   kind   : shown as a tag
   ========================================================================== */

const TOURS = [
  {
    id: 'hagiang-motor', region: 'vietnam', group: { en: 'Ha Giang Loop', ja: 'ハザンループ' }, url: 'https://hagiangmotorventures.com/',
    price: '', nights: '3–4 days',
    en: { name: 'Ha Giang Motor Ventures', where: 'Ha Giang, Vietnam', kind: 'Ha Giang Loop · easy rider',
      what: 'Small-group runs of the Ha Giang Loop with experienced local easy riders.',
      why: "The Ha Giang Loop is a three- to four-day tour with the same fellow travellers. Whether you prefer a small group or a lively larger group, check the group size before booking." },
    ja: { name: 'Ha Giang Motor Ventures', where: 'ハザン（ベトナム）', kind: 'ハザンループ・イージーライダー',
      what: '経験豊富な地元のイージーライダーと、少人数でハザンループを巡るツアー。',
      why: "ハザンループは3〜4日間、同じ旅仲間と過ごすツアーです！少人数でじっくり交流したい方も、大人数でにぎやかに楽しみたい方も、予約前にグループの人数を確認してみてください。" }
  },
  {
    id: 'roadkings', region: 'vietnam', group: { en: 'Ha Giang Loop', ja: 'ハザンループ' }, url: 'https://www.roadkingshagiang.com/',
    price: '', nights: '3–4 days',
    en: { name: 'Road Kings Ha Giang', where: 'Ha Giang, Vietnam', kind: 'Ha Giang Loop · easy rider',
      what: 'Ha Giang Loop tours that include protective gear and rain equipment for every rider.',
      why: "Since you’ll be travelling by motorbike for several days, prepare for rain and cold. Check whether protective gear and rainwear are included before booking." },
    ja: { name: 'Road Kings Ha Giang', where: 'ハザン（ベトナム）', kind: 'ハザンループ・イージーライダー',
      what: '全員にプロテクターとレインウェアが付くハザンループツアー。',
      why: "数日間バイクに乗って旅をするため、雨や寒さへの対策も大切です。予約前にプロテクターやレインウェアなどの装備が含まれているか確認しましょう。" }
  },
  {
    id: 'bong', region: 'vietnam', group: { en: 'Ha Giang Loop', ja: 'ハザンループ' }, url: 'https://bongbackpackerhostel.com/',
    price: '', nights: '',
    en: { name: 'Bong Hostels & Tours', where: 'Ha Giang City, Vietnam', kind: 'Hostel + loop tours',
      what: 'A hostel in Ha Giang City that also runs the loop, so the bed and the tour are booked in one place.',
      why: "For late arrivals from Hanoi, hostels that let you book accommodation and the tour together can be convenient. Check luggage storage during the tour as well." },
    ja: { name: 'Bong Hostels & Tours', where: 'ハザン市（ベトナム）', kind: 'ホステル＋ループツアー',
      what: 'ハザン市のホステル。ループツアーも催行しているので、宿とツアーを一度に予約できます。',
      why: "ハノイから夜遅く到着する方には、宿泊先とツアーをまとめて予約できるホステルも便利です！ツアー中の荷物預かりについても確認しておきましょう。" }
  },
  {
    id: 'mamas', region: 'vietnam', group: { en: 'Ha Giang Loop', ja: 'ハザンループ' }, url: 'https://mamashomestay.com/',
    price: '', nights: '2 nights',
    en: { name: "Mama's Homestay", where: 'Ha Giang City, Vietnam', kind: 'Homestay + loop tour',
      what: 'A family-run homestay in Ha Giang City with dorm and private-room options. Their loop packages include meals, a motorbike with gear and insurance, entrance fees, and a free dorm night before the tour starts.',
      why: "An option worth considering if you want to find accommodation and a Ha Giang Loop tour together. Compare what’s included in the tour price, such as meals, accommodation and equipment." },
    ja: { name: "Mama's Homestay", where: 'ハザン市（ベトナム）', kind: 'ホームステイ＋ループツアー',
      what: 'ハザン市にある家族経営のホームステイ。ドミトリーと個室あり。ループツアーには食事、装備・保険付きのバイク、入場料、ツアー前の無料ドミトリー宿泊が含まれます。',
      why: "宿泊先とハザンループのツアーをまとめて探したい方にもおすすめの選択肢です。食事や宿泊、装備など、ツアー料金に含まれる内容を比較してみてください。" }
  },
  {
    id: 'khaosok', region: 'thailand', url: 'https://khaosok-smiley.com/', check: true,
    price: '', nights: '1–2 nights',
    en: { name: 'Khao Sok Smiley Lakehouse', where: 'Khao Sok, Thailand', kind: 'Floating lakehouse',
      what: 'Floating bungalows on Cheow Lan Lake inside Khao Sok National Park.',
      why: "Spend a night on a lake surrounded by nature for an unusual stay. Check boat transfer times, connectivity and facilities before booking." },
    ja: { name: 'Khao Sok Smiley Lakehouse', where: 'カオソック（タイ）', kind: 'レイクハウス',
      what: 'カオソック国立公園、チャオラン湖に浮かぶ水上バンガロー。',
      why: "自然に囲まれた湖の上で一晩過ごす、非日常を楽しめる宿泊体験です！予約前に船の送迎時間や通信環境、宿泊施設の設備を確認しておきましょう。" }
  },
  {
    id: 'slowboat', region: 'laos', url: '',
    price: '', nights: '2 days',
    en: { name: 'The slow boat to Luang Prabang', where: 'Huay Xai → Pakbeng → Luang Prabang', kind: 'River boat · 2 days',
      what: 'Two days down the Mekong from the Thai border, with an overnight stop in Pakbeng.',
      why: "If you have time, I recommend the two-day slow boat down the Mekong! Enjoy the scenery and meet travellers from around the world. Bring food, books and card games to make the long journey more comfortable." },
    ja: { name: 'ラオスへのスローボート', where: 'フエサイ → パークベン → ルアンパバーン', kind: '川船・2日間',
      what: 'タイ国境からメコン川を2日かけて下り、パークベンで一泊します。',
      why: "時間に余裕がある方には、2日間かけてメコン川を下るスローボートがおすすめです！美しい景色を眺めたり、世界中の旅人と交流したり。食べ物、本、カードゲームなどを持っていくと、長時間の移動も快適に過ごせます。" }
  },
  {
    id: 'komodo', region: 'indonesia', url: 'https://www.komodopirates.com/',
    price: '', nights: '2–4 days',
    en: { name: 'Komodo Pirates', where: 'Lombok & Flores, Indonesia', kind: 'Komodo boat trip',
      what: 'Multi-day boat trips through the Komodo islands, sailing from Lombok or Flores, with whale shark stops.',
      why: "If you have time, consider a multi-day boat trip through the Komodo Islands. Sleeping aboard and watching the ocean can make it a special journey. Check the boat’s safety equipment and sleeping arrangements before booking." },
    ja: { name: 'Komodo Pirates', where: 'ロンボク・フローレス（インドネシア）', kind: 'コモド諸島クルーズ',
      what: 'ロンボクまたはフローレスから出るコモド諸島の数日間クルーズ。ジンベエザメのポイントにも寄ります。',
      why: "時間に余裕がある方は、数日間かけてコモド諸島を巡る船旅も検討してみてください！船の上で眠ったり、海の景色を眺めたり、普段とは違う旅を楽しめます。予約前に船の安全設備や宿泊環境も確認しましょう。" }
  },
  {
    id: 'mador', region: 'indonesia', group: { en: 'East Java Tour', ja: '東ジャワツアー' }, url: 'https://www.madorhostel.com/',
    price: '', nights: '',
    en: { name: 'Mador Hostel', where: 'Malang, East Java', kind: 'Hostel',
      what: 'An affordable hostel in Malang, the usual base for climbing Mount Bromo.',
      why: "For Mount Bromo sunrise tours, check departure times and meeting points before choosing accommodation. I recommend somewhere close to the pickup point that fits your budget." },
    ja: { name: 'Mador Hostel', where: 'マラン（東ジャワ）', kind: 'ホステル',
      what: 'ブロモ山登山の拠点になるマランの安価なホステル。',
      why: "ブロモ山の日の出ツアーに参加する方は、出発時間と集合場所を確認してから宿泊先を選びましょう。集合場所に近く、予算に合った宿がおすすめです！" }
  },
  {
    id: 'philippines', region: 'philippines', url: '', check: true,
    price: '', nights: '',
    en: { name: 'Philippines island hopping', where: 'Philippines', kind: 'Island tour',
      what: '[Add the operator and the islands — you mentioned this one but not which company.]',
      why: '[Your words here.]' },
    ja: { name: 'フィリピン島めぐり', where: 'フィリピン', kind: 'アイランドツアー',
      what: '[会社名と島名を追記してください]',
      why: '[ここにあなたの言葉で]' }
  }
];

const TOUR_REGIONS = [
  { k: 'vietnam',     en: 'Vietnam',     ja: 'ベトナム' },
  { k: 'thailand',    en: 'Thailand',    ja: 'タイ' },
  { k: 'laos',        en: 'Laos',        ja: 'ラオス' },
  { k: 'indonesia',   en: 'Indonesia',   ja: 'インドネシア' },
  { k: 'philippines', en: 'Philippines', ja: 'フィリピン' }
];
