/* ==========================================================================
   YOUR PHOTOS
   Drop image files into  assets/img/shots/  then list them here.

   Until a file exists the slot shows a dashed placeholder naming the exact
   filename it is waiting for, so you can see where each one will land.
   Add or remove entries freely — the page rebuilds from this list.

   file  : filename inside assets/img/shots/
   en/ja : caption
   where : the place, shown small underneath
   ========================================================================== */

const SHOTS = [

  /* Nagano — Hakuba (Jan 2024), Lake Nojiri & Iizuna (Mar 2025) */
  { file: 'nagano-2.jpg', album: 'nagano',     where: 'Hakuba, Nagano',
    en: 'The whole Northern Alps, from an empty field',  ja: '誰もいない雪原から、北アルプス全部' },
  { file: 'nagano-3.jpg', album: 'nagano',     where: 'Hakuba, Nagano',
    en: 'Hakuba village, with the range right behind it', ja: '白馬の村と、すぐ後ろの山並み' },
  { file: 'nagano-5.jpg', album: 'nagano',     where: 'Hakuba, Nagano',
    en: 'Icicles longer than your arm',                   ja: '腕より長いつらら' },
  { file: 'nagano-6.jpg', album: 'nagano',     where: 'Lake Nojiri, Nagano',
    en: 'Lake Nojiri, frozen, with Mt Myoko behind',      ja: '凍った野尻湖と、奥の妙高山' },
  { file: 'nagano-7.jpg', album: 'nagano',     where: 'Lake Nojiri, Nagano',
    en: 'The forest after dark, lit up for the night',    ja: '日が暮れたあとの、灯りのついた森' },

  /* Izmit farm stay — Worldpackers, June 2025 */
  { file: 'izmit-3.jpg', album: 'izmit',       where: 'Near Izmit, Türkiye',
    en: 'The night the whole farm came out for it',  ja: '農場のみんなが外に出てきた夜' },

  /* East Java — Bromo & Ijen, added from her own photos */
  { file: 'east-java-6.jpg', album: 'east-java',   where: 'Mount Bromo, East Java',
    en: 'A temple in a sea of ash',                 ja: '火山灰の海に立つ寺' },
  { file: 'east-java-5.jpg', album: 'east-java',   where: 'Mount Bromo, East Java',
    en: 'Horses do the last stretch up',            ja: '最後の登りは馬に任せる' },

  /* Ha Giang Loop — the wide shot also fills the destination card at
     assets/img/ha-giang.jpg. The 'ha-giang.jpg' slot above keeps its
     original caption; these are the rest of the four days. */
  { file: 'ha-giang-8.jpg', album: 'ha-giang',    where: 'Ha Giang Loop, Vietnam',
    en: 'This is the view people come for',         ja: 'みんなこの景色を見に来る' },
  { file: 'ha-giang-3.jpg', album: 'ha-giang',    where: 'Ha Giang Loop, Vietnam',
    en: '', ja: '' },
  { file: 'ha-giang-11.jpg', album: 'ha-giang',   where: 'Ha Giang Loop, Vietnam',
    en: '', ja: '' },
  /* ---- Added 2026-09-14 from her Photos library, searched place by place ---- */
  /* Chiang Mai, Thailand */
  { file: 'chiang-mai-a22.jpg', album: 'chiang-mai', where: 'Chiang Mai, Thailand',
    en: 'The forest road up to the temples', ja: 'お寺へ続く森の道' },
  { file: 'chiang-mai-a17.jpg', album: 'chiang-mai', where: 'Chiang Mai, Thailand',
    en: 'A quiet lane of plants and cafés', ja: '植物とカフェが並ぶ静かな小道' },
  { file: 'chiang-mai-a30.jpg', album: 'chiang-mai', where: 'Chiang Mai, Thailand',
    en: 'Lunch for next to nothing', ja: 'ほとんどお金のかからないランチ' },
  /* Hoi An, Vietnam */
  { file: 'hoi-an-a21.jpg', album: 'hoi-an', where: 'Hoi An, Vietnam',
    en: 'An Bang beach, fifteen minutes away', ja: '15分で行けるアンバンビーチ' },
  { file: 'hoi-an-a16.jpg', album: 'hoi-an', where: 'Hoi An, Vietnam',
    en: 'Cycling out through the rice fields', ja: '田んぼの中を自転車で' },
  /* Luang Prabang, Laos */
  { file: 'luang-prabang-a07.jpg', album: 'luang-prabang', where: 'Luang Prabang, Laos',
    en: 'Mountains all the way down the river', ja: '川沿いにどこまでも続く山' },
  { file: 'luang-prabang-a12.jpg', album: 'luang-prabang', where: 'Luang Prabang, Laos',
    en: 'French shutters and frangipani', ja: 'フランス風の窓とプルメリア' },
  { file: 'luang-prabang-a15.jpg', album: 'luang-prabang', where: 'Luang Prabang, Laos',
    en: 'The Nam Khan, slow and brown', ja: 'ゆったり流れるナムカン川' },
  { file: 'luang-prabang-a21.jpg', album: 'luang-prabang', where: 'Luang Prabang, Laos',
    en: 'Roots bigger than a car', ja: '車より大きい木の根' },
  /* Nong Khiaw, Laos */
  /* Nusa Penida, Indonesia */
  { file: 'nusa-penida-a19.jpg', album: 'nusa-penida', where: 'Nusa Penida, Indonesia',
    en: 'Coffee in the shade', ja: '日陰でコーヒー' },
  { file: 'nusa-penida-a06.jpg', album: 'nusa-penida', where: 'Nusa Penida, Indonesia',
    en: 'Mango slush the size of your head', ja: '顔くらいあるマンゴースムージー' },
  /* Dublin, Ireland */
  { file: 'dublin-a13.jpg', album: 'dublin', where: 'Dublin, Ireland',
    en: 'Trinity College, under a big sky', ja: '大きな空の下のトリニティ・カレッジ' },
  { file: 'dublin-a24.jpg', album: 'dublin', where: 'Dublin, Ireland',
    en: 'Dublin Castle from the gardens', ja: '庭から見るダブリン城' },
  { file: 'dublin-a22.jpg', album: 'dublin', where: 'Dublin, Ireland',
    en: 'A church on every other corner', ja: '角を曲がるたびに教会' },
  { file: 'dublin-a16.jpg', album: 'dublin', where: 'Dublin, Ireland',
    en: 'Red brick and hanging flowers', ja: '赤レンガと花のかかった窓' },
  { file: 'dublin-a21.jpg', album: 'dublin', where: 'Dublin, Ireland',
    en: 'Temple Bar', ja: 'テンプル・バー' },
  { file: 'dublin-a19.jpg', album: 'dublin', where: 'Dublin, Ireland',
    en: 'Everyone leaves a line', ja: 'みんな一言残していく' },
  { file: 'dublin-a07.jpg', album: 'dublin', where: 'Dublin, Ireland',
    en: 'O’Connell Street', ja: 'オコンネル通り' },
  /* Siem Reap, Cambodia */
  { file: 'siem-reap-a34.jpg', album: 'siem-reap', where: 'Siem Reap, Cambodia',
    en: 'Smoothie bowl, back in town', ja: '町に戻ってスムージーボウル' },
  /* Venice, Italy */
  { file: 'venice-a07.jpg', album: 'venice', where: 'Venice, Italy',
    en: 'Canal colours in full sun', ja: '日差しの中の運河の色' },
  { file: 'venice-a10.jpg', album: 'venice', where: 'Venice, Italy',
    en: 'Carnival masks in a shop window', ja: 'ショーウィンドウのカーニバル仮面' },
  /* Cortina d'Ampezzo, Italy */
  { file: 'cortina-a01.jpg', album: 'cortina', where: 'Cortina d\'Ampezzo, Italy',
    en: 'Corso Italia on a wet afternoon', ja: '雨の午後のイタリア通り' },
  { file: 'cortina-a07.jpg', album: 'cortina', where: 'Cortina d\'Ampezzo, Italy',
    en: 'Painted houses in the old centre', ja: '旧市街の壁画のある家' },
  /* Zagreb, Croatia */
  { file: 'zagreb-a05.jpg', album: 'zagreb', where: 'Zagreb, Croatia',
    en: 'A graffiti alley in the upper town', ja: '上の町のグラフィティの路地' },
  /* Belgrade, Serbia */
  { file: 'belgrade-a07.jpg', album: 'belgrade', where: 'Belgrade, Serbia',
    en: 'Walking Knez Mihailova', ja: 'クネズ・ミハイロヴァ通りを歩く' },
  /* Sofia, Bulgaria */
  { file: 'sofia-a09.jpg', album: 'sofia', where: 'Sofia, Bulgaria',
    en: 'Vitosha Boulevard, mountain at the end', ja: 'ヴィトシャ通り、奥に山' },
  /* Nice, France */
  { file: 'nice-a14.jpg', album: 'nice', where: 'Nice, France',
    en: 'Belle Époque on every block', ja: 'どの通りにもベル・エポック建築' },
  { file: 'nice-a03.jpg', album: 'nice', where: 'Nice, France',
    en: 'Late night on the promenade side', ja: '夜遅くのプロムナード周辺' },
  /* Monaco */
  { file: 'monaco-a06.jpg', album: 'monaco', where: 'Monaco',
    en: 'A gallery of mirrors and chandeliers', ja: '鏡とシャンデリアの回廊' },
  { file: 'monaco-a13.jpg', album: 'monaco', where: 'Monaco',
    en: 'A grotto courtyard with bonsai', ja: '盆栽のある洞窟の中庭' },
  { file: 'monaco-a01.jpg', album: 'monaco', where: 'Monaco',
    en: 'Monaco from above', ja: '上から見るモナコ' },
  /* Chiang Rai, Thailand */
  { file: 'chiang-rai-a09.jpg', album: 'chiang-rai', where: 'Chiang Rai, Thailand',
    en: 'Inside the Blue Temple', ja: '青の寺の内部' },
  { file: 'chiang-rai-a12.jpg', album: 'chiang-rai', where: 'Chiang Rai, Thailand',
    en: 'Every surface painted', ja: 'すべての面に絵が描かれている' },
  { file: 'chiang-rai-a13.jpg', album: 'chiang-rai', where: 'Chiang Rai, Thailand',
    en: 'Walking through a cave', ja: '洞窟の中を歩く' },
  /* Hanoi, Vietnam */
  /* Da Nang, Vietnam */
  { file: 'da-nang-a03.jpg', album: 'da-nang', where: 'Da Nang, Vietnam',
    en: 'The beach after dark', ja: '夜のビーチ' },
  { file: 'da-nang-a16.jpg', album: 'da-nang', where: 'Da Nang, Vietnam',
    en: 'A temple gate hung with lanterns', ja: '提灯のかかる寺の門' },
  /* Vientiane, Laos */
  { file: 'vientiane-a14.jpg', album: 'vientiane', where: 'Vientiane, Laos',
    en: 'Rides and lights by the Mekong', ja: 'メコン川沿いの遊具と光' },
  { file: 'vientiane-a01.jpg', album: 'vientiane', where: 'Vientiane, Laos',
    en: 'An old back lane', ja: '古い裏路地' },
  /* Bangkok, Thailand */
  { file: 'bangkok-a02.jpg', album: 'bangkok', where: 'Bangkok, Thailand',
    en: 'A canal off the main road', ja: '大通りから外れた運河' },
  { file: 'bangkok-a14.jpg', album: 'bangkok', where: 'Bangkok, Thailand',
    en: 'Quiet water in the old city', ja: '旧市街の静かな水路' },
  { file: 'bangkok-a04.jpg', album: 'bangkok', where: 'Bangkok, Thailand',
    en: 'Mango season', ja: 'マンゴーの季節' },
  /* Bali, Indonesia */
  { file: 'bali-a14.jpg', album: 'bali', where: 'Bali, Indonesia',
    en: 'Sunset off the pier', ja: '桟橋から見る夕日' },
  { file: 'bali-a05.jpg', album: 'bali', where: 'Bali, Indonesia',
    en: 'A bamboo market stall', ja: '竹でできた市場の屋台' },
  { file: 'bali-a12.jpg', album: 'bali', where: 'Bali, Indonesia',
    en: 'Something green and cold', ja: '冷たくて緑のドリンク' },
  { file: 'bali-a09.jpg', album: 'bali', where: 'Bali, Indonesia',
    en: 'Quiz night, every week', ja: '毎週あるクイズナイト' },
  /* Lombok, Indonesia */
  { file: 'lombok-a08.jpg', album: 'lombok', where: 'Lombok, Indonesia',
    en: 'Sunset over the south coast', ja: '南海岸に沈む夕日' },
  { file: 'lombok-a10.jpg', album: 'lombok', where: 'Lombok, Indonesia',
    en: 'Tobacco fields inland', ja: '内陸のたばこ畑' },
  { file: 'lombok-a11.jpg', album: 'lombok', where: 'Lombok, Indonesia',
    en: 'Iced coffee in Kuta', ja: 'クタでアイスコーヒー' },
  { file: 'lombok-a18.jpg', album: 'lombok', where: 'Lombok, Indonesia',
    en: 'Walking home after dark', ja: '暗くなってから歩いて帰る' },
  /* Khao Sok, Thailand */
  { file: 'khao-sok-a18.jpg', album: 'khao-sok', where: 'Khao Sok, Thailand',
    en: 'The jungle trail', ja: 'ジャングルの小道' },
  { file: 'khao-sok-a04.jpg', album: 'khao-sok', where: 'Khao Sok, Thailand',
    en: 'Roti from the night market', ja: '夜市のロティ' },
  /* Manila, Philippines */
  /* Cebu, Philippines */
  /* Siargao, Philippines */
  { file: 'siargao-a02.jpg', album: 'siargao', where: 'Siargao, Philippines',
    en: 'Friday night on the main strip', ja: 'メインストリートの金曜の夜' },
  /* Istanbul, Türkiye */
  { file: 'istanbul-a04.jpg', album: 'istanbul', where: 'Istanbul, Türkiye',
    en: 'On the Bosphorus shore', ja: 'ボスポラス海峡のほとり' },
  { file: 'istanbul-a13.jpg', album: 'istanbul', where: 'Istanbul, Türkiye',
    en: 'Dolmabahçe Palace staircase', ja: 'ドルマバフチェ宮殿の階段' },
  { file: 'istanbul-a02.jpg', album: 'istanbul', where: 'Istanbul, Türkiye',
    en: 'The old bazaar streets', ja: '古いバザールの通り' },
  { file: 'istanbul-a10.jpg', album: 'istanbul', where: 'Istanbul, Türkiye',
    en: 'Kebab dinner', ja: 'ケバブの夕食' },
  /* Göreme, Türkiye */
  { file: 'cappadocia-a02.jpg', album: 'cappadocia', where: 'Göreme, Türkiye',
    en: 'Balloons going up before sunrise', ja: '日の出前に上がる気球' },

  /* ---- Added 2026-09-14, part 2 — Strasbourg/Sapa/Ninh Binh, found via
     the Photos app's own search bar (place-name search alone missed them) ---- */
  { file: 'strasbourg-a02.jpg', album: 'strasbourg', where: 'Palais Rohan, Strasbourg',
    en: 'Porcelain in the state apartments',   ja: '大司教の間に並ぶ陶磁器' },
  { file: 'strasbourg-a05.jpg', album: 'strasbourg', where: 'Palais Rohan, Strasbourg',
    en: 'The spiral staircase down',           ja: '螺旋階段を下りる' },
  { file: 'strasbourg-a07.jpg', album: 'strasbourg', where: 'Strasbourg, France',
    en: 'A side street, no tourists on it',    ja: '観光客のいない裏通り' },
  { file: 'strasbourg-a08.jpg', album: 'strasbourg', where: 'Parc de l’Orangerie, Strasbourg',
    en: 'The half-timbered pavilion in the park', ja: '公園の中の木組みの東屋' },

  { file: 'sapa-a03.jpg', album: 'sapa', where: 'Sapa, Vietnam',
    en: 'Asking for directions, first night',  ja: '着いた夜、道を尋ねて' },
  { file: 'sapa-a04.jpg', album: 'sapa', where: 'Sapa, Vietnam',
    en: 'Balconies going up the hill',         ja: '坂道に並ぶバルコニー' },

  { file: 'ninh-binh-a01.jpg', album: 'ninh-binh', where: 'Ninh Binh, Vietnam',
    en: 'Morning, riding out of town',         ja: '朝、町を抜けて走る' },

  /* ---- Added 2026-10-11 from her Photos picks (A05 A06 A23 A28 A42 A48,
     C19 C20 C30 C34; C02 was an Instagram screenshot, removed). Captions are not shown on the site — en/ja are alt text only. ---- */
  { file: 'albisola-1.jpg', album: 'albisola', where: 'Albisola, Italy',
    en: 'Albisola, Italy', ja: 'アルビソーラ（イタリア）' },
  { file: 'albisola-2.jpg', album: 'albisola', where: 'Albisola, Italy',
    en: 'Albisola, Italy', ja: 'アルビソーラ（イタリア）' },
  { file: 'albisola-3.jpg', album: 'albisola', where: 'Albisola, Italy',
    en: 'Albisola, Italy', ja: 'アルビソーラ（イタリア）' },
  { file: 'albisola-4.jpg', album: 'albisola', where: 'Albisola, Italy',
    en: 'Albisola, Italy', ja: 'アルビソーラ（イタリア）' },
  { file: 'albisola-5.jpg', album: 'albisola', where: 'Albisola, Italy',
    en: 'Albisola, Italy', ja: 'アルビソーラ（イタリア）' },
  { file: 'albisola-6.jpg', album: 'albisola', where: 'Albisola, Italy',
    en: 'Albisola, Italy', ja: 'アルビソーラ（イタリア）' },

  { file: 'chicago-4.jpg', album: 'chicago', where: 'Chicago, USA',
    en: 'Chicago, USA', ja: 'シカゴ（アメリカ）' },
  { file: 'chicago-2.jpg', album: 'chicago', where: 'Chicago, USA',
    en: 'Chicago, USA', ja: 'シカゴ（アメリカ）' },
  { file: 'chicago-3.jpg', album: 'chicago', where: 'Chicago, USA',
    en: 'Chicago, USA', ja: 'シカゴ（アメリカ）' },
  { file: 'chicago-5.jpg', album: 'chicago', where: 'Chicago, USA',
    en: 'Chicago, USA', ja: 'シカゴ（アメリカ）' },

  /* ---- Added 2026-10-15 from her review picks (Photos library) ---- */
  { file: 'ha-giang-p1.jpg', album: 'ha-giang', where: 'Ha Giang, Vietnam',
    en: 'Ha Giang, Vietnam', ja: 'ハザン（ベトナム）' },
  { file: 'ha-giang-p2.jpg', album: 'ha-giang', where: 'Ha Giang, Vietnam',
    en: 'Ha Giang, Vietnam', ja: 'ハザン（ベトナム）' },
  { file: 'ha-giang-p3.jpg', album: 'ha-giang', where: 'Ha Giang, Vietnam',
    en: 'Ha Giang, Vietnam', ja: 'ハザン（ベトナム）' },
  { file: 'albisola-7.jpg', album: 'albisola', where: 'Albisola, Italy',
    en: 'Albisola, Italy', ja: 'アルビソーラ（イタリア）' },
  { file: 'siargao-p1.jpg', album: 'siargao', where: 'Siargao, Philippines',
    en: 'Siargao, Philippines', ja: 'シアルガオ（フィリピン）' },
  { file: 'siargao-p2.jpg', album: 'siargao', where: 'Siargao, Philippines',
    en: 'Siargao, Philippines', ja: 'シアルガオ（フィリピン）' },
  { file: 'siargao-p3.jpg', album: 'siargao', where: 'Siargao, Philippines',
    en: 'Siargao, Philippines', ja: 'シアルガオ（フィリピン）' },
  { file: 'siargao-p4.jpg', album: 'siargao', where: 'Siargao, Philippines',
    en: 'Siargao, Philippines', ja: 'シアルガオ（フィリピン）' },
  { file: 'siargao-p5.jpg', album: 'siargao', where: 'Siargao, Philippines',
    en: 'Siargao, Philippines', ja: 'シアルガオ（フィリピン）' },

  /* ---- Hakuba in winter, sent by her 2026-10-15 (From P glamping) ---- */
  { file: 'hakuba-w01.jpg', album: 'nagano', where: 'Hakuba, Nagano',
    en: 'Hakuba in winter', ja: '冬の白馬' },
  { file: 'hakuba-w02.jpg', album: 'nagano', where: 'Hakuba, Nagano',
    en: 'Hakuba in winter', ja: '冬の白馬' },
  { file: 'hakuba-w03.jpg', album: 'nagano', where: 'Hakuba, Nagano',
    en: 'Hakuba in winter', ja: '冬の白馬' },
  { file: 'hakuba-w04.jpg', album: 'nagano', where: 'Hakuba, Nagano',
    en: 'Hakuba in winter', ja: '冬の白馬' },
  { file: 'hakuba-w05.jpg', album: 'nagano', where: 'Hakuba, Nagano',
    en: 'Hakuba in winter', ja: '冬の白馬' },
  { file: 'hakuba-w06.jpg', album: 'nagano', where: 'Hakuba, Nagano',
    en: 'Hakuba in winter', ja: '冬の白馬' },
  { file: 'hakuba-w07.jpg', album: 'nagano', where: 'Hakuba, Nagano',
    en: 'Hakuba in winter', ja: '冬の白馬' },
  { file: 'hakuba-w08.jpg', album: 'nagano', where: 'Hakuba, Nagano',
    en: 'Hakuba in winter', ja: '冬の白馬' },
  { file: 'hakuba-w09.jpg', album: 'nagano', where: 'Hakuba, Nagano',
    en: 'Hakuba in winter', ja: '冬の白馬' },
  { file: 'hakuba-w10.jpg', album: 'nagano', where: 'Hakuba, Nagano',
    en: 'Hakuba in winter', ja: '冬の白馬' },
  { file: 'hakuba-w11.jpg', album: 'nagano', where: 'Hakuba, Nagano',
    en: 'Hakuba in winter', ja: '冬の白馬' },
  { file: 'hakuba-w12.jpg', album: 'nagano', where: 'Hakuba, Nagano',
    en: 'Hakuba in winter', ja: '冬の白馬' },

  /* ---- Kyoto, sent by her 2026-10-15 (replaced the old Kyoto set) ---- */
  { file: 'kyoto-1.jpg', album: 'kyoto', where: 'Kiyomizu-dera, Kyoto',
    en: 'Kiyomizu-dera at sunset', ja: '夕暮れの清水寺' },
  { file: 'kyoto-2.jpg', album: 'kyoto', where: 'Kyoto',
    en: 'A second-hand English bookshop', ja: '古本の洋書屋さん' },
  { file: 'kyoto-3.jpg', album: 'kyoto', where: 'Kyoto',
    en: 'Vintage clothing', ja: '古着屋さん' },
  { file: 'kyoto-4.jpg', album: 'kyoto', where: 'Kyoto',
    en: 'Vintage earrings', ja: 'ヴィンテージのイヤリング' },
  { file: 'kyoto-5.jpg', album: 'kyoto', where: 'Kyoto',
    en: 'Lunch', ja: 'ランチ' },

  /* ---- Kobe, sent by her 2026-10-15 ---- */
  { file: 'kobe-1.jpg', album: 'kobe', where: 'Nankinmachi, Kobe',
    en: 'Nankinmachi, Kobe’s Chinatown', ja: '神戸の中華街、南京町' },
  { file: 'kobe-2.jpg', album: 'kobe', where: 'Kobe',
    en: 'Pork buns', ja: '豚まん' },
  { file: 'kobe-3.jpg', album: 'kobe', where: 'Kobe',
    en: 'A retro café', ja: 'レトロなカフェ' },
  { file: 'kobe-4.jpg', album: 'kobe', where: 'Kobe',
    en: 'Lunch', ja: 'ランチ' },

  /* ---- Mie (Ise & Shima), sent by her 2026-10-17 ---- */
  { file: 'mie-01.jpg', album: 'ise-shima', where: 'Shima, Mie',
    en: 'Ago Bay from the lobby', ja: 'ロビーから見た英虞湾' },
  { file: 'mie-02.jpg', album: 'ise-shima', where: 'Shima, Mie',
    en: 'The pool above the bay', ja: '湾を見下ろすプール' },
  { file: 'mie-03.jpg', album: 'ise-shima', where: 'Shima, Mie',
    en: 'Out on Ago Bay by boat', ja: 'ボートで英虞湾へ' },
  { file: 'mie-04.jpg', album: 'ise-shima', where: 'Shima, Mie',
    en: 'Shima', ja: '志摩' },
  { file: 'mie-05.jpg', album: 'ise-shima', where: 'Shima, Mie',
    en: 'Palm trees at night', ja: '夜のヤシの木' },
  { file: 'mie-06.jpg', album: 'ise-shima', where: 'Shima, Mie',
    en: 'Breakfast', ja: '朝ごはん' },
  { file: 'mie-07.jpg', album: 'ise-shima', where: 'Ise, Mie',
    en: 'Okage Yokocho, Ise', ja: '伊勢のおかげ横丁' },
  { file: 'mie-08.jpg', album: 'ise-shima', where: 'Ise, Mie',
    en: 'Matsusaka beef croquette', ja: '松阪牛コロッケ' },
  { file: 'mie-09.jpg', album: 'ise-shima', where: 'Ise, Mie',
    en: 'Steamed bun', ja: 'おまんじゅう' },
  { file: 'mie-10.jpg', album: 'ise-shima', where: 'Ise, Mie',
    en: 'Dango', ja: 'お団子' },
  { file: 'mie-11.jpg', album: 'ise-shima', where: 'Ise, Mie',
    en: 'Soft-serve', ja: 'ソフトクリーム' },
  { file: 'mie-12.jpg', album: 'ise-shima', where: 'Ise, Mie',
    en: 'Orange drinks', ja: 'オレンジのドリンク' },
  { file: 'mie-13.jpg', album: 'ise-shima', where: 'Shima, Mie',
    en: 'Shima', ja: '志摩' },
  { file: 'mie-14.jpg', album: 'ise-shima', where: 'Kashikojima, Mie',
    en: 'Kashikojima Station', ja: '賢島駅' }
];
