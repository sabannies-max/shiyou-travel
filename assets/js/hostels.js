/* ==========================================================================
   PLACES TO STAY — Shiyou's recommendations

   Only include places where Shiyou has stayed.

   HOW TO ADD ONE — copy a block and fill it in:
     name    the property's own name
     city    / country   as you'd say them out loud
     kind    'hostel' | 'guesthouse' | 'homestay' | 'ryokan' | 'hotel' | 'other'
     stayed  true for a confirmed stay
     solo    true if she'd send a woman travelling alone there
     rating  Google rating as a string, or '' if unknown
     price   e.g. '¥3,000' a night, or '' — write what you actually paid
     url     booking or official site, or ''
     lat/lon decimal degrees. Leave both out and the card still shows,
             it just won't get a pin on the map.
     trip    path of its Trip.com hotel page (after https://www.trip.com/hotels/),
             made in the Trip.com affiliate tool. Leave it out if Trip.com
             doesn't list the place — then the card shows no booking link.
     bookingUrl / bookingProvider: verified ordinary reservation link; never add affiliate tags.
     note    YOUR words on why. Empty is fine — an empty note shows nothing
             rather than filler. Write these in your own voice.
   ========================================================================== */

/* Trip.com affiliate tags appended to every `trip` link (account Allianceid/SID, tag 'stays'). */
const TRIP_AFF = '?Allianceid=10931222&SID=332915878&trip_sub1=stays&trip_sub3=D20229841';

const STAYS = [

  /* ---- Stayed ---------------------------------------------------------- */
  {
    trip: 'istanbul-hotel-detail-15930114/cheers-vintage-hostel/',
    name: 'Cheers Vintage Hostel', "lat":41.005938,"lon":28.979865,"coordinateSource":"https://www.travelmyth.com/Istanbul/Hotels/Cheers-Vintage-Hostel_tmid3562993", city: 'Istanbul', country: 'Türkiye',
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '', url: '',
    en: { note: '' }, ja: { note: '' }
  },
  {
    savedId: 'stay-osaka-candeo-hotels-osaka', name: 'CANDEO HOTELS Osaka The Tower', "tripAffiliate":"https://www.trip.com/hotels/osaka-hotel-detail-117477710/candeo-hotels-osaka-the-tower/?Allianceid=10931222&SID=332915878&trip_sub1=&trip_sub3=D22501040", "photo":{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/%E3%82%AB%E3%83%B3%E3%83%87%E3%82%AA%E3%83%9B%E3%83%86%E3%83%AB%E3%82%BA%E5%A4%A7%E9%98%AA%E3%82%B6%E3%83%BB%E3%82%BF%E3%83%AF%E3%83%BC_2025.jpg/960px-%E3%82%AB%E3%83%B3%E3%83%87%E3%82%AA%E3%83%9B%E3%83%86%E3%83%AB%E3%82%BA%E5%A4%A7%E9%98%AA%E3%82%B6%E3%83%BB%E3%82%BF%E3%83%AF%E3%83%BC_2025.jpg","source":"https://commons.wikimedia.org/wiki/File:%E3%82%AB%E3%83%B3%E3%83%87%E3%82%AA%E3%83%9B%E3%83%86%E3%83%AB%E3%82%BA%E5%A4%A7%E9%98%AA%E3%82%B6%E3%83%BB%E3%82%BF%E3%83%AF%E3%83%BC_2025.jpg","author":"Fotoinjp","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0/","width":960,"height":720,"altEn":"Hotel exterior","altJa":"ホテルの外観"}, "bookingUrl":"https://www.booking.com/hotel/jp/candeo-hotels-osaka-the-tower.html","bookingProvider":"Booking.com", "lat":34.695368,"lon":135.500674,"coordinateSource":"https://www.ehotelsreviews.com/candeo-hotels-osaka-the-tower-11250483-en", city: 'Osaka', country: 'Japan',
    kind: 'hotel', stayed: true, solo: null, rating: '', price: '', url: 'https://www.candeohotels.com/en/osaka-tower/',
    en: { note: '' }, ja: { note: '' }
  },
  {
    /* Added 2026-10-14 from her message. Coordinates are the building at 24 E Congress Pkwy (approx.). */
    trip: 'chicago-hotel-detail-2193571/hi-chicago-hostel/',
    name: 'HI Chicago, The J. Ira & Nicki Harris Family Hostel', photo: {"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/HI-Chicago_Hostel.JPG/500px-HI-Chicago_Hostel.JPG","source":"https://commons.wikimedia.org/wiki/File:HI-Chicago_Hostel.JPG","author":"Hied5","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/File:HI-Chicago_Hostel.JPG#Licensing","width":500,"height":750,"altEn":"Hostel photo (2007)","altJa":"宿の写真（2007年）"}, city: 'Chicago', country: 'USA',
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '', url: '',
    lat: 41.876, lon: -87.626,
    en: { note: "My rating is ★4! There weren’t many events for guests to socialise during my stay." },
    ja: { note: "私の評価は★4！宿泊者同士で交流できるイベントは、私が滞在したときにはあまりありませんでした。" }
  },
  {
    /* Added 2026-10-14 from her message; Hostelworld page she sent: https://www.hostelworld.com/hostels/p/71161/geneva-hostel/
       (plain listing, not an affiliate link — kept out of `url` so the card doesn't call it "their site").
       Coordinates are the Rue Rothschild building near Cornavin station (approx.). */
    trip: 'geneva-hotel-detail-2088322/geneva-hostel/',
    name: 'Geneva Hostel', city: 'Geneva', country: 'Switzerland',
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '', url: '',
    lat: 46.216, lon: 6.141,
    en: { note: "My rating is ★3! I was happy breakfast was included, but the beds had no curtains and there were no social events during my stay." },
    ja: { note: "私の評価は★3！朝食が含まれていたのは嬉しかったですが、ベッドにカーテンがなく、滞在中は交流イベントもありませんでした。" }
  },
  {
    /* Added 2026-10-15 from her Google Maps link (place "From P", Hakuba). Glamping domes. */
    trip: 'hakuba-hotel-detail-104533125/from-p/',
    name: 'From P', city: 'Hakuba', country: 'Japan',
    kind: 'glamping', stayed: true, solo: null, rating: '', price: '', url: '',
    lat: 36.6950, lon: 137.8490,
    en: { note: "The views were truly beautiful, and the area offers hot springs, saunas and skiing! Restaurants and bars were easy to reach." },
    ja: { note: "景色が本当に美しく、温泉やサウナ、スキーも楽しめるエリアです！飲食店やバーにもアクセスしやすかったです。" }
  },
  {
    /* Added 2026-10-17 — she stayed here (Mie trip, Aug 2023). Coordinates approx. (Ago Bay, Shima). */
    trip: 'shima-hotel-detail-704103/miyako-resort-shima-bayside-terrace/',
    name: 'Miyako Resort Shima Bayside Terrace', city: 'Shima', country: 'Japan',
    kind: 'hotel', stayed: true, solo: null, rating: '', price: '', url: '',
    lat: 34.296, lon: 136.811,
    en: { note: "Breakfast was delicious! The pool was also free to use when I stayed." },
    ja: { note: "朝食がとてもおいしかったです！私が宿泊したときは、プールも無料で利用できました。" }
  },
  {
    name: 'Sakaeya Ryokan', "tripAffiliate":"https://www.trip.com/hotels/shiga-kogen-hotel-detail-705616/sakaeya/?Allianceid=10931222&SID=332915878&trip_sub1=&trip_sub3=D22501040", "bookingUrl":"https://www.booking.com/hotel/jp/sakaeya.html","bookingProvider":"Booking.com", city: 'Nagano', country: 'Japan',
    kind: 'ryokan', stayed: true, solo: null, rating: '4.7', price: '', url: '',
    lat: 36.735, lon: 138.432,
    en: { note: '' }, ja: { note: '' }
  },
  {
    trip: 'urayasu-hotel-detail-1497509/oriental-hotel-tokyo-bay/',
    name: 'Oriental Hotel Tokyo Bay', "photo":{"url":"https://upload.wikimedia.org/wikipedia/commons/5/57/OrientalHotel-tokyo_bay_Entrance.jpg","source":"https://commons.wikimedia.org/wiki/File:OrientalHotel-tokyo_bay_Entrance.jpg","author":"Pedia-City","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","width":1280,"height":720,"altEn":"Hotel entrance","altJa":"ホテルの入口"}, city: 'Tokyo', country: 'Japan',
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
    name: "Ostello Bello Genova", "bookingUrl":"https://www.hostelworld.com/hostels/p/307681/ostello-bello-genova/","hostelworldAffiliate":"https://hostelworld.prf.hn/click/camref:1011l5R6LD/destination:https%3A%2F%2Fwww.hostelworld.com%2Fhostels%2Fp%2F307681%2Fostello-bello-genova%2F","bookingProvider":"Hostelworld", "lat":44.416316,"lon":8.923508,"coordinateSource":"https://www.ehotelsreviews.com/ostello-bello-genova-7403954-en",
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
    name: "Anda Venice", photo: {"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Anda_Venice.jpg/960px-Anda_Venice.jpg","source":"https://commons.wikimedia.org/wiki/File:Anda_Venice.jpg","author":"Luca.favorido","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","width":960,"height":720,"altEn":"Hostel photo (2023)","altJa":"宿の写真（2023年）"}, "bookingUrl":"https://www.hostelworld.com/hostels/p/285768/anda-venice/","hostelworldAffiliate":"https://hostelworld.prf.hn/click/camref:1011l5R6LD/destination:https%3A%2F%2Fwww.hostelworld.com%2Fhostels%2Fp%2F285768%2Fanda-venice%2F","bookingProvider":"Hostelworld",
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
    name: "Whole Wide World Hostel & Bar", "bookingUrl":"https://www.hostelworld.com/hostels/p/275977/whole-wide-world-hostel-and-bar/","hostelworldAffiliate":"https://hostelworld.prf.hn/click/camref:1011l5R6LD/destination:https%3A%2F%2Fwww.hostelworld.com%2Fhostels%2Fp%2F275977%2Fwhole-wide-world-hostel-and-bar%2F","bookingProvider":"Hostelworld",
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
    name: "Wanderlust Inn", "tripAffiliate":"https://www.trip.com/hotels/uchisar-hotel-detail-129929207/wanderlust-inn-cappadocia/?Allianceid=10931222&SID=332915878&trip_sub1=&trip_sub3=D22501040", "lat":38.6302355,"lon":34.8006091,"coordinateSource":"https://www.google.com/maps/place/Wanderlustinn/data=!4m2!3m1!1s0x152a6f0aeb9b1691:0x567afbffeb63117e", "bookingUrl":"https://www.booking.com/hotel/tr/wanderlust-inn-cappadocia.html","bookingProvider":"Booking.com",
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
    name: "Get Hi Hostel Chiang Rai", "lat":19.9017429,"lon":99.8304352,"coordinateSource":"https://www.visitthailandtoday.com/hotels-resorts/chiang-rai/get-hi-hostel", "bookingUrl":"https://www.hostelworld.com/hostels/p/293523/get-hi-hostel-chiang-rai/","hostelworldAffiliate":"https://hostelworld.prf.hn/click/camref:1011l5R6LD/destination:https%3A%2F%2Fwww.hostelworld.com%2Fhostels%2Fp%2F293523%2Fget-hi-hostel-chiang-rai%2F","bookingProvider":"Hostelworld", city: "Chiang Rai", country: "Thailand",
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '', url: '',
    en: { note: '' }, ja: { note: '' }
  },
  {
    name: "Rom Casa Hostel Da Nang", "lat":16.04844,"lon":108.2466,"coordinateSource":"https://findit.city/en/vietnam/da-nang/places/hotels/rom-casa-hostel-10747827206", "bookingUrl":"https://www.hostelworld.com/hostels/p/341129/rom-casa-hostel/","hostelworldAffiliate":"https://hostelworld.prf.hn/click/camref:1011l5R6LD/destination:https%3A%2F%2Fwww.hostelworld.com%2Fhostels%2Fp%2F341129%2From-casa-hostel%2F","bookingProvider":"Hostelworld", city: "Da Nang", country: "Vietnam",
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '', url: '',
    en: { note: '' }, ja: { note: '' }
  },
  {
    name: "Fuse Old Town Hoi An", "hostelworldAffiliate":"https://hostelworld.prf.hn/click/camref:1011l5R6LD/destination:https%3A%2F%2Fwww.hostelworld.com%2Fhostels%2Fp%2F317286%2Ffuse-old-town-hoi-an%2F", "lat":15.881632,"lon":108.329106,"coordinateSource":"https://www.travelmyth.com/Hoi-An/Hotels/Fuse-Old-Town-Hoi-An_tmid6131229", "bookingUrl":"https://www.hostelworld.com/hostels/p/317286/fuse-old-town-hoi-an/","bookingProvider":"Hostelworld", city: "Hoi An", country: "Vietnam",
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '', url: '',
    en: { note: '' }, ja: { note: '' }
  },
  {
    name: "Onederz Siem Reap", "hostelworldAffiliate":"https://hostelworld.prf.hn/click/camref:1011l5R6LD/destination:https%3A%2F%2Fwww.hostelworld.com%2Fhostels%2Fp%2F102800%2Fonederz-hostel-siem-reap%2F", "lat":13.356189,"lon":103.852516,"coordinateSource":"https://zf.maps.me/maps/country-brhraajaannaackr-kmbujaa/city-krungsiemraap-257838557/", "bookingUrl":"https://www.hostelworld.com/hostels/p/102800/onederz-siem-reap/","bookingProvider":"Hostelworld", city: "Siem Reap", country: "Cambodia",
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '', url: '',
    en: { note: '' }, ja: { note: '' }
  },
  {
    name: "The Farm Hostel Nusa Penida", "lat":-8.680426,"lon":115.535746,"coordinateSource":"https://www.travelmyth.fi/Nusa-Penida/Hotellit/The-Farm-Nusa-Party-Hostel_tmid10363582", "bookingUrl":"https://www.hostelworld.com/hostels/p/331175/the-farm-hostel-nusa-penida/","hostelworldAffiliate":"https://hostelworld.prf.hn/click/camref:1011l5R6LD/destination:https%3A%2F%2Fwww.hostelworld.com%2Fhostels%2Fp%2F331175%2Fthe-farm-hostel-nusa-penida%2F","bookingProvider":"Hostelworld", city: "Nusa Penida", country: "Indonesia",
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '', url: '',
    en: { note: '' }, ja: { note: '' }
  },
  {
    name: "Coco Khao Sok Hostel", "bookingUrl":"https://www.hostelworld.com/hostels/p/272084/coco-khao-sok-hostel/","hostelworldAffiliate":"https://hostelworld.prf.hn/click/camref:1011l5R6LD/destination:https%3A%2F%2Fwww.hostelworld.com%2Fhostels%2Fp%2F272084%2Fcoco-khao-sok-hostel%2F","bookingProvider":"Hostelworld", "lat":8.90859,"lon":98.523207,"coordinateSource":"https://www.ehotelsreviews.com/coco-khao-sok-hostel-1938888-en", city: "Khao Sok", country: "Thailand",
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '', url: '',
    en: { note: '' }, ja: { note: '' }
  },
  {
    name: "Where is hostel - Koh Tao", "lat":10.071,"lon":99.828,"coordinateSource":"https://kohtao-live.com/places/where-is-hostel-koh-tao/", "bookingUrl":"https://www.hostelworld.com/hostels/p/334536/where-is-hostel-koh-tao/","hostelworldAffiliate":"https://hostelworld.prf.hn/click/camref:1011l5R6LD/destination:https%3A%2F%2Fwww.hostelworld.com%2Fhostels%2Fp%2F334536%2Fwhere-is-hostel-koh-tao%2F","bookingProvider":"Hostelworld", city: "Koh Tao", country: "Thailand",
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '', url: '',
    en: { note: '' }, ja: { note: '' }
  },
  {
    name: "Nomads Bangkok Khao San Road Hostel", "lat":13.7594513,"lon":100.4976719,"coordinateSource":"https://www.google.com/maps/place/Nomads+Bangkok+Khao+San+Road+Hostel/data=!4m10!3m9!1s0x30e29965d07cb9cd:0xa0663f8faa4d71f4!5m2!4m1!1i2!8m2!3d13.7594513!4d100.4976719!16s%2Fg%2F11z0j8c_rn", "bookingUrl":"https://www.hostelworld.com/hostels/p/337829/nomads-bangkok-khao-san-road-hostel/","hostelworldAffiliate":"https://hostelworld.prf.hn/click/camref:1011l5R6LD/destination:https%3A%2F%2Fwww.hostelworld.com%2Fhostels%2Fp%2F337829%2Fnomads-bangkok-khao-san-road-hostel%2F","bookingProvider":"Hostelworld", city: "Bangkok", country: "Thailand",
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '', url: '',
    en: { note: '' }, ja: { note: '' }
  },
  {
    name: "Latroupe Jacobs Inn", "hostelworldAffiliate":"https://hostelworld.prf.hn/click/camref:1011l5R6LD/destination:https%3A%2F%2Fwww.hostelworld.com%2Fhostels%2Fp%2F110%2Flatroupe-jacobs-inn%2F", "bookingUrl":"https://www.hostelworld.com/hostels/p/110/latroupe-jacobs-inn/","bookingProvider":"Hostelworld", "lat":53.350718,"lon":-6.251553,"coordinateSource":"https://www.ehotelsreviews.com/latroupe-jacobs-inn-40302-en", city: "Dublin", country: "Ireland",
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '', url: '',
    en: { note: '' }, ja: { note: '' }
  },
  {
    name: "St Christopher's Paris - Canal", "bookingUrl":"https://www.hostelworld.com/hostels/p/19865/st-christopher-s-paris-canal/","hostelworldAffiliate":"https://hostelworld.prf.hn/click/camref:1011l5R6LD/destination:https%3A%2F%2Fwww.hostelworld.com%2Fhostels%2Fp%2F19865%2Fst-christopher-s-paris-canal%2F","bookingProvider":"Hostelworld", "lat":48.888606,"lon":2.379005,"coordinateSource":"https://www.ehotelsreviews.com/st-christopher-s-paris-494903-en", city: "Paris", country: "France",
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '', url: '',
    en: { note: '' }, ja: { note: '' }
  },
  {
    name: "Good People Design Hostel", photo: {"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Good_People_Design_Hostel.jpg/960px-Good_People_Design_Hostel.jpg","source":"https://commons.wikimedia.org/wiki/File:Good_People_Design_Hostel.jpg","author":"Александр Сигачёв","license":"CC0 1.0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/","width":960,"height":720,"altEn":"Hostel photo (2026)","altJa":"宿の写真（2026年）"}, "lat":44.823502,"lon":20.462769,"coordinateSource":"https://yandex.com/maps/10522/belgrade/house/ZkkYcgFiTkMOQFpufXRzcnljZg%3D%3D/", "bookingUrl":"https://www.hostelworld.com/hostels/p/296454/good-people-design-hostel/","hostelworldAffiliate":"https://hostelworld.prf.hn/click/camref:1011l5R6LD/destination:https%3A%2F%2Fwww.hostelworld.com%2Fhostels%2Fp%2F296454%2Fgood-people-design-hostel%2F","bookingProvider":"Hostelworld", city: "Belgrade", country: "Serbia",
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '', url: '',
    en: { note: '' }, ja: { note: '' }
  },
  {
    name: "Key Hostel Serdika", "bookingUrl":"https://www.hostelworld.com/hostels/p/331498/key-hostel-serdika/","hostelworldAffiliate":"https://hostelworld.prf.hn/click/camref:1011l5R6LD/destination:https%3A%2F%2Fwww.hostelworld.com%2Fhostels%2Fp%2F331498%2Fkey-hostel-serdika%2F","bookingProvider":"Hostelworld", "lat":42.69974,"lon":23.319617,"coordinateSource":"https://www.ehotelsreviews.com/key-hostel-serdika-13905389-en", city: "Sofia", country: "Bulgaria",
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '', url: '',
    en: { note: '' }, ja: { note: '' }
  },

  {
    savedId: 'stay-bali-the-farm-hostel', name: 'The Farm Hostel', "hostelworldAffiliate":"https://hostelworld.prf.hn/click/camref:1011l5R6LD/destination:https%3A%2F%2Fwww.hostelworld.com%2Fhostels%2Fp%2F101104%2Fthe-farm-hostel%2F", "bookingUrl":"https://www.hostelworld.com/hostels/p/101104/the-farm-hostel/","bookingProvider":"Hostelworld", city: 'Canggu', country: 'Indonesia',
    kind: 'hostel', stayed: true, solo: null, rating: '4.4', price: '', url: '',
    lat: -8.646, lon: 115.138,
    en: { note: '' }, ja: { note: '' }
  },

  /* ---- Operator-run stays, carried over from the tours page ------------ */
  {
    trip: 'ha-giang-hotel-detail-5708346/bong-hostel-ha-giang-loop/',
    name: 'Bong Hostels & Tours', city: 'Ha Giang City', country: 'Vietnam',
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '',
    url: 'https://bongbackpackerhostel.com/',
    lat: 22.833, lon: 104.983,
    en: { note: '' }, ja: { note: '' }
  },
  {
    name: 'Mador Hostel', "hostelworldAffiliate":"https://hostelworld.prf.hn/click/camref:1011l5R6LD/destination:https%3A%2F%2Fwww.hostelworld.com%2Fhostels%2Fp%2F275227%2Fmador-malang-dorm-hostel%2F", "bookingUrl":"https://www.hostelworld.com/hostels/p/275227/mador-malang-dorm-hostel/","bookingProvider":"Hostelworld", city: 'Malang', country: 'Indonesia',
    kind: 'hostel', stayed: true, solo: null, rating: '', price: '',
    url: 'https://www.madorhostel.com/',
    lat: -7.966, lon: 112.632,
    en: { note: '' }, ja: { note: '' }
  },
  {
    name: "Mama's Homestay", "tripAffiliate":"https://www.trip.com/hotels/ha-giang-1-hotel-detail-22156397/mama-s-homestay/?Allianceid=10931222&SID=332915878&trip_sub1=&trip_sub3=D22501040", "bookingUrl":"https://www.booking.com/hotel/vn/mamas-homestay.en-gb.html","bookingProvider":"Booking.com", city: 'Ha Giang', country: 'Vietnam',
    kind: 'homestay', stayed: true, solo: null, rating: '', price: '',
    url: 'https://mamashomestay.com/',
    lat: 22.826, lon: 104.978,
    en: { note: '' }, ja: { note: '' }
  },
  {
    name: 'Khao Sok Smiley Lakehouse', "tripAffiliate":"https://www.trip.com/hotels/ban-tha-khun-hotel-detail-21851513/smiley-lakehouse/?Allianceid=10931222&SID=332915878&trip_sub1=&trip_sub3=D22501040", "bookingUrl":"https://khaosok-smiley.com/bookings/","bookingProvider":"Official", city: 'Khao Sok', country: 'Thailand',
    kind: 'other', stayed: true, solo: null, rating: '', price: '',
    url: 'https://khaosok-smiley.com/', check: true,
    lat: 8.913, lon: 98.527,
    en: { note: '' }, ja: { note: '' }
  },

  /* Additional completed stays supplied by Shiyou; booking identifiers and dates omitted. */
  {"solo":null,"rating":"","price":"","url":"","en":{"note":""},"ja":{"note":""},"name":"White Penny Hostel", "hostelworldAffiliate":"https://hostelworld.prf.hn/click/camref:1011l5R6LD/destination:https%3A%2F%2Fwww.hostelworld.com%2Fhostels%2Fp%2F317746%2Fwhite-penny-hostel%2F", "lat":-8.681173,"lon":115.15342,"coordinateSource":"https://www.travelmyth.com/Seminyak/Hotels/White-Penny-Bali_tmid5848665", "bookingUrl":"https://www.hostelworld.com/hostels/p/317746/white-penny-hostel/","bookingProvider":"Hostelworld","city":"Bali","country":"Indonesia","kind":"hostel","stayed":true},
  {"solo":null,"rating":"","price":"","url":"","en":{"note":""},"ja":{"note":""},"name":"Glow SaPa Hotel","lat":22.3394158,"lon":103.843894,"coordinateSource":"https://www.google.com/maps/place/Glow+Sapa+Hotel/data=!4m2!3m1!1s0x36cd4125ba7a6e01:0xa04559dbb1a06fda","city":"Sapa","country":"Vietnam","kind":"hotel","stayed":true,"trip":"tt-sa-pa-hotel-detail-130413469/glow-sapa-hotel/"},
  {"solo":null,"rating":"","price":"","url":"","en":{"note":""},"ja":{"note":""},"name":"WOOD WOOD HOSTEL", "lat":17.966459,"lon":102.609492,"coordinateSource":"https://www.ehotelsreviews.com/wood-wood-hostel-14895300-en","city":"Vientiane","country":"Laos","kind":"hostel","stayed":true,"trip":"vientiane-hotel-detail-131740736/wood-wood-hostel/"},
  {"solo":null,"rating":"","price":"","url":"","en":{"note":""},"ja":{"note":""},"name":"J Place Hotel", "tripAffiliate":"https://www.trip.com/hotels/bangkok-hotel-detail-106245445/j-place-hotel/?Allianceid=10931222&SID=332915878&trip_sub1=&trip_sub3=D22501040", "bookingUrl":"https://www.booking.com/hotel/th/j-place.en-gb.html","bookingProvider":"Booking.com", "lat":13.806285,"lon":100.581042,"coordinateSource":"https://www.ehotelsreviews.com/j-place-hotel-9788132-sv","city":"Bangkok","country":"Thailand","kind":"hotel","stayed":true},
  {"solo":null,"rating":"","price":"","url":"","en":{"note":""},"ja":{"note":""},"name":"Villa Saint Exupéry Beach Hostel", "bookingUrl":"https://www.hostelworld.com/hostels/p/43540/villa-saint-exupery-beach/","hostelworldAffiliate":"https://hostelworld.prf.hn/click/camref:1011l5R6LD/destination:https%3A%2F%2Fwww.hostelworld.com%2Fhostels%2Fp%2F43540%2Fvilla-saint-exupery-beach%2F","bookingProvider":"Hostelworld","lat":43.698868,"lon":7.2703129,"city":"Nice","country":"France","kind":"hostel","stayed":true},

  {"name":"The Royal Park Hotel Maihama Resort Tokyo-Bay", "tripAffiliate":"https://www.trip.com/hotels/urayasu-hotel-detail-128830901/the-royal-park-hotel-maihama-resort-tokyo-bay/?Allianceid=10931222&SID=332915878&trip_sub1=&trip_sub3=D22501040", "bookingUrl":"https://www.booking.com/hotel/jp/the-royal-park-maihama-resort-tokyo-bay.html","bookingProvider":"Booking.com","lat":35.6267082,"lon":139.8969092,"city":"Maihama","country":"Japan","kind":"hotel","stayed":true,"solo":null,"rating":"","price":"","url":"https://www.royalparkhotels.co.jp/en/the/maihama/","en":{"note":""},"ja":{"note":""}},

  /* Stay confirmed by Shiyou. */
  {"solo":null,"rating":"","price":"","url":"https://www.discoveryprimea.com/","en":{"note":""},"ja":{"note":""},"name":"Discovery Primea", "tripAffiliate":"https://ph.trip.com/hotels/makati-hotel-detail-2019272/discovery-primea/?Allianceid=10931222&SID=332915878&trip_sub1=&trip_sub3=D22501040", "bookingUrl":"https://www.booking.com/hotel/ph/discovery-primea.html","bookingProvider":"Booking.com","lat":14.5537613,"lon":121.0269433,"city":"Makati","country":"Philippines","kind":"hotel","stayed":true}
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
