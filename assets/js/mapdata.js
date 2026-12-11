/* ==========================================================================
   MAP DATA — every saved place, from both Google Maps lists.

   been : places Shiyou has visited and recommends   (from "Favorites")
   want : places she has saved but not been to yet   (from "Want to go")

   The two are never mixed in the UI: only `been` places are recommendations.
   Chain venues (McDonald's, Starbucks, Target …) and stray "Dropped pin"
   entries were removed. City is the nearest known city centre within 45km.

   Columns: list, country, city, name, rating, googleCategory, type, lat, lon
   Edit freely — map.html rebuilds from this file.
   ========================================================================== */

const MAP_RAW = `
been	Indonesia	Malang	Mt Bromo	4.7	Volcano	nature	-7.942	112.953
been	Vietnam	Hoi An	Madam Khanh - The Banh Mi Queen	4.6	Sandwich shop	food	15.881	108.328
been	Vietnam	Hanoi	Ga Hanoi Cafe	4.8	Cafe	food	21.030	105.845
been	Vietnam	Sapa	FIEU SA PA - Coffee & Kitchen	5.0	Coffee shop	food	22.341	103.846
been	Vietnam	Hanoi	àla beauty bar (base 2)	4.9	Nail salon	wellness	21.029	105.842
been	Vietnam	Hanoi	Nhà Spa - 75 Hàng Mã	4.7	Health spa	wellness	21.036	105.847
been	Laos	Vang Vieng	Bon Appetit	4.8	French restaurant	food	18.926	102.448
been	Laos	Vang Vieng	Tubing on the Nam Song River			nature	18.935	102.445
been	Laos	Luang Prabang	Slow boat from Huay Xai (2 days on the Mekong)			attraction	19.889	102.135
been	Vietnam	Ha Giang	Ha Giang Loop (Ma Pi Leng Pass)			nature	23.224	105.413
been	Cambodia	Siem Reap	Angkor Wat			attraction	13.412	103.867
been	Türkiye	Cappadocia	Hot air balloons over Göreme			attraction	38.643	34.829
been	Laos	Luang Prabang	Phousi Hill	4.3	Buddhist temple	attraction	19.886	102.136
been	Laos	Luang Prabang	Two Little Birds Cafe	4.6	Vegetarian restaurant	food	19.886	102.136
been	Thailand	Chiang Rai	Saints Bar & Grill	4.9	Restaurant	food	19.907	99.831
been	Thailand	Chiang Rai	Steves Hangover bar	4.5	Bar	nightlife	19.883	99.616
been	Thailand	Chiang Rai	Khun Korn Waterfall	4.6	National park	nature	19.883	99.616
been	Thailand	Chiang Mai	Umbrella Pharma	4.7	Permanently closed	practical	18.788	98.994
been	Thailand	Chiang Mai	Giving Tree Massage	4.6	Thai massage therapist	wellness	18.789	98.985
been	Thailand	Chiang Mai	Yook Samai	4.2	Restaurant	food	18.778	98.954
been	Thailand	Chiang Mai	Beanbag coffee	4.9	Coffee shop	food	18.778	98.954
been	Thailand	Bangkok	Thipsamai Padthai Pratoopee	4.2	Noodle shop	food	13.753	100.505
been	Thailand	Bangkok	Ruan Mai Sak Thong Health Massage	4.7	Massage spa	wellness	13.754	100.540
been	Thailand	Bangkok	Lumphini Park	4.5	City park	nature	13.731	100.542
been	Thailand	Koh Tao	Blacktip: Coworking, Keto, Smash Burgers, Ice Bath & Sauna	4.8	Restaurant	food	10.080	99.829
been	Thailand	Khao Sok	Khao Sok Smiley Lakehouse	4.2		nature	9.023	98.645
been	Thailand	Koh Tao	Cape Ja Te Kang	4.2	Tourist attraction	attraction	10.069	99.816
been	Thailand	Koh Tao	Shark Bay	4.1	Beach	nature	10.064	99.832
been	Thailand	Koh Tao	Freedom Beach	4.2	Beach	nature	10.061	99.828
been	Thailand	Koh Tao	Koh Nang Yuan Viewpoint	4.6	Scenic spot	nature	10.115	99.814
been	Thailand	Koh Tao	Factory clearance store	3.8	Clothing store	shopping	10.099	99.830
been	Thailand	Koh Tao	Fruit & Smoothie Stand	4.9	Fruit and vegetable store	shopping	10.095	99.829
been	Thailand	Koh Tao	John-Suwan Viewpoint	4.7	Observation deck	attraction	10.060	99.829
been	Thailand	Koh Tao	Dee Dee Thai Food	4.8	Restaurant	food	10.070	99.828
been	Thailand	Koh Tao	Dough Koh Tao	4.9	Restaurant	food	10.070	99.828
been	Thailand	Koh Tao	Ao Hin Wong	4.1	Beach	nature	10.104	99.846
been	Thailand	Koh Tao	Sairee Beach	4.4	Beach	nature	10.094	99.828
been	Thailand	Koh Tao	Lost Vintage	5.0	Vintage clothing store	shopping	10.099	99.829
been	Thailand	Bangkok	Prime Burger Khaosan Road	4.6	Hamburger	food	13.758	100.499
been	Thailand	Bangkok	Wakanda club afobeats	3.5	Night club	nightlife	13.759	100.498
been	Thailand	Bangkok	Soul Songwat	4.6	Community center	practical	13.738	100.508
been	Thailand	Bangkok	KOFF & BUN AT SONGWAT	4.5	Coffee shop	food	13.738	100.508
been	Thailand	Bangkok	Song Wat Street Art	4.6	Tourist attraction	attraction	13.737	100.509
been	Thailand	Bangkok	Beauty Bloom Nails Lashes Wax	4.8	Nail salon	wellness	13.748	100.501
been	Japan	Kyoto	Napule Pizza Kyoto Gion	4.7	Italian	food	35.005	135.772
been	Japan	Kyoto	Barcode	4.5	Karaoke bar	nightlife	35.005	135.770
been	Japan	Kyoto	Pizzeria Brown Blossom	4.7	Neapolitan	food	35.002	135.766
been	Japan	Kyoto	Pan-no-Tajima Shinkyogoku	4.1	Bakery	food	35.002	135.752
been	Japan	Kyoto	Burger Revolution Kyoto	4.6	Hamburger	food	35.002	135.752
been	Japan	Kyoto	HUB British Pub Sanjōkiyamachi	4.1	Pub	nightlife	35.009	135.770
been	Japan	Kyoto	American Diner Andra	4.4	Hamburger	food	35.007	135.765
been	Japan	Tokyo	Gohan-ya Isshin	5.0	Modern izakaya restaurant	nightlife	35.668	139.706
been	Japan	Kobe	Pico de Gallo	4.7	Burritos	food	34.697	135.190
been	Japan	Kobe	Hyoe's Burgers + Fries	4.8	Restaurant	food	34.697	135.190
been	Japan	Kobe	99 Pizza	4.6	Pizza	food	34.692	135.192
been	Japan	Kyoto	Shogun Burger Gion-Shijo	4.8	Hamburger	food	35.004	135.773
been	Japan	Osaka	Pizza TOKIO STADIUM	4.6	Italian	food	34.673	135.499
been	Japan	Osaka	El Pancho	4.2	Mexican	food	34.675	135.501
been	Japan	Kyoto	Bar Nayuta	4.6	Cocktail bar	nightlife	35.042	135.792
been	Japan	Kyoto	2nd Street Kyoto Shirakawa	3.7	Used clothing store	shopping	35.042	135.792
been	France	Monaco	in the Moon	4.4	Bar	nightlife	43.731	7.420
been	France	Monaco	Prince's Palace of Monaco	4.6	Castle	attraction	43.731	7.420
been	France	Monaco	Cooks Monaco	4.3	Italian	food	43.739	7.421
been	France	Cannes	Pizza34	4.8	Pizza	food	43.555	7.023
been	Japan	Osaka	Dokushaku Kotetsu	4.3	Stand bar	nightlife	34.666	135.505
been	Japan	Kyoto	Okakidokoro Terakoyahonpo Nishikiichiba Sohonten	3.9	Souvenir store	shopping	35.005	135.763
been	Japan	Kyoto	Genzou	3.8	Izakaya	nightlife	35.005	135.764
been	Japan	Kyoto	Nishiki Ichiha & Mamemono to Taiyaki	4.0	Dessert	food	35.005	135.765
been	Japan	Kyoto	Kyo no Onikudokoro Hiro	4.2	Butcher shop deli	food	35.005	135.766
been	Japan	Nagoya	Lets Takahama	3.7	Super public bath	wellness	34.935	137.002
been	Japan	Hakuba	Hakuba Happo Onsen (Hot Spring)	4.1	Day-use onsen	wellness	36.701	137.846
been	Japan	Hakuba	From P		Glamping	stay	36.695	137.849
been	Japan	Nagano	鈴木養蜂場 はちみつ家	3.7	Store	shopping	36.656	138.313
been	Japan	Nagano	京華小吃(ジンホア) 長野店	3.8	Dim Sum	food	36.647	138.190
been	Japan	Kyoto	KINBE	4.4	Sushi	food	35.008	135.768
been	Japan	Kyoto	竹の径	4.4	Tourist attraction	attraction	34.959	135.688
been	Japan	Atami	熱海スクエアシュークリーム	3.6	Dessert	food	35.102	139.077
want	USA	Duluth	High Falls	4.8	Scenic spot	nature	47.351	-91.210
been	USA	Minneapolis	Cathedral of Saint Paul	4.8	Catholic cathedral	attraction	44.977	-93.171
been	USA	Minneapolis	Minnesota State Fair	4.7	Fairground	attraction	44.977	-93.171
been	USA	Minneapolis	Mall of America®	4.6	Shopping mall	shopping	44.855	-93.242
been	USA	Minneapolis	Bridgeman's	4.7	Restaurant	food	44.861	-93.311
been	USA	Chicago	HI Chicago, The J. Ira & Nicki Harris Family Hostel		Hostel	stay	41.876	-87.626
been	Switzerland	Geneva	Geneva Hostel		Hostel	stay	46.216	6.141
been	France	Paris	BUDDY BUDDY · Nut Butter Coffee Bar	4.6	Coffee shop	food	48.872	2.363
been	Ireland	Dublin	The Bankers Bar	4.4	Irish pub	nightlife	53.344	-6.262
been	Canada	Vancouver	Vancouver		City	practical	49.283	-123.121
been	France	Paris	Disneyland Paris	4.5	Theme park	attraction	48.867	2.784
been	France	Paris	Market House Deli	3.8	Fast Food	food	48.872	2.778
been	France	Strasbourg	Palais Rohan	4.6	Historical landmark	attraction	48.581	7.753
been	France	Strasbourg	Cathédrale Notre-Dame-de-Strasbourg	4.8	Cathedral	attraction	48.582	7.751
been	France	Geneva	Crêperie du Molard	4.6	Crêperie	food	46.203	6.149
been	Switzerland	Montreux	Rochers de Naye	4.7	Mountain peak	nature	46.432	6.976
been	Italy	Turin	El Patrón Lounge Bar Risto	4.6	Small Plates	food	45.069	7.655
been	Italy	Albisola	Panetteria Garbarini	4.3	Bakery	food	44.330	8.514
been	Italy	Genoa	Palazzo Spinola di san Luca-Gentile	4.3	Permanently closed	practical	44.410	8.930
been	Italy	Savona	Foocaccia Food and Drink	4.7	Bakery	food	44.305	8.484
been	Italy	Savona	Priamar Fortress	4.4	Fortress	attraction	44.305	8.484
been	Italy	Albisola	La Bottega del Pane	4.3	Bakery	food	44.333	8.512
been	Italy	Albisola	Fügassa & Caffè, Panetteria Albisola	4.4	Bakery	food	44.333	8.512
been	Italy	Albisola	Clapsy	4.1	Restaurant	food	44.330	8.514
been	Italy	Albisola	Tasty chicken Pizza Kebab Fast Food	4.1	Pan Asian	food	44.330	8.514
been	Italy	Savona	Sushiko	4.0	Sushi	food	44.300	8.463
been	Türkiye	Istanbul	Afiyet Lokanta	4.7	Permanently closed	practical	40.990	29.026
been	Türkiye	Istanbul	MAYAMİR ACCESSORIES AND JEWELRY	4.5	Fashion accessories store	shopping	40.990	29.025
been	Italy	Milan	Spontini	3.7	Pizza	food	45.486	9.203
been	Italy	Venice	Saint Mark's Basilica	4.7	Basilica	attraction	45.434	12.340
been	Italy	Venice	Doge's Palace	4.7	Museum	attraction	45.430	12.331
been	Italy	Venice	Luganegher	4.6	Ice Cream	food	45.430	12.331
been	Italy	Venice	Bakarò	4.7	Restaurant	food	45.435	12.324
been	Italy	Venice	Gelateria Artisan	4.5	Temporarily closed	practical	45.437	12.341
been	Croatia	Zagreb	Ethnography Museum	4.5	Ethnographic museum	attraction	45.808	15.969
been	Croatia	Zagreb	Croatian National Theatre	4.8	Performing arts theater	attraction	45.809	15.970
been	Croatia	Zagreb	Gablaona	4.8	Restaurant	food	45.812	15.970
been	Croatia	Zagreb	Night Club & Rock Bar Alcatraz	4.4	Night club	nightlife	45.811	15.974
been	Serbia	Belgrade	Bastion of St. James	4.7	Historical landmark	attraction	44.826	20.446
been	Serbia	Belgrade	Belgrade Fortress	4.8	Fortress	attraction	44.824	20.450
been	Serbia	Belgrade	Kneza Mihaila 28		Street	practical	44.817	20.458
been	Serbia	Belgrade	Cevabdzinica Savčić Dorćol	4.6	Ćevapi	food	44.822	20.461
been	Bulgaria	Sofia	718 Breakfast & Brunch	4.6	Brunch	food	42.696	23.318
been	Türkiye	Cappadocia	Derinkuyu Underground City	4.6	Historical landmark	attraction	38.373	34.735
been	Türkiye	Cappadocia	Devrent Vadisi	4.7	Tourist attraction	attraction	38.703	34.843
been	Türkiye	Cappadocia	Kapadokya Seramik - Cappadocia Ceramic	4.4	Art supply store	shopping	38.703	34.843
been	Türkiye	Izmit	Hub Coffee & Kitchen - Yahyakaptan	4.1	Cafe	food	40.776	29.977
been	Türkiye	Istanbul	FiveBites Burger	4.4	Hamburger	food	41.082	29.068
been	Türkiye	Istanbul	Küçüksu Pavilion	4.6	Museum	attraction	41.078	29.065
been	Türkiye	Istanbul	The Blue Mosque	4.7	Mosque	attraction	41.005	28.977
been	Türkiye	Istanbul	Karaköy Güllüoğlu - Nadir Güllü	4.4	Dessert shop	food	41.025	28.981
been	Japan	Kyoto	8black birds cafe nanajyo kawaramachi	4.4	Coffee shop	food	34.990	135.764
been	Japan	Kyoto	Kyoto Gyoza enen Gion Main Branch	4.9	Mandarin restaurant	food	35.003	135.773
been	Japan	Amanohashidate	海味鮮 やま鮮	3.9	Permanently closed	practical	35.538	135.194
been	Japan	Nagano	St.Cousair Winery Restaurant	4.5	European	food	36.765	138.263
been	Japan	Nagano	Kozushi	4.9	Sushi	food	36.734	138.432
been	Japan	Nagano	Iizuna Lake	4.1	Nature preserve	nature	36.700	138.130
been	Japan	Nagano	Arrowhead Tavern (Nojiri Coffee)	4.5	Restaurant	food	36.833	138.209
been	Japan	Osaka	Tsukishima Monja Moheji Lucua Osaka	4.9	Monjayaki restaurant	food	34.695	135.530
been	Japan	Osaka	NAGARABBIT CAFE	4.2	Cafe	food	34.695	135.530
been	Japan	Osaka	韓国屋台ホンデポチャ大阪京橋店	4.0	Korean	food	34.695	135.530
been	Japan	Tokyo	Moja in the House	4.1	Cafe	food	35.661	139.704
been	Japan	Tokyo	LOST BAR	4.7	Bar	nightlife	35.661	139.697
been	Japan	Tokyo	Cafe Legato	4.7	Restaurant	food	35.657	139.696
been	Japan	Tokyo	Bon Voyage	4.4	Gift shop	shopping	35.636	139.882
been	Japan	Tokyo	Oriental Hotel Tokyo Bay	4.1	Hotel	stay	35.651	139.913
been	Japan	Tokyo	Tokyo DisneySea	4.5	Theme park	attraction	35.627	139.885
been	Japan	Tokyo	Junkadelic	4.3	Mexican	food	35.641	139.694
been	Japan	Tokyo	The TENT 代官山	4.6	Clothing store	shopping	35.647	139.703
been	Japan	Tokyo	Toscana Kamiyacho	4.0	Italian	food	35.665	139.743
been	Japan	Tokyo	Asakusa Strawberry Daifuku	4.3	Japanese confectionery shop	food	35.672	139.710
been	Japan	Tokyo	Brandy Melville Japan	3.5	Women's clothing store	shopping	35.672	139.710
been	Japan	Tokyo	teamLab Borderless	4.6	Art museum	attraction	35.662	139.743
been	Japan	Tokyo	Mom's Touch Shibuya	4.4	Fast Food	food	35.660	139.701
been	Japan	Kyoto	U.S. burger	4.8	Hamburger	food	34.894	135.811
been	Japan	Fukuoka	Tale of Genji Museum	4.0	Museum	attraction	33.591	130.421
been	Japan	Fukuoka	Pain du jour マイング博多駅店	3.8	Bakery	food	33.591	130.421
been	Japan	Fukuoka	Tenzan	4.3	Japanese sweets restaurant	food	33.520	130.532
been	Japan	Fukuoka	小倉名物 揚子江の豚まん FC太宰府店	3.8	Takeout Restaurant	food	33.521	130.535
been	Japan	Fukuoka	Dazaifu Tenmangu Shrine	4.5	Shinto shrine	attraction	33.521	130.535
been	Japan	Kyoto	Chocolatier Double Sept	4.4	Chocolate shop	food	35.003	135.764
been	Japan	Kyoto	Pizzeria Da Naghino	4.6	Pizza	food	34.994	135.754
been	Japan	Kyoto	ORIENTAL HOTEL KYOTO ROKUJO	4.2	Hotel	stay	35.028	135.791
been	Japan	Kyoto	Matsu	4.4	Bakery	food	35.028	135.791
been	Japan	Tokyo	WOODBERRY COFFEE SHIBUYA	4.4	Coffee shop	food	35.654	139.709
been	Japan	Kyoto	BURLESQUE BeautySalon&Eatspace	4.7	Hamburger	food	34.990	135.739
been	Japan	Kyoto	glänta Kyoto Sanjo Kawaramachi	4.9	Fashion accessories store	shopping	35.009	135.770
been	USA	Charlotte	Ice Skating @ USNWC	4.5	Ice skating rink	attraction	35.271	-81.006
been	Japan	Kyoto	Pizzeria Marita	4.4	Pizza	food	35.006	135.763
been	Japan	Kyoto	Akubi coffee	4.9	Permanently closed	practical	35.030	135.769
been	Japan	Kyoto	CRAFTBEER&KYOTO ITALIAN 100K	3.8	Beer hall	nightlife	34.989	135.761
been	Japan	Kyoto	インド・ネパール料理 ガンガ	4.3	Indian	food	34.940	135.764
been	Japan	Kyoto	Rokkaku Kitchen 109	4.3	Syokudo and Teishoku restaurant	food	35.007	135.759
been	Japan	Kyoto	Cafe & Bistro Yuwa	4.6	Japanized western restaurant	food	35.033	135.792
been	Japan	Kyoto	Kyoto Okazaki TSUTAYA BOOKS	4.2	Book store	shopping	35.016	135.782
been	Japan	Kyoto	Heian-jingū Shrine	4.4	Shinto shrine	attraction	34.995	135.785
been	Japan	Kyoto	Kiyomizu-dera	4.6	Buddhist temple	attraction	35.004	135.768
been	Japan	Kyoto	Tiger Gyoza Kawaramachi	3.8	Chinese	food	35.007	135.765
been	Japan	Okinawa	Green Rabbit Bagels	4.5	Bagel shop	food	26.198	127.666
been	Japan	Okinawa	Araha Beach Observation Deck	4.8	Park	nature	26.307	127.759
been	Japan	Okinawa	Chigunu Beach (Cave of the Beginning)	4.5	Scenic spot	nature	26.696	128.015
been	Japan	Kyoto	Ricordi	4.5	Italian	food	34.976	135.698
been	Japan	Komagane	Senjōjiki Cirque	4.6	Scenic spot	nature	35.780	137.813
been	Japan	Kyoto	Nettai Shokudo - Shijo Kawaramachi	4.2	Pan Asian	food	35.004	135.771
been	Japan	Kyoto	Wine Bistro UmiUsagi			food	35.003	135.764
been	Japan	Kyoto	Karaoke Rainbow Kawaramachi			nightlife	35.006	135.769
been	Japan	Kyoto	Stumptown Coffee Roasters			food	35.010	135.760
been	Japan	Osaka	Rikuro's Namba Main Branch			food	34.666	135.502
been	Japan	Kyoto	バケット くずはモール店			shopping	34.998	135.779
been	Japan	Kyoto	Nittodo & Kyoto Cafe			food	34.982	135.755
been	Japan	Kyoto	上高地			nature	35.030	135.755
been	Japan	Kyoto	エベレストカフェ& バル everest cafe			nightlife	35.030	135.746
been	Japan	Kyoto	Ikeda Internal Medicine Oike Clinic			practical	35.011	135.766
been	Japan	Kyoto	Gorkha durbar Kyoto			food	35.028	135.743
been	Japan	Kyoto	PIZZA MONSTAR MIGI			food	35.007	135.732
been	Japan	Kyoto	Everest dining			food	35.074	135.787
been	Japan	Kyoto	NAMASTE INDIA			food	35.027	135.732
been	Japan	Kyoto	Hikiniku to Come (Kyoto)			food	35.005	135.775
been	Japan	Okinawa	Kingyoya			nightlife	26.262	127.717
been	Japan	Okinawa	Kokusai-dori			shopping	26.215	127.685
been	Japan	Okinawa	Cafe CAHAYA BULAN			food	26.702	127.880
been	Japan	Okinawa	たこちゃんhappyビーチ			nature	26.705	127.962
been	Japan	Okinawa	Chatan Park Sunset Beach			nature	26.314	127.755
been	Japan	Okinawa	Sugar crepe シュガークレープ北谷			food	26.316	127.757
been	Japan	Okinawa	American Village			attraction	26.316	127.754
been	Japan	Okinawa	Yoiyoi Tei			food	26.215	127.673
been	Japan	Okinawa	Kamiji Seaside Park			nature	26.273	127.707
been	Japan	Okinawa	New York Pizza			food	26.215	127.690
been	Japan	Osaka	Yakitori Shuto			food	34.666	135.499
been	Japan	Osaka	4 cuts of life			attraction	34.668	135.501
been	Japan	Kyoto	Italian バール ne?			food	35.029	135.738
been	Japan	Kyoto	Sundi			food	35.051	135.741
been	Japan	Kyoto	Kyoto Station			practical	34.987	135.758
been	Japan	Kyoto	The Bridge (ザ ブリッジ)			food	35.000	135.758
been	Japan	Kyoto	Menbo Yamamoto			food	35.004	135.757
been	USA	Charlotte	SouthPark			nature	35.151	-80.832
been	USA	Charlotte	Carowinds			attraction	35.102	-80.941
been	USA	Charlotte	Mi Pueblo Mexican Grill			food	35.291	-80.765
been	USA	Charlotte	Afton Tavern			food	35.415	-80.669
been	USA	Charlotte	E Noodles Asian Bistro			food	35.168	-80.970
been	USA	Charlotte	Charlotte Premium Outlets			shopping	35.168	-80.970
want	USA	Asheville	Andaaz			food	35.596	-82.556
want	USA	Asheville	Biltmore Bookbinder's Book store			attraction	35.541	-82.552
want	USA	Asheville	Biltmore Ice Cream Parlor			attraction	35.553	-82.564
want	USA	Asheville	Biltmore			attraction	35.541	-82.552
been	USA	Charlotte	Biltmore Rose Garden			attraction	35.416	-80.677
been	USA	Charlotte	Mi Pueblo Mexican Grill			food	35.291	-80.765
been	Japan	Nagoya	K's Pit			nightlife	34.894	136.915
been	Japan	Kyoto	Ecostation 21 - Takakura Underground Bicycle Parking			practical	35.004	135.763
been	Japan	Kyoto	ener			food	35.029	135.741
been	Japan	Kyoto	Daniel's Sole			food	35.005	135.763
been	Japan	Kyoto	Peace Pizza ピースピザ			food	35.029	135.758
been	Japan	Maizuru	高嶋キャンプ場 フリースペース			nature	35.757	135.166
been	Japan	Maizuru	Ukawa Onsen, Yoshino no sato			wellness	35.754	135.177
been	Japan	Amanohashidate	Restaurant 縁 Enishi			food	35.622	135.061
been	Japan	Amanohashidate	Mitoyo Flower Shop			shopping	35.629	135.073
been	Japan	Kyoto	Rocking Bar ING			nightlife	35.007	135.770
been	Japan	Kyoto	カメヤノタクヤ			food	35.019	135.769
been	Japan	Kyoto	Concrete Bar			nightlife	35.007	135.771
been	Japan	Kyoto	国産牛焼肉食べ放題 あぶりや 三条店			food	35.004	135.770
been	Japan	Kyoto	Minmin - Shijo			food	35.004	135.770
been	Japan	Kyoto	Hofbäckerei Edegger-Tax			food	35.013	135.780
been	Japan	Kyoto	真夜中イタリアンVespa			wellness	35.010	135.770
been	Japan	Ise	豆腐庵山中			food	34.461	136.723
been	Japan	Ise	Warajiya			food	34.461	136.723
been	Japan	Kyoto	Narutotaiyaki Honpo Gion Shijo			food	35.004	135.773
been	Japan	Kyoto	Baan Rim Naam			food	35.003	135.771
been	Japan	Kyoto	ケパサ QUÉ PASA downtown			nightlife	35.003	135.764
been	Japan	Kyoto	Mar Cafe			food	34.997	135.767
been	Japan	Kyoto	Slō			food	34.999	135.767
been	Japan	Kyoto	THE BREAD			food	35.008	135.761
been	Japan	Kyoto	Boulangerie L'oiseau bleu			food	35.057	135.749
been	Japan	Kyoto	Grand Burger			food	35.028	135.768
been	Japan	Kyoto	S. Taj Mahal Everest - Shimogamo			food	35.044	135.776
been	Japan	Sapporo	Ame no Hi to Yuki no Hi			food	42.973	141.166
been	Japan	Kobe	Roshoki			food	34.688	135.188
been	Japan	Kobe	Alliance Graphique			shopping	34.686	135.187
been	Japan	Kyoto	DRAGON CREPE&DELI			food	34.964	135.707
been	Japan	Kobe	Spice Cafe Diwali			food	34.778	135.264
been	Japan	Osaka	Mount Rokkō			nature	34.665	135.502
been	Japan	Osaka	Futami no Butaman			food	34.667	135.501
been	Japan	Osaka	三ツ星sweet			food	34.668	135.503
been	Japan	Osaka	10円パン			food	34.669	135.501
been	Japan	Kobe	Takoyaki Creo-ru JUNK			food	34.688	135.188
been	Japan	Kobe	Houei			food	34.692	135.195
been	Japan	Kyoto	Harne Bager			food	34.986	135.760
been	Japan	Kyoto	Le Temps			food	34.988	135.749
been	Japan	Kyoto	Bossche			food	34.986	135.746
been	Japan	Kobe	Umekoji Park			nature	34.680	135.184
been	Japan	Kobe	FISHERMAN'S MARKET			shopping	34.680	135.184
been	Japan	Kobe	COCOPLUS (ココプラス)			food	34.701	135.191
been	Japan	Atami	Kitano Ijinkan-Gai			attraction	35.259	138.812
been	Japan	Atami	Fuji Safari Park			nature	35.102	139.077
been	Japan	Kamakura	Rikyu			food	35.299	139.481
been	Japan	Yokohama	Enoshima			nature	35.444	139.647
been	Japan	Yokohama	Of The World Champion Steamed Meat Bun			food	35.444	139.647
been	Japan	Yokohama	Houtenkaku			food	35.443	139.644
been	Japan	Tokyo	Yokohama Chinatown			attraction	35.668	139.772
been	Japan	Tokyo	Taiyaki Kanda Daruma Tsukijiten			food	35.666	139.771
been	Japan	Tokyo	KIBUN FOODS @Tsukiji Main Retail Store			shopping	35.665	139.770
been	Japan	Tokyo	Yamachō			food	35.665	139.770
been	Japan	Nikko	Maguroya Kurogin			food	36.559	139.898
been	Japan	Sendai	Bariron			food	38.260	140.882
been	Japan	Sapporo	Mochibee			food	43.054	141.350
been	Japan	Fukuoka	Shige Pan			food	33.661	130.363
been	Japan	Fukuoka	Marine World Uminonakamichi			attraction	33.660	130.364
been	Japan	Nagoya	Port Of Nagoya Public Aquarium			attraction	35.177	136.889
been	Japan	Kyoto	Amataro			food	35.044	135.787
been	Japan	Fukuoka	Pizza Monstar Hidari			food	33.585	130.398
been	Japan	Fukuoka	Le BRETON			food	33.592	130.396
been	Japan	Takayama	ピエトロ本店 セントラーレ			food	36.184	137.425
been	Japan	Nagano	Hida Great Limestone Cave			nature	36.454	137.624
been	Japan	Nagano	Sakaeya Ryokan	4.7	Ryokan	stay	36.735	138.432
been	Japan	Kobe	Chubu-Sangaku National Park			nature	34.678	135.183
been	Japan	Matsuyama	Old Spaghetti Factory Kobe			wellness	33.838	132.770
been	Japan	Kyoto	Le Cabaret			nightlife	35.008	135.769
been	Japan	Osaka	Umezono			food	34.702	135.499
been	Japan	Hirakata	piccoLo			food	34.820	135.660
been	Japan	Hirakata	やきとり和楽			food	34.820	135.660
been	Japan	Kyoto	YGF Malatang - Kyoto Kawaramachi			food	35.006	135.769
been	Japan	Kyoto	boogaloo cafe Teramachi			food	35.006	135.767
been	Japan	Osaka	ジョイアミーア			food	34.653	135.505
been	Japan	Kobe	Caldo			food	34.689	135.189
been	Japan	Kyoto	VINAINO kyoto			nightlife	35.002	135.765
been	Japan	Atami	ごはん酒菜 そのに			food	34.960	139.091
been	Japan	Osaka	Gaffurio			food	34.666	135.505
been	Japan	Tomakomai	MOCO green grocery			shopping	42.630	141.616
been	Japan	Tomakomai	海鮮 みなと食堂			food	42.631	141.616
been	Japan	Tokyo	Tsukiji curb market shopping street			shopping	35.666	139.770
been	Japan	Atami	又一庵謹製熱海ばたーあん			food	35.102	139.078
been	Japan	Hirakata	ベーカリー&カフェ passo			food	34.820	135.659
been	Japan	Hirakata	Boulangerie Lumiere			food	34.820	135.659
been	Japan	Hirakata	コメダ珈琲店 枚方市駅前店			practical	34.816	135.650
been	Japan	Hirakata	ＴＵＴＵｃｒｅｐｅｓ くずはモール店			shopping	34.860	135.677
been	Japan	Hirakata	Nettai Syokudou			food	34.817	135.650
been	Japan	Hirakata	枚方大衆酒場 sun			nightlife	34.817	135.651
been	Japan	Hakuba	koubo-nikki			food	36.693	137.848
been	Japan	Hakuba	Yama-ai			food	36.691	137.841
been	Japan	Hakuba	Plume-プリューム-			food	36.691	137.841
been	Japan	Hakuba	LOCARY 岩岳			shopping	36.714	137.869
been	Japan	Hakuba	Cafe & Bar LION			nightlife	36.702	137.847
been	Japan	Kyoto	The Burger Company			food	35.054	135.763
been	Japan	Kyoto	Cafe Bibliotic Hello!			food	35.014	135.764
been	Japan	Kyoto	IN THE GREEN			food	35.051	135.764
been	Japan	Sapporo	Wild Mustangs			nightlife	42.964	141.237
been	Japan	Tokyo	Tokyo Disneyland			attraction	35.633	139.880
been	Japan	Osaka	Harukas 300			attraction	34.646	135.513
been	Japan	Osaka	Logic Umeda			nightlife	34.703	135.503
been	Japan	Sennan	Kua Aina Sandwich Shop			food	34.406	135.294
been	Japan	Sennan	Sen'nan Marble Beach			nature	34.385	135.268
been	Japan	Nagoya	Toki Italian SAI			food	35.363	137.200
been	Japan	Kyoto	Gyoza Hohei			food	35.005	135.775
been	Japan	Hirakata	MEAL TOGETHER ROOF TERRACE			food	34.816	135.650
been	Japan	Hirakata	Kitchen&bar AURA			nightlife	34.816	135.650
been	Japan	Osaka	あべのdiningBUZZ			food	34.644	135.513
been	Japan	Kyoto	BLUE BOOKS cafe Kyoto			food	35.012	135.766
been	Japan	Kyoto	Bakery Ryugetsudo			food	35.030	135.774
been	Japan	Hirakata	PISOLA 枚方須山店			food	34.820	135.676
been	Japan	Kyoto	Stars'n Cacio			food	35.006	135.766
been	Japan	Ise	Akafuku honten			food	34.463	136.723
been	Japan	Ise	Oiseya honpo			food	34.462	136.723
been	Japan	Ise	割烹やまぐち 伊勢神宮おはらい町店			attraction	34.461	136.723
been	Japan	Shima	Miyako Resort Shima Bayside Terrace		Hotel	stay	34.296	136.811
been	Japan	Hirakata	AGES CAFE			food	34.819	135.658
been	Japan	Hirakata	Cheers			food	34.816	135.648
been	Japan	Osaka	Teppankushiyaki-sakaba Akabaneya			nightlife	34.672	135.504
been	Japan	Kyoto	Sarasa Kayu-koji			food	35.014	135.760
been	Japan	Kyoto	Boulangerie MoriMori			food	35.014	135.760
been	Japan	Kyoto	annee			food	35.010	135.758
been	Japan	Kyoto	fiveran			food	35.009	135.758
been	Japan	Kyoto	ピッツェリア バール レ・ナポリ 京都錦			food	35.005	135.762
been	Japan	Kobe	Pane Ho Maretta			food	34.690	135.185
been	Japan	Lake Biwa	Bread Tsukune			food	35.002	135.938
been	Japan	Hirakata	LaLaport EXPOCITY			attraction	34.805	135.534
been	Japan	Kyoto	無印良品 Café&Meal MUJI京都BAL			shopping	35.007	135.770
been	Japan	Kyoto	PIZZA SALVATORE CUOMO & GRILL Kyoto			food	35.009	135.770
been	Japan	Kyoto	京都洋食 ムッシュいとう			food	35.009	135.770
been	Japan	Kyoto	京都 錦わらい宝ヶ池店			food	35.063	135.792
been	Japan	Kyoto	Saint Marc			food	35.052	135.786
been	Japan	Kyoto	UMBER46			food	35.048	135.788
been	Japan	Lake Biwa	La Collina			shopping	35.149	136.091
been	Japan	Lake Biwa	1st Nagisa Park			nature	35.127	135.950
been	Japan	Lake Biwa	Cake & Cookie Lindenbaum	4.7	Cake shop	food	35.047	135.918
want	Indonesia	Gili & Lombok	Dolci Donne	4.8	Women's clothing store	shopping	-8.883	116.274
want	Indonesia	Gili & Lombok	Merese Hill	4.6	Tourist attraction	attraction	-8.913	116.318
want	Indonesia	Bali	The Mesa Bali	4.6		food	-8.660	115.140
want	Indonesia	Bali	Rhythm & Rumble	4.8	Hotel	stay	-8.652	115.129
want	Indonesia	Bali	Warung Cahaya	4.4	Balinese restaurant	food	-8.699	115.175
want	Indonesia	Bali	THRIFTCLUBSTUDIOS	4.2	Store	shopping	-8.646	115.246
want	Indonesia	Bali	Lay Day Uluwatu Surf & Party Hostel	4.8	Hostel	stay	-8.815	115.112
want	Indonesia	Gili & Lombok	Atlas Gili Trawangan	4.3	Hostel	stay	-8.353	116.041
want	Indonesia	Bali	The Farm Hostel	4.4	Hostel	stay	-8.646	115.138
want	Cambodia	Siem Reap	POKEBAR Siem Reap	4.8	Hawaiian	food	13.356	103.850
want	Vietnam	Hoi An	Tiêm Chủng Long Châu Hội An	4.9	Wellness center	wellness	15.883	108.329
want	Vietnam	Hoi An	Morning Glory Original	4.2	Vietnamese	food	15.877	108.328
want	Vietnam	Hoi An	32duong Lê Lợi		Hội An	practical	15.878	108.328
want	Vietnam	Hoi An	Wind & Moon Restaurant & Bar	4.5	Restaurant	food	15.913	108.342
want	Vietnam	Hoi An	Dolphin Kitchen & Bar	4.5	Restaurant	food	15.913	108.342
want	Vietnam	Hoi An	Sugarcane, smoothies and juice	5.0	Juice	food	15.878	108.332
want	Vietnam	Hoi An	Bin Apple	4.9	Electronics store	shopping	15.883	108.329
want	Vietnam	Da Nang	Hana 34 Vintage Jewelry	5.0	Jewelry store	shopping	16.048	108.242
want	Vietnam	Da Nang	Salt & Sand	4.8	Swimwear store	shopping	16.050	108.248
want	Vietnam	Hoi An	OCD Ink Studio - Tattoo Studio in Hoi An	5.0	Tattoo shop	wellness	15.878	108.336
want	Cambodia	Ratanakiri	Virachey National Park	4.3	National park	nature	14.189	106.865
want	Vietnam	Hanoi	GoodTime Burger Bát Đàn	4.9	Hamburger	food	21.034	105.846
want	Laos	Vientiane	Vientiane		City	practical	17.976	102.633
want	Laos	Pakse	Pakse		City	practical	15.117	105.816
want	Laos	Luang Prabang	Luang Prabang viewpoint			nature	19.881	102.146
want	Laos	Luang Prabang	PUVAN-IT MOBILE & COMPUTER	4.9	Cell phone store	shopping	19.881	102.146
want	Laos	Luang Prabang	ELLA HAIR SALON	4.9	Hair salon	wellness	19.878	102.141
want	Laos	Luang Prabang	Luang Prabang		City	practical	19.878	102.141
want	Thailand	Chiang Rai	Wat Huay Pla Kang	4.7	Buddhist temple	attraction	19.949	99.807
want	Thailand	Koh Tao	Ao Hin Wong	4.1	Beach	nature	10.104	99.846
want	Thailand	Bangkok	Pen Wholesale Supermarket	4.3	Grocery store	shopping	13.761	100.498
want	Thailand	Bangkok	Cute Press @ Bang Lamphu	5.0	Cosmetics store	shopping	13.816	100.653
want	Thailand	Bangkok	Pattavikorn Market New Project	4.3	Used clothing store	shopping	13.858	100.537
want	Thailand	Bangkok	The Pantip at Ngamwongwan	4.3	Shopping mall	shopping	13.858	100.537
want	Thailand	Bangkok	Pratunam Night Market	4.4	Night market	shopping	13.754	100.540
want	Japan	Kyoto	The Wagyu Burger by PANGA	4.9	Hamburger	food	35.010	135.769
want	Vietnam	Hoi An	41 Tailor Hoi An Cloth Market	4.9	Clothing store	shopping	15.877	108.333
want	Japan	Kyoto	Neshop	4.3	Izakaya	nightlife	34.984	135.731
want	Japan	Kyoto	HAMID KEBAB	4.0	Kebab shop	food	35.008	135.770
want	Japan	Kyoto	MUSIC BAR -MINATO-	4.9	Bar	nightlife	35.005	135.771
want	Japan	Kyoto	kazubar	4.9	Bar	nightlife	35.006	135.770
want	Japan	Kyoto	388 Motohonnojicho		Nakagyo Ward, Kyoto	practical	35.007	135.754
want	Japan	Tokyo	コインロッカー K-2570	3.0	Coin operated locker	practical	35.658	139.695
want	Japan	Kyoto	bar moon walk kawaramachi	4.6	Bar	nightlife	35.008	135.770
want	Japan	Kyoto	Cafe/Bar OIL	4.1	Bar	nightlife	35.009	135.771
want	Japan	Kyoto	Alsace	4.7	French	food	35.047	135.787
want	Australia	Brisbane	O Bagel Brisbane	4.4	Cafe	food	-27.471	153.025
want	Japan	Kyoto	BEE'S KNEES	4.3	Bar	nightlife	35.005	135.770
want	USA	Minneapolis	Queenie & Pearl	4.7	Boutique	shopping	44.912	-93.319
want	Ireland	Dublin	Dublin Castle	4.3	Castle	attraction	53.343	-6.267
want	France	Paris	CLEOR	4.8	Jewelry store	shopping	48.862	2.348
want	France	Paris	Bo&Mie		Bakery	food	48.864	2.350
want	France	Paris	Palais Garnier	4.7	Opera house	attraction	48.872	2.332
want	France	Strasbourg	Mama Bubbele	4.5	Alsace restaurant	food	48.579	7.752
want	France	Strasbourg	Les Chefs d'Oeuvre d'Alsace	4.7	Alsace restaurant	food	48.583	7.739
want	France	Strasbourg	Jimmy Fairly	4.8	Optician	shopping	48.581	7.749
want	France	Strasbourg	Le Fournil d'Austerlitz	4.4	Bakery	food	48.575	7.753
want	France	Strasbourg	Maison SOA	4.8	Coffee shop	food	48.575	7.753
want	France	Strasbourg	National University Library of Strasbourg	4.3	Library	attraction	48.587	7.756
want	France	Vosges	Grand Ballon	4.7	Mountain peak	nature	47.901	7.098
want	France	Vosges	Gazon du Faing	4.9	Mountain peak	nature	48.110	7.077
want	France	Saverne	Château du Haut-Barr	4.6	Castle	attraction	48.725	7.338
want	France	Colmar	Château du Haut-Kœnigsbourg	4.7	Castle	attraction	48.250	7.346
want	Germany	Freiburg	Titisee-Neustadt		Town	practical	47.924	8.191
want	France	Vosges	Plan d'Eau de Plobsheim	4.4	Lake	nature	48.070	6.877
want	France	Vosges	Gérardmer		Town	practical	48.070	6.877
want	Germany	Freiburg	Freiburg im Breisgau		City	practical	47.999	7.842
want	France	Colmar	Riquewihr		Village	practical	48.166	7.300
want	France	Strasbourg	Parc de l'Orangerie	4.6	City park	nature	48.593	7.775
want	France	Colmar	Colmar		City	practical	48.080	7.355
want	France	Strasbourg	Café Bretelles - Petite France	4.4	Cafe	food	48.582	7.741
been	Italy	Genoa	Royal Palace Museum	4.5	Museum	attraction	44.415	8.926
want	Italy	Genoa	Piazza della Vittoria	4.4	Historical landmark	attraction	44.404	8.945
want	Switzerland	Zürich	Zürich		City	practical	47.377	8.542
want	Switzerland	Swiss Alps	Swiss Alps	4.8	Mountain range	nature	46.560	8.561
want	France	Nice	Cours Saleya	4.7	Market	shopping	43.696	7.275
want	Italy	Florence	HEMA	4.7	Department store	shopping	43.770	11.258
want	Italy	Florence	Florence		City	practical	43.770	11.258
want	Italy	Cinque Terre	Cinque Terre		Coast	nature	44.146	9.644
want	Bulgaria	Sofia	Cafe 1920	4.3	Restaurant	food	42.704	23.324
want	Türkiye	Istanbul	Vezneciler - İstanbul Üniversitesi	4.5	Subway station	practical	41.012	28.960
want	Türkiye	Istanbul	Halaskargazi Cd.		Street	practical	41.055	28.987
want	Türkiye	Istanbul	Macrocenter	3.4	Supermarket	shopping	41.016	28.964
want	Türkiye	Istanbul	Suleymaniye Mosque	4.9	Mosque	attraction	41.016	28.964
want	Türkiye	Istanbul	Hagia Sophia Grand Mosque	4.8	Mosque	attraction	41.009	28.980
want	Türkiye	Istanbul	Serdar-ı Ekrem Cd.		Street	practical	41.027	28.976
want	Türkiye	Izmit	Mimar Sinan Middle School		School	practical	40.772	29.956
want	Japan	Kyoto	THE TASTE	4.0	Restaurant	food	34.998	135.759
want	Japan	Yokohama	Saikoushinkan	4.3	Cantonese	food	35.443	139.647
want	Japan	Osaka	オフプライスストアLOCUST なんばマルイ店	3.5	Discount store	shopping	34.666	135.501
want	Japan	Nagano	SORA terrace	4.1	Tourist attraction	attraction	36.776	138.479
want	Japan	Nagano	ハンブルグステーキ ココット	4.3	Japanized western restaurant	food	36.708	138.148
want	Japan	Nagano	Forest Adventure NAGANO	4.5	Adventure sports center	attraction	36.705	138.142
want	Japan	Hiroshima	Atomic Bomb Dome	4.7	War memorial	attraction	34.395	132.454
want	Japan	Tokyo	SOLAKZADE	4.5	Sunglasses store	shopping	35.668	139.706
want	Japan	Tokyo	EYESTYLE MIYASHITA PARK	5.0	Optician	shopping	35.663	139.702
want	Japan	Kobe	CultureTown ワシントン村	4.5	Housing development	shopping	34.907	135.163
want	Japan	Fukuoka	Taketora	4.8	Izakaya	nightlife	33.592	130.396
want	Japan	Fukuoka	Maedaya	4.5	Offal pot cooking restaurant	food	33.587	130.394
want	Japan	Fukuoka	Fukuoka Tower	4.2	Observation deck	attraction	33.590	130.408
want	Japan	Kurokawa	Nakasu Food Stalls Street	3.5	Tourist attraction	attraction	32.991	131.146
want	Japan	Kurokawa	El Patio Ranch	4.4		attraction	33.079	131.136
want	Japan	Kurokawa	Kurokawaso	4.4	Ryokan	stay	33.079	131.136
want	Japan	Fukuoka	CANAL CITY HAKATA	4.2	Shopping mall	shopping	33.590	130.411
want	Japan	Kurokawa	Shinmei-kan	4.2	Ryokan	stay	33.078	131.141
want	Japan	Kurokawa	Ikoi Ryokan	4.3	Ryokan	stay	33.077	131.142
want	Japan	Fukuoka	家族の湯 ひだまり	4.0	Day-use onsen	wellness	33.691	130.588
want	Japan	Miyazaki	Udo Shrine	4.5	Shinto shrine	attraction	31.650	131.467
want	Japan	Fukuoka	Nogata Ganda bikkuri ichi	3.9	Fresh food market	food	33.762	130.742
want	Japan	Fukuoka	The Film 福岡大名店	3.4	Photography studio	shopping	33.587	130.391
want	Japan	Kurokawa	Kusasenrigahama	4.6	Tourist attraction	attraction	32.882	131.053
want	Japan	Fukuoka	奈多海岸	4.2	Beach	nature	33.696	130.409
want	Japan	Fukuoka	Hiraodai		Kitakyushu, Fukuoka	nature	33.758	130.899
want	Japan	Fukuoka	キャンドル スタジオワン	4.9	Candle store	shopping	33.619	130.194
want	Japan	Fukuoka	アトリエ·エトルリア	3.8	Adult education school	practical	33.619	130.194
want	Japan	Fukuoka	Umi Cafe -OKAHACHI-	3.8	Cafe	food	33.851	130.480
want	Japan	Fukuoka	Oshima		Munakata, Fukuoka	nature	33.900	130.426
want	Japan	Kurokawa	Kunugiyu			food	33.153	131.138
want	Japan	Kyoto	鉄板焼 キョンジャ			food	34.939	135.752
want	Japan	Kyoto	おでんと酒 大河桃山			food	34.933	135.763
want	Japan	Kyoto	Yakiniku Douraju Premium Rikyuu Kyoto Sanjo			food	35.009	135.768
want	Japan	Kyoto	Gion Mimizuku			attraction	35.005	135.777
want	Japan	Kyoto	THE TERMINAL KYOTO			food	35.001	135.757
want	Japan	Kyoto	Kurasu Kyoto Stand			food	34.986	135.754
want	Thailand	Koh Tao	968			practical	10.104	99.846
want	Japan	Kyoto	okonomiyaki teppanyaki restaurant yuu			food	35.004	135.775
want	Japan	Kyoto	Komugito			food	35.038	135.737
want	Japan	Osaka	石窯イタリア居酒屋チェルピーナ邸 心斎橋			nightlife	34.665	135.504
want	Japan	Osaka	粉もん太郎			food	34.665	135.504
want	Japan	Kyoto	BAR PILLARS			nightlife	35.006	135.771
want	Japan	Osaka	合同会社 山久商会 大阪倉庫			practical	34.605	135.549
want	Japan	Kyoto	Trattoria & Lokanta, Nagagutsu DAL1119			food	35.032	135.749
want	Japan	Nagano	がんだて公園			attraction	36.135	138.037
want	Japan	Kyoto	高ボッチ高原			attraction	35.011	135.766
want	Japan	Kyoto	Ikeda Internal Medicine Oike Clinic			practical	35.011	135.766
want	Japan	Okinawa	Pain de Main			food	26.213	127.669
want	Japan	Okinawa	SHIMAUTA LIVE JURI OKINAWAN LIVE IZAKAYA			nightlife	26.214	127.685
want	Japan	Okinawa	Koki Beach			nature	26.539	127.948
want	Japan	Okinawa	HAPPY BOWLS OKINAWA			food	26.306	127.760
want	Japan	Okinawa	Araha Beach			nature	26.304	127.759
want	Japan	Osaka	Masaya			food	34.666	135.505
want	Japan	Kyoto	Osteria La Balena			food	35.014	135.753
want	Japan	Kyoto	鉄板酒場 お好み焼き昂			nightlife	35.027	135.735
want	Japan	Kyoto	やきとり 一番 千中店			food	35.023	135.742
want	Japan	Kyoto	Matsukichi			food	35.025	135.744
want	Japan	Kyoto	比地大滝			attraction	35.004	135.766
want	Japan	Kyoto	FULLMOON 京都河原町店			food	35.004	135.766
want	Japan	Kyoto	大衆酒場むに 京都河原町店			nightlife	35.007	135.769
want	Japan	Kyoto	Pop! Pizza			food	35.022	135.769
want	Japan	Kyoto	Tadka 2			food	35.012	135.766
want	Japan	Kyoto	Café & Bar Takamado			nightlife	35.001	135.760
want	Japan	Lake Biwa	Spa Resort Ogoto Agaryanse			wellness	35.086	135.895
want	Japan	Osaka	グリル タケヤ			food	34.702	135.489
want	Japan	Kyoto	Tavola			food	35.028	135.775
want	Japan	Kyoto	Le Parfum			food	35.019	135.719
want	Japan	Osaka	Marinatei			food	34.683	135.503
want	Japan	Nara	NICO'S CAFE&TABLE			food	34.506	135.792
want	Japan	Kyoto	月のしずく 京都河原町店			food	35.009	135.771
want	Japan	Osaka	Hinata Umeda			food	34.702	135.501
want	Japan	Osaka	Momiji at Umeda			food	34.700	135.501
want	Japan	Osaka	居酒屋 おすすめ屋 難波店			nightlife	34.667	135.502
want	Japan	Osaka	Osusumeya Umedaten			food	34.702	135.501
want	Japan	Osaka	ASAKARA GOOD STORE			shopping	34.678	135.525
want	Japan	Kyoto	Ashoka Indian Restaurant			food	35.004	135.767
want	Japan	Kyoto	Bellota concha Tominokoji			food	35.003	135.765
want	Japan	Kyoto	Bellota Mucho Muromachi			food	35.001	135.758
want	Japan	Hirakata	Mar.y.Sol			food	34.811	135.640
want	Japan	Kobe	イル・バッカナーレ			food	34.695	135.192
want	Japan	Kobe	Pasta masta			food	34.683	135.193
want	Japan	Ise	オステリア・ジャム			food	34.334	136.818
want	Japan	Kyoto	Grill Ninjin			food	35.042	135.793
want	Japan	Kyoto	Antibes			food	35.000	135.766
want	Japan	Kyoto	Hong Kong Yumcha Star Street			food	35.006	135.758
want	Japan	Kyoto	Pizzeria Osteria e．o．e			food	35.006	135.755
want	Japan	Kyoto	ottimo			food	35.013	135.759
want	Japan	Kyoto	LOCO CHICKEN 京都			food	35.002	135.769
want	Japan	Kyoto	Natural yeast bread KOSECHA			food	35.045	135.794
want	Japan	Osaka	Pasta&Pizzeria Creo			food	34.781	135.416
want	Japan	Kyoto	Les bl'es d'or Shimogamo			food	35.044	135.776
want	Japan	Kyoto	Me Me Me Coffee House			food	35.020	135.770
want	Japan	Kyoto	Manaia Coffee & Things			food	35.038	135.758
want	Japan	Kyoto	Nakagawa Komugiten			food	35.040	135.771
want	Japan	Kyoto	panscape Sanjo-honten			food	35.008	135.747
want	Japan	Kobe	BB Bakery			food	34.676	135.178
want	Japan	Kobe	Settsu-Motoyama Station			practical	34.727	135.277
want	Japan	Kobe	Bakery RIKI			food	34.687	135.187
want	Japan	Kobe	Harne Bager			food	34.692	135.195
want	Japan	Kobe	Le Riz			food	34.710	135.208
want	Japan	Kyoto	Gosyo DeLino			food	35.018	135.768
want	Japan	Kyoto	京都のチーズ屋さん プチシャレ			food	34.997	135.770
want	Japan	Hirakata	天然酵母 ひねもすぱん			food	34.812	135.637
want	Japan	Kyoto	Nanahoshitentou			food	34.928	135.766
want	Japan	Kyoto	廣瀬米穀店お米屋カフェ			food	34.974	135.762
want	Japan	Osaka	AMUCA			food	34.661	135.503
want	Japan	Osaka	Sant-AnGeLo			food	34.661	135.503
want	Japan	Osaka	韓国ダイニング まにぽぽ 心斎橋			food	34.702	135.492
want	Japan	Osaka	Critters Burger			food	34.674	135.499
want	Japan	Osaka	CRITTERS PIZZA			food	34.673	135.498
want	Japan	Osaka	Brooklyn Parlor Osaka			food	34.671	135.500
want	Japan	Kyoto	Yakitori no meimon Akiyoshi Umeda			food	35.039	135.771
want	Japan	Kyoto	Lamartine			shopping	35.039	135.771
want	Japan	Kyoto	Ternura			food	35.004	135.767
want	Japan	Kyoto	Roti Chicken&Jackie Tacos Karasumatakatsuji			food	35.000	135.760
want	Japan	Kyoto	Kimchi-no-Mizuno			food	35.004	135.742
want	Japan	Kyoto	Cafe Jinta			food	34.976	135.909
want	Japan	Kyoto	ろぶたポチャ			nightlife	35.007	135.769
want	Japan	Kyoto	LionCAFE ライオンカフェ			food	34.990	135.816
want	Japan	Kyoto	燻製マーケット			food	34.979	135.818
want	Japan	Lake Biwa	CaliMart			shopping	35.012	136.021
want	Japan	Kyoto	Gebacken			food	34.960	135.767
want	Japan	Makino	葉山珈琲メタセコイアGARDEN店			food	35.484	136.037
want	Japan	Makino	Morgan			food	35.441	136.045
want	Japan	Makino	RAJU Makino			food	35.455	136.061
want	Japan	Makino	Pizzeria Makino			food	35.443	136.046
want	USA	Orlando	Walt Disney World Resort			attraction	28.377	-81.571
want	Japan	Osaka	Shinsaibashi Lime			nightlife	34.670	135.501
want	Japan	Kyoto	天えい			food	34.963	135.768
want	Japan	Kyoto	Gori's Kitchen			food	34.971	135.749
want	Japan	Kyoto	Veg Out			food	34.989	135.767
want	Japan	Kyoto	YAKINIKU BBQ FUSHIMI TERRACE			attraction	34.963	135.768
want	Japan	Kyoto	漬×麹 Haccomachi			food	35.004	135.758
want	Japan	Kyoto	RUFF			food	35.006	135.763
want	Japan	Kobe	フランツカフェ FrantzCafe			food	34.680	135.185
want	Japan	Kyoto	fukubako			shopping	34.975	135.909
want	Japan	Kyoto	HERB＋CAFE ALOHA KITCHEN			food	34.996	135.878
want	Japan	Lake Biwa	シャーレ水ヶ浜			food	35.168	136.060
want	Japan	Kyoto	Cafe Kocsi			food	35.010	135.765
want	Japan	Kyoto	CafeRob京都			food	35.005	135.773
want	Japan	Kyoto	MABRUR HALAL DINING 京都			food	35.009	135.771
want	Japan	Kyoto	Fortune Garden Kyoto wedding salon			wellness	35.012	135.769
want	Japan	Kyoto	舞妓飯 祇園宮川町店			food	34.999	135.770
want	Japan	Kyoto	Kawa Cafe			food	35.000	135.769
want	Japan	Kyoto	Tadka			food	35.012	135.766
want	Japan	Kyoto	石焼生パスタ 蔵之助のしっぽ			food	34.977	135.689
want	Japan	Kyoto	Nitta Bakery	4.5	Bakery	food	34.997	135.774
want	Japan	Kyoto	Kerala Indian Restaurant	4.3	Indian	food	35.010	135.769
`.trim();

const MAP_PLACES = MAP_RAW.split('\n').map(function (l, i) {
  const p = l.split('\t');
  return {
    list: p[0], country: p[1], city: p[2], name: p[3],
    rating: p[4], cat: p[5], type: p[6],
    lat: parseFloat(p[7]), lon: parseFloat(p[8]), i: i
  };
});
