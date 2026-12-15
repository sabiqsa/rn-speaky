import type { Language } from '@/types/learning';

export const languages: Language[] = [
  {
    code: 'en',
    name: 'Bahasa Inggris',
    englishName: 'English',
    nativeName: 'English',
    flag: 'https://flagcdn.com/w160/us.png',
    learners: '100 juta',
    greeting: 'Hello',
  },
  {
    code: 'ar',
    name: 'Bahasa Arab',
    englishName: 'Arabic',
    nativeName: 'العربية',
    flag: 'https://flagcdn.com/w160/sa.png',
    learners: '15 juta',
    // Starts with an invisible mark, so the name after it stays on the right.
    greeting: '\u200Eمرحبًا',
  },
  {
    code: 'ja',
    name: 'Bahasa Jepang',
    englishName: 'Japanese',
    nativeName: '日本語',
    flag: 'https://flagcdn.com/w160/jp.png',
    learners: '12,7 juta',
    greeting: 'こんにちは',
  },
  {
    code: 'ko',
    name: 'Bahasa Korea',
    englishName: 'Korean',
    nativeName: '한국어',
    flag: 'https://flagcdn.com/w160/kr.png',
    learners: '9,3 juta',
    greeting: '안녕하세요',
  },
];
