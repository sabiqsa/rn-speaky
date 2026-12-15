import { images } from '@/constants/images';
import type { Lesson } from '@/types/learning';

// Each lesson belongs to a unit in data/units.ts through its unitId.
export const lessons: Lesson[] = [
  // English
  {
    id: 'en-greetings',
    unitId: 'en-unit-1',
    order: 1,
    title: 'Sapaan',
    goal: 'Menyapa, menanyakan kabar, dan berpamitan.',
    image: images.mascotWelcome,
    durationMinutes: 5,
    xp: 10,
    vocabulary: [
      { id: 'hello', term: 'hello', translation: 'halo' },
      { id: 'thank-you', term: 'thank you', translation: 'terima kasih' },
      { id: 'goodbye', term: 'goodbye', translation: 'sampai jumpa' },
    ],
    phrases: [
      { id: 'how-are-you', text: 'How are you?', translation: 'Apa kabar?' },
      {
        id: 'im-fine',
        text: "I'm fine, thank you.",
        translation: 'Kabar saya baik, terima kasih.',
      },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'how-are-you' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'Apa bahasa Inggris dari "terima kasih"?',
        options: ['hello', 'thank you', 'goodbye'],
        answer: 'thank you',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Sapa temanmu, tanyakan kabarnya, lalu berpamitan.',
      },
    ],
    aiTeacher: {
      prompt:
        'Teach "hello", "thank you" and "goodbye", then "How are you?" with the answer "I\'m fine, thank you." For the "th" in "thank you", the tongue touches the teeth. Finish in English as a friend the student meets on the street: greet them, ask how they are and say goodbye.',
      openingLine:
        'Halo, senang bertemu denganmu! Mari kita mulai dari yang mudah: "halo" dalam bahasa Inggris adalah "hello". Coba ucapkan bersama saya!',
    },
  },
  {
    id: 'en-introductions',
    unitId: 'en-unit-1',
    order: 2,
    title: 'Perkenalan',
    goal: 'Menyebutkan nama dan menanyakan nama orang lain.',
    image: images.mascotAuth,
    durationMinutes: 5,
    xp: 10,
    vocabulary: [
      { id: 'i', term: 'I', translation: 'saya' },
      { id: 'you', term: 'you', translation: 'kamu' },
      { id: 'friend', term: 'friend', translation: 'teman' },
    ],
    phrases: [
      {
        id: 'whats-your-name',
        text: "What's your name?",
        translation: 'Siapa namamu?',
      },
      {
        id: 'my-name-is',
        text: 'My name is Ana.',
        translation: 'Nama saya Ana.',
      },
      {
        id: 'nice-to-meet-you',
        text: 'Nice to meet you.',
        translation: 'Senang bertemu denganmu.',
      },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'my-name-is' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'Apa arti "Nice to meet you"?',
        options: ['Siapa namamu?', 'Apa kabar?', 'Senang bertemu denganmu'],
        answer: 'Senang bertemu denganmu',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Perkenalkan dirimu kepada orang baru di sebuah pesta.',
      },
    ],
    aiTeacher: {
      prompt:
        'Teach "My name is" with the student\'s own name, and use that name from then on. Then teach "What\'s your name?" and "Nice to meet you." Bring in "I", "you" and "friend" along the way. Finish in English as someone new at a party: your name is Ana, and you each ask for the other\'s name.',
      openingLine:
        'Halo, mari kita berkenalan! "Nama saya Ana" dalam bahasa Inggris adalah "My name is Ana". Bagaimana kamu menyebutkan namamu?',
    },
  },
  {
    id: 'en-ordering-drinks',
    unitId: 'en-unit-2',
    order: 1,
    title: 'Memesan Minuman',
    goal: 'Memesan minuman dengan sopan.',
    image: images.cafeTable,
    durationMinutes: 6,
    xp: 15,
    vocabulary: [
      { id: 'coffee', term: 'coffee', translation: 'kopi' },
      { id: 'water', term: 'water', translation: 'air putih' },
      { id: 'please', term: 'please', translation: 'tolong' },
    ],
    phrases: [
      {
        id: 'id-like-a-coffee',
        text: "I'd like a coffee, please.",
        translation: 'Saya ingin memesan kopi.',
      },
      {
        id: 'anything-else',
        text: 'Anything else?',
        translation: 'Ada lagi?',
      },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'id-like-a-coffee' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'Kata mana yang berarti "air putih"?',
        options: ['water', 'coffee', 'please'],
        answer: 'water',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Pesan minuman kepada pelayan.',
      },
    ],
    aiTeacher: {
      prompt:
        'Set the scene in a cozy café. Teach "coffee" and "water", then "please" as the word that makes an order polite, then "I\'d like a coffee, please." Build the long sentence up in small pieces. Finish in English as the waiter: take the order and ask "Anything else?".',
      openingLine:
        'Halo! Bayangkan kita sedang berada di kafe yang harum dengan aroma kopi. "Kopi" dalam bahasa Inggris adalah "coffee". Coba kamu ucapkan!',
    },
  },
  {
    id: 'en-paying-the-bill',
    unitId: 'en-unit-2',
    order: 2,
    title: 'Membayar Tagihan',
    goal: 'Meminta tagihan dan menanyakan harganya.',
    image: images.payment,
    durationMinutes: 6,
    xp: 15,
    vocabulary: [
      { id: 'bill', term: 'bill', translation: 'tagihan' },
      { id: 'card', term: 'card', translation: 'kartu' },
      { id: 'cash', term: 'cash', translation: 'uang tunai' },
    ],
    phrases: [
      {
        id: 'the-bill-please',
        text: 'The bill, please.',
        translation: 'Tolong minta tagihannya.',
      },
      {
        id: 'how-much-is-it',
        text: 'How much is it?',
        translation: 'Berapa harganya?',
      },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'the-bill-please' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'Bagaimana cara menanyakan "Berapa harganya?" dalam bahasa Inggris?',
        options: ['Anything else?', 'How are you?', 'How much is it?'],
        answer: 'How much is it?',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario:
          'Minta tagihan kepada pelayan, lalu bayar dengan kartu atau uang tunai.',
      },
    ],
    aiTeacher: {
      prompt:
        'Set the scene at the end of a café visit. Teach "bill" and "The bill, please.", then "How much is it?", then "card" and "cash". Finish in English as the waiter: bring the bill, tell the price when the student asks, and let them choose "card" or "cash".',
      openingLine:
        'Halo! Kopi kita sudah habis, saatnya membayar. "Tolong minta tagihannya" dalam bahasa Inggris adalah "The bill, please". Coba kamu ucapkan!',
    },
  },

  // Arabic, the standard language (fusha)
  {
    id: 'ar-greetings',
    unitId: 'ar-unit-1',
    order: 1,
    title: 'Sapaan',
    goal: 'Menyapa, menanyakan kabar, dan berpamitan.',
    image: images.mascotWelcome,
    durationMinutes: 5,
    xp: 10,
    vocabulary: [
      { id: 'marhaban', term: 'مرحبًا', translation: 'halo', pronunciation: 'marhaban' },
      { id: 'syukran', term: 'شكرًا', translation: 'terima kasih', pronunciation: 'syukran' },
      { id: 'maas-salamah', term: 'مع السلامة', translation: 'sampai jumpa', pronunciation: 'ma\'as-salamah' },
    ],
    phrases: [
      {
        id: 'kaifa-haluk',
        text: 'كيف حالك؟',
        translation: 'Apa kabar?',
        pronunciation: 'kaifa haluk?',
      },
      {
        id: 'ana-bikhair',
        text: 'أنا بخير، شكرًا.',
        translation: 'Kabar saya baik, terima kasih.',
        pronunciation: 'ana bikhair, syukran.',
      },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'kaifa-haluk' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'Kata mana yang berarti "terima kasih"?',
        options: ['مرحبًا', 'شكرًا', 'مع السلامة'],
        answer: 'شكرًا',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Sapa temanmu, tanyakan kabarnya, lalu berpamitan.',
      },
    ],
    aiTeacher: {
      prompt:
        'Use Modern Standard Arabic, not a dialect. Teach "مرحبًا", "شكرًا" and "مع السلامة", then "كيف حالك؟" with the answer "أنا بخير، شكرًا." Say "كيف حالك؟" as "kaifa haluk", which works for everyone. The "ح" in "مرحبًا" is a strong, breathy "h" from the throat. Finish as a friend the student meets on the street: greet them, ask how they are and say goodbye.',
      openingLine:
        'Halo, senang bertemu denganmu! Mari kita mulai dengan "halo", yaitu "مرحبًا". Coba ucapkan bersama saya!',
    },
  },
  {
    id: 'ar-introductions',
    unitId: 'ar-unit-1',
    order: 2,
    title: 'Perkenalan',
    goal: 'Menyebutkan nama dan menanyakan nama orang lain.',
    image: images.mascotAuth,
    durationMinutes: 5,
    xp: 10,
    vocabulary: [
      { id: 'ana', term: 'أنا', translation: 'saya', pronunciation: 'ana' },
      { id: 'ism', term: 'اسم', translation: 'nama', pronunciation: 'ism' },
      { id: 'shadiq', term: 'صديق', translation: 'teman', pronunciation: 'shadiq' },
    ],
    phrases: [
      {
        id: 'masmuk',
        text: 'ما اسمك؟',
        translation: 'Siapa namamu?',
        pronunciation: 'masmuk?',
      },
      {
        id: 'ismi-sarah',
        text: 'اسمي سارة.',
        translation: 'Nama saya Sarah.',
        pronunciation: 'ismi Sarah.',
      },
      {
        id: 'tasyarrafna',
        text: 'تشرّفنا.',
        translation: 'Senang bertemu denganmu.',
        pronunciation: 'tasyarrafna.',
      },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'ismi-sarah' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'Apa arti "تشرّفنا"?',
        options: ['Siapa namamu?', 'Apa kabar?', 'Senang bertemu denganmu'],
        answer: 'Senang bertemu denganmu',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Perkenalkan dirimu kepada orang baru di sebuah pesta.',
      },
    ],
    aiTeacher: {
      prompt:
        'Use Modern Standard Arabic, not a dialect. Teach "اسمي" with the student\'s own name, and use that name from then on. Then teach "ما اسمك؟", said as "masmuk", and "تشرّفنا." Bring in "أنا", "اسم" and "صديق" along the way. Finish as someone new at a party: your name is "سارة", and you each ask for the other\'s name.',
      openingLine:
        'Halo, mari kita berkenalan! "Nama saya Sarah" dalam bahasa Arab adalah "اسمي سارة". Bagaimana kamu menyebutkan namamu?',
    },
  },
  {
    id: 'ar-at-the-cafe',
    unitId: 'ar-unit-2',
    order: 1,
    title: 'Di Kafe',
    goal: 'Memesan minuman dengan sopan.',
    image: images.cafeTable,
    durationMinutes: 6,
    xp: 15,
    vocabulary: [
      { id: 'qahwah', term: 'قهوة', translation: 'kopi', pronunciation: 'qahwah' },
      { id: 'ma', term: 'ماء', translation: 'air putih', pronunciation: 'ma\'' },
      { id: 'min-fadlik', term: 'من فضلك', translation: 'tolong', pronunciation: 'min fadhlik' },
    ],
    phrases: [
      {
        id: 'uridu-qahwah',
        text: 'أريد قهوة، من فضلك.',
        translation: 'Saya ingin memesan kopi.',
        pronunciation: 'uridu qahwah, min fadhlik.',
      },
      {
        id: 'syaian-akhar',
        text: 'هل تريد شيئًا آخر؟',
        translation: 'Ada lagi yang Anda inginkan?',
        pronunciation: 'hal turidu syai\'an akhar?',
      },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'uridu-qahwah' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'Kata mana yang berarti "air putih"?',
        options: ['قهوة', 'ماء', 'من فضلك'],
        answer: 'ماء',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Pesan minuman kepada pelayan.',
      },
    ],
    aiTeacher: {
      prompt:
        'Use Modern Standard Arabic, not a dialect. Set the scene in a café in Cairo. Teach "قهوة" and "ماء", then "من فضلك", said as "min fadhlik", then "أريد قهوة، من فضلك." Build the long sentence up in small pieces. The "ق" in "قهوة" is a "k" from deep in the throat. Explain "هل تريد شيئًا آخر؟" before you use it. Finish as the waiter: take the order and ask "هل تريد شيئًا آخر؟".',
      openingLine:
        'Halo! Bayangkan kita sedang berada di kafe yang ramai di Kairo. "Kopi" dalam bahasa Arab adalah "قهوة". Coba kamu ucapkan!',
    },
  },
  {
    id: 'ar-paying-the-bill',
    unitId: 'ar-unit-2',
    order: 2,
    title: 'Membayar Tagihan',
    goal: 'Meminta tagihan dan menanyakan harganya.',
    image: images.payment,
    durationMinutes: 6,
    xp: 15,
    vocabulary: [
      { id: 'hisab', term: 'الحساب', translation: 'tagihan', pronunciation: 'al-hisab' },
      { id: 'bithaqah', term: 'بطاقة', translation: 'kartu', pronunciation: 'bithaqah' },
      { id: 'naqdan', term: 'نقدًا', translation: 'tunai', pronunciation: 'naqdan' },
    ],
    phrases: [
      {
        id: 'hisab-min-fadlik',
        text: 'الحساب، من فضلك.',
        translation: 'Tolong minta tagihannya.',
        pronunciation: 'al-hisab, min fadhlik.',
      },
      {
        id: 'bikam-hadza',
        text: 'بكم هذا؟',
        translation: 'Berapa harganya?',
        pronunciation: 'bikam hadza?',
      },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'hisab-min-fadlik' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'Apa arti "بكم هذا؟"',
        options: ['Berapa harganya?', 'Tolong minta tagihannya', 'Apa kabar?'],
        answer: 'Berapa harganya?',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Minta tagihan kepada pelayan, lalu bayar dengan kartu atau uang tunai.',
      },
    ],
    aiTeacher: {
      prompt:
        'Use Modern Standard Arabic, not a dialect. Set the scene at the end of a café visit. Teach "الحساب" and "الحساب، من فضلك.", then "بكم هذا؟", then "بطاقة" and "نقدًا". Finish as the waiter: bring the bill, give the price in Indonesian when the student asks, and let them choose "بطاقة" or "نقدًا".',
      openingLine:
        'Halo! Kopi kita sudah habis, saatnya membayar. "Tolong minta tagihannya" dalam bahasa Arab adalah "الحساب، من فضلك". Coba kamu ucapkan!',
    },
  },

  // Japanese
  {
    id: 'ja-greetings',
    unitId: 'ja-unit-1',
    order: 1,
    title: 'Sapaan',
    goal: 'Menyapa, menanyakan kabar, dan berpamitan.',
    image: images.mascotWelcome,
    durationMinutes: 5,
    xp: 10,
    vocabulary: [
      {
        id: 'konnichiwa',
        term: 'こんにちは',
        translation: 'halo',
        pronunciation: 'konnichiwa',
      },
      {
        id: 'arigatou',
        term: 'ありがとう',
        translation: 'terima kasih',
        pronunciation: 'arigatou',
      },
      {
        id: 'mata-ne',
        term: 'またね',
        translation: 'sampai jumpa',
        pronunciation: 'mata ne',
      },
    ],
    phrases: [
      {
        id: 'genki-desu-ka',
        text: '元気ですか？',
        translation: 'Apa kabar?',
        pronunciation: 'genki desu ka?',
      },
      {
        id: 'genki-desu',
        text: 'はい、元気です。',
        translation: 'Ya, kabar saya baik.',
        pronunciation: 'hai, genki desu.',
      },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'genki-desu-ka' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'Apa arti "ありがとう"?',
        options: ['halo', 'terima kasih', 'sampai jumpa'],
        answer: 'terima kasih',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Sapa temanmu, tanyakan kabarnya, lalu berpamitan.',
      },
    ],
    aiTeacher: {
      prompt:
        'Teach "こんにちは", "ありがとう" and "またね", then "元気ですか？" with the answer "はい、元気です。" Say long words one syllable at a time first, and then at normal speed. The "u" in "です" is almost silent. Finish as a friend the student meets on the street: greet them, ask how they are and say "またね".',
      openingLine:
        'Halo, senang bertemu denganmu! Mari kita mulai dengan "halo", yaitu "こんにちは". Coba ucapkan bersama saya!',
    },
  },
  {
    id: 'ja-at-the-cafe',
    unitId: 'ja-unit-1',
    order: 2,
    title: 'Di Kafe',
    goal: 'Memesan minuman dengan sopan.',
    image: images.cafeTable,
    durationMinutes: 6,
    xp: 15,
    vocabulary: [
      {
        id: 'koohii',
        term: 'コーヒー',
        translation: 'kopi',
        pronunciation: 'koohii',
      },
      {
        id: 'mizu',
        term: '水',
        translation: 'air putih',
        pronunciation: 'mizu',
      },
      {
        id: 'kudasai',
        term: 'ください',
        translation: 'tolong beri saya',
        pronunciation: 'kudasai',
      },
    ],
    phrases: [
      {
        id: 'koohii-kudasai',
        text: 'コーヒーをください。',
        translation: 'Saya ingin memesan kopi.',
        pronunciation: 'koohii o kudasai.',
      },
      {
        id: 'ikura-desu-ka',
        text: 'いくらですか？',
        translation: 'Berapa harganya?',
        pronunciation: 'ikura desu ka?',
      },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'koohii-kudasai' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'Kata mana yang berarti "air putih"?',
        options: ['コーヒー', '水', 'ください'],
        answer: '水',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Pesan minuman di kasir dan tanyakan harganya.',
      },
    ],
    aiTeacher: {
      prompt:
        'Set the scene in a café in Tokyo. Teach "コーヒー" and "水", then "ください", then "コーヒーをください。" Once that feels easy, let the student order "水" the same way, and then teach "いくらですか？". Both vowels in "コーヒー" are long. Finish as the café clerk: take the order, and give the price in Indonesian when the student asks for it.',
      openingLine:
        'Halo! Bayangkan kita sedang berada di kafe kecil yang tenang di Tokyo. "Kopi" dalam bahasa Jepang adalah "コーヒー". Coba kamu ucapkan!',
    },
  },

  // Korean
  {
    id: 'ko-greetings',
    unitId: 'ko-unit-1',
    order: 1,
    title: 'Sapaan',
    goal: 'Menyapa, menanyakan kabar, dan berpamitan.',
    image: images.mascotWelcome,
    durationMinutes: 5,
    xp: 10,
    vocabulary: [
      { id: 'annyeong', term: '안녕하세요', translation: 'halo', pronunciation: 'annyeonghaseyo' },
      {
        id: 'gamsahamnida',
        term: '감사합니다',
        translation: 'terima kasih',
        pronunciation: 'gamsahamnida',
      },
      {
        id: 'annyeonghi-gaseyo',
        term: '안녕히 가세요',
        translation: 'selamat jalan',
        pronunciation: 'annyeonghi gaseyo',
      },
    ],
    phrases: [
      {
        id: 'jal-jinaeseyo',
        text: '잘 지내세요?',
        translation: 'Apa kabar?',
        pronunciation: 'jal jinaeseyo?',
      },
      {
        id: 'jal-jinaeyo',
        text: '네, 잘 지내요.',
        translation: 'Ya, kabar saya baik.',
        pronunciation: 'ne, jal jinaeyo.',
      },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'jal-jinaeseyo' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'Kata mana yang berarti "terima kasih"?',
        options: ['안녕하세요', '감사합니다', '안녕히 가세요'],
        answer: '감사합니다',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Sapa temanmu, tanyakan kabarnya, lalu berpamitan.',
      },
    ],
    aiTeacher: {
      prompt:
        'Teach "안녕하세요", "감사합니다" and "안녕히 가세요", then "잘 지내세요?" with the answer "네, 잘 지내요." Say long words one syllable at a time first, and then at normal speed. Explain that "안녕히 가세요" is for someone who is leaving. Finish as a friend the student meets on the street: greet them, ask how they are, and then leave so they can say goodbye to you.',
      openingLine:
        'Halo, senang bertemu denganmu! Mari kita mulai dengan "halo", yaitu "안녕하세요". Coba ucapkan bersama saya!',
    },
  },
  {
    id: 'ko-introductions',
    unitId: 'ko-unit-1',
    order: 2,
    title: 'Perkenalan',
    goal: 'Menyebutkan nama dan menanyakan nama orang lain.',
    image: images.mascotAuth,
    durationMinutes: 5,
    xp: 10,
    vocabulary: [
      { id: 'jeo', term: '저', translation: 'saya', pronunciation: 'jeo' },
      { id: 'ireum', term: '이름', translation: 'nama', pronunciation: 'ireum' },
      { id: 'chingu', term: '친구', translation: 'teman', pronunciation: 'chingu' },
    ],
    phrases: [
      {
        id: 'ireumi-mwoyeyo',
        text: '이름이 뭐예요?',
        translation: 'Siapa namamu?',
        pronunciation: 'ireumi mwoyeyo?',
      },
      {
        id: 'jeoneun-anayeyo',
        text: '저는 아나예요.',
        translation: 'Saya Ana.',
        pronunciation: 'jeoneun anayeyo.',
      },
      {
        id: 'bangapseumnida',
        text: '반갑습니다.',
        translation: 'Senang bertemu denganmu.',
        pronunciation: 'bangapseumnida.',
      },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'jeoneun-anayeyo' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'Apa arti "반갑습니다"?',
        options: ['Selamat jalan', 'Apa kabar?', 'Senang bertemu denganmu'],
        answer: 'Senang bertemu denganmu',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Perkenalkan dirimu kepada orang baru di sebuah pesta.',
      },
    ],
    aiTeacher: {
      prompt:
        'Teach "저는 아나예요." with the student\'s own name in place of "아나", and use that name from then on. The ending is "예요" after a vowel and "이에요" after a consonant, so just give the student the right one for their name. Then teach "이름이 뭐예요?" and "반갑습니다." Bring in "저", "이름" and "친구" along the way. Finish as someone new at a party: your name is "아나", and you each ask for the other\'s name.',
      openingLine:
        'Halo, mari kita berkenalan! "Saya Ana" dalam bahasa Korea adalah "저는 아나예요." Bagaimana kamu menyebutkan namamu?',
    },
  },
  {
    id: 'ko-at-the-cafe',
    unitId: 'ko-unit-2',
    order: 1,
    title: 'Di Kafe',
    goal: 'Memesan minuman dengan sopan.',
    image: images.cafeTable,
    durationMinutes: 6,
    xp: 15,
    vocabulary: [
      { id: 'keopi', term: '커피', translation: 'kopi', pronunciation: 'keopi' },
      { id: 'mul', term: '물', translation: 'air putih', pronunciation: 'mul' },
      { id: 'juseyo', term: '주세요', translation: 'tolong beri saya', pronunciation: 'juseyo' },
    ],
    phrases: [
      {
        id: 'keopi-juseyo',
        text: '커피 주세요.',
        translation: 'Saya ingin memesan kopi.',
        pronunciation: 'keopi juseyo.',
      },
      {
        id: 'deo-piryohaseyo',
        text: '더 필요하세요?',
        translation: 'Ada lagi yang Anda perlukan?',
        pronunciation: 'deo piryohaseyo?',
      },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'keopi-juseyo' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'Kata mana yang berarti "air putih"?',
        options: ['커피', '물', '주세요'],
        answer: '물',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Pesan minuman kepada pelayan.',
      },
    ],
    aiTeacher: {
      prompt:
        'Set the scene in a café in Seoul. Teach "커피" and "물", then "주세요", then "커피 주세요." Once that feels easy, let the student order "물" the same way. Explain "더 필요하세요?" before you use it. Finish as the waiter: take the order and ask "더 필요하세요?".',
      openingLine:
        'Halo! Bayangkan kita sedang berada di kafe kecil yang nyaman di Seoul. "Kopi" dalam bahasa Korea adalah "커피". Coba kamu ucapkan!',
    },
  },
  {
    id: 'ko-paying-the-bill',
    unitId: 'ko-unit-2',
    order: 2,
    title: 'Membayar Tagihan',
    goal: 'Meminta tagihan dan menanyakan harganya.',
    image: images.payment,
    durationMinutes: 6,
    xp: 15,
    vocabulary: [
      { id: 'gyesanseo', term: '계산서', translation: 'tagihan', pronunciation: 'gyesanseo' },
      { id: 'kadeu', term: '카드', translation: 'kartu', pronunciation: 'kadeu' },
      { id: 'hyeongeum', term: '현금', translation: 'uang tunai', pronunciation: 'hyeongeum' },
    ],
    phrases: [
      {
        id: 'gyesanseo-juseyo',
        text: '계산서 주세요.',
        translation: 'Tolong minta tagihannya.',
        pronunciation: 'gyesanseo juseyo.',
      },
      {
        id: 'eolmayeyo',
        text: '얼마예요?',
        translation: 'Berapa harganya?',
        pronunciation: 'eolmayeyo?',
      },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'gyesanseo-juseyo' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'Apa arti "얼마예요?"',
        options: ['Berapa harganya?', 'Tolong minta tagihannya', 'Di mana stasiunnya?'],
        answer: 'Berapa harganya?',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Minta tagihan kepada pelayan, lalu bayar dengan kartu atau uang tunai.',
      },
    ],
    aiTeacher: {
      prompt:
        'Set the scene at the end of a café visit. Teach "계산서" and "계산서 주세요.", then "얼마예요?", then "카드" and "현금". Say long words one syllable at a time first. Finish as the waiter: bring the bill, give the price in Indonesian when the student asks, and let them choose "카드" or "현금".',
      openingLine:
        'Halo! Kopi kita sudah habis, saatnya membayar. "Tolong minta tagihannya" dalam bahasa Korea adalah "계산서 주세요." Coba kamu ucapkan!',
    },
  },
  {
    id: 'ko-asking-for-directions',
    unitId: 'ko-unit-2',
    order: 3,
    title: 'Menanyakan Arah',
    goal: 'Mencari stasiun serta memahami kiri dan kanan.',
    image: images.travel,
    durationMinutes: 6,
    xp: 15,
    vocabulary: [
      { id: 'yeok', term: '역', translation: 'stasiun', pronunciation: 'yeok' },
      { id: 'oenjjok', term: '왼쪽', translation: 'kiri', pronunciation: 'oenjjok' },
      { id: 'oreunjjok', term: '오른쪽', translation: 'kanan', pronunciation: 'oreunjjok' },
    ],
    phrases: [
      {
        id: 'yeogi-eodiyeyo',
        text: '역이 어디예요?',
        translation: 'Di mana stasiunnya?',
        pronunciation: 'yeogi eodiyeyo?',
      },
      {
        id: 'oenjjogeuro-gaseyo',
        text: '왼쪽으로 가세요.',
        translation: 'Silakan ke kiri.',
        pronunciation: 'oenjjogeuro gaseyo.',
      },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'yeogi-eodiyeyo' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'Kata mana yang berarti "kanan"?',
        options: ['역', '왼쪽', '오른쪽'],
        answer: '오른쪽',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Tanyakan jalan ke stasiun kepada orang yang kamu temui.',
      },
    ],
    aiTeacher: {
      prompt:
        'Set the scene on a busy street in Seoul. Teach "역" and "역이 어디예요?", then "왼쪽" and "오른쪽", then "왼쪽으로 가세요." Check that the student can tell left from right by asking which one you said. Finish as a friendly local: let the student ask for the station, answer "왼쪽으로 가세요." and ask them in Indonesian which way to go.',
      openingLine:
        'Halo! Kita sedang menjelajahi Seoul dan perlu mencari stasiun. "Stasiun" dalam bahasa Korea adalah "역". Coba ucapkan bersama saya!',
    },
  },
];
