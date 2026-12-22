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
      why: 'Group size matters on the Ha Giang Loop. You’ll spend three or four days with the same people, so a group of six feels very different from a group of twenty.' },
    ja: { name: 'Ha Giang Motor Ventures', where: 'ハザン（ベトナム）', kind: 'ハザンループ・イージーライダー',
      what: '経験豊富な地元のイージーライダーと、少人数でハザンループを巡るツアー。',
      why: 'ハザンループは3〜4日、同じメンバーと過ごす旅。6人のグループと20人のグループでは旅の雰囲気も変わるので、人数も確認してね。' }
  },
  {
    id: 'roadkings', region: 'vietnam', group: { en: 'Ha Giang Loop', ja: 'ハザンループ' }, url: 'https://www.roadkingshagiang.com/',
    price: '', nights: '3–4 days',
    en: { name: 'Road Kings Ha Giang', where: 'Ha Giang, Vietnam', kind: 'Ha Giang Loop · easy rider',
      what: 'Ha Giang Loop tours that include protective gear and rain equipment for every rider.',
      why: 'Protective gear and rainwear are worth checking when you book. Getting cold and soaked early in a multi-day trip can take the fun out of the rest of it.' },
    ja: { name: 'Road Kings Ha Giang', where: 'ハザン（ベトナム）', kind: 'ハザンループ・イージーライダー',
      what: '全員にプロテクターとレインウェアが付くハザンループツアー。',
      why: '予約前にプロテクターとレインウェアが含まれるか確認してね。数日間の旅の序盤で濡れて体が冷えると、残りの旅も楽しみにくくなるから。' }
  },
  {
    id: 'bong', region: 'vietnam', group: { en: 'Ha Giang Loop', ja: 'ハザンループ' }, url: 'https://bongbackpackerhostel.com/',
    price: '', nights: '',
    en: { name: 'Bong Hostels & Tours', where: 'Ha Giang City, Vietnam', kind: 'Hostel + loop tours',
      what: 'A hostel in Ha Giang City that also runs the loop, so the bed and the tour are booked in one place.',
      why: 'Useful if you are arriving late from Hanoi and do not want to sort a room and a tour separately at 6am. Somewhere to leave your big bag while you ride, too.' },
    ja: { name: 'Bong Hostels & Tours', where: 'ハザン市（ベトナム）', kind: 'ホステル＋ループツアー',
      what: 'ハザン市のホステル。ループツアーも催行しているので、宿とツアーを一度に予約できます。',
      why: 'ハノイから夜遅く着く場合に便利です。朝6時に宿とツアーを別々に手配せずに済みます。走っている間、大きな荷物を預けられるのも助かります。' }
  },
  {
    id: 'mamas', region: 'vietnam', group: { en: 'Ha Giang Loop', ja: 'ハザンループ' }, url: 'https://mamashomestay.com/',
    price: '', nights: '2 nights',
    en: { name: "Mama's Homestay", where: 'Ha Giang City, Vietnam', kind: 'Homestay + loop tour',
      what: 'A family-run homestay in Ha Giang City with dorm and private-room options. Their loop packages include meals, a motorbike with gear and insurance, entrance fees, and a free dorm night before the tour starts.',
      why: '[Your words here — why you send people to Mama rather than a hotel.]' },
    ja: { name: "Mama's Homestay", where: 'ハザン市（ベトナム）', kind: 'ホームステイ＋ループツアー',
      what: 'ハザン市にある家族経営のホームステイ。ドミトリーと個室あり。ループツアーには食事、装備・保険付きのバイク、入場料、ツアー前の無料ドミトリー宿泊が含まれます。',
      why: '[ここにあなたの言葉で。ホテルではなくここを勧める理由]' }
  },
  {
    id: 'khaosok', region: 'thailand', url: 'https://khaosok-smiley.com/', check: true,
    price: '', nights: '1–2 nights',
    en: { name: 'Khao Sok Smiley Lakehouse', where: 'Khao Sok, Thailand', kind: 'Floating lakehouse',
      what: 'Floating bungalows on Cheow Lan Lake inside Khao Sok National Park.',
      why: 'A night on the water is part of the experience. Before booking, check boat transfer times, connectivity and what facilities are available.' },
    ja: { name: 'Khao Sok Smiley Lakehouse', where: 'カオソック（タイ）', kind: 'レイクハウス',
      what: 'カオソック国立公園、チャオラン湖に浮かぶ水上バンガロー。',
      why: '水の上で一晩過ごすのが魅力。予約前に船の送迎時間、通信環境、利用できる設備を確認してね。' }
  },
  {
    id: 'slowboat', region: 'laos', url: '',
    price: '', nights: '2 days',
    en: { name: 'The slow boat to Luang Prabang', where: 'Huay Xai → Pakbeng → Luang Prabang', kind: 'River boat · 2 days',
      what: 'Two days down the Mekong from the Thai border, with an overnight stop in Pakbeng.',
      why: 'If you have the time, this is more than just getting from A to B. Bring a cushion, some food and a book. I’d choose the slow boat over the speedboat.' },
    ja: { name: 'ラオスへのスローボート', where: 'フエサイ → パークベン → ルアンパバーン', kind: '川船・2日間',
      what: 'タイ国境からメコン川を2日かけて下り、パークベンで一泊します。',
      why: '時間があるなら、移動そのものを楽しんでほしい！ クッション、食べ物、本を持っていってね。私はスピードボートよりスローボートをおすすめします。' }
  },
  {
    id: 'komodo', region: 'indonesia', url: 'https://www.komodopirates.com/',
    price: '', nights: '2–4 days',
    en: { name: 'Komodo Pirates', where: 'Lombok & Flores, Indonesia', kind: 'Komodo boat trip',
      what: 'Multi-day boat trips through the Komodo islands, sailing from Lombok or Flores, with whale shark stops.',
      why: 'A multi-day boat trip is worth considering because the islands are spread out. If your trip includes sleeping on deck, that can be part of the experience too.' },
    ja: { name: 'Komodo Pirates', where: 'ロンボク・フローレス（インドネシア）', kind: 'コモド諸島クルーズ',
      what: 'ロンボクまたはフローレスから出るコモド諸島の数日間クルーズ。ジンベエザメのポイントにも寄ります。',
      why: '島々が離れているので、数日かけて船で巡るツアーも検討してみてね。デッキで眠るプランなら、それも旅の思い出になりそう。' }
  },
  {
    id: 'mador', region: 'indonesia', group: { en: 'East Java Tour', ja: '東ジャワツアー' }, url: 'https://www.madorhostel.com/',
    price: '', nights: '',
    en: { name: 'Mador Hostel', where: 'Malang, East Java', kind: 'Hostel',
      what: 'An affordable hostel in Malang, the usual base for climbing Mount Bromo.',
      why: 'Malang is where the Bromo sunrise trips leave from, and they leave in the middle of the night. For an early departure, I’d prioritise somewhere affordable and close to the pickup point.' },
    ja: { name: 'Mador Hostel', where: 'マラン（東ジャワ）', kind: 'ホステル',
      what: 'ブロモ山登山の拠点になるマランの安価なホステル。',
      why: 'ブロモのサンライズツアーはマランを深夜に出発します。深夜出発なら、集合場所に近くて予算に合う宿を優先するのがおすすめ。' }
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
