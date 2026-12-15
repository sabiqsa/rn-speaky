import type { Progress } from '@/types/learning';

// Sample progress, until finishing a lesson saves the real one.
export const progress: Progress = {
  dailyGoalXp: 20,
  streakDays: 12,
  completedLessonIds: [
    'en-greetings',
    'en-introductions',
    'en-ordering-drinks',
    'es-greetings',
    'es-introductions',
    'es-ordering-drinks',
    'fr-greetings',
    'ja-greetings',
    'ko-greetings',
    'ko-introductions',
    'de-greetings',
    'de-introductions',
    'zh-greetings',
    'zh-introductions',
  ],
  todayLessonIds: [
    'en-ordering-drinks',
    'es-ordering-drinks',
    'fr-greetings',
    'ja-greetings',
    'ko-introductions',
    'de-introductions',
    'zh-introductions',
  ],
};
