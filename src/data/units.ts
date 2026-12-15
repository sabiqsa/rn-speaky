import type { Unit } from '@/types/learning';

// Korean, German and Chinese have no units yet.
export const units: Unit[] = [
  {
    id: 'en-unit-1',
    languageCode: 'en',
    order: 1,
    level: 'A1',
    title: 'Kata Pertama',
    description: 'Menyapa dan memperkenalkan diri.',
  },
  {
    id: 'en-unit-2',
    languageCode: 'en',
    order: 2,
    level: 'A1',
    title: 'Di Kafe',
    description: 'Memesan makanan dan minuman dengan sopan.',
  },
  {
    id: 'es-unit-1',
    languageCode: 'es',
    order: 1,
    level: 'A1',
    title: 'First Words',
    description: 'Say hello and introduce yourself.',
  },
  {
    id: 'es-unit-2',
    languageCode: 'es',
    order: 2,
    level: 'A1',
    title: 'At the Café',
    description: 'Order food and drinks politely.',
  },
  {
    id: 'fr-unit-1',
    languageCode: 'fr',
    order: 1,
    level: 'A1',
    title: 'First Words',
    description: 'Say hello and order at a café.',
  },
  {
    id: 'ja-unit-1',
    languageCode: 'ja',
    order: 1,
    level: 'A1',
    title: 'First Words',
    description: 'Say hello and order at a café.',
  },
];
