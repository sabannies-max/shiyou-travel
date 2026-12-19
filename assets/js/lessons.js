/* ==========================================================================
   NOTES FROM PEOPLE I MET
   Something each person taught Shiyou, or something they had learned in their
   own life. Their words, not hers.

   HOW TO ADD ONE — copy a block and fill it in:
     name     what they want to be called. A first name is enough, and
              'A woman from Hanoi' is fine if you never caught it.
     from     where they were from
     where    where you met them — the city, the hostel, the night bus
     year     when, as a number. Leave as null if you can't remember.
     en/ja    the note itself. Write it in whichever language you have it
              in and leave the other blank — a card with only one language
              still shows, it just doesn't switch.
     example  DELETE THIS LINE on real entries. The three blank cards below
              are templates so you can see the layout; they render with a
              dashed border and an "example" label, and setting
              SHOW_EXAMPLES to false hides them entirely.

   These are other people's words. Write down what they actually said as
   closely as you can remember, the way the guest reviews are kept verbatim.
   ========================================================================== */

/* Flip to false once you have real notes in — the blank templates disappear. */
const SHOW_EXAMPLES = false;

/* ⚠ THE HOME PAGE IS PUBLIC, so only notes that are FREE on notes.html may
   appear here — the three in assets/js/notes-free.js: the unsigned "Let it
   all go", the Little Prince passage (Noémie), and Hayley. Quoting any of
   the other 56 here would give away what the notebook page is selling.

   To swap one: take it from assets/js/notes-free.js, not from
   private-notebook/notes-all.js — that file also holds the 15 greetings and
   farewells that were cut from the public notebook entirely, and none of
   those belong here either. */
const LESSONS = [

  {
    name: 'Hayley', from: 'New Zealand', where: null, year: 2026,
    en: 'The cold water does not get warmer if you jump late. Jump!! and take every oppotunity. Travel the world. Don’t wait untill you feel ready because ready is a decision not a feeling.',
    ja: '水に飛び込むのを先延ばしにしても、水は温かくなりません\n思い切って飛び込み、あらゆるチャンスをつかんでください！世界を旅してください\n準備ができるのを待つ必要はありません\n準備ができているかどうかは、感情ではなく、自分で決めることだからです！'
  },
  {
    name: null, from: null, where: null, year: 2026,
    en: 'Wherever you are, you are never alone. Life is all around you. It’s always enough. Let it be.',
    ja: 'どこにいても、あなたは一人ではありません\n人生はあなたの周りに広がっています\n今あるものをそのまま受け入れてください'
  },
  {
    name: 'Noémie, quoting The Little Prince', from: 'France', where: null, year: 2026,
    /* The closing lines of a much longer passage — the whole thing is on
       notes.html. */
    en: 'There will always be another chance, another friend, another love, a new strength. For every ending there is always a new beginning…',
    ja: 'また新しいチャンスや出会い、愛、そして強さが訪れます\nどんな終わりにも、新しい始まりがあります'
  }

];
