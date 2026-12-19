/* ==========================================================================
   REAL GUEST REVIEWS — Shiyou, tour guide in Kyoto
   Transcribed from GetYourGuide, Viator, TripAdvisor and Google.
   Used by index.html (testimonials) and portfolio.html (references).

   Do not edit the wording — these are guests' own words. Only add new ones.

   source: 'gyg' | 'viator' | 'tripadvisor' | 'google'
   tags:   'solo' | 'culture' | 'food' | 'language' | 'local' | 'group' | 'short'
   ========================================================================== */

const TOURS = [
  {
    id: 'gion-pontocho', price: '¥14,400', duration: '3 hours',
    en: { name: 'Gion & Pontocho Food Tour with 13 Dishes', city: 'Kyoto',
          desc: 'An evening walking food tour through Gion and Pontocho. Starts at a local Shinto shrine, then two restaurants and thirteen dishes — with the history of Kyoto cuisine, and how it differs from Osaka and Tokyo, along the way.' },
    ja: { name: '祇園・先斗町 フードツアー（13品）', city: '京都',
          desc: '祇園と先斗町を歩く夜のフードツアー\u2028地元の神社から始まり、2軒のお店で13品\u2028京料理の歴史と、大阪・東京との違いも案内します' }
  },
  {
    id: 'kawaramachi-izakaya', price: '¥5,400', duration: '3 hours',
    en: { name: 'Kawaramachi Local Bar & Izakaya Crawl', city: 'Kyoto',
          desc: 'A small-group crawl through hidden izakayas and bars in Kawaramachi — sake, places most visitors never find, and an introduction to Japanese drinking culture.' },
    ja: { name: '河原町 ローカルバー・居酒屋めぐり', city: '京都',
          desc: '河原町の隠れた居酒屋とバーを巡る少人数ツアー\u2028日本酒、観光客がまず入らない店、そして日本の飲み文化の入口' }
  },
  {
    id: 'fish-market', price: '', duration: '',
    en: { name: 'Fish Market Street Food & Walking Tour', city: 'Kyoto',
          desc: 'A market walking tour — street food, the working side of a historic fish market, and how to eat your way through it.' },
    ja: { name: '市場ストリートフード＆ウォーキングツアー', city: '京都',
          desc: '市場を歩くツアー\u2028屋台グルメと、歴史ある魚市場の「働く顔」を巡ります' }
  }
];

const REVIEWS = [
  /* --- Longer references: strongest for the portfolio -------------------- */
  {
    name: 'Eugene', country: 'United States', date: '2026-03-28', source: 'gyg',
    tour: 'kawaramachi-izakaya', tags: ['culture', 'language', 'local', 'solo'],
    text: 'This tour was AWESOME! Shiyou was a wonderful guide who grew up in Kyoto that took time to explain food, culture, location and everything in between spoken with excellent english. The food and drinks were delicious and it was fun to meet and get to know others also traveling through. This is a must do when visiting Kyoto!!'
  },
  {
    name: 'Anita', country: 'Switzerland', date: '2026-04-06', source: 'gyg',
    tour: 'kawaramachi-izakaya', tags: ['culture', 'language', 'local', 'food'],
    text: "Great evening exploring Kyoto's food scene I really enjoyed this tour. Our guide, Shiyou, was very welcoming and spoke fluent English, which made everything easy. She introduced us to several local spots and dishes that I definitely wouldn't have found on my own. What I appreciated most were the conversations; Shiyou was very open to questions, and I learned a lot about Japanese culture and daily life through our talk. It was a fun, insightful experience and a great way to see a more local side of Kyoto. A great night out!"
  },
  {
    name: 'Scott F', country: '', date: '2026-04-20', source: 'tripadvisor',
    tour: 'kawaramachi-izakaya', tags: ['culture', 'group'], title: 'One night in Kyoto!',
    text: 'My wife and I had an amazing time!! Our guide was super informative, knowledgeable and very friendly! She did a great job job picking the spots and we had such a fun group. I strongly recommend booking this tour with her! She wants to teach you about Japanese culture and history all why having some great mix of drinks! Great evening!!'
  },
  {
    name: 'Christian', country: 'Germany', date: '2026-04-10', source: 'gyg',
    tour: 'gion-pontocho', tags: ['culture', 'food'],
    text: 'The tour was fantastic. The food was delicious and the selection was superb. Many thanks to our guide, Shiyo. She was very kind and explained everything in detail. She also told us interesting things about the culture and Kyoto.'
  },
  {
    name: 'Margaret', country: 'United States', date: '2026-04-15', source: 'tripadvisor',
    tour: 'kawaramachi-izakaya', tags: ['culture', 'food'], title: 'Wonderful Evening',
    text: 'We had a lovely evening with our guide who was very informative, friendly and willing to talk about all kinds of topics. We also tasted a lot of interesting foods that we had never tried before at both restaurants we went to.'
  },
  {
    name: 'Doune', country: 'Australia', date: '2026-05-27', source: 'gyg',
    tour: 'gion-pontocho', tags: ['culture', 'food', 'group'],
    text: 'A highly recommended tour to get an insight into local food and cultural insights and respect. A nice sized tour group. Easily accessible and very informative. Thoroughly enjoyable. Guide was fantastic. A very enjoyable evening.'
  },
  {
    name: 'Erick Aday', country: '', date: '2026-05-27', source: 'google',
    tour: 'kawaramachi-izakaya', tags: ['food', 'local'],
    text: 'Amazing izakaya bar crawl with Shiyou. Great food, drinks, and atmosphere at every stop. Shiyou was friendly, fun, and made the whole experience feel authentic. Highly recommend!'
  },
  {
    name: 'Brenda Vergaray', country: '', date: '2026-05-23', source: 'google',
    tour: 'gion-pontocho', tags: ['local', 'culture'],
    text: "The tour was greatly curated, it included spots I wouldn't have stumbled upon and felt very local. Shiyou was very kind, and knowledgeable - she made it an incredible experience. A must try"
  },
  {
    name: 'Thomas', country: 'Ireland', date: '2026-05-03', source: 'gyg',
    tour: 'kawaramachi-izakaya', tags: ['culture', 'food', 'local', 'group'],
    text: 'Had a great time with our host Shiyou and the group. Brought us to some amazing out of the way places, great food and drinks! She is very knowledgeable about Kyoto and Japanese culture. Highly recommend'
  },
  {
    name: 'Claudiu I', country: '', date: '2026-03-20', source: 'tripadvisor',
    tour: 'gion-pontocho', tags: ['culture', 'food', 'local'], title: 'Fun Food Trip',
    text: 'The experience was wonderful! Amazing opportunity to try Japanese food at local, authentic restaurants! Our tour guide was very guide and explained the history of some Kyoto culture and classic cuisine. Definitely recommend!'
  },
  {
    name: 'kricket37', country: 'United States', date: '2026-03-22', source: 'tripadvisor',
    tour: 'gion-pontocho', tags: ['food'], title: 'Yum!',
    text: 'Excellent food tour! We went to 2 different restaurants with Shiyou and everything was delicious. They give you a lot of food. Sashimi was fresh and the guide was very good. Thanks!'
  },
  {
    name: 'Joe', country: 'United Kingdom', date: '2026-03-14', source: 'gyg',
    tour: 'gion-pontocho', tags: ['food', 'local'],
    text: 'Really lovely tour trying some traditional foods. Shiyou was really fun to talk to and took us to some great spots I never would have considered. Would definitely recommend it!!'
  },
  {
    name: 'Katie K', country: '', date: '2026-05-29', source: 'google',
    tour: 'kawaramachi-izakaya', tags: ['culture', 'food'],
    text: 'Our tour guide Shiyou was excellent. She was friendly and taught us about the culture around izakaya and was knowledgeable about the various drinks on our second stop. Overall a fun time.'
  },
  {
    name: 'Joseph Cialone', country: '', date: '2026-05-30', source: 'google',
    tour: 'fish-market', tags: ['food', 'local'],
    text: 'We had a wonderful time touring the historical fish market with our guide, Shyiou. Everything was so fun and very tasty! Lots of good food and fun. Recommend!'
  },
  {
    name: 'Jenna', country: '', date: '2026-03-28', source: 'viator',
    tour: 'gion-pontocho', tags: ['local', 'food'], title: 'Evening food tour!',
    text: 'Shiyo did a wonderful job showing us two local spots that we really enjoyed! We were glad to do it on the last night of our stay in Kyoto! Thank you for everything!'
  },
  {
    name: 'Yulin', country: 'China', date: '2026-05-02', source: 'gyg',
    tour: 'kawaramachi-izakaya', tags: ['solo', 'culture', 'food', 'group'],
    text: 'Shio is very friendly and guided us to different yazakayas so that we can get to know the Japanese bar culture! Vibe was good and met a lot of new friends))) Definitely would recommend to my friend who will come to Kyoto!!'
  },
  {
    name: 'Michael Sanchez', country: '', date: '2026-05-27', source: 'google',
    tour: 'kawaramachi-izakaya', tags: ['solo', 'short'],
    text: "Tour was amazing! Definitely recommend if you're solo traveling. Our tour guide Shiyo was great!"
  },
  {
    name: 'Erin', country: 'United States', date: '2026-05-02', source: 'gyg',
    tour: 'kawaramachi-izakaya', tags: ['solo', 'local', 'culture'],
    text: 'Shiyou was an amazing guide. Being young I was really able to bond with her. I got to experience a really cool part of kyoto and learn more about Japan from a local.'
  },
  {
    name: 'Marcus', country: 'Australia', date: '2026-04-04', source: 'gyg',
    tour: 'kawaramachi-izakaya', tags: ['culture'],
    text: "Great tour, Shiyou was fantastic and very helpful on the history of Kyoto and everything else Japan. It was a bit pricey but that's okay. You're in Kyoto, don't be stingy!!"
  },
  {
    name: 'Michele H', country: 'Canada', date: '2026-05-21', source: 'viator',
    tour: 'gion-pontocho', tags: ['culture', 'food'], title: 'Awesome Kyoto food experience',
    text: 'Awesome food experience. Shiyou was an excellent guide. We had great food and she provided a lot of cultural and historical information.'
  },
  {
    name: 'Niamh', country: 'Ireland', date: '2026-03-13', source: 'gyg',
    tour: 'gion-pontocho', tags: ['food'],
    text: 'Shiyou was an amazing guide! We had a great time and got to try amazing Japanese food. Would recommend!!'
  },
  {
    name: 'Stephania', country: 'Germany', date: '2026-03-28', source: 'gyg',
    tour: 'kawaramachi-izakaya', tags: ['food', 'group'], lang: 'de',
    text: 'Shiyou war so ein toller Guide und unheimlich freundlich!! Das Sake und das Essen war richtig gut und die Truppe sehr nett!',
    translation: 'Shiyou was such a great guide and incredibly friendly!! The sake and the food were really good and the group was very nice!'
  },
  {
    name: 'Stephanie', country: 'United States', date: '2026-04-01', source: 'gyg',
    tour: 'gion-pontocho', tags: ['food', 'short'],
    text: "Amazing, very good food and super knowledgeable guide. Definitely recommend if you're in Kyoto!"
  },
  {
    name: 'GetYourGuide traveler', country: 'Austria', date: '2026-04-01', source: 'gyg',
    tour: 'gion-pontocho', tags: ['short'],
    text: 'Very nice experience . Shiyöu was a great and charming guide.'
  },
  {
    name: 'GetYourGuide traveler', country: 'Australia', date: '2026-04-08', source: 'gyg',
    tour: 'gion-pontocho', tags: ['food', 'short'],
    text: 'Shiyou was very friendly and informative. Would definitely recommend. Very nice food and drink.'
  },
  {
    name: 'GetYourGuide traveler', country: 'United States', date: '2026-04-08', source: 'gyg',
    tour: 'gion-pontocho', tags: ['short'],
    text: 'Shiyou was very knowledgeable and kind!'
  },
  {
    name: 'Guest', country: 'Australia', date: '2026-04-05', source: 'gyg',
    tour: 'kawaramachi-izakaya', tags: ['group'],
    text: 'Shiyou was a fabulous guide! The tour was well organised and I had a blast. The group was all fellow Aussies and was a lot of fun'
  },
  {
    name: 'Guest', country: '', date: '2026-04-05', source: 'gyg',
    tour: 'kawaramachi-izakaya', tags: ['culture'],
    text: 'amazing time with Shiyou! She was so welcoming and kind and we learnt a lot about Japanese culture.'
  },
  {
    name: 'MARIEN', country: 'United Kingdom', date: '2026-05-02', source: 'gyg',
    tour: 'kawaramachi-izakaya', tags: ['culture', 'short'],
    text: 'It was great! Shiyou is very kind and know lots of interesting facts about the city. Thank you! :)'
  },
  {
    name: 'Senja', country: 'Finland', date: '2026-05-15', source: 'gyg',
    tour: 'gion-pontocho', tags: ['short'],
    text: 'Best Kyoto experience!! Shiyou, the guide was great <3'
  },
  {
    name: 'Alanna Madry', country: '', date: '2026-05-30', source: 'google',
    tour: 'kawaramachi-izakaya', tags: ['short', 'culture'],
    text: 'We had such a great evening and Shiyou was the kindest and most knowledgeable guide! Must book'
  },
  {
    name: 'Jazmin Sagastiverza', country: '', date: '2026-05-23', source: 'google',
    tour: 'gion-pontocho', tags: ['food', 'short'],
    text: 'this was the most fun food tour we did, shiyou was the bestttttt, she deserves a raise <3'
  },
  {
    name: 'Pia Fisher', country: '', date: '2026-05-28', source: 'google',
    tour: 'gion-pontocho', tags: ['short'],
    text: 'Thank you shiyou for an informative and fun tour. Perfect way to start a trip to Kyoto'
  },
  {
    name: 'deanna pinto', country: '', date: '2026-05-27', source: 'google',
    tour: 'kawaramachi-izakaya', tags: ['short'],
    text: 'Shiyou was a great tour guide we had great drinks and great conversations. I definitely recommend'
  },
  {
    name: 'Anthony Boyling', country: '', date: '2026-05-26', source: 'google',
    tour: 'gion-pontocho', tags: ['food', 'short'],
    text: 'Great foodie tour with a good variety of food. Really enjoyed our time and Shiyou was great.'
  },
  {
    name: 'Jamie', country: 'United States', date: '2026-03-26', source: 'gyg',
    tour: 'gion-pontocho', tags: ['short'],
    text: 'Shiyou was so sweet!'
  },
  {
    name: 'David', country: 'Australia', date: '2026-04-04', source: 'gyg',
    tour: 'kawaramachi-izakaya', tags: ['short'],
    text: 'Awesome tour! Shiyou was amazing! Super fun! Would definitely recommend it!!!'
  },
  {
    name: 'Alessandro Cumin', country: '', date: '2026-05-23', source: 'google',
    tour: 'gion-pontocho', tags: ['short'],
    text: 'Very cool experience with a very good guide, Shiyou!'
  },
  {
    name: 'Andrés Castro', country: '', date: '2026-05-23', source: 'google',
    tour: 'gion-pontocho', tags: ['short'],
    text: 'Great tour guide Shiyou!'
  },
  {
    name: 'Jo Newton', country: '', date: '2026-05-24', source: 'google',
    tour: 'kawaramachi-izakaya', tags: ['short'],
    text: 'Great experiance, great tour guide would defo recommend!'
  },
  {
    name: 'Gilbert Trill', country: '', date: '2026-05-31', source: 'google',
    tour: 'gion-pontocho', tags: ['culture', 'language', 'group', 'local'],
    text: 'Our guide Shiyou was incredibly friendly, welcoming, and knowledgeable throughout the entire experience. Her English was excellent, which made it easy to follow along and ask questions, and she shared a lot of interesting cultural insights that really added depth to the tour.\n\nWe began with a visit to a local Shinto shrine, where we learned about traditions and the role these places play in the community. It was a peaceful and meaningful way to start the evening. From there, we visited two restaurants in the Gion and Pontocho areas, each offering a variety of delicious dishes. The food was not only very tasty but also generous in portion—we left feeling completely satisfied.\n\nWhat really stood out was how smoothly everything was organized and how Shiyou created a relaxed, enjoyable atmosphere for the group. She made sure everyone felt included and comfortable, and her enthusiasm made the experience even more special.\n\nI would highly recommend this tour to anyone visiting Kyoto who wants to experience great food while learning more about the local culture. Thank you, Shiyou, for such a memorable evening!'
  },
  {
    name: 'Tomer', country: 'Israel', date: '2026-04-18', source: 'gyg',
    tour: 'gion-pontocho', tags: ['culture', 'local', 'food'],
    text: 'Shiyou was a great guide, and gave great recommendations for the drinks and food! She also gave us a lot of context for japanese culture which we were missing, since a lot of the guides are not native to the country. It was a fantastic tour, very delicious and varied food, and was overall a great experience.'
  },
  {
    name: 'Haris', country: 'Canada', date: '2026-05-14', source: 'gyg',
    tour: 'gion-pontocho', tags: ['culture', 'food', 'local'],
    text: "Shiyo was our guide for this tour and did a great job explaining a ton about Kyoto's various cultural elements, food and history, and how it compares to Osaka and Tokyo. She took us to a temple, then to 2 restaurants that showed different elements of Kyoto cuisine. I'd suggest discussing ahead of time if you have dietary restrictions as we weren't able to eat a couple items - that's more of a tour organizer thing and not on Shiyo at all, she did her best in accommodating us!"
  },
  {
    name: 'Dhruve', country: 'United Kingdom', date: '2026-05-15', source: 'gyg',
    tour: 'gion-pontocho', tags: ['culture', 'food', 'local'],
    text: 'Absolutely amazing tour. Shiyou combined 13 delicious dishes with a brilliant history of kyoto food and lots of cultural knowledge. She also had loads of recommendations which will make our trip to Kyoto and also our further travels in Japan really memberable!!'
  },
  {
    name: 'Rachel Jahn-Parillo', country: '', date: '2026-05-31', source: 'google',
    tour: 'gion-pontocho', tags: ['culture', 'food', 'local'],
    text: 'Shiyou was a great Kyoto foodie tour guide. She shared a-lot of interesting information about Japanese culture particularly specific to the Kyoto area. She gave detailed explanations for all the food and sake that we tried and I particularly liked that the foods we ate were not ordinary foods that we would have had heard of already.'
  },
  {
    name: 'Ambassador291733', country: '', date: '2026-05-17', source: 'tripadvisor',
    tour: 'gion-pontocho', tags: ['local', 'food', 'culture'], title: 'Incredible Foodie Adventure',
    text: 'Shiyou is an incredible foodie tour guide! She took us to the most amazing local spots we never would have found on our own. Every recommendation was spot-on — the flavors, the stories behind the culture, the food and sake, and the friendly vibe made the whole experience so much fun!'
  },
  {
    name: 'Deborah', country: 'United Kingdom', date: '2026-04-13', source: 'gyg',
    tour: 'gion-pontocho', tags: ['culture', 'food'],
    text: 'Shiyou was an excellent guide. She shared information on Japanese culture , traditions and food. She gave us an insight into Japanese history and explained how Japanese foods have developed and are eaten.'
  },
  {
    name: 'Owen', country: 'Japan', date: '2026-04-17', source: 'gyg',
    tour: 'gion-pontocho', tags: ['culture', 'local', 'food'],
    text: "We had a great tour with Shiyou who was a great guide. We got lots of cultural and historical context about Kyoto and we had lots of great food and drinks picked out for us. We tried loads of different things and went to places we wouldn't have found otherwise."
  },
  {
    name: 'Alicia', country: 'United Kingdom', date: '2026-04-17', source: 'gyg',
    tour: 'gion-pontocho', tags: ['culture', 'food', 'group'],
    text: 'Shiyou was our guide and was fantastic! She was very informative about Japanese culture as well as the food. It was a very relaxed atmosphere and the food was fabulous. Recommend!'
  },
  {
    name: 'Bronwyn', country: 'New Zealand', date: '2026-04-17', source: 'gyg',
    tour: 'gion-pontocho', tags: ['culture', 'food'],
    text: "great chance to get a closer look at key areas of Kyoto and learn more about the history. I tried at least one thing I hadn't before, and really enjoyed sampling some of Kyotos dishes."
  },
  {
    name: 'nathaniel', country: 'Singapore', date: '2026-05-01', source: 'gyg',
    tour: 'gion-pontocho', tags: ['food'],
    text: 'Shiyou was an excellent guide. Very kind, polite, knowledgeable, and the food recommendations were amazing. Would definitely recommend.'
  },
  {
    name: 'Mandy', country: 'South Africa', date: '2026-04-13', source: 'gyg',
    tour: 'gion-pontocho', tags: ['food', 'group'],
    text: 'very informative and a really lovely guide. The food was super amazing and they not shy with the portions, we had lots of fun.'
  },
  {
    name: 'Tomer Hanochi', country: '', date: '2026-04-18', source: 'google',
    tour: 'gion-pontocho', tags: ['culture', 'food'],
    text: 'The tour was great! We learned a lot about the history of the Gion area, and ate a lot of really good food. Shiyou was a great guide, and answered all of our questions.'
  },
  {
    name: 'Kendall', country: 'United States', date: '2026-05-09', source: 'gyg',
    tour: 'kawaramachi-izakaya', tags: ['group', 'short'],
    text: 'Shiyou was amazing! We had a great time hopping through Kyoto, she was so helpful and kind and we had a blast'
  },
  {
    name: 'Jake', country: 'Germany', date: '2026-05-09', source: 'gyg',
    tour: 'kawaramachi-izakaya', tags: ['group', 'short'],
    text: 'Sehr gut. Bubbly & Cute Personality. Very welcome and very funny tour. Would recommend 12/10'
  },
  {
    name: 'Gerardo', country: 'United States', date: '2026-04-12', source: 'gyg',
    tour: 'gion-pontocho', tags: ['culture', 'food', 'short'],
    text: 'Shiyou was a wonderful guide! Excellent stops and food...to experience the culture! It was so much fun!'
  },
  {
    name: 'GetYourGuide traveler', country: 'Canada', date: '2026-05-15', source: 'gyg',
    tour: 'gion-pontocho', tags: ['food'],
    text: 'Tour was good. There was consideration taken for the more authentic Kyoto style food. Shiyou was a great tour guide. It was a good experience.'
  },
  {
    name: 'GetYourGuide traveler', country: 'Switzerland', date: '2026-04-17', source: 'gyg',
    tour: 'gion-pontocho', tags: ['short', 'food'],
    text: 'Very informativ very tasty Awesome guide'
  },
  {
    name: 'GetYourGuide traveler', country: 'Germany', date: '2026-04-10', source: 'gyg',
    tour: 'gion-pontocho', tags: ['short'],
    text: 'Shiyou was an amazing guide! Thanks a lot!'
  }
];

/* Countries guests have travelled from — evidence of range */
const GUEST_COUNTRIES = [
  'Australia', 'United States', 'United Kingdom', 'Ireland', 'Germany',
  'Switzerland', 'Austria', 'Netherlands', 'Finland', 'China', 'Canada',
  'New Zealand', 'Singapore', 'Israel', 'South Africa', 'Romania'
  /* Japan left out: this counts international guests only. */
];

const SOURCE_LABELS = {
  gyg:         { en: 'GetYourGuide',  ja: 'GetYourGuide' },
  viator:      { en: 'Viator',        ja: 'Viator' },
  tripadvisor: { en: 'Tripadvisor',   ja: 'トリップアドバイザー' },
  google:      { en: 'Google',        ja: 'Google' }
};

/* Shared helpers ---------------------------------------------------------- */

function reviewStars() {
  let s = '<span class="stars" role="img" aria-label="5 out of 5 stars">';
  for (let i = 0; i < 5; i++) {
    s += '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
         '<path d="m12 2 3 6.5 7 .9-5 4.9 1.2 7L12 18l-6.2 3.3L7 14.3l-5-4.9 7-.9L12 2Z"/></svg>';
  }
  return s + '</span>';
}

function reviewByline(r, lang) {
  const src = (SOURCE_LABELS[r.source] || SOURCE_LABELS.google)[lang === 'ja' ? 'ja' : 'en'];
  const who = r.country ? r.name + ' — ' + r.country : r.name;
  return who + ' · ' + src;
}

function pickReviews(tag, n) {
  const pool = tag ? REVIEWS.filter(function (r) { return r.tags.indexOf(tag) > -1; }) : REVIEWS;
  return n ? pool.slice(0, n) : pool;
}

function reviewCount() { return REVIEWS.length; }
