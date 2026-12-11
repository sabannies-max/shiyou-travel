/* ==========================================================================
   SAVED PLACES — 374 spots from Shiyou's Google Maps "Favorites" list.
   Country assigned by point-in-polygon against Natural Earth coastlines,
   with the Ryukyu islands corrected by hand (they are absent from the
   coarse dataset and were snapping to Taiwan).

   Format per line:  Country <tab> Name <tab> Rating <tab> Google category <tab> Type

   `Type` is the bucket the map colours pins by. It was derived automatically
   from the Google category, falling back to keywords in the name. Anything the
   rules could not place is `other` — change those by hand, they are the only
   ones likely to be wrong.
   Types: food | attraction | nature | shopping | nightlife | wellness | stay
          | practical | other
   Rating and category are blank where Google had not rendered them.
   Edit freely — the page rebuilds from this file.
   ========================================================================== */

const PLACES_RAW = `
Indonesia	Mt Bromo	4.7	Volcano	nature
Vietnam	Madam Khanh - The Banh Mi Queen	4.6	Sandwich shop	food
Vietnam	Ga Hanoi Cafe	4.8	Cafe	food
Vietnam	FIEU SA PA - Coffee & Kitchen	5.0	Coffee shop	food
Vietnam	àla beauty bar (base 2)	4.9	Nail salon	wellness
Vietnam	Nhà Spa - 75 Hàng Mã	4.7	Health spa	wellness
Laos	Bon Appetit	4.8	French restaurant	food
Laos	Phousi Hill	4.3	Buddhist temple	attraction
Laos	Two Little Birds Cafe	4.6	Vegetarian restaurant	food
Thailand	Saints Bar & Grill	4.9	Restaurant	food
Thailand	Steves Hangover bar	4.5	Bar	nightlife
Thailand	Khun Korn Waterfall	4.6	National park	nature
Thailand	Umbrella Pharma	4.7	Permanently closed	practical
Thailand	Giving Tree Massage	4.6	Thai massage therapist	wellness
Thailand	Yook Samai	4.2	Restaurant	food
Thailand	Beanbag coffee	4.9	Coffee shop	food
Thailand	Thipsamai Padthai Pratoopee	4.2	Noodle shop	food
Thailand	Ruan Mai Sak Thong Health Massage	4.7	Massage spa	wellness
Thailand	Lumphini Park	4.5	City park	nature
Thailand	Blacktip: Coworking, Keto, Smash Burgers, Ice Bath & Sauna	4.8	Restaurant	food
Thailand	Khao Sok Smiley Lakehouse	4.2		nature
Thailand	Cape Ja Te Kang	4.2	Tourist attraction	attraction
Thailand	Shark Bay	4.1	Beach	nature
Thailand	Freedom Beach	4.2	Beach	nature
Thailand	Koh Nang Yuan Viewpoint	4.6	Scenic spot	nature
Thailand	Factory clearance store	3.8	Clothing store	shopping
Thailand	Fruit & Smoothie Stand	4.9	Fruit and vegetable store	shopping
Thailand	John-Suwan Viewpoint	4.7	Observation deck	attraction
Thailand	Dee Dee Thai Food	4.8	Restaurant	food
Thailand	Dough Koh Tao	4.9	Restaurant	food
Thailand	Ao Hin Wong	4.1	Beach	nature
Thailand	Sairee Beach	4.4	Beach	nature
Thailand	Lost Vintage	5.0	Vintage clothing store	shopping
Thailand	Prime Burger Khaosan Road	4.6	Hamburger	food
Thailand	Wakanda club afobeats	3.5	Night club	nightlife
Thailand	Soul Songwat	4.6	Community center	practical
Thailand	KOFF & BUN AT SONGWAT	4.5	Coffee shop	food
Thailand	Song Wat Street Art	4.6	Tourist attraction	attraction
Thailand	Beauty Bloom Nails Lashes Wax	4.8	Nail salon	wellness
Japan	Napule Pizza Kyoto Gion	4.7	Italian	food
Japan	Barcode	4.5	Karaoke bar	nightlife
Japan	Pizzeria Brown Blossom	4.7	Neapolitan	food
Japan	Pan-no-Tajima Shinkyogoku	4.1	Bakery	food
Japan	Burger Revolution Kyoto	4.6	Hamburger	food
Japan	HUB British Pub Sanjōkiyamachi	4.1	Pub	nightlife
Japan	American Diner Andra	4.4	Hamburger	food
Japan	Gohan-ya Isshin	5.0	Modern izakaya restaurant	nightlife
Japan	Pico de Gallo	4.7	Burritos	food
Japan	Hyoe's Burgers + Fries	4.8	Restaurant	food
Japan	99 Pizza	4.6	Pizza	food
Japan	Shogun Burger Gion-Shijo	4.8	Hamburger	food
Japan	Pizza TOKIO STADIUM	4.6	Italian	food
Japan	El Pancho	4.2	Mexican	food
Japan	Bar Nayuta	4.6	Cocktail bar	nightlife
Japan	2nd Street Kyoto Shirakawa	3.7	Used clothing store	shopping
Japan	Hard Rock Cafe Kyoto	4.5	American	food
France	in the Moon	4.4	Bar	nightlife
France	Prince's Palace of Monaco	4.6	Castle	attraction
France	Cooks Monaco	4.3	Italian	food
France	Pizza34	4.8	Pizza	food
Japan	Dokushaku Kotetsu	4.3	Stand bar	nightlife
Japan	Okakidokoro Terakoyahonpo Nishikiichiba Sohonten	3.9	Souvenir store	shopping
Japan	Genzou	3.8	Izakaya	nightlife
Japan	Nishiki Ichiha & Mamemono to Taiyaki	4.0	Dessert	food
Japan	Kyo no Onikudokoro Hiro	4.2	Butcher shop deli	food
Japan	Lets Takahama	3.7	Super public bath	wellness
Japan	Hakuba Happo Onsen (Hot Spring)	4.1	Day-use onsen	wellness
Japan	鈴木養蜂場 はちみつ家	3.7	Store	shopping
Japan	京華小吃(ジンホア) 長野店	3.8	Dim Sum	food
Croatia	McDonald's Dragalić	4.4	Fast Food	food
Japan	KINBE	4.4	Sushi	food
Japan	竹の径	4.4	Tourist attraction	attraction
Japan	熱海スクエアシュークリーム	3.6	Dessert	food
USA	High Falls	4.8	Scenic spot	nature
USA	Cathedral of Saint Paul	4.8	Catholic cathedral	attraction
USA	Minnesota State Fair	4.7	Fairground	attraction
USA	Mall of America®	4.6	Shopping mall	shopping
USA	Bridgeman's	4.7	Restaurant	food
USA	Chick-fil-A	4.5	Fast Food	food
France	BUDDY BUDDY · Nut Butter Coffee Bar	4.6	Coffee shop	food
Ireland	The Bankers Bar	4.4	Irish pub	nightlife
France	Disneyland Paris	4.5	Theme park	attraction
France	Market House Deli	3.8	Fast Food	food
France	Palais Rohan	4.6	Historical landmark	attraction
France	Cathédrale Notre-Dame-de-Strasbourg	4.8	Cathedral	attraction
France	Crêperie du Molard	4.6	Crêperie	food
Switzerland	Rochers de Naye	4.7	Mountain peak	nature
Italy	El Patrón Lounge Bar Risto	4.6	Small Plates	food
Italy	Panetteria Garbarini	4.3	Bakery	food
Italy	Palazzo Spinola di san Luca-Gentile	4.3	Permanently closed	practical
Italy	Foocaccia Food and Drink	4.7	Bakery	food
Italy	Priamar Fortress	4.4	Fortress	attraction
Italy	La Bottega del Pane	4.3	Bakery	food
Italy	Fügassa & Caffè, Panetteria Albisola	4.4	Bakery	food
Italy	Clapsy	4.1	Restaurant	food
Italy	Tasty chicken Pizza Kebab Fast Food	4.1	Pan Asian	food
Italy	Sushiko	4.0	Sushi	food
Italy	Dropped pin (Savona)		Delete this	practical
Türkiye	Afiyet Lokanta	4.7	Permanently closed	practical
Türkiye	MAYAMİR ACCESSORIES AND JEWELRY	4.5	Fashion accessories store	shopping
Italy	Spontini	3.7	Pizza	food
Italy	Saint Mark's Basilica	4.7	Basilica	attraction
Italy	Doge's Palace	4.7	Museum	attraction
Italy	Luganegher	4.6	Ice Cream	food
Italy	Bakarò	4.7	Restaurant	food
Italy	Gelateria Artisan	4.5	Temporarily closed	practical
Croatia	Ethnography Museum	4.5	Ethnographic museum	attraction
Croatia	Croatian National Theatre	4.8	Performing arts theater	attraction
Croatia	Gablaona	4.8	Restaurant	food
Croatia	Night Club & Rock Bar Alcatraz	4.4	Night club	nightlife
Serbia	Bastion of St. James	4.7	Historical landmark	attraction
Serbia	Belgrade Fortress	4.8	Fortress	attraction
Serbia	Kneza Mihaila 28		Street	practical
Serbia	Cevabdzinica Savčić Dorćol	4.6	Ćevapi	food
Bulgaria	718 Breakfast & Brunch	4.6	Brunch	food
Türkiye	Derinkuyu Underground City	4.6	Historical landmark	attraction
Italy	Dropped pin (Savona)		Delete this	practical
Türkiye	Devrent Vadisi	4.7	Tourist attraction	attraction
Türkiye	Kapadokya Seramik - Cappadocia Ceramic	4.4	Art supply store	shopping
Türkiye	Hub Coffee & Kitchen - Yahyakaptan	4.1	Cafe	food
Türkiye	FiveBites Burger	4.4	Hamburger	food
Türkiye	Küçüksu Pavilion	4.6	Museum	attraction
Türkiye	The Blue Mosque	4.7	Mosque	attraction
Türkiye	Karaköy Güllüoğlu - Nadir Güllü	4.4	Dessert shop	food
Japan	8black birds cafe nanajyo kawaramachi	4.4	Coffee shop	food
Japan	Kyoto Gyoza enen Gion Main Branch	4.9	Mandarin restaurant	food
Japan	海味鮮 やま鮮	3.9	Permanently closed	practical
Italy	Dropped pin (Savona)		Delete this	practical
Japan	St.Cousair Winery Restaurant	4.5	European	food
Japan	Sakaeya Ryokan	4.7	Ryokan	stay
Japan	Kozushi	4.9	Sushi	food
Japan	Iizuna Lake	4.1	Nature preserve	nature
Japan	Arrowhead Tavern (Nojiri Coffee)	4.5	Restaurant	food
Japan	Tsukishima Monja Moheji Lucua Osaka	4.9	Monjayaki restaurant	food
Japan	NAGARABBIT CAFE	4.2	Cafe	food
Japan	韓国屋台ホンデポチャ大阪京橋店	4.0	Korean	food
Japan	Moja in the House	4.1	Cafe	food
Japan	LOST BAR	4.7	Bar	nightlife
Japan	Starbucks Coffee - Tokyu Plaza Omotesando Harajuku	4.3	Coffee shop	food
Japan	Cafe Legato	4.7	Restaurant	food
Japan	Bon Voyage	4.4	Gift shop	shopping
Japan	Oriental Hotel Tokyo Bay	4.1	Hotel	stay
Japan	Tokyo DisneySea	4.5	Theme park	attraction
Japan	Junkadelic	4.3	Mexican	food
Japan	The TENT 代官山	4.6	Clothing store	shopping
Japan	Toscana Kamiyacho	4.0	Italian	food
Japan	Asakusa Strawberry Daifuku	4.3	Japanese confectionery shop	food
Japan	Brandy Melville Japan	3.5	Women's clothing store	shopping
Japan	teamLab Borderless	4.6	Art museum	attraction
Japan	Mom's Touch Shibuya	4.4	Fast Food	food
Japan	U.S. burger	4.8	Hamburger	food
Japan	Tale of Genji Museum	4.0	Museum	attraction
Japan	Pain du jour マイング博多駅店	3.8	Bakery	food
Japan	Tenzan	4.3	Japanese sweets restaurant	food
Japan	小倉名物 揚子江の豚まん FC太宰府店	3.8	Takeout Restaurant	food
Japan	Dazaifu Tenmangu Shrine	4.5	Shinto shrine	attraction
Japan	Chocolatier Double Sept	4.4	Chocolate shop	food
Japan	Pizzeria Da Naghino	4.6	Pizza	food
Japan	ORIENTAL HOTEL KYOTO ROKUJO	4.2	Hotel	stay
Japan	Matsu	4.4	Bakery	food
Japan	WOODBERRY COFFEE SHIBUYA	4.4	Coffee shop	food
Japan	BURLESQUE BeautySalon&Eatspace	4.7	Hamburger	food
Japan	glänta Kyoto Sanjo Kawaramachi	4.9	Fashion accessories store	shopping
USA	Ice Skating @ USNWC	4.5	Ice skating rink	attraction
Japan	Pizzeria Marita	4.4	Pizza	food
Japan	Akubi coffee	4.9	Permanently closed	practical
Japan	CRAFTBEER&KYOTO ITALIAN 100K	3.8	Beer hall	nightlife
Japan	インド・ネパール料理 ガンガ	4.3	Indian	food
Japan	Rokkaku Kitchen 109	4.3	Syokudo and Teishoku restaurant	food
Japan	Cafe & Bistro Yuwa	4.6	Japanized western restaurant	food
Japan	Kyoto Okazaki TSUTAYA BOOKS	4.2	Book store	shopping
Japan	Heian-jingū Shrine	4.4	Shinto shrine	attraction
Japan	Kiyomizu-dera	4.6	Buddhist temple	attraction
Japan	Tiger Gyoza Kawaramachi	3.8	Chinese	food
Japan	Green Rabbit Bagels	4.5	Bagel shop	food
Japan	A&W Naha Kanagusuku Store	4.1	Fast Food	food
Japan	Araha Beach Observation Deck	4.8	Park	nature
Japan	Chigunu Beach (Cave of the Beginning)	4.5	Scenic spot	nature
Japan	Ricordi	4.5	Italian	food
Japan	Senjōjiki Cirque	4.6	Scenic spot	nature
Japan	Nettai Shokudo - Shijo Kawaramachi	4.2	Pan Asian	food
Japan	Wine Bistro UmiUsagi			food
Japan	Karaoke Rainbow Kawaramachi			nightlife
Japan	Stumptown Coffee Roasters			food
Japan	Rikuro's Namba Main Branch			food
Japan	バケット くずはモール店			shopping
Japan	Nittodo & Kyoto Cafe			food
Japan	Subway Aeon Mall Kyoto			shopping
Japan	上高地			nature
Japan	エベレストカフェ& バル everest cafe			nightlife
Japan	Kura Sushi			food
Japan	Ikeda Internal Medicine Oike Clinic			practical
Japan	Gorkha durbar Kyoto			food
Japan	PIZZA MONSTAR MIGI			food
Japan	Everest dining			food
Japan	NAMASTE INDIA			food
Japan	Hikiniku to Come (Kyoto)			other
Japan	Kingyoya			other
Japan	Kokusai-dori			other
Japan	Cafe CAHAYA BULAN			food
Japan	たこちゃんhappyビーチ			nature
Japan	Chatan Park Sunset Beach			nature
Japan	Sugar crepe シュガークレープ北谷			food
Japan	American Village			attraction
Japan	Yoiyoi Tei			other
Japan	Kamiji Seaside Park			nature
Japan	New York Pizza			food
Japan	A&W Kokusai St. Matsuo			other
Japan	Yakitori Shuto			food
Japan	4 cuts of life			other
Japan	Italian バール ne?			other
Japan	Sundi			other
Japan	Kyoto Station			practical
Japan	The Bridge (ザ ブリッジ)			other
Japan	Menbo Yamamoto			food
USA	Nothing Bundt Cakes			food
USA	Barnes & Noble			shopping
USA	Marshalls			shopping
USA	Target			shopping
USA	SouthPark			nature
USA	Panda Express			food
USA	Carowinds			attraction
USA	AMC Concord Mills 24			attraction
USA	Mi Pueblo Mexican Grill			food
USA	Topgolf Charlotte - University			attraction
USA	Afton Tavern			food
USA	E Noodles Asian Bistro			food
USA	Charlotte Premium Outlets			shopping
USA	Andaaz			food
USA	Biltmore Bookbinder's Book store			attraction
USA	Biltmore Ice Cream Parlor			attraction
USA	Biltmore			attraction
USA	Biltmore Rose Garden			attraction
USA	sweetFrog Premium Frozen Yogurt			food
USA	Mi Pueblo Mexican Grill			food
USA	Panera Bread			food
USA	Benefit Cosmetics BrowBar			wellness
Japan	K's Pit			other
Japan	Ecostation 21 - Takakura Underground Bicycle Parking			practical
Japan	ener			other
Japan	Daniel's Sole			other
Japan	Peace Pizza ピースピザ			food
Japan	高嶋キャンプ場 フリースペース			nature
Japan	Ukawa Onsen, Yoshino no sato			wellness
Japan	Restaurant 縁 Enishi			other
Japan	Mitoyo Flower Shop			other
Japan	Rocking Bar ING			nightlife
Japan	カメヤノタクヤ			other
Japan	Concrete Bar			nightlife
Japan	国産牛焼肉食べ放題 あぶりや 三条店			food
Japan	Minmin - Shijo			food
Japan	Hofbäckerei Edegger-Tax			food
Japan	真夜中イタリアンVespa			wellness
Japan	豆腐庵山中			food
Japan	Warajiya			food
Japan	Narutotaiyaki Honpo Gion Shijo			food
Japan	Baan Rim Naam			other
Japan	ケパサ QUÉ PASA downtown			other
Japan	Mar Cafe			food
Japan	Slō			other
Japan	THE BREAD			food
Japan	Boulangerie L'oiseau bleu			food
Japan	Grand Burger			food
Japan	S. Taj Mahal Everest - Shimogamo			food
Japan	Ame no Hi to Yuki no Hi			other
Japan	Roshoki			other
Japan	Alliance Graphique			other
Japan	DRAGON CREPE&DELI			food
Japan	Spice Cafe Diwali			food
Japan	Mount Rokkō			nature
Japan	Futami no Butaman			food
Japan	三ツ星sweet			food
Japan	10円パン			food
Japan	Takoyaki Creo-ru JUNK			food
Japan	Houei			food
Japan	Harne Bager			food
Japan	Le Temps			other
Japan	Bossche			other
Japan	Umekoji Park			nature
Japan	FISHERMAN'S MARKET			shopping
Japan	COCOPLUS (ココプラス)			other
Japan	Kitano Ijinkan-Gai			attraction
Japan	Fuji Safari Park			nature
Japan	Rikyu			other
Japan	Enoshima			nature
Japan	Of The World Champion Steamed Meat Bun			food
Japan	Houtenkaku			other
Japan	Yokohama Chinatown			attraction
Japan	Taiyaki Kanda Daruma Tsukijiten			food
Japan	KIBUN FOODS @Tsukiji Main Retail Store			shopping
Japan	Yamachō			food
Japan	Maguroya Kurogin			food
Japan	Bariron			food
Japan	Mochibee			food
Japan	Shige Pan			food
Japan	Marine World			attraction
Japan	Port Of Nagoya Public Aquarium			attraction
Japan	Amataro			other
Japan	Pizza Monstar Hidari			food
Japan	Le BRETON			other
Japan	ピエトロ本店 セントラーレ			other
Japan	Hida Great Limestone Cave			other
Japan	Chubu-Sangaku National Park			nature
Japan	Old Spaghetti Factory Kobe			wellness
Japan	Le Cabaret			nightlife
Japan	Umezono			other
Japan	piccoLo			other
Japan	やきとり和楽			other
Japan	YGF Malatang - Kyoto Kawaramachi			food
Japan	boogaloo cafe Teramachi			food
Japan	ジョイアミーア			other
Japan	Caldo			other
Japan	VINAINO kyoto			other
Japan	ごはん酒菜 そのに			food
Japan	Gaffurio			other
Japan	MOCO green grocery			other
Japan	海鮮 みなと食堂			food
Japan	Tsukiji curb market shopping street			shopping
Japan	又一庵謹製熱海ばたーあん			other
Japan	ベーカリー&カフェ passo			food
Japan	Boulangerie Lumiere			food
Japan	Saizeriya			food
Japan	コメダ珈琲店 枚方市駅前店			practical
Japan	ＴＵＴＵｃｒｅｐｅｓ くずはモール店			shopping
Japan	Nettai Syokudou			food
Japan	枚方大衆酒場 sun			nightlife
Japan	koubo-nikki			other
Japan	Yama-ai			other
Japan	Plume-プリューム-			other
Japan	LOCARY 岩岳			other
Japan	Cafe & Bar LION			nightlife
Japan	The Burger Company			food
Japan	Cafe Bibliotic Hello!			food
Japan	IN THE GREEN			other
Japan	Wild Mustangs			other
Japan	Tokyo Disneyland			attraction
Japan	Harukas 300			attraction
Japan	Logic Umeda			other
Japan	Kua Aina Sandwich Shop			other
Japan	Sen'nan Marble Beach			nature
Japan	Toki Italian SAI			other
Japan	Gyoza Hohei			food
Japan	MEAL TOGETHER ROOF TERRACE			other
Japan	Kitchen&bar AURA			nightlife
Japan	あべのdiningBUZZ			food
Japan	BLUE BOOKS cafe Kyoto			food
Japan	Bakery Ryugetsudo			food
Japan	PISOLA 枚方須山店			other
Japan	Stars'n Cacio			other
Japan	Akafuku honten			other
Japan	Oiseya honpo			other
Japan	割烹やまぐち 伊勢神宮おはらい町店			attraction
Japan	AGES CAFE			food
Japan	Cheers			other
Japan	Teppankushiyaki-sakaba Akabaneya			other
Japan	Sarasa Kayu-koji			other
Japan	Boulangerie MoriMori			food
Japan	annee			other
Japan	fiveran			other
Japan	ピッツェリア バール レ・ナポリ 京都錦			other
Japan	Pane Ho Maretta			other
Japan	Bread Tsukune			food
Japan	LaLaport EXPOCITY			attraction
Japan	SHAKE SHACK Kyoto Shijo Karasuma			food
Japan	無印良品 Café&Meal MUJI京都BAL			shopping
Japan	PIZZA SALVATORE CUOMO & GRILL Kyoto			food
Japan	京都洋食 ムッシュいとう			food
Japan	Starbucks			food
Japan	京都 錦わらい宝ヶ池店			food
Japan	Saint Marc			other
Japan	UMBER46			other
Japan	La Collina			other
Japan	1st Nagisa Park			nature
Japan	Cake & Cookie Lindenbaum	4.7	Cake shop	food
`.trim();

/* Latitude,longitude for each line above, in the same order.
   Kept separate so the readable list stays easy to edit by hand. */
const PLACE_COORDS = `-7.942,112.953 15.881,108.328 21.030,105.845 22.341,103.846 21.029,105.842 21.036,105.847 18.926,102.448 19.886,102.136 19.886,102.136 19.907,99.831 19.883,99.616 19.883,99.616 18.788,98.994 18.789,98.985 18.778,98.954 18.778,98.954 13.753,100.505 13.754,100.540 13.731,100.542 10.080,99.829 9.023,98.645 10.069,99.816 10.064,99.832 10.061,99.828 10.115,99.814 10.099,99.830 10.095,99.829 10.060,99.829 10.070,99.828 10.070,99.828 10.104,99.846 10.094,99.828 10.099,99.829 13.758,100.499 13.759,100.498 13.738,100.508 13.738,100.508 13.737,100.509 13.748,100.501 35.005,135.772 35.005,135.770 35.002,135.766 35.002,135.752 35.002,135.752 35.009,135.770 35.007,135.765 35.668,139.706 34.697,135.190 34.697,135.190 34.692,135.192 35.004,135.773 34.673,135.499 34.675,135.501 35.042,135.792 35.042,135.792 35.004,135.773 43.731,7.420 43.731,7.420 43.739,7.421 43.555,7.023 34.666,135.505 35.005,135.763 35.005,135.764 35.005,135.765 35.005,135.766 34.935,137.002 36.701,137.846 36.656,138.313 36.647,138.190 45.234,17.293 35.008,135.768 34.959,135.688 35.102,139.077 47.351,-91.210 44.977,-93.171 44.977,-93.171 44.855,-93.242 44.861,-93.311 44.861,-93.311 48.872,2.363 53.344,-6.262 48.867,2.784 48.872,2.778 48.581,7.753 48.582,7.751 46.203,6.149 46.432,6.976 45.069,7.655 44.330,8.514 44.410,8.930 44.305,8.484 44.305,8.484 44.333,8.512 44.333,8.512 44.330,8.514 44.330,8.514 44.300,8.463 44.309,8.480 40.990,29.026 40.990,29.025 45.486,9.203 45.434,12.340 45.430,12.331 45.430,12.331 45.435,12.324 45.437,12.341 45.808,15.969 45.809,15.970 45.812,15.970 45.811,15.974 44.826,20.446 44.824,20.450 44.817,20.458 44.822,20.461 42.696,23.318 38.373,34.735 44.309,8.480 38.703,34.843 38.703,34.843 40.776,29.977 41.082,29.068 41.078,29.065 41.005,28.977 41.025,28.981 34.990,135.764 35.003,135.773 35.538,135.194 44.309,8.480 36.765,138.263 36.735,138.432 36.734,138.432 36.700,138.130 36.833,138.209 34.695,135.530 34.695,135.530 34.695,135.530 35.661,139.704 35.661,139.697 35.669,139.706 35.657,139.696 35.636,139.882 35.651,139.913 35.627,139.885 35.641,139.694 35.647,139.703 35.665,139.743 35.672,139.710 35.672,139.710 35.662,139.743 35.660,139.701 34.894,135.811 33.591,130.421 33.591,130.421 33.520,130.532 33.521,130.535 35.003,135.764 35.003,135.764 34.994,135.754 35.028,135.791 35.028,135.791 35.654,139.709 34.990,135.739 35.009,135.770 35.271,-81.006 35.006,135.763 35.030,135.769 34.989,135.761 34.940,135.764 35.007,135.759 35.033,135.792 35.016,135.782 34.995,135.785 35.004,135.768 35.007,135.765 26.198,127.666 26.307,127.759 26.307,127.759 26.696,128.015 34.976,135.698 35.780,137.813 35.004,135.771 35.003,135.764 35.006,135.769 35.010,135.760 34.666,135.502 34.998,135.779 34.982,135.755 36.249,137.638 35.030,135.755 35.030,135.746 35.030,135.746 35.011,135.766 35.028,135.743 35.007,135.732 35.074,135.787 35.027,135.732 35.005,135.775 26.262,127.717 26.215,127.685 26.702,127.880 26.705,127.962 26.314,127.755 26.316,127.757 26.316,127.754 26.215,127.673 26.273,127.707 26.215,127.690 26.214,127.681 34.666,135.499 34.668,135.501 35.029,135.738 35.051,135.741 34.987,135.758 35.000,135.758 35.004,135.757 35.375,-80.734 35.372,-80.716 35.415,-80.679 35.417,-80.679 35.151,-80.832 35.102,-80.940 35.102,-80.941 35.370,-80.726 35.291,-80.765 35.288,-80.770 35.415,-80.669 35.168,-80.970 35.168,-80.970 35.596,-82.556 35.541,-82.552 35.553,-82.564 35.541,-82.552 35.416,-80.677 35.416,-80.677 35.291,-80.765 35.372,-80.718 35.371,-80.718 34.894,136.915 35.004,135.763 35.029,135.741 35.005,135.763 35.029,135.758 35.757,135.166 35.754,135.177 35.622,135.061 35.629,135.073 35.007,135.770 35.019,135.769 35.007,135.771 35.004,135.770 35.004,135.770 35.013,135.780 35.010,135.770 34.461,136.723 34.461,136.723 35.004,135.773 35.003,135.771 35.003,135.764 34.997,135.767 34.999,135.767 35.008,135.761 35.057,135.749 35.028,135.768 35.044,135.776 42.973,141.166 34.688,135.188 34.686,135.187 34.964,135.707 34.778,135.264 34.665,135.502 34.667,135.501 34.668,135.503 34.669,135.501 34.688,135.188 34.692,135.195 34.986,135.760 34.988,135.749 34.986,135.746 34.680,135.184 34.680,135.184 34.701,135.191 35.259,138.812 35.102,139.077 35.299,139.481 35.444,139.647 35.444,139.647 35.443,139.644 35.668,139.772 35.666,139.771 35.665,139.770 35.665,139.770 36.559,139.898 38.260,140.882 43.054,141.350 33.661,130.363 35.091,136.878 35.177,136.889 35.044,135.787 33.585,130.398 33.592,130.396 36.184,137.425 36.454,137.624 34.678,135.183 33.838,132.770 35.008,135.769 34.702,135.499 34.820,135.660 34.820,135.660 35.006,135.769 35.006,135.767 34.653,135.505 34.689,135.189 35.002,135.765 34.960,139.091 34.666,135.505 42.630,141.616 42.631,141.616 35.666,139.770 35.102,139.078 34.820,135.659 34.820,135.659 34.815,135.650 34.816,135.650 34.860,135.677 34.817,135.650 34.817,135.651 36.693,137.848 36.691,137.841 36.691,137.841 36.714,137.869 36.702,137.847 35.054,135.763 35.014,135.764 35.051,135.764 42.964,141.237 35.633,139.880 34.646,135.513 34.703,135.503 34.406,135.294 34.385,135.268 35.363,137.200 35.005,135.775 34.816,135.650 34.816,135.650 34.644,135.513 35.012,135.766 35.030,135.774 34.820,135.676 35.006,135.766 34.463,136.723 34.462,136.723 34.461,136.723 34.819,135.658 34.816,135.648 34.672,135.504 35.014,135.760 35.014,135.760 35.010,135.758 35.009,135.758 35.005,135.762 34.690,135.185 35.002,135.938 34.805,135.534 35.005,135.761 35.007,135.770 35.009,135.770 35.009,135.770 35.669,139.706 35.063,135.792 35.052,135.786 35.048,135.788 35.149,136.091 35.127,135.950 35.047,135.918`;

/* Parse once into objects the page can filter */
const PLACES = PLACES_RAW.split('\n').map(function (line, i) {
  const p = line.split('\t');
  return { country: (p[0] || '').trim(), name: (p[1] || '').trim(),
           rating: (p[2] || '').trim(), cat: (p[3] || '').trim(),
           type: (p[4] || 'other').trim(), i: i };
}).filter(function (p) { return p.name; });

(function attachCoords() {
  const pts = PLACE_COORDS.trim().split(/\s+/);
  PLACES.forEach(function (p, i) {
    const c = (pts[i] || '').split(',');
    p.lat = parseFloat(c[0]);
    p.lon = parseFloat(c[1]);
  });
})();

/* Japanese country names for the filter chips */
const TYPES = [
  { k: 'food',       en: 'Food & drink',  ja: '食べる・飲む', color: '#A03E57' },
  { k: 'attraction', en: 'Attractions',   ja: '観光',        color: '#5B4380' },
  { k: 'nature',     en: 'Nature',        ja: '自然',        color: '#2E6E6C' },
  { k: 'shopping',   en: 'Shopping',      ja: '買い物',      color: '#7E560B' },
  { k: 'nightlife',  en: 'Nightlife',     ja: '夜遊び',      color: '#1E3A5F' },
  { k: 'wellness',   en: 'Wellness',      ja: '癒し',        color: '#D8859A' },
  { k: 'stay',       en: 'Stay',          ja: '泊まる',      color: '#6FB7B5' },
  { k: 'practical',  en: 'Practical',     ja: '実用',        color: '#8393A8' },
  { k: 'other',      en: 'Unsorted',      ja: '未分類',      color: '#BBC4D0' }
];

/* Flat icons, one per type, drawn in a 24×24 box and centred on (12,12).
   Deliberately simple silhouettes — they are rendered small inside a disc. */
const TYPE_ICONS = {
  food:       'M7 4h7a4 4 0 0 1 0 8h-1v2a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V4Zm7 2v4a2 2 0 0 0 0-4ZM5 20h12v1.5H5V20Z',
  attraction: 'M4 5h16v2.2h-2V9h-2V7.2H8V9H6V7.2H4V5Zm2.8 5.6h2.4V21H6.8V10.6Zm8 0h2.4V21h-2.4V10.6ZM8.6 12h6.8v2H8.6v-2Z',
  nature:     'M12 5.5 18.5 17H5.5L12 5.5Zm0 4.6L9.3 15h5.4L12 10.1ZM3 18.5h18V21H3v-2.5Z',
  shopping:   'M7 8h10l1.2 12H5.8L7 8Zm2.4 0a2.6 2.6 0 0 1 5.2 0h-2A.6.6 0 0 0 11.4 8h-2Z',
  nightlife:  'M5 5h14l-6 7v6h3v2H8v-2h3v-6L5 5Zm3.6 2 2 2.3h2.8L15.4 7H8.6Z',
  wellness:   'M12 3c1.8 2.4 1.8 4.6 0 6.6C10.2 7.6 10.2 5.4 12 3Zm-8 6c2.9-.5 4.8.6 5.8 3-2.9.5-4.8-.6-5.8-3Zm16 0c-1 2.4-2.9 3.5-5.8 3 1-2.4 2.9-3.5 5.8-3ZM12 11a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z',
  stay:       'M3 8h2.4v4.4h13.2V16H21v5h-2.4v-2.6H5.4V21H3V8Zm4.6 1.6a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4Zm3.6 0H17a2.4 2.4 0 0 1 2.4 2.4H11.2V9.6Z',
  practical:  'M12 3a6 6 0 0 1 6 6c0 4.2-6 12-6 12S6 13.2 6 9a6 6 0 0 1 6-6Zm0 3.6A2.4 2.4 0 1 0 12 11a2.4 2.4 0 0 0 0-4.4Z',
  other:      'M12 6a6 6 0 1 1 0 12 6 6 0 0 1 0-12Z'
};

const COUNTRY_JA = {
  Japan: '日本', Thailand: 'タイ', USA: 'アメリカ', Italy: 'イタリア',
  France: 'フランス', 'Türkiye': 'トルコ', Vietnam: 'ベトナム',
  Croatia: 'クロアチア', Serbia: 'セルビア', Laos: 'ラオス',
  Indonesia: 'インドネシア', Ireland: 'アイルランド',
  Switzerland: 'スイス', Bulgaria: 'ブルガリア'
};
