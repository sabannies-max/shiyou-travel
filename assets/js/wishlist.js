/* ==========================================================================
   WANT TO GO — 236 places from Shiyou's second Google Maps list.

   These are NOT recommendations. She has not been to them yet, so the map
   keeps them on a separate layer and never mixes them with the "been there"
   list. Two chain venues (Cinema XXI, Outback Steakhouse) were dropped.

   Format:  Country <tab> Name <tab> Rating <tab> Category <tab> Lat <tab> Lon
   ========================================================================== */

const WANT_RAW = `
Indonesia	Dolci Donne	4.8	Women's clothing store	-8.883	116.274
Indonesia	Merese Hill	4.6	Tourist attraction	-8.913	116.318
Indonesia	The Mesa Bali	4.6		-8.660	115.140
Indonesia	Rhythm & Rumble	4.8	Hotel	-8.652	115.129
Indonesia	Warung Cahaya	4.4	Balinese restaurant	-8.699	115.175
Indonesia	THRIFTCLUBSTUDIOS	4.2	Store	-8.646	115.246
Indonesia	Lay Day Uluwatu Surf & Party Hostel	4.8	Hostel	-8.815	115.112
Indonesia	Atlas Gili Trawangan	4.3	Hostel	-8.353	116.041
Indonesia	The Farm Hostel	4.4	Hostel	-8.646	115.138
Cambodia	POKEBAR Siem Reap	4.8	Hawaiian	13.356	103.850
Vietnam	Tiêm Chủng Long Châu Hội An	4.9	Wellness center	15.883	108.329
Vietnam	Morning Glory Original	4.2	Vietnamese	15.877	108.328
Vietnam	32duong Lê Lợi		Hội An	15.878	108.328
Vietnam	Wind & Moon Restaurant & Bar	4.5	Restaurant	15.913	108.342
Vietnam	Dolphin Kitchen & Bar	4.5	Restaurant	15.913	108.342
Vietnam	Sugarcane, smoothies and juice	5.0	Juice	15.878	108.332
Vietnam	Bin Apple	4.9	Electronics store	15.883	108.329
Vietnam	Hana 34 Vintage Jewelry	5.0	Jewelry store	16.048	108.242
Vietnam	Salt & Sand	4.8	Swimwear store	16.050	108.248
Vietnam	OCD Ink Studio - Tattoo Studio in Hoi An	5.0	Tattoo shop	15.878	108.336
Cambodia	Virachey National Park	4.3	National park	14.189	106.865
Vietnam	GoodTime Burger Bát Đàn	4.9	Hamburger	21.034	105.846
Laos	Vientiane		City	17.976	102.633
Laos	Pakse		City	15.117	105.816
Laos	Luang Prabang viewpoint			19.881	102.146
Laos	PUVAN-IT MOBILE & COMPUTER	4.9	Cell phone store	19.881	102.146
Laos	ELLA HAIR SALON	4.9	Hair salon	19.878	102.141
Laos	Luang Prabang		City	19.878	102.141
Thailand	Wat Huay Pla Kang	4.7	Buddhist temple	19.949	99.807
Thailand	Ao Hin Wong	4.1	Beach	10.104	99.846
Thailand	Pen Wholesale Supermarket	4.3	Grocery store	13.761	100.498
Thailand	Cute Press @ Bang Lamphu	5.0	Cosmetics store	13.816	100.653
Thailand	Pattavikorn Market New Project	4.3	Used clothing store	13.858	100.537
Thailand	The Pantip at Ngamwongwan	4.3	Shopping mall	13.858	100.537
Thailand	Pratunam Night Market	4.4	Night market	13.754	100.540
Japan	The Wagyu Burger by PANGA	4.9	Hamburger	35.010	135.769
Vietnam	41 Tailor Hoi An Cloth Market	4.9	Clothing store	15.877	108.333
Japan	Neshop	4.3	Izakaya	34.984	135.731
Japan	HAMID KEBAB	4.0	Kebab shop	35.008	135.770
Japan	MUSIC BAR -MINATO-	4.9	Bar	35.005	135.771
Japan	kazubar	4.9	Bar	35.006	135.770
Japan	388 Motohonnojicho		Nakagyo Ward, Kyoto	35.007	135.754
Japan	コインロッカー K-2570	3.0	Coin operated locker	35.658	139.695
Japan	bar moon walk kawaramachi	4.6	Bar	35.008	135.770
Japan	Cafe/Bar OIL	4.1	Bar	35.009	135.771
Japan	Alsace	4.7	French	35.047	135.787
Australia	O Bagel Brisbane	4.4	Cafe	-27.471	153.025
Japan	BEE'S KNEES	4.3	Bar	35.005	135.770
USA	Queenie & Pearl	4.7	Boutique	44.912	-93.319
Ireland	Dublin Castle	4.3	Castle	53.343	-6.267
France	CLEOR	4.8	Jewelry store	48.862	2.348
France	Bo&Mie		Bakery	48.864	2.350
France	Palais Garnier	4.7	Opera house	48.872	2.332
France	Mama Bubbele	4.5	Alsace restaurant	48.579	7.752
France	Les Chefs d'Oeuvre d'Alsace	4.7	Alsace restaurant	48.583	7.739
France	Jimmy Fairly	4.8	Optician	48.581	7.749
France	Le Fournil d'Austerlitz	4.4	Bakery	48.575	7.753
France	Maison SOA	4.8	Coffee shop	48.575	7.753
France	National University Library of Strasbourg	4.3	Library	48.587	7.756
France	Grand Ballon	4.7	Mountain peak	47.901	7.098
France	Gazon du Faing	4.9	Mountain peak	48.110	7.077
France	Château du Haut-Barr	4.6	Castle	48.725	7.338
France	Château du Haut-Kœnigsbourg	4.7	Castle	48.250	7.346
Germany	Titisee-Neustadt		Town	47.924	8.191
France	Plan d'Eau de Plobsheim	4.4	Lake	48.070	6.877
France	Gérardmer		Town	48.070	6.877
Germany	Freiburg im Breisgau		City	47.999	7.842
France	Riquewihr		Village	48.166	7.300
France	Parc de l'Orangerie	4.6	City park	48.593	7.775
France	Colmar		City	48.080	7.355
France	Café Bretelles - Petite France	4.4	Cafe	48.582	7.741
Italy	Royal Palace Museum	4.5	Museum	44.415	8.926
Italy	Piazza della Vittoria	4.4	Historical landmark	44.404	8.945
Switzerland	Zürich		City	47.377	8.542
Switzerland	Swiss Alps	4.8	Mountain range	46.560	8.561
France	Cours Saleya	4.7	Market	43.696	7.275
Italy	HEMA	4.7	Department store	43.770	11.258
Italy	Florence		City	43.770	11.258
Italy	Cinque Terre		Coast	44.146	9.644
Bulgaria	Cafe 1920	4.3	Restaurant	42.704	23.324
Türkiye	Vezneciler - İstanbul Üniversitesi	4.5	Subway station	41.012	28.960
Türkiye	Halaskargazi Cd.		Street	41.055	28.987
Türkiye	Macrocenter	3.4	Supermarket	41.016	28.964
Türkiye	Suleymaniye Mosque	4.9	Mosque	41.016	28.964
Türkiye	Hagia Sophia Grand Mosque	4.8	Mosque	41.009	28.980
Türkiye	Serdar-ı Ekrem Cd.		Street	41.027	28.976
Türkiye	Mimar Sinan Middle School		School	40.772	29.956
Japan	THE TASTE	4.0	Restaurant	34.998	135.759
Japan	Saikoushinkan	4.3	Cantonese	35.443	139.647
Japan	オフプライスストアLOCUST なんばマルイ店	3.5	Discount store	34.666	135.501
Japan	SORA terrace	4.1	Tourist attraction	36.776	138.479
Japan	ハンブルグステーキ ココット	4.3	Japanized western restaurant	36.708	138.148
Japan	Forest Adventure NAGANO	4.5	Adventure sports center	36.705	138.142
Japan	Atomic Bomb Dome	4.7	War memorial	34.395	132.454
Japan	SOLAKZADE	4.5	Sunglasses store	35.668	139.706
Japan	EYESTYLE MIYASHITA PARK	5.0	Optician	35.663	139.702
Japan	CultureTown ワシントン村	4.5	Housing development	34.907	135.163
Japan	Taketora	4.8	Izakaya	33.592	130.396
Japan	Maedaya	4.5	Offal pot cooking restaurant	33.587	130.394
Japan	Fukuoka Tower	4.2	Observation deck	33.590	130.408
Japan	Nakasu Food Stalls Street	3.5	Tourist attraction	32.991	131.146
Japan	El Patio Ranch	4.4		33.079	131.136
Japan	Kurokawaso	4.4	Ryokan	33.079	131.136
Japan	CANAL CITY HAKATA	4.2	Shopping mall	33.590	130.411
Japan	Shinmei-kan	4.2	Ryokan	33.078	131.141
Japan	Ikoi Ryokan	4.3	Ryokan	33.077	131.142
Japan	家族の湯 ひだまり	4.0	Day-use onsen	33.691	130.588
Japan	Udo Shrine	4.5	Shinto shrine	31.650	131.467
Japan	Nogata Ganda bikkuri ichi	3.9	Fresh food market	33.762	130.742
Japan	The Film 福岡大名店	3.4	Photography studio	33.587	130.391
Japan	Kusasenrigahama	4.6	Tourist attraction	32.882	131.053
Japan	奈多海岸	4.2	Beach	33.696	130.409
Japan	Hiraodai		Kitakyushu, Fukuoka	33.758	130.899
Japan	キャンドル スタジオワン	4.9	Candle store	33.619	130.194
Japan	アトリエ·エトルリア	3.8	Adult education school	33.619	130.194
Japan	Umi Cafe -OKAHACHI-	3.8	Cafe	33.851	130.480
Japan	Oshima		Munakata, Fukuoka	33.900	130.426
Japan	Kunugiyu			33.153	131.138
Japan	鉄板焼 キョンジャ			34.939	135.752
Japan	おでんと酒 大河桃山			34.933	135.763
Japan	Yakiniku Douraju Premium Rikyuu Kyoto Sanjo			35.009	135.768
Japan	Gion Mimizuku			35.005	135.777
Japan	THE TERMINAL KYOTO			35.001	135.757
Japan	Kurasu Kyoto Stand			34.986	135.754
Thailand	968			10.104	99.846
Japan	okonomiyaki teppanyaki restaurant yuu			35.004	135.775
Japan	Komugito			35.038	135.737
Japan	石窯イタリア居酒屋チェルピーナ邸 心斎橋			34.665	135.504
Japan	粉もん太郎			34.665	135.504
Japan	BAR PILLARS			35.006	135.771
Japan	合同会社 山久商会 大阪倉庫			34.605	135.549
Japan	Trattoria & Lokanta, Nagagutsu DAL1119			35.032	135.749
Japan	がんだて公園			36.135	138.037
Japan	高ボッチ高原			35.011	135.766
Japan	Ikeda Internal Medicine Oike Clinic			35.011	135.766
Japan	Pain de Main			26.213	127.669
Japan	SHIMAUTA LIVE JURI OKINAWAN LIVE IZAKAYA			26.214	127.685
Japan	Koki Beach			26.539	127.948
Japan	HAPPY BOWLS OKINAWA			26.306	127.760
Japan	Araha Beach			26.304	127.759
Japan	Masaya			34.666	135.505
Japan	Osteria La Balena			35.014	135.753
Japan	鉄板酒場 お好み焼き昂			35.027	135.735
Japan	やきとり 一番 千中店			35.023	135.742
Japan	Matsukichi			35.025	135.744
Japan	比地大滝			35.004	135.766
Japan	FULLMOON 京都河原町店			35.004	135.766
Japan	大衆酒場むに 京都河原町店			35.007	135.769
Japan	Pop! Pizza			35.022	135.769
Japan	Tadka 2			35.012	135.766
Japan	Café & Bar Takamado			35.001	135.760
Japan	Spa Resort Ogoto Agaryanse			35.086	135.895
Japan	グリル タケヤ			34.702	135.489
Japan	Tavola			35.028	135.775
Japan	Le Parfum			35.019	135.719
Japan	Marinatei			34.683	135.503
Japan	NICO'S CAFE&TABLE			34.506	135.792
Japan	月のしずく 京都河原町店			35.009	135.771
Japan	Hinata Umeda			34.702	135.501
Japan	Momiji at Umeda			34.700	135.501
Japan	居酒屋 おすすめ屋 難波店			34.667	135.502
Japan	Osusumeya Umedaten			34.702	135.501
Japan	ASAKARA GOOD STORE			34.678	135.525
Japan	Ashoka Indian Restaurant			35.004	135.767
Japan	Bellota concha Tominokoji			35.003	135.765
Japan	Bellota Mucho Muromachi			35.001	135.758
Japan	Mar.y.Sol			34.811	135.640
Japan	イル・バッカナーレ			34.695	135.192
Japan	Pasta masta			34.683	135.193
Japan	オステリア・ジャム			34.334	136.818
Japan	Grill Ninjin			35.042	135.793
Japan	Antibes			35.000	135.766
Japan	Hong Kong Yumcha Star Street			35.006	135.758
Japan	Pizzeria Osteria e．o．e			35.006	135.755
Japan	ottimo			35.013	135.759
Japan	LOCO CHICKEN 京都			35.002	135.769
Japan	Natural yeast bread KOSECHA			35.045	135.794
Japan	Pasta&Pizzeria Creo			34.781	135.416
Japan	Les bl'es d'or Shimogamo			35.044	135.776
Japan	Me Me Me Coffee House			35.020	135.770
Japan	Manaia Coffee & Things			35.038	135.758
Japan	Nakagawa Komugiten			35.040	135.771
Japan	panscape Sanjo-honten			35.008	135.747
Japan	BB Bakery			34.676	135.178
Japan	Settsu-Motoyama Station			34.727	135.277
Japan	Bakery RIKI			34.687	135.187
Japan	Harne Bager			34.692	135.195
Japan	Le Riz			34.710	135.208
Japan	Gosyo DeLino			35.018	135.768
Japan	京都のチーズ屋さん プチシャレ			34.997	135.770
Japan	天然酵母 ひねもすぱん			34.812	135.637
Japan	Nanahoshitentou			34.928	135.766
Japan	廣瀬米穀店お米屋カフェ			34.974	135.762
Japan	AMUCA			34.661	135.503
Japan	Sant-AnGeLo			34.661	135.503
Japan	韓国ダイニング まにぽぽ 心斎橋			34.702	135.492
Japan	Critters Burger			34.674	135.499
Japan	CRITTERS PIZZA			34.673	135.498
Japan	Brooklyn Parlor Osaka			34.671	135.500
Japan	Yakitori no meimon Akiyoshi Umeda			35.039	135.771
Japan	Lamartine			35.039	135.771
Japan	Ternura			35.004	135.767
Japan	Roti Chicken&Jackie Tacos Karasumatakatsuji			35.000	135.760
Japan	Kimchi-no-Mizuno			35.004	135.742
Japan	Cafe Jinta			34.976	135.909
Japan	ろぶたポチャ			35.007	135.769
Japan	LionCAFE ライオンカフェ			34.990	135.816
Japan	燻製マーケット			34.979	135.818
Japan	CaliMart			35.012	136.021
Japan	Gebacken			34.960	135.767
Japan	葉山珈琲メタセコイアGARDEN店			35.484	136.037
Japan	Morgan			35.441	136.045
Japan	RAJU Makino			35.455	136.061
Japan	Pizzeria Makino			35.443	136.046
USA	Walt Disney World Resort			28.377	-81.571
Japan	Shinsaibashi Lime			34.670	135.501
Japan	天えい			34.963	135.768
Japan	Gori's Kitchen			34.971	135.749
Japan	Veg Out			34.989	135.767
Japan	YAKINIKU BBQ FUSHIMI TERRACE			34.963	135.768
Japan	漬×麹 Haccomachi			35.004	135.758
Japan	RUFF			35.006	135.763
Japan	フランツカフェ FrantzCafe			34.680	135.185
Japan	fukubako			34.975	135.909
Japan	HERB＋CAFE ALOHA KITCHEN			34.996	135.878
Japan	シャーレ水ヶ浜			35.168	136.060
Japan	Cafe Kocsi			35.010	135.765
Japan	CafeRob京都			35.005	135.773
Japan	MABRUR HALAL DINING 京都			35.009	135.771
Japan	Fortune Garden Kyoto wedding salon			35.012	135.769
Japan	舞妓飯 祇園宮川町店			34.999	135.770
Japan	Kawa Cafe			35.000	135.769
Japan	Tadka			35.012	135.766
Japan	石焼生パスタ 蔵之助のしっぽ			34.977	135.689
Japan	Nitta Bakery	4.5	Bakery	34.997	135.774
Japan	Kerala Indian Restaurant	4.3	Indian	35.010	135.769
`.trim();
