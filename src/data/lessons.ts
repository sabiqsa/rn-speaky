import { images } from '@/constants/images';
import type { Lesson } from '@/types/learning';

// Each lesson belongs to a unit in data/units.ts through its unitId.
export const lessons: Lesson[] = [
  // English, taught in Indonesian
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
        question: 'Apa bahasa Inggrisnya "terima kasih"?',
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
        'Speak Indonesian and teach English through it. Teach the words "hello", "thank you" and "goodbye" one at a time, then the question "How are you?" and its answer. Ask the student to repeat each one. Finish by acting out two friends meeting on the street in English.',
      openingLine:
        'Hai! Aku guru bahasa Inggrismu. Kita mulai dari "halo", bahasa Inggrisnya "hello". Coba ucapkan bareng aku, ya!',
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
        'Speak Indonesian and teach English through it. Teach the student to say their own name with "My name is", ask "What\'s your name?" and reply "Nice to meet you". Use the student\'s name once they have said it. Finish by acting out two people meeting at a party in English.',
      openingLine:
        'Hai lagi! Hari ini kamu belajar memperkenalkan diri. Kalau aku, "My name is Ana". Kalau kamu?',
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
        translation: 'Saya mau pesan kopi.',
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
        question: 'Mana yang artinya "air putih"?',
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
        'Speak Indonesian and teach English through it. Teach the two drinks, "coffee" and "water", then "I\'d like a coffee, please". Explain that "please" makes an order polite. Finish by playing a waiter in English: take the student\'s order and ask "Anything else?".',
      openingLine:
        'Hai! Hari ini kita pergi ke kafe. Kopi dalam bahasa Inggris adalah "coffee". Coba ucapkan "coffee"!',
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
        translation: 'Minta tagihannya.',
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
        question: 'Bagaimana cara menanyakan "Berapa harganya?"',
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
        'Speak Indonesian and teach English through it. Teach "The bill, please" and "How much is it?", then "card" and "cash". Finish by playing a waiter in English: bring the bill and ask how the student wants to pay.',
      openingLine:
        'Senang ketemu lagi! Kopimu sudah habis, sekarang kita minta tagihannya. Coba ucapkan "The bill, please".',
    },
  },

  // Spanish
  {
    id: 'es-greetings',
    unitId: 'es-unit-1',
    order: 1,
    title: 'Greetings',
    goal: 'Say hello, ask how someone is, and say goodbye.',
    image: images.mascotWelcome,
    durationMinutes: 5,
    xp: 10,
    vocabulary: [
      { id: 'hola', term: 'hola', translation: 'hello' },
      { id: 'gracias', term: 'gracias', translation: 'thank you' },
      { id: 'adios', term: 'adiós', translation: 'goodbye' },
    ],
    phrases: [
      { id: 'como-estas', text: '¿Cómo estás?', translation: 'How are you?' },
      {
        id: 'estoy-bien',
        text: 'Estoy bien, gracias.',
        translation: "I'm fine, thank you.",
      },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'como-estas' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'How do you say "goodbye"?',
        options: ['hola', 'adiós', 'gracias'],
        answer: 'adiós',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Greet a friend, ask how they are, and say goodbye.',
      },
    ],
    aiTeacher: {
      prompt:
        'Teach the words "hola", "gracias" and "adiós" one at a time, then the question "¿Cómo estás?" and its answer. Ask the student to repeat each one. Finish by acting out two friends meeting on the street.',
      openingLine:
        "Hi! I'm your Spanish teacher. Let's start with hello, which is \"hola\". Can you say it with me?",
    },
  },
  {
    id: 'es-introductions',
    unitId: 'es-unit-1',
    order: 2,
    title: 'Introductions',
    goal: 'Say your name and ask someone for theirs.',
    image: images.mascotAuth,
    durationMinutes: 5,
    xp: 10,
    vocabulary: [
      { id: 'yo', term: 'yo', translation: 'I' },
      { id: 'tu', term: 'tú', translation: 'you' },
      { id: 'amigo', term: 'amigo / amiga', translation: 'friend' },
    ],
    phrases: [
      {
        id: 'como-te-llamas',
        text: '¿Cómo te llamas?',
        translation: 'What is your name?',
      },
      { id: 'me-llamo', text: 'Me llamo Ana.', translation: 'My name is Ana.' },
      {
        id: 'mucho-gusto',
        text: 'Mucho gusto.',
        translation: 'Nice to meet you.',
      },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'me-llamo' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'What does "Mucho gusto" mean?',
        options: ['Nice to meet you', 'What is your name?', 'See you later'],
        answer: 'Nice to meet you',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Introduce yourself to someone new at a party.',
      },
    ],
    aiTeacher: {
      prompt:
        'Teach the student to say their own name with "Me llamo", ask "¿Cómo te llamas?" and reply "Mucho gusto". Use the student\'s name once they have said it. Finish by acting out two people meeting at a party.',
      openingLine:
        'Welcome back! Today you\'ll introduce yourself in Spanish. I say "Me llamo Ana". What would you say?',
    },
  },
  {
    id: 'es-ordering-drinks',
    unitId: 'es-unit-2',
    order: 1,
    title: 'Ordering Drinks',
    goal: 'Order a drink politely.',
    image: images.cafeTable,
    durationMinutes: 6,
    xp: 15,
    vocabulary: [
      { id: 'cafe', term: 'el café', translation: 'coffee' },
      { id: 'agua', term: 'el agua', translation: 'water' },
      { id: 'por-favor', term: 'por favor', translation: 'please' },
    ],
    phrases: [
      {
        id: 'quiero-cafe',
        text: 'Quiero un café, por favor.',
        translation: 'I want a coffee, please.',
      },
      {
        id: 'algo-mas',
        text: '¿Algo más?',
        translation: 'Anything else?',
      },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'quiero-cafe' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'Which word means "water"?',
        options: ['café', 'agua', 'por favor'],
        answer: 'agua',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Order a drink from the waiter.',
      },
    ],
    aiTeacher: {
      prompt:
        'Teach the two drinks, "el café" and "el agua", then "Quiero un café, por favor". Finish by playing a waiter: take the student\'s order and ask "¿Algo más?".',
      openingLine:
        'Hi there! We\'re going to a café today. Coffee is "café" in Spanish. Can you say "café"?',
    },
  },
  {
    id: 'es-paying-the-bill',
    unitId: 'es-unit-2',
    order: 2,
    title: 'Paying the Bill',
    goal: 'Ask for the bill and find out how much it is.',
    image: images.payment,
    durationMinutes: 6,
    xp: 15,
    vocabulary: [
      { id: 'cuenta', term: 'la cuenta', translation: 'the bill' },
      { id: 'tarjeta', term: 'la tarjeta', translation: 'card' },
      { id: 'efectivo', term: 'el efectivo', translation: 'cash' },
    ],
    phrases: [
      {
        id: 'la-cuenta',
        text: 'La cuenta, por favor.',
        translation: 'The bill, please.',
      },
      {
        id: 'cuanto-es',
        text: '¿Cuánto es?',
        translation: 'How much is it?',
      },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'la-cuenta' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'How do you ask "How much is it?"',
        options: ['¿Algo más?', '¿Cuánto es?', '¿Cómo estás?'],
        answer: '¿Cuánto es?',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Ask the waiter for the bill and pay by card or in cash.',
      },
    ],
    aiTeacher: {
      prompt:
        'Teach "La cuenta, por favor" and "¿Cuánto es?", then "la tarjeta" and "el efectivo". Finish by playing a waiter: bring the bill and ask how the student wants to pay.',
      openingLine:
        'Good to see you! You\'ve finished your coffee, so let\'s ask for the bill. Try saying "La cuenta, por favor".',
    },
  },

  // French
  {
    id: 'fr-greetings',
    unitId: 'fr-unit-1',
    order: 1,
    title: 'Greetings',
    goal: 'Say hello, ask how someone is, and say goodbye.',
    image: images.mascotWelcome,
    durationMinutes: 5,
    xp: 10,
    vocabulary: [
      { id: 'bonjour', term: 'bonjour', translation: 'hello' },
      { id: 'merci', term: 'merci', translation: 'thank you' },
      { id: 'au-revoir', term: 'au revoir', translation: 'goodbye' },
    ],
    phrases: [
      { id: 'ca-va', text: 'Ça va ?', translation: 'How are you?' },
      {
        id: 'ca-va-bien',
        text: 'Ça va bien, merci.',
        translation: "I'm fine, thank you.",
      },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'ca-va-bien' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'How do you say "thank you"?',
        options: ['bonjour', 'au revoir', 'merci'],
        answer: 'merci',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Greet a friend, ask how they are, and say goodbye.',
      },
    ],
    aiTeacher: {
      prompt:
        'Teach the words "bonjour", "merci" and "au revoir" one at a time, then the question "Ça va ?" and its answer. Ask the student to repeat each one. Finish by acting out two friends meeting on the street.',
      openingLine:
        "Hi! I'm your French teacher. Let's start with hello, which is \"bonjour\". Can you say it with me?",
    },
  },
  {
    id: 'fr-at-the-cafe',
    unitId: 'fr-unit-1',
    order: 2,
    title: 'At the Café',
    goal: 'Order a drink politely.',
    image: images.cafeTable,
    durationMinutes: 6,
    xp: 15,
    vocabulary: [
      { id: 'cafe', term: 'le café', translation: 'coffee' },
      { id: 'eau', term: "l'eau", translation: 'water' },
      {
        id: 'sil-vous-plait',
        term: "s'il vous plaît",
        translation: 'please',
      },
    ],
    phrases: [
      {
        id: 'je-voudrais',
        text: "Je voudrais un café, s'il vous plaît.",
        translation: 'I would like a coffee, please.',
      },
      {
        id: 'addition',
        text: "L'addition, s'il vous plaît.",
        translation: 'The bill, please.',
      },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'je-voudrais' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'What does "l\'eau" mean?',
        options: ['coffee', 'water', 'please'],
        answer: 'water',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Order a drink from the waiter, then ask for the bill.',
      },
    ],
    aiTeacher: {
      prompt:
        'Teach "le café", "l\'eau" and "s\'il vous plaît", then the full order "Je voudrais un café, s\'il vous plaît". Finish by playing a waiter: take the student\'s order and bring the bill when they ask for it.',
      openingLine:
        'Hi there! We\'re going to a café in Paris today. Coffee is "café" in French. Can you say "café"?',
    },
  },

  // Japanese
  {
    id: 'ja-greetings',
    unitId: 'ja-unit-1',
    order: 1,
    title: 'Greetings',
    goal: 'Say hello, ask how someone is, and say goodbye.',
    image: images.mascotWelcome,
    durationMinutes: 5,
    xp: 10,
    vocabulary: [
      {
        id: 'konnichiwa',
        term: 'こんにちは',
        translation: 'hello',
        pronunciation: 'konnichiwa',
      },
      {
        id: 'arigatou',
        term: 'ありがとう',
        translation: 'thank you',
        pronunciation: 'arigatou',
      },
      {
        id: 'mata-ne',
        term: 'またね',
        translation: 'see you',
        pronunciation: 'mata ne',
      },
    ],
    phrases: [
      {
        id: 'genki-desu-ka',
        text: '元気ですか？',
        translation: 'How are you?',
        pronunciation: 'genki desu ka?',
      },
      {
        id: 'genki-desu',
        text: 'はい、元気です。',
        translation: "Yes, I'm fine.",
        pronunciation: 'hai, genki desu.',
      },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'genki-desu-ka' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'What does "ありがとう" mean?',
        options: ['hello', 'thank you', 'see you'],
        answer: 'thank you',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Greet a friend, ask how they are, and say goodbye.',
      },
    ],
    aiTeacher: {
      prompt:
        'Teach the words "こんにちは", "ありがとう" and "またね" one at a time, then the question "元気ですか？" and its answer. Break long words into syllables and ask the student to repeat each one. Finish by acting out two friends meeting on the street.',
      openingLine:
        "Hi! I'm your Japanese teacher. Let's start with hello, which is \"こんにちは\". Can you say it with me?",
    },
  },
  {
    id: 'ja-at-the-cafe',
    unitId: 'ja-unit-1',
    order: 2,
    title: 'At the Café',
    goal: 'Order a drink politely.',
    image: images.cafeTable,
    durationMinutes: 6,
    xp: 15,
    vocabulary: [
      {
        id: 'koohii',
        term: 'コーヒー',
        translation: 'coffee',
        pronunciation: 'koohii',
      },
      {
        id: 'mizu',
        term: '水',
        translation: 'water',
        pronunciation: 'mizu',
      },
      {
        id: 'kudasai',
        term: 'ください',
        translation: 'please give me',
        pronunciation: 'kudasai',
      },
    ],
    phrases: [
      {
        id: 'koohii-kudasai',
        text: 'コーヒーをください。',
        translation: 'A coffee, please.',
        pronunciation: 'koohii o kudasai.',
      },
      {
        id: 'ikura-desu-ka',
        text: 'いくらですか？',
        translation: 'How much is it?',
        pronunciation: 'ikura desu ka?',
      },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'koohii-kudasai' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'Which word means "water"?',
        options: ['コーヒー', '水', 'ください'],
        answer: '水',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Order a drink at the counter and ask how much it is.',
      },
    ],
    aiTeacher: {
      prompt:
        'Teach "コーヒー" and "水", then the pattern "___をください" for ordering. Finish by playing a café clerk: take the student\'s order and answer when they ask "いくらですか？".',
      openingLine:
        'Hi there! We\'re going to a café in Tokyo today. Coffee is "コーヒー" in Japanese. Can you say it with me?',
    },
  },

  // Korean
  {
    id: 'ko-greetings',
    unitId: 'ko-unit-1',
    order: 1,
    title: 'Greetings',
    goal: 'Say hello, ask how someone is, and say goodbye.',
    image: images.mascotWelcome,
    durationMinutes: 5,
    xp: 10,
    vocabulary: [
      { id: 'annyeong', term: '안녕하세요', translation: 'hello', pronunciation: 'annyeonghaseyo' },
      {
        id: 'gamsahamnida',
        term: '감사합니다',
        translation: 'thank you',
        pronunciation: 'gamsahamnida',
      },
      {
        id: 'annyeonghi-gaseyo',
        term: '안녕히 가세요',
        translation: 'goodbye (to someone leaving)',
        pronunciation: 'annyeonghi gaseyo',
      },
    ],
    phrases: [
      {
        id: 'jal-jinaeseyo',
        text: '잘 지내세요?',
        translation: 'How are you?',
        pronunciation: 'jal jinaeseyo?',
      },
      {
        id: 'jal-jinaeyo',
        text: '네, 잘 지내요.',
        translation: "Yes, I'm doing well.",
        pronunciation: 'ne, jal jinaeyo.',
      },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'jal-jinaeseyo' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'Which word means "thank you"?',
        options: ['안녕하세요', '감사합니다', '안녕히 가세요'],
        answer: '감사합니다',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Greet a friend, ask how they are, and say goodbye.',
      },
    ],
    aiTeacher: {
      prompt:
        'Teach the words "안녕하세요", "감사합니다" and "안녕히 가세요" one at a time, then the question "잘 지내세요?" and its answer. Ask the student to repeat each one. Finish by acting out two friends meeting on the street.',
      openingLine:
        'Hi! I\'m your Korean teacher. Let\'s start with hello, which is "안녕하세요". Can you say it with me?',
    },
  },
  {
    id: 'ko-introductions',
    unitId: 'ko-unit-1',
    order: 2,
    title: 'Introductions',
    goal: 'Say your name and ask someone for theirs.',
    image: images.mascotAuth,
    durationMinutes: 5,
    xp: 10,
    vocabulary: [
      { id: 'jeo', term: '저', translation: 'I', pronunciation: 'jeo' },
      { id: 'ireum', term: '이름', translation: 'name', pronunciation: 'ireum' },
      { id: 'chingu', term: '친구', translation: 'friend', pronunciation: 'chingu' },
    ],
    phrases: [
      {
        id: 'ireumi-mwoyeyo',
        text: '이름이 뭐예요?',
        translation: 'What is your name?',
        pronunciation: 'ireumi mwoyeyo?',
      },
      {
        id: 'jeoneun-anayeyo',
        text: '저는 아나예요.',
        translation: 'I am Ana.',
        pronunciation: 'jeoneun anayeyo.',
      },
      {
        id: 'bangapseumnida',
        text: '반갑습니다.',
        translation: 'Nice to meet you.',
        pronunciation: 'bangapseumnida.',
      },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'jeoneun-anayeyo' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'What does "반갑습니다" mean?',
        options: ['Goodbye', 'How are you?', 'Nice to meet you'],
        answer: 'Nice to meet you',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Introduce yourself to someone new at a party.',
      },
    ],
    aiTeacher: {
      prompt:
        'Teach the student to say their own name with the pattern "저는 아나예요.", ask "이름이 뭐예요?" and reply "반갑습니다." Use the student\'s name once they have said it. Finish by acting out two people meeting at a party.',
      openingLine:
        'Welcome back! Today you\'ll introduce yourself in Korean. I say "저는 아나예요." What would you say?',
    },
  },
  {
    id: 'ko-at-the-cafe',
    unitId: 'ko-unit-2',
    order: 1,
    title: 'At the Café',
    goal: 'Order a drink politely.',
    image: images.cafeTable,
    durationMinutes: 6,
    xp: 15,
    vocabulary: [
      { id: 'keopi', term: '커피', translation: 'coffee', pronunciation: 'keopi' },
      { id: 'mul', term: '물', translation: 'water', pronunciation: 'mul' },
      { id: 'juseyo', term: '주세요', translation: 'please give me', pronunciation: 'juseyo' },
    ],
    phrases: [
      {
        id: 'keopi-juseyo',
        text: '커피 주세요.',
        translation: 'A coffee, please.',
        pronunciation: 'keopi juseyo.',
      },
      {
        id: 'deo-piryohaseyo',
        text: '더 필요하세요?',
        translation: 'Do you need anything else?',
        pronunciation: 'deo piryohaseyo?',
      },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'keopi-juseyo' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'Which word means "water"?',
        options: ['커피', '물', '주세요'],
        answer: '물',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Order a drink from the waiter.',
      },
    ],
    aiTeacher: {
      prompt:
        'Teach "커피", "물" and "주세요", then the full order "커피 주세요." Finish by playing a waiter: take the student\'s order and ask "더 필요하세요?"',
      openingLine:
        'Hi there! We\'re going to a café in Seoul today. Coffee is "커피" in Korean. Can you say it with me?',
    },
  },
  {
    id: 'ko-paying-the-bill',
    unitId: 'ko-unit-2',
    order: 2,
    title: 'Paying the Bill',
    goal: 'Ask for the bill and find out how much it is.',
    image: images.payment,
    durationMinutes: 6,
    xp: 15,
    vocabulary: [
      { id: 'gyesanseo', term: '계산서', translation: 'the bill', pronunciation: 'gyesanseo' },
      { id: 'kadeu', term: '카드', translation: 'card', pronunciation: 'kadeu' },
      { id: 'hyeongeum', term: '현금', translation: 'cash', pronunciation: 'hyeongeum' },
    ],
    phrases: [
      {
        id: 'gyesanseo-juseyo',
        text: '계산서 주세요.',
        translation: 'The bill, please.',
        pronunciation: 'gyesanseo juseyo.',
      },
      {
        id: 'eolmayeyo',
        text: '얼마예요?',
        translation: 'How much is it?',
        pronunciation: 'eolmayeyo?',
      },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'gyesanseo-juseyo' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'What does "얼마예요?" mean?',
        options: ['How much is it?', 'The bill, please', 'Where is the station?'],
        answer: 'How much is it?',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Ask the waiter for the bill and pay by card or in cash.',
      },
    ],
    aiTeacher: {
      prompt:
        'Teach "계산서 주세요." and "얼마예요?", then "카드" and "현금". Finish by playing a waiter: bring the bill and ask how the student wants to pay.',
      openingLine:
        'Good to see you! You\'ve finished your coffee, so let\'s ask for the bill. Try saying "계산서 주세요."',
    },
  },
  {
    id: 'ko-asking-for-directions',
    unitId: 'ko-unit-2',
    order: 3,
    title: 'Asking for Directions',
    goal: 'Find the station and understand left and right.',
    image: images.travel,
    durationMinutes: 6,
    xp: 15,
    vocabulary: [
      { id: 'yeok', term: '역', translation: 'station', pronunciation: 'yeok' },
      { id: 'oenjjok', term: '왼쪽', translation: 'left', pronunciation: 'oenjjok' },
      { id: 'oreunjjok', term: '오른쪽', translation: 'right', pronunciation: 'oreunjjok' },
    ],
    phrases: [
      {
        id: 'yeogi-eodiyeyo',
        text: '역이 어디예요?',
        translation: 'Where is the station?',
        pronunciation: 'yeogi eodiyeyo?',
      },
      {
        id: 'oenjjogeuro-gaseyo',
        text: '왼쪽으로 가세요.',
        translation: 'Go left.',
        pronunciation: 'oenjjogeuro gaseyo.',
      },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'yeogi-eodiyeyo' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'Which word means "right"?',
        options: ['역', '왼쪽', '오른쪽'],
        answer: '오른쪽',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Ask a stranger for the way to the station.',
      },
    ],
    aiTeacher: {
      prompt:
        'Teach "역", "왼쪽" and "오른쪽", then the question "역이 어디예요?" and the answer "왼쪽으로 가세요." Finish by playing a local: give the student simple directions to the station.',
      openingLine:
        'Hello again! Today we\'re finding our way around Seoul. Station is "역" in Korean. Can you say it with me?',
    },
  },

  // German
  {
    id: 'de-greetings',
    unitId: 'de-unit-1',
    order: 1,
    title: 'Greetings',
    goal: 'Say hello, ask how someone is, and say goodbye.',
    image: images.mascotWelcome,
    durationMinutes: 5,
    xp: 10,
    vocabulary: [
      { id: 'hallo', term: 'hallo', translation: 'hello' },
      { id: 'danke', term: 'danke', translation: 'thank you' },
      { id: 'tschuess', term: 'tschüss', translation: 'goodbye' },
    ],
    phrases: [
      { id: 'wie-gehts', text: "Wie geht's?", translation: 'How are you?' },
      { id: 'mir-gehts-gut', text: 'Mir geht es gut, danke.', translation: "I'm fine, thank you." },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'wie-gehts' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'Which word means "thank you"?',
        options: ['hallo', 'danke', 'tschüss'],
        answer: 'danke',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Greet a friend, ask how they are, and say goodbye.',
      },
    ],
    aiTeacher: {
      prompt:
        'Teach the words "hallo", "danke" and "tschüss" one at a time, then the question "Wie geht\'s?" and its answer. Ask the student to repeat each one. Finish by acting out two friends meeting on the street.',
      openingLine:
        'Hi! I\'m your German teacher. Let\'s start with hello, which is "hallo". Can you say it with me?',
    },
  },
  {
    id: 'de-introductions',
    unitId: 'de-unit-1',
    order: 2,
    title: 'Introductions',
    goal: 'Say your name and ask someone for theirs.',
    image: images.mascotAuth,
    durationMinutes: 5,
    xp: 10,
    vocabulary: [
      { id: 'ich', term: 'ich', translation: 'I' },
      { id: 'du', term: 'du', translation: 'you' },
      { id: 'freund', term: 'der Freund / die Freundin', translation: 'friend' },
    ],
    phrases: [
      { id: 'wie-heisst-du', text: 'Wie heißt du?', translation: 'What is your name?' },
      { id: 'ich-heisse', text: 'Ich heiße Ana.', translation: 'My name is Ana.' },
      { id: 'freut-mich', text: 'Freut mich.', translation: 'Nice to meet you.' },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'ich-heisse' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'What does "Freut mich" mean?',
        options: ['Goodbye', 'How are you?', 'Nice to meet you'],
        answer: 'Nice to meet you',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Introduce yourself to someone new at a party.',
      },
    ],
    aiTeacher: {
      prompt:
        'Teach the student to say their own name with the pattern "Ich heiße Ana.", ask "Wie heißt du?" and reply "Freut mich." Use the student\'s name once they have said it. Finish by acting out two people meeting at a party.',
      openingLine:
        'Welcome back! Today you\'ll introduce yourself in German. I say "Ich heiße Ana." What would you say?',
    },
  },
  {
    id: 'de-at-the-cafe',
    unitId: 'de-unit-2',
    order: 1,
    title: 'At the Café',
    goal: 'Order a drink politely.',
    image: images.cafeTable,
    durationMinutes: 6,
    xp: 15,
    vocabulary: [
      { id: 'kaffee', term: 'der Kaffee', translation: 'coffee' },
      { id: 'wasser', term: 'das Wasser', translation: 'water' },
      { id: 'bitte', term: 'bitte', translation: 'please' },
    ],
    phrases: [
      {
        id: 'ich-moechte',
        text: 'Ich möchte einen Kaffee, bitte.',
        translation: 'I would like a coffee, please.',
      },
      { id: 'sonst-noch-etwas', text: 'Sonst noch etwas?', translation: 'Anything else?' },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'ich-moechte' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'Which word means "water"?',
        options: ['der Kaffee', 'das Wasser', 'bitte'],
        answer: 'das Wasser',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Order a drink from the waiter.',
      },
    ],
    aiTeacher: {
      prompt:
        'Teach "der Kaffee", "das Wasser" and "bitte", then the full order "Ich möchte einen Kaffee, bitte." Finish by playing a waiter: take the student\'s order and ask "Sonst noch etwas?"',
      openingLine:
        'Hi there! We\'re going to a café in Berlin today. Coffee is "der Kaffee" in German. Can you say it with me?',
    },
  },
  {
    id: 'de-paying-the-bill',
    unitId: 'de-unit-2',
    order: 2,
    title: 'Paying the Bill',
    goal: 'Ask for the bill and find out how much it is.',
    image: images.payment,
    durationMinutes: 6,
    xp: 15,
    vocabulary: [
      { id: 'rechnung', term: 'die Rechnung', translation: 'the bill' },
      { id: 'karte', term: 'die Karte', translation: 'card' },
      { id: 'bargeld', term: 'das Bargeld', translation: 'cash' },
    ],
    phrases: [
      { id: 'die-rechnung-bitte', text: 'Die Rechnung, bitte.', translation: 'The bill, please.' },
      { id: 'was-kostet-das', text: 'Was kostet das?', translation: 'How much is it?' },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'die-rechnung-bitte' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'What does "Was kostet das?" mean?',
        options: ['How much is it?', 'The bill, please', 'Where is the station?'],
        answer: 'How much is it?',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Ask the waiter for the bill and pay by card or in cash.',
      },
    ],
    aiTeacher: {
      prompt:
        'Teach "Die Rechnung, bitte." and "Was kostet das?", then "die Karte" and "das Bargeld". Finish by playing a waiter: bring the bill and ask how the student wants to pay.',
      openingLine:
        'Good to see you! You\'ve finished your coffee, so let\'s ask for the bill. Try saying "Die Rechnung, bitte."',
    },
  },
  {
    id: 'de-asking-for-directions',
    unitId: 'de-unit-2',
    order: 3,
    title: 'Asking for Directions',
    goal: 'Find the station and understand left and right.',
    image: images.travel,
    durationMinutes: 6,
    xp: 15,
    vocabulary: [
      { id: 'bahnhof', term: 'der Bahnhof', translation: 'train station' },
      { id: 'links', term: 'links', translation: 'left' },
      { id: 'rechts', term: 'rechts', translation: 'right' },
    ],
    phrases: [
      {
        id: 'wo-ist-der-bahnhof',
        text: 'Wo ist der Bahnhof?',
        translation: 'Where is the train station?',
      },
      { id: 'gehen-sie-links', text: 'Gehen Sie nach links.', translation: 'Go left.' },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'wo-ist-der-bahnhof' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'Which word means "right"?',
        options: ['der Bahnhof', 'links', 'rechts'],
        answer: 'rechts',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Ask a stranger for the way to the station.',
      },
    ],
    aiTeacher: {
      prompt:
        'Teach "der Bahnhof", "links" and "rechts", then the question "Wo ist der Bahnhof?" and the answer "Gehen Sie nach links." Finish by playing a local: give the student simple directions to the station.',
      openingLine:
        'Hello again! Today we\'re finding our way around Berlin. Station is "der Bahnhof" in German. Can you say it with me?',
    },
  },

  // Chinese
  {
    id: 'zh-greetings',
    unitId: 'zh-unit-1',
    order: 1,
    title: 'Greetings',
    goal: 'Say hello, ask how someone is, and say goodbye.',
    image: images.mascotWelcome,
    durationMinutes: 5,
    xp: 10,
    vocabulary: [
      { id: 'nihao', term: '你好', translation: 'hello', pronunciation: 'nǐ hǎo' },
      { id: 'xiexie', term: '谢谢', translation: 'thank you', pronunciation: 'xièxie' },
      { id: 'zaijian', term: '再见', translation: 'goodbye', pronunciation: 'zàijiàn' },
    ],
    phrases: [
      { id: 'ni-hao-ma', text: '你好吗？', translation: 'How are you?', pronunciation: 'nǐ hǎo ma?' },
      {
        id: 'wo-hen-hao',
        text: '我很好，谢谢。',
        translation: "I'm fine, thank you.",
        pronunciation: 'wǒ hěn hǎo, xièxie.',
      },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'ni-hao-ma' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'Which word means "thank you"?',
        options: ['你好', '谢谢', '再见'],
        answer: '谢谢',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Greet a friend, ask how they are, and say goodbye.',
      },
    ],
    aiTeacher: {
      prompt:
        'Teach the words "你好", "谢谢" and "再见" one at a time, then the question "你好吗？" and its answer. Ask the student to repeat each one. Finish by acting out two friends meeting on the street.',
      openingLine:
        'Hi! I\'m your Chinese teacher. Let\'s start with hello, which is "你好". Can you say it with me?',
    },
  },
  {
    id: 'zh-introductions',
    unitId: 'zh-unit-1',
    order: 2,
    title: 'Introductions',
    goal: 'Say your name and ask someone for theirs.',
    image: images.mascotAuth,
    durationMinutes: 5,
    xp: 10,
    vocabulary: [
      { id: 'wo', term: '我', translation: 'I', pronunciation: 'wǒ' },
      { id: 'ni', term: '你', translation: 'you', pronunciation: 'nǐ' },
      { id: 'pengyou', term: '朋友', translation: 'friend', pronunciation: 'péngyou' },
    ],
    phrases: [
      {
        id: 'ni-jiao-shenme',
        text: '你叫什么名字？',
        translation: 'What is your name?',
        pronunciation: 'nǐ jiào shénme míngzi?',
      },
      {
        id: 'wo-jiao',
        text: '我叫安娜。',
        translation: 'My name is Anna.',
        pronunciation: 'wǒ jiào Ānnà.',
      },
      {
        id: 'hen-gaoxing',
        text: '很高兴认识你。',
        translation: 'Nice to meet you.',
        pronunciation: 'hěn gāoxìng rènshi nǐ.',
      },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'wo-jiao' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'What does "很高兴认识你" mean?',
        options: ['Goodbye', 'How are you?', 'Nice to meet you'],
        answer: 'Nice to meet you',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Introduce yourself to someone new at a party.',
      },
    ],
    aiTeacher: {
      prompt:
        'Teach the student to say their own name with the pattern "我叫安娜。", ask "你叫什么名字？" and reply "很高兴认识你。" Use the student\'s name once they have said it. Finish by acting out two people meeting at a party.',
      openingLine:
        'Welcome back! Today you\'ll introduce yourself in Chinese. I say "我叫安娜。" What would you say?',
    },
  },
  {
    id: 'zh-at-the-cafe',
    unitId: 'zh-unit-2',
    order: 1,
    title: 'At the Café',
    goal: 'Order a drink politely.',
    image: images.cafeTable,
    durationMinutes: 6,
    xp: 15,
    vocabulary: [
      { id: 'kafei', term: '咖啡', translation: 'coffee', pronunciation: 'kāfēi' },
      { id: 'shui', term: '水', translation: 'water', pronunciation: 'shuǐ' },
      { id: 'qing', term: '请', translation: 'please', pronunciation: 'qǐng' },
    ],
    phrases: [
      {
        id: 'wo-yao-kafei',
        text: '我要一杯咖啡。',
        translation: 'I want a cup of coffee.',
        pronunciation: 'wǒ yào yì bēi kāfēi.',
      },
      {
        id: 'hai-yao-biede-ma',
        text: '还要别的吗？',
        translation: 'Anything else?',
        pronunciation: 'hái yào biéde ma?',
      },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'wo-yao-kafei' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'Which word means "water"?',
        options: ['咖啡', '水', '请'],
        answer: '水',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Order a drink from the waiter.',
      },
    ],
    aiTeacher: {
      prompt:
        'Teach "咖啡", "水" and "请", then the full order "我要一杯咖啡。" Finish by playing a waiter: take the student\'s order and ask "还要别的吗？"',
      openingLine:
        'Hi there! We\'re going to a café in Beijing today. Coffee is "咖啡" in Chinese. Can you say it with me?',
    },
  },
  {
    id: 'zh-paying-the-bill',
    unitId: 'zh-unit-2',
    order: 2,
    title: 'Paying the Bill',
    goal: 'Ask for the bill and find out how much it is.',
    image: images.payment,
    durationMinutes: 6,
    xp: 15,
    vocabulary: [
      { id: 'zhangdan', term: '账单', translation: 'the bill', pronunciation: 'zhàngdān' },
      { id: 'ka', term: '卡', translation: 'card', pronunciation: 'kǎ' },
      { id: 'xianjin', term: '现金', translation: 'cash', pronunciation: 'xiànjīn' },
    ],
    phrases: [
      {
        id: 'qing-jiezhang',
        text: '请结账。',
        translation: 'The bill, please.',
        pronunciation: 'qǐng jiézhàng.',
      },
      {
        id: 'duoshao-qian',
        text: '多少钱？',
        translation: 'How much is it?',
        pronunciation: 'duōshao qián?',
      },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'qing-jiezhang' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'What does "多少钱？" mean?',
        options: ['How much is it?', 'The bill, please', 'Where is the station?'],
        answer: 'How much is it?',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Ask the waiter for the bill and pay by card or in cash.',
      },
    ],
    aiTeacher: {
      prompt:
        'Teach "请结账。" and "多少钱？", then "卡" and "现金". Finish by playing a waiter: bring the bill and ask how the student wants to pay.',
      openingLine:
        'Good to see you! You\'ve finished your coffee, so let\'s ask for the bill. Try saying "请结账。"',
    },
  },
  {
    id: 'zh-asking-for-directions',
    unitId: 'zh-unit-2',
    order: 3,
    title: 'Asking for Directions',
    goal: 'Find the station and understand left and right.',
    image: images.travel,
    durationMinutes: 6,
    xp: 15,
    vocabulary: [
      { id: 'chezhan', term: '车站', translation: 'station', pronunciation: 'chēzhàn' },
      { id: 'zuo', term: '左', translation: 'left', pronunciation: 'zuǒ' },
      { id: 'you', term: '右', translation: 'right', pronunciation: 'yòu' },
    ],
    phrases: [
      {
        id: 'chezhan-zai-nali',
        text: '车站在哪里？',
        translation: 'Where is the station?',
        pronunciation: 'chēzhàn zài nǎlǐ?',
      },
      { id: 'wang-zuo-zou', text: '往左走。', translation: 'Go left.', pronunciation: 'wǎng zuǒ zǒu.' },
    ],
    activities: [
      { id: 'repeat', type: 'listen-and-repeat', phraseId: 'chezhan-zai-nali' },
      {
        id: 'choice',
        type: 'multiple-choice',
        question: 'Which word means "right"?',
        options: ['车站', '左', '右'],
        answer: '右',
      },
      {
        id: 'talk',
        type: 'conversation',
        scenario: 'Ask a stranger for the way to the station.',
      },
    ],
    aiTeacher: {
      prompt:
        'Teach "车站", "左" and "右", then the question "车站在哪里？" and the answer "往左走。" Finish by playing a local: give the student simple directions to the station.',
      openingLine:
        'Hello again! Today we\'re finding our way around Beijing. Station is "车站" in Chinese. Can you say it with me?',
    },
  },
];
