/* ==========================================================================
   PLACES TO STAY — Shiyou's recommendations

   This is a CURATED list, not a dump of every place on the map. Everything
   below is real: the "stayed" entries come from Shiyou's own Google Maps
   "Favorites" list, the "want" entries from her "Want to go" list, and the
   operator-run stays come from tours.js.

   HOW TO ADD ONE — copy a block and fill it in:
     name    the property's own name
     city    / country   as you'd say them out loud
     kind    'hostel' | 'guesthouse' | 'homestay' | 'ryokan' | 'hotel' | 'other'
     stayed  true if Shiyou has slept there, false if it's on the list
     solo    true if she'd send a woman travelling alone there
     rating  Google rating as a string, or '' if unknown
     price   e.g. '¥3,000' a night, or '' — write what you actually paid
     url     booking or official site, or ''
     lat/lon decimal degrees. Leave both out and the card still shows,
             it just won't get a pin on the map.
     trip    path of its Trip.com hotel page (after https://www.trip.com/hotels/),
             made in the Trip.com affiliate tool. Leave it out if Trip.com
             doesn't list the place — then the card shows no booking link.
     note    YOUR words on why. Empty is fine — an empty note shows nothing
             rather than filler. Write these in your own voice.
   ========================================================================== */

/* Trip.com affiliate tags appended to every `trip` link (account Allianceid/SID, tag 'stays'). */
const TRIP_AFF = '?Allianceid=10931222&SID=332915878&trip_sub1=stays&trip_sub3=D20229841';

const STAYS = [

  /* ---- Stayed ---------------------------------------------------------- */
  {
    trip: 'istanbul-hotel-detail-15930114/cheers-vintage-hostel/',
    name: 'Cheers Vintage Hostel', city: 'Istanbul', country: 'Türkiye',
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '', url: '',
    en: { note: '' }, ja: { note: '' }
  },
  {
    /* From her TikTok (2025-12-14): near Umeda / Yodoyabashi, rooftop spa. Confirm which branch. */
    name: 'CANDEO HOTELS Osaka The Tower', city: 'Osaka', country: 'Japan',
    kind: 'hotel', stayed: true, solo: null, rating: '', price: '', url: 'https://www.candeohotels.com/en/osaka-tower/',
    en: { note: '' }, ja: { note: '' }
  },
  {
    /* Added 2026-10-14 from her message. Coordinates are the building at 24 E Congress Pkwy (approx.). */
    trip: 'chicago-hotel-detail-2193571/hi-chicago-hostel/',
    name: 'HI Chicago, The J. Ira & Nicki Harris Family Hostel', city: 'Chicago', country: 'USA',
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '', url: '',
    lat: 41.876, lon: -87.626,
    en: { note: '4 stars: they don\'t really have events that everyone seemed to join.' },
    ja: { note: '星4つ。みんなが参加するようなイベントは、あまりありませんでした。' }
  },
  {
    /* Added 2026-10-14 from her message; Hostelworld page she sent: https://www.hostelworld.com/hostels/p/71161/geneva-hostel/
       (plain listing, not an affiliate link — kept out of `url` so the card doesn't call it "their site").
       Coordinates are the Rue Rothschild building near Cornavin station (approx.). */
    trip: 'geneva-hotel-detail-2088322/geneva-hostel/',
    name: 'Geneva Hostel', city: 'Geneva', country: 'Switzerland',
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '', url: '',
    lat: 46.216, lon: 6.141,
    en: { note: '3 stars: free breakfast, but no curtains and no events.' },
    ja: { note: '星3つ。朝食は無料ですが、カーテンがなく、イベントもありません。' }
  },
  {
    /* Added 2026-10-15 from her Google Maps link (place "From P", Hakuba). Glamping domes. */
    trip: 'hakuba-hotel-detail-104533125/from-p/',
    name: 'From P', city: 'Hakuba', country: 'Japan',
    kind: 'glamping', stayed: true, solo: null, rating: '', price: '', url: '',
    lat: 36.6950, lon: 137.8490,
    en: { note: 'Stunning views and a really easy location — hot springs, saunas, skiing, restaurants, bars, everything is there.' },
    ja: { note: '景色が絶景でアクセスがめちゃくちゃいい、温泉、サウナ、スキー、飲食店、バーなんでもある' }
  },
  {
    /* Added 2026-10-17 — she stayed here (Mie trip, Aug 2023). Coordinates approx. (Ago Bay, Shima). */
    trip: 'shima-hotel-detail-704103/miyako-resort-shima-bayside-terrace/',
    name: 'Miyako Resort Shima Bayside Terrace', city: 'Shima', country: 'Japan',
    kind: 'hotel', stayed: true, solo: null, rating: '', price: '', url: '',
    lat: 34.296, lon: 136.811,
    en: { note: 'Good breakfast, and it\'s on the island — the pool is free to use.' },
    ja: { note: '朝食がおいしくて、島の上にあります。プールは無料で使えます。' }
  },
  {
    name: 'Sakaeya Ryokan', city: 'Nagano', country: 'Japan',
    kind: 'ryokan', stayed: true, solo: null, rating: '4.7', price: '', url: '',
    lat: 36.735, lon: 138.432,
    en: { note: '' }, ja: { note: '' }
  },
  {
    trip: 'urayasu-hotel-detail-1497509/oriental-hotel-tokyo-bay/',
    name: 'Oriental Hotel Tokyo Bay', city: 'Tokyo', country: 'Japan',
    kind: 'hotel', stayed: true, solo: null, rating: '4.1', price: '', url: '',
    lat: 35.651, lon: 139.913,
    en: { note: '' }, ja: { note: '' }
  },
  {
    trip: 'kyoto-hotel-detail-43463397/oriental-hotel-kyoto-rokujo/',
    name: 'Oriental Hotel Kyoto Rokujo', city: 'Kyoto', country: 'Japan',
    kind: 'hotel', stayed: true, solo: null, rating: '4.2', price: '', url: '',
    lat: 35.028, lon: 135.791,
    en: { note: '' }, ja: { note: '' }
  },

  /* ---- Confirmed by Shiyou's Hostelworld trip history screenshot -------- */
  {
    name: "Ostello Bello Genova",
    city: "Genoa",
    country: "Italy",
    url: "https://ostellobello.com/en/hostel/genoa/",
    kind: "hostel",
    stayed: true,
    solo: null,
    rating: "",
    price: "",
    en: {"note":""},
    ja: {"note":""}
  },
  {
    name: "Anda Venice",
    city: "Venice (Mestre)",
    country: "Italy",
    url: "https://www.andavenice.com/hostel-mestre-station/",
    kind: "hostel",
    lat: 45.48335,
    lon: 12.23321,
    stayed: true,
    solo: null,
    rating: "",
    price: "",
    en: {"note":""},
    ja: {"note":""}
  },
  {
    name: "Whole Wide World Hostel & Bar",
    city: "Zagreb",
    country: "Croatia",
    url: "https://www-hostel.com/",
    kind: "hostel",
    lat: 45.81206,
    lon: 15.96426,
    stayed: true,
    solo: null,
    rating: "",
    price: "",
    en: {"note":""},
    ja: {"note":""}
  },
  {
    name: "Wanderlust Inn",
    city: "Cappadocia (Uçhisar)",
    country: "Türkiye",
    url: "https://www.wanderlustinn.com/",
    kind: "hostel",
    stayed: true,
    solo: null,
    rating: "",
    price: "",
    en: {"note":""},
    ja: {"note":""}
  },

  /* ---- Additional confirmed Hostelworld history ---------------------- */
  {
    name: "Get Hi Hostel Chiang Rai", city: "Chiang Rai", country: "Thailand",
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '', url: '',
    en: { note: '' }, ja: { note: '' }
  },
  {
    name: "Rom Casa Hostel Da Nang", city: "Da Nang", country: "Vietnam",
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '', url: '',
    en: { note: '' }, ja: { note: '' }
  },
  {
    name: "Fuse Old Town Hoi An", city: "Hoi An", country: "Vietnam",
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '', url: '',
    en: { note: '' }, ja: { note: '' }
  },
  {
    name: "Onederz Siem Reap", city: "Siem Reap", country: "Cambodia",
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '', url: '',
    en: { note: '' }, ja: { note: '' }
  },
  {
    name: "The Farm Hostel Nusa Penida", city: "Nusa Penida", country: "Indonesia",
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '', url: '',
    en: { note: '' }, ja: { note: '' }
  },
  {
    name: "Coco Khao Sok Hostel", city: "Khao Sok", country: "Thailand",
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '', url: '',
    en: { note: '' }, ja: { note: '' }
  },
  {
    name: "Where is hostel - Koh Tao", city: "Koh Tao", country: "Thailand",
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '', url: '',
    en: { note: '' }, ja: { note: '' }
  },
  {
    name: "Nomads Bangkok Khao San Road Hostel", city: "Bangkok", country: "Thailand",
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '', url: '',
    en: { note: '' }, ja: { note: '' }
  },
  {
    name: "Latroupe Jacobs Inn", city: "Dublin", country: "Ireland",
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '', url: '',
    en: { note: '' }, ja: { note: '' }
  },
  {
    name: "St Christopher's Paris - Canal", city: "Paris", country: "France",
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '', url: '',
    en: { note: '' }, ja: { note: '' }
  },
  {
    name: "Good People Design Hostel", city: "Belgrade", country: "Serbia",
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '', url: '',
    en: { note: '' }, ja: { note: '' }
  },
  {
    name: "Key Hostel Serdika", city: "Sofia", country: "Bulgaria",
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '', url: '',
    en: { note: '' }, ja: { note: '' }
  },

  {
    name: 'The Farm Hostel', city: 'Canggu', country: 'Indonesia',
    kind: 'hostel', stayed: true, solo: null, rating: '4.4', price: '', url: '',
    lat: -8.646, lon: 115.138,
    en: { note: '' }, ja: { note: '' }
  },

  /* ---- Operator-run stays, carried over from the tours page ------------ */
  {
    trip: 'ha-giang-2-hotel-detail-5708346/bong-hostel-ha-giang-loop/',
    name: 'Bong Hostels & Tours', city: 'Ha Giang City', country: 'Vietnam',
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '',
    url: 'https://bongbackpackerhostel.com/',
    lat: 22.833, lon: 104.983,
    en: { note: '' }, ja: { note: '' }
  },
  {
    name: 'Mador Hostel', city: 'Malang', country: 'Indonesia',
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '',
    url: 'https://www.madorhostel.com/',
    lat: -7.966, lon: 112.632,
    en: { note: '' }, ja: { note: '' }
  },
  {
    name: "Mama's Homestay", city: 'Ha Giang', country: 'Vietnam',
    kind: 'homestay', stayed: true, solo: null, rating: '', price: '',
    url: 'https://mamashomestay.com/',
    lat: 22.826, lon: 104.978,
    en: { note: '' }, ja: { note: '' }
  },
  {
    name: 'Khao Sok Smiley Lakehouse', city: 'Khao Sok', country: 'Thailand',
    kind: 'other', stayed: true, solo: null, rating: '', price: '',
    url: 'https://khaosok-smiley.com/', check: true,
    lat: 8.913, lon: 98.527,
    en: { note: '' }, ja: { note: '' }
  },

  /* Additional completed stays supplied by Shiyou; booking identifiers and dates omitted. */
  {"solo":null,"rating":"","price":"","url":"","en":{"note":""},"ja":{"note":""},"name":"White Penny Hostel","city":"Bali","country":"Indonesia","kind":"hostel","stayed":true},
  {"solo":null,"rating":"","price":"","url":"","en":{"note":""},"ja":{"note":""},"name":"Glow SaPa Hotel","city":"Sapa","country":"Vietnam","kind":"hotel","stayed":true,"trip":"sapa-hotel-detail-130413469/glow-sapa-hotel/"},
  {"solo":null,"rating":"","price":"","url":"","en":{"note":""},"ja":{"note":""},"name":"WOOD WOOD HOSTEL","city":"Vientiane","country":"Laos","kind":"hostel","stayed":true,"trip":"vientiane-hotel-detail-131740736/wood-wood-hostel/"},
  {"solo":null,"rating":"","price":"","url":"","en":{"note":""},"ja":{"note":""},"name":"J Place Hotel","city":"Bangkok","country":"Thailand","kind":"hotel","stayed":true},
  {"solo":null,"rating":"","price":"","url":"","en":{"note":""},"ja":{"note":""},"name":"Villa Saint Exupéry Beach Hostel","city":"Nice","country":"France","kind":"hostel","stayed":true},

  {"name":"The Royal Park Hotel Maihama Resort Tokyo-Bay","city":"Maihama","country":"Japan","kind":"hotel","stayed":true,"solo":null,"rating":"","price":"","url":"https://www.royalparkhotels.co.jp/en/the/maihama/","en":{"note":""},"ja":{"note":""}},

  /* ---- On the list ----------------------------------------------------- */
  {
    name: 'Lay Day Uluwatu Surf & Party Hostel', city: 'Bali', country: 'Indonesia',
    kind: 'hostel', stayed: false, solo: null, rating: '4.8', price: '', url: '',
    lat: -8.815, lon: 115.112,
    en: { note: '' }, ja: { note: '' }
  },

  {
    name: 'Atlas Gili Trawangan', city: 'Gili & Lombok', country: 'Indonesia',
    kind: 'hostel', stayed: false, solo: null, rating: '4.3', price: '', url: '',
    lat: -8.353, lon: 116.041,
    en: { note: '' }, ja: { note: '' }
  },
  {
    trip: 'bali-hotel-detail-54710394/rhythm-rumble/',
    name: 'Rhythm & Rumble', city: 'Bali', country: 'Indonesia',
    kind: 'hotel', stayed: false, solo: null, rating: '4.8', price: '', url: '',
    lat: -8.652, lon: 115.129,
    en: { note: '' }, ja: { note: '' }
  },
  {
    name: 'Kurokawaso', city: 'Kurokawa', country: 'Japan',
    kind: 'ryokan', stayed: false, solo: null, rating: '4.4', price: '', url: '',
    lat: 33.079, lon: 131.136,
    en: { note: '' }, ja: { note: '' }
  },
  {
    trip: 'minamioguni-hotel-detail-3289422/yama-no-yado-shinmeikan/',
    name: 'Shinmei-kan', city: 'Kurokawa', country: 'Japan',
    kind: 'ryokan', stayed: false, solo: null, rating: '4.2', price: '', url: '',
    lat: 33.078, lon: 131.141,
    en: { note: '' }, ja: { note: '' }
  },
  {
    trip: 'minamioguni-hotel-detail-17453023/kurokawa-onsen-ikoi-ryokan/',
    name: 'Ikoi Ryokan', city: 'Kurokawa', country: 'Japan',
    kind: 'ryokan', stayed: false, solo: null, rating: '4.3', price: '', url: '',
    lat: 33.077, lon: 131.142,
    en: { note: '' }, ja: { note: '' }
  }
,
  /* Property supplied as a candidate; stay experience is unconfirmed. */
  {"solo":null,"rating":"","price":"","url":"https://www.discoveryprimea.com/","en":{"note":""},"ja":{"note":""},"name":"Discovery Primea","city":"Makati","country":"Philippines","kind":"hotel","stayed":null}
];

/* Labels for each kind, in both languages. */
const STAY_KINDS = {
  hostel:     { en: 'Hostel',     ja: 'ホステル' },
  guesthouse: { en: 'Guesthouse', ja: 'ゲストハウス' },
  homestay:   { en: 'Homestay',   ja: 'ホームステイ' },
  ryokan:     { en: 'Ryokan',     ja: '旅館' },
  hotel:      { en: 'Hotel',      ja: 'ホテル' },
  glamping:   { en: 'Glamping',   ja: 'グランピング' },
  other:      { en: 'Something else', ja: 'その他' }
};

/* Pin colours per kind. These double as the card's label colour, so every one
   has to clear 4.5:1 as small text on the page ground — the pale slate the
   map uses for "practical" pins measured 2.85:1, so this list uses a
   deepened version of it instead. */
const STAY_COLOURS = {
  hostel: '#A03E57', guesthouse: '#5B4380', homestay: '#7E560B',
  ryokan: '#2E6E6C', hotel: '#1E3A5F', glamping: '#2E6E6C', other: '#55657C'
};
