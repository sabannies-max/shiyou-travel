/* Full place pages (place.html?id=…). Recommendations are ONLY what Shiyou herself said (taken from routes.js); her own photos are shown with no captions. "q" is the Google Maps search for that item. */
const PLACE_GUIDE = {
 "alsace": {
  "todo": [
   {
    "t": {
     "ja": "絵本のような村々",
     "en": "The storybook villages"
    },
    "q": "Riquewihr"
   },
   {
    "t": {
     "ja": "ストラスブールを拠点にする",
     "en": "Base yourself in Strasbourg"
    },
    "q": "Strasbourg"
   },
   {
    "t": {
     "ja": "コルマールへ電車で日帰り",
     "en": "A day trip to Colmar by train"
    },
    "q": "Colmar"
   }
  ],
  "note": {
   "en": "I recommend using Strasbourg as a base to explore nearby towns. Colmar is an easy day trip by train!",
   "ja": "ストラスブールを拠点に、周辺の街を巡るのがおすすめです。コルマールへも電車で日帰り旅行を楽しめます！"
  },
  "skip": {
   "en": "",
   "ja": ""
  }
 },
 "dolomites": {
  "todo": [
   {
    "t": {
     "ja": "カンナレージョに泊まって、朝7時に外へ",
     "en": "Stay in Cannaregio and go out at 7am"
    },
    "q": "Cannaregio Venice"
   },
   {
    "t": {
     "ja": "ドロミテで一泊する",
     "en": "Stay a night in the Dolomites"
    },
    "q": "Cortina d'Ampezzo"
   }
  ],
  "note": {
   "en": "Stay in Cannaregio, not San Marco, and walk out at 7am before the day boats arrive.",
   "ja": "サンマルコではなくカンナレージョに滞在し、日帰り船が来る前の朝7時に外へ。"
  },
  "skip": {
   "en": "",
   "ja": ""
  }
 },
 "balkans": {
  "todo": [
   {
    "t": {
     "ja": "バスで3か国を回る",
     "en": "Travel the three countries by bus"
    },
    "q": "Belgrade bus station"
   },
   {
    "t": {
     "ja": "長距離バスの運行情報・予約方法を確認する",
     "en": "Check long-distance bus schedules and booking options"
    },
    "q": "Sofia Central Bus Station"
   }
  ],
  "note": {
   "en": "When touring the Balkans, consider long-distance buses as well as trains. Check schedules and how to buy tickets before travelling.",
   "ja": "バルカン半島を周遊する際は、鉄道だけでなく長距離バスもチェックしてみてください。移動前に運行情報やチケットの購入方法を確認しておくと安心です。"
  },
  "skip": {
   "en": "",
   "ja": ""
  }
 },
 "turkiye": {
  "todo": [
   {
    "t": {
     "ja": "イスタンブール",
     "en": "Istanbul"
    },
    "q": "Istanbul"
   },
   {
    "t": {
     "ja": "カッパドキアの日の出の気球",
     "en": "The sunrise balloons in Cappadocia"
    },
    "q": "Goreme hot air balloon"
   },
   {
    "t": {
     "ja": "気球は滞在の早い段階で予約する",
     "en": "Book a balloon ride early in your stay"
    },
    "q": "Goreme balloon tour"
   }
  ],
  "note": {
   "en": "Be aware of pickpocketing, scams and sexual harassment in tourist areas and crowded places. If you want to take a balloon ride, book early in your stay and allow a backup day in case of weather cancellations.",
   "ja": "観光地や混雑した場所では、スリや詐欺、性的な嫌がらせなどにも注意しましょう。気球に乗りたい方は、滞在の早い段階で予約し、天候による欠航に備えて予備日を設けておきましょう。"
  },
  "skip": {
   "en": "",
   "ja": ""
  }
 },
 "ireland": {
  "todo": [
   {
    "t": {
     "ja": "パブを堪能する",
     "en": "Enjoy the pubs"
    },
    "q": "Temple Bar Dublin"
   },
   {
    "t": {
     "ja": "ホステルのパブクロールを予約する",
     "en": "Book the hostel pub crawl"
    },
    "q": "pub crawl Dublin hostel"
   }
  ],
  "note": {
   "en": "If you’d like to meet fellow travellers, check whether your accommodation organises pub crawls or other social events!",
   "ja": "旅仲間と交流したい方は、宿泊先のパブ巡りなどの交流イベントもチェックしてみてください！"
  },
  "skip": {
   "en": "",
   "ja": ""
  }
 },
 "riviera": {
  "todo": [
   {
    "t": {
     "ja": "ニースを拠点にする",
     "en": "Base yourself in Nice"
    },
    "q": "Nice France"
   },
   {
    "t": {
     "ja": "海を見ながら朝日を堪能する",
     "en": "Watch the sunrise by the sea"
    },
    "q": "Promenade des Anglais"
   },
   {
    "t": {
     "ja": "モナコとカンヌへ電車で",
     "en": "Monaco and Cannes by train"
    },
    "q": "Monaco"
   }
  ],
  "note": {
   "en": "Use Nice as a base for nearby places such as Monaco and Cannes! Enjoy a morning overlooking the sea, too.",
   "ja": "ニースを拠点に、モナコやカンヌなど周辺の街を巡るのがおすすめです！海を眺めながら迎える朝も、ぜひ楽しんでみてください。"
  },
  "skip": {
   "en": "",
   "ja": ""
  }
 },
 "north-thailand": {
  "todo": [
   {
    "t": {
     "en": "Take the slow boat to Laos",
     "ja": "ラオスへスローボートで行く"
    },
    "q": "Luang Prabang slow boat Huay Xai"
   },
   {
    "t": {
     "ja": "ゾウに会いに行く",
     "en": "Meet the elephants"
    },
    "q": "Chiang Mai elephant sanctuary"
   },
   {
    "t": {
     "ja": "沢山のカフェをめぐる",
     "en": "Café hopping"
    },
    "q": "cafe Chiang Mai"
   },
   {
    "t": {
     "ja": "勝手に友達ができるホステル",
     "en": "The hostels, where friends happen by themselves"
    },
    "q": "hostel Chiang Mai"
   },
   {
    "t": {
     "ja": "パイ（パーティーをしたい方向け）",
     "en": "Pai (for the ones who want to party)"
    },
    "q": "Pai Thailand"
   }
  ],
  "note": {
   "en": "Pai is also great for meeting fellow travellers and enjoying parties!",
   "ja": "パイは、旅仲間との交流やパーティーを楽しみたい方にもおすすめです！"
  },
  "skip": {
   "en": "",
   "ja": ""
  }
 },
 "vietnam-north": {
  "todo": [
   {
    "t": {
     "ja": "バイクの後ろに乗って、ベトナムの田舎を3〜4日回る（ハザンループ）",
     "en": "Ride on the back of a bike through the Vietnamese countryside for 3–4 days (Ha Giang Loop)"
    },
    "q": "Ha Giang Loop"
   },
   {
    "t": {
     "ja": "グループでパーティー、美味しい伝統料理",
     "en": "Parties in a group, and delicious traditional food"
    },
    "q": "Ha Giang homestay"
   },
   {
    "t": {
     "ja": "運転に自信がなければ、イージーライダーに乗る",
     "en": "If you are not a confident rider, go with an Easy Rider"
    },
    "q": "Easy Rider Ha Giang"
   }
  ],
  "note": {
   "en": "If you’re not used to riding motorbikes, I recommend an easy rider. I used one myself. Since you’ll travel on mountain roads, wear a helmet and check your travel insurance coverage.",
   "ja": "バイクの運転に慣れていない方には、イージーライダーがおすすめです。私自身も利用しました。山道を走るため、ヘルメットの着用や海外旅行保険の補償内容も確認しておきましょう。"
  },
  "skip": {
   "en": "",
   "ja": ""
  }
 },
 "vietnam-central": {
  "todo": [
   {
    "t": {
     "ja": "ランタンの旧市街（ホイアン）",
     "en": "The lantern old town (Hoi An)"
    },
    "q": "Hoi An Ancient Town"
   },
   {
    "t": {
     "ja": "15分でビーチへ",
     "en": "The beach, 15 minutes away"
    },
    "q": "An Bang Beach"
   },
   {
    "t": {
     "ja": "手頃な価格のローカル料理",
     "en": "Affordable local food"
    },
    "q": "Hoi An food"
   },
   {
    "t": {
     "ja": "オーダーメイドの服や小物の料金を比較",
     "en": "Compare prices for made-to-order clothes and accessories"
    },
    "q": "Hoi An tailor"
   },
   {
    "t": {
     "ja": "自転車を借りる",
     "en": "Rent a bicycle"
    },
    "q": "bicycle rental Hoi An"
   }
  ],
  "note": {
   "en": "If you need a break, rent a bicycle, have clothes made or simply enjoy a few relaxing days!",
   "ja": "少し休みたい方にもおすすめです！自転車で街を巡ったり、服を仕立てたり、ゆっくり過ごす日も楽しんでみてください。"
  },
  "skip": {
   "en": "",
   "ja": ""
  }
 },
 "laos-slow": {
  "todo": [
   {
    "t": {
     "ja": "2日間のスローボート",
     "en": "The two-day slow boat"
    },
    "q": "Huay Xai slow boat Luang Prabang"
   },
   {
    "t": {
     "ja": "スローボートの終点の街並み（フランスとラオスのコンビネーション）",
     "en": "The town at the end of the slow boat, a French and Lao mix"
    },
    "q": "Luang Prabang old town"
   },
   {
    "t": {
     "ja": "滝をめぐる",
     "en": "The waterfalls"
    },
    "q": "Kuang Si Falls"
   }
  ],
  "note": {
   "en": "If you have time, I recommend the two-day slow boat down the Mekong! Enjoy the journey itself while meeting travellers from around the world.",
   "ja": "時間に余裕がある方には、2日間かけてメコン川を下るスローボートがおすすめです！移動そのものを楽しみながら、世界中の旅人と交流できます。"
  },
  "skip": {
   "en": "",
   "ja": ""
  }
 },
 "thai-islands": {
  "todo": [
   {
    "t": {
     "ja": "ダイビングのライセンス（オープンウォーター）を取る",
     "en": "Get your diving licence (Open Water)"
    },
    "q": "Koh Tao dive school"
   },
   {
    "t": {
     "ja": "島で友達を作る",
     "en": "Make friends on the island"
    },
    "q": "Koh Tao hostel"
   }
  ],
  "note": {
   "en": "If you’re interested in diving, I recommend earning an Open Water certification! Courses also offer opportunities to meet fellow travellers.",
   "ja": "ダイビングに興味がある方には、オープンウォーターの資格取得がおすすめです！講習を通じて、旅仲間と出会える機会もあります。"
  },
  "skip": {
   "en": "",
   "ja": ""
  }
 },
 "bali-islands": {
  "todo": [
   {
    "t": {
     "ja": "クタ以外の場所へ行く",
     "en": "Go to somewhere other than Kuta"
    },
    "q": "Ubud"
   },
   {
    "t": {
     "ja": "スローボートで目的地へ",
     "en": "Go to your destination by slow boat"
    },
    "q": "Padang Bai fast boat Nusa Penida"
   },
   {
    "t": {
     "ja": "ペニダは、1日ドライバーを雇って回る",
     "en": "Nusa Penida: hire a driver for the day"
    },
    "q": "Nusa Penida driver"
   }
  ],
  "note": {
   "en": "Some roads on Nusa Penida are in poor condition. If you’re not used to riding motorbikes, consider hiring a local driver.",
   "ja": "ヌサペニダ島には路面状況の悪い道もあります。バイクの運転に慣れていない方は、現地のドライバーに移動を任せることもおすすめです。"
  },
  "skip": {
   "en": "",
   "ja": ""
  }
 },
 "cambodia": {
  "todo": [
   {
    "t": {
     "en": "Café culture",
     "ja": "カフェ文化"
    },
    "q": "cafes Siem Reap"
   },
   {
    "t": {
     "en": "Croissant and iced coffee, most mornings",
     "ja": "ほぼ毎朝、クロワッサンとアイスコーヒー"
    },
    "q": "Angkor Wat sunrise"
   },
   {
    "t": {
     "en": "Lunch for next to nothing",
     "ja": "ほとんどお金のかからないランチ"
    },
    "q": ""
   },
   {
    "t": {
     "ja": "アンコールワットの朝日",
     "en": "The sunrise at Angkor Wat"
    },
    "q": "Angkor Wat sunrise"
   },
   {
    "t": {
     "ja": "ローカルのツアーガイドを個人で頼む",
     "en": "Hire a local tour guide yourself"
    },
    "q": "tour guide Siem Reap"
   },
   {
    "t": {
     "ja": "バイクで一人で回る",
     "en": "Ride around alone by bike"
    },
    "q": "scooter rental Siem Reap"
   }
  ],
  "note": {
   "en": "A clear sunrise isn’t guaranteed, but I’d still make time for Angkor Wat. Plan how to get around the temples before you go.",
   "ja": "きれいな朝日が見られるとは限りませんが、アンコールワットはぜひ訪れてほしい場所です。遺跡を巡る移動手段も事前に確認しておきましょう。"
  },
  "skip": {
   "en": "",
   "ja": ""
  }
 },
 "kyoto": {
  "todo": [
   {
    "t": {
     "en": "Fushimi Inari before 7am",
     "ja": "朝7時前の伏見稲荷"
    },
    "q": "Fushimi Inari Taisha"
   },
   {
    "t": {
     "en": "Eating your way through Nishiki Market at lunchtime",
     "ja": "昼の錦市場で食べ歩き"
    },
    "q": "Nishiki Market"
   },
   {
    "t": {
     "en": "An evening stroll through Gion and Pontocho",
     "ja": "夜の祇園と先斗町をお散歩"
    },
    "q": "Gion Pontocho"
   },
   {
    "t": {
     "en": "Kurama to Kibune — over the mountain, then enjoy a riverside kawadoko!",
     "ja": "鞍馬から貴船へ、山越えの先で川床を楽しめます！"
    },
    "q": "Kibune Kawadoko Kurama"
   }
  ],
  "note": {
   "en": "",
   "ja": ""
  },
  "skip": {
   "en": "Visit Kiyomizu-dera early in the morning to avoid crowds. Take your time enjoying Kyoto’s streets!",
   "ja": "清水寺の混雑を避けたい方には、早朝の観光がおすすめです。ゆっくりと京都の街並みを楽しんでみてください！"
  }
 },
 "tokyo": {
  "todo": [
   {
    "t": {
     "en": "Vintage shopping and live music in Shimokitazawa",
     "ja": "下北沢で古着とライブ"
    },
    "q": "Shimokitazawa"
   },
   {
    "t": {
     "en": "Breakfast at Tsukiji outer market at 8am",
     "ja": "朝8時の築地場外で朝ごはん"
    },
    "q": "Tsukiji Outer Market"
   },
   {
    "t": {
     "en": "A wander through old-style Tokyo in Yanaka",
     "ja": "谷中で昔ながらの東京を散策"
    },
    "q": "Yanaka Ginza"
   },
   {
    "t": {
     "en": "A standing bar under the Yurakucho train tracks",
     "ja": "有楽町のガード下で立ち飲み"
    },
    "q": "Yurakucho under the tracks izakaya"
   }
  ],
  "note": {
   "en": "",
   "ja": ""
  },
  "skip": {
   "en": "If Tokyo’s crowds and urban atmosphere leave you feeling tired, explore nearby cities such as Yokohama!",
   "ja": "東京の人混みや都会の雰囲気に少し疲れたら、横浜など周辺の街にも足を延ばしてみてください！"
  }
 },
 "osaka": {
  "todo": [
   {
    "t": {
     "en": "Eating your way through Kuromon Market in the morning",
     "ja": "朝の黒門市場で食べ歩き"
    },
    "q": "Kuromon Market"
   },
   {
    "t": {
     "en": "Kushikatsu in Shinsekai",
     "ja": "新世界で串カツ"
    },
    "q": "Shinsekai Kushikatsu"
   },
   {
    "t": {
     "en": "A night out in Namba to really enjoy Osaka!",
     "ja": "難波で夜遊びして大阪を満喫！"
    },
    "q": "Namba Osaka"
   }
  ],
  "note": {
   "en": "",
   "ja": ""
  },
  "skip": {
   "en": "If you’re staying in Kyoto, a day trip to Osaka is a great option. Enjoy different parts of Kansai without changing accommodation!",
   "ja": "京都に滞在している方は、大阪への日帰り旅行もおすすめです。宿を移動せずに、関西のさまざまな魅力を楽しめます！"
  }
 },
 "kobe": {
  "todo": [
   {
    "t": {
     "en": "Nankinmachi, Kobe’s Chinatown",
     "ja": "神戸の中華街、南京町"
    },
    "q": "Nankinmachi Kobe"
   },
   {
    "t": {
     "en": "Pork buns from Roshoki",
     "ja": "老祥記の豚まん"
    },
    "q": "Rouxiangji Kobe"
   },
   {
    "t": {
     "en": "Lunch at the retro café Alliance Graphique",
     "ja": "レトロなカフェ、アリアンス・グラフィックでランチ"
    },
    "q": "Alliance Graphique Kobe"
   }
  ],
  "note": {
   "en": "",
   "ja": ""
  },
  "skip": {
   "en": "",
   "ja": ""
  }
 },
 "nara": {
  "todo": [
   {
    "t": {
     "en": "Todai-ji early in the morning",
     "ja": "朝早くの東大寺"
    },
    "q": "Todaiji"
   },
   {
    "t": {
     "en": "Then get away from the crowds and wander the forest paths of Kasuga Taisha",
     "ja": "そのあとは人混みを離れて、春日大社の森の小道を散策"
    },
    "q": "Kasuga Taisha forest path"
   }
  ],
  "note": {
   "en": "",
   "ja": ""
  },
  "skip": {
   "en": "Deer may gather around you if you have deer crackers. If you prefer to keep your distance, there’s no need to buy them.",
   "ja": "鹿せんべいを持っていると、鹿が集まってくることがあります。鹿との距離を保ちたい方は、無理に購入する必要はありません。"
  }
 },
 "ise-shima": {
  "todo": [
   {
    "t": {
     "en": "Okage Yokocho by Ise Jingu — a Matsusaka beef croquette from a street stall",
     "ja": "伊勢神宮のおかげ横丁で、松阪牛コロッケの食べ歩き"
    },
    "q": "Okage Yokocho Ise"
   },
   {
    "t": {
     "en": "A boat out on Ago Bay",
     "ja": "英虞湾をボートで"
    },
    "q": "Ago Bay boat Shima"
   },
   {
    "t": {
     "en": "A night at Miyako Resort Shima Bayside Terrace, with the pool above the bay",
     "ja": "都リゾート 志摩 ベイサイドテラスに一泊。湾を見下ろすプール"
    },
    "q": "Miyako Resort Shima Bayside Terrace"
   }
  ],
  "note": {
   "en": "",
   "ja": ""
  },
  "skip": {
   "en": "",
   "ja": ""
  }
 },
 "hakone": {
  "todo": [
   {
    "t": {
     "en": "If you're travelling alone, I recommend a night at a ryokan with a private open-air bath, so you can enjoy onsen time all to yourself",
     "ja": "一人旅なら、露天風呂付きの部屋がある旅館に一泊して自分だけの温泉時間を満喫するのがお勧め"
    },
    "q": "Hakone ryokan private open-air bath"
   }
  ],
  "note": {
   "en": "",
   "ja": ""
  },
  "skip": {
   "en": "If time allows, I recommend staying overnight in Hakone. Relax and take your time enjoying the hot springs.",
   "ja": "時間に余裕があれば、箱根では一泊するのがおすすめです。温泉に入りながら、ゆったりとした時間を楽しんでみてください。"
  }
 },
 "kanazawa": {
  "todo": [
   {
    "t": {
     "en": "Fresh seafood at Omicho Market",
     "ja": "近江町市場で新鮮な海鮮"
    },
    "q": "Omicho Market"
   },
   {
    "t": {
     "en": "An evening walk through the Higashi Chaya district",
     "ja": "夕方のひがし茶屋街を散策"
    },
    "q": "Higashi Chaya District"
   },
   {
    "t": {
     "en": "Kenrokuen right after it opens!",
     "ja": "開園直後の兼六園へ!"
    },
    "q": "Kenrokuen"
   }
  ],
  "note": {
   "en": "",
   "ja": ""
  },
  "skip": {
   "en": "",
   "ja": ""
  }
 },
 "hiroshima": {
  "todo": [
   {
    "t": {
     "en": "Take a half day to go through the Peace Memorial Museum slowly",
     "ja": "平和記念資料館は半日かけてじっくりと"
    },
    "q": "Hiroshima Peace Memorial Museum"
   },
   {
    "t": {
     "en": "Stay a night on Miyajima and enjoy the quiet island after the last ferry",
     "ja": "宮島に一泊して、最終フェリー後の静かな島を楽しもう"
    },
    "q": "Miyajima"
   }
  ],
  "note": {
   "en": "",
   "ja": ""
  },
  "skip": {
   "en": "If you want to explore Hiroshima and Miyajima in depth, I recommend staying overnight rather than taking a day trip.",
   "ja": "広島や宮島をじっくり観光したい方には、日帰りよりも宿泊を伴う旅行がおすすめです。"
  }
 },
 "takayama": {
  "todo": [
   {
    "t": {
     "en": "Morning markets by the river",
     "ja": "川沿いの朝市"
    },
    "q": "Miyagawa Morning Market"
   },
   {
    "t": {
     "en": "Hida beef, standing, from a street stall",
     "ja": "屋台の飛騨牛を立ったまま"
    },
    "q": "Hida beef Takayama street food"
   }
  ],
  "note": {
   "en": "",
   "ja": ""
  },
  "skip": {
   "en": "If you want to explore the areas around Takayama, consider renting a car for more flexibility.",
   "ja": "高山の周辺エリアまで観光したい方は、レンタカーも検討してみてください。移動の自由度が広がります！"
  }
 },
 "nagano": {
  "todo": [
   {
    "t": {
     "en": "Hakuba Coffee Stand, then OTTO donuts, in Hakuba village",
     "ja": "白馬村の Hakuba Coffee Stand と OTTO donuts"
    },
    "q": "Hakuba Coffee Stand"
   },
   {
    "t": {
     "en": "A night in a glamping dome at From P — the alps turn pink at sunrise",
     "ja": "From P のグランピングドームに一泊。朝日でアルプスがピンクに染まります"
    },
    "q": "OTTO donuts Hakuba"
   },
   {
    "t": {
     "en": "Lake Nojiri in winter, frozen, with Mt Myoko behind",
     "ja": "冬の野尻湖。凍った湖の向こうに妙高山"
    },
    "q": "From P Hakuba"
   },
   {
    "t": {
     "en": "Lunch at the St. Cousair winery in Iizuna",
     "ja": "飯綱町のサンクゼール・ワイナリーでランチ"
    },
    "q": "Lake Nojiri"
   }
  ],
  "note": {
   "en": "",
   "ja": ""
  },
  "skip": {
   "en": "",
   "ja": ""
  }
 },
 "okinawa": {
  "todo": [
   {
    "t": {
     "en": "Go beyond Naha and head out to the outer islands",
     "ja": "那覇だけでなく離島へ足を延ばそう"
    },
    "q": "Okinawa remote islands"
   },
   {
    "t": {
     "en": "Enjoy Okinawa's sea with diving or snorkelling!",
     "ja": "ダイビングやシュノーケリングで沖縄の海を満喫！"
    },
    "q": "Okinawa snorkeling diving"
   }
  ],
  "note": {
   "en": "",
   "ja": ""
  },
  "skip": {
   "en": "Typhoons can affect travel in August and September, so check your travel dates and booking cancellation conditions.",
   "ja": "8〜9月は台風の影響を受けることもあるため、旅行時期や予約のキャンセル条件を確認しておくと安心です。"
  }
 },
 "hokkaido": {
  "todo": [
   {
    "t": {
     "en": "Base yourself in Sapporo and get around by rental car",
     "ja": "札幌を拠点にレンタカーで巡ろう"
    },
    "q": "Sapporo"
   },
   {
    "t": {
     "en": "The flower fields of Furano and Biei in summer, and snow in Niseko in winter!",
     "ja": "夏は富良野・美瑛の花畑、冬はニセコで雪を満喫！"
    },
    "q": "Furano Biei"
   }
  ],
  "note": {
   "en": "",
   "ja": ""
  },
  "skip": {
   "en": "Hokkaido is vast, so choose transport according to the places you want to visit. A rental car can be useful for attractions outside cities.",
   "ja": "北海道は広いため、行きたい場所に合わせて移動手段を選びましょう。郊外の観光地を巡るなら、レンタカーも便利です！"
  },
  "photos": [
   "/assets/img/route/p22.jpg",
   "/assets/img/route/p20.jpg",
   "/assets/img/route/p23.jpg",
   "/assets/img/route/p19.jpg",
   "/assets/img/route/p02.jpg"
  ]
 },
 "jp-backpack": {
  "todo": [
   {
    "t": {
     "en": "Ferry from Nagoya to Hokkaido (two nights on board)",
     "ja": "名古屋からフェリーで北海道へ（船内で2泊）"
    },
    "q": "Nagoya Port Ferry Terminal"
   },
   {
    "t": {
     "en": "Horse riding in Sapporo",
     "ja": "札幌で乗馬"
    },
    "q": "horse riding Sapporo"
   },
   {
    "t": {
     "en": "Ferry back to Sendai",
     "ja": "帰りもフェリーで仙台へ"
    },
    "q": "Tomakomai Ferry Terminal"
   },
   {
    "t": {
     "en": "Tokyo and Disney",
     "ja": "東京・ディズニー"
    },
    "q": "Tokyo Disneyland"
   },
   {
    "t": {
     "en": "Yokohama",
     "ja": "横浜"
    },
    "q": "Yokohama Red Brick Warehouse"
   },
   {
    "t": {
     "en": "Shonan and Atami",
     "ja": "湘南・熱海"
    },
    "q": "Atami"
   },
   {
    "t": {
     "en": "Night bus back to Kyoto",
     "ja": "夜行バスで京都へ"
    },
    "q": "Kyoto Station night bus"
   }
  ],
  "note": {
   "en": "",
   "ja": ""
  },
  "skip": {
   "en": "",
   "ja": ""
  },
  "photos": [
   "/assets/img/route/p14.jpg",
   "/assets/img/route/p16.jpg",
   "/assets/img/route/p17.jpg",
   "/assets/img/route/p08.jpg",
   "/assets/img/route/p09.jpg",
   "/assets/img/route/p13.jpg",
   "/assets/img/route/p15.jpg",
   "/assets/img/route/p12.jpg"
  ],
  "gallery": [
   "/assets/img/route/p01.jpg",
   "/assets/img/route/p03.jpg",
   "/assets/img/route/p04.jpg",
   "/assets/img/route/p05.jpg",
   "/assets/img/route/p06.jpg",
   "/assets/img/route/p07.jpg",
   "/assets/img/route/p10.jpg",
   "/assets/img/route/p11.jpg",
   "/assets/img/route/p18.jpg",
   "/assets/img/route/p21.jpg",
   "/assets/img/route/p24.jpg",
   "/assets/img/route/p25.jpg"
  ]
 }
};
