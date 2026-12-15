import type { Progress } from '@/types/learning';

// Sample progress, until finishing a lesson saves the real one.
export const progress: Progress = {
  dailyGoalXp: 20,
  streakDays: 12,
  completedLessonIds: [
    'en-greetings',
    'en-introductions',
    'en-ordering-drinks',
    'ar-greetings',
    'ar-introductions',
    'ja-greetings',
    'ko-greetings',
    'ko-introductions',
  ],
  todayLessonIds: [
    'en-ordering-drinks',
    'ar-introductions',
    'ja-greetings',
    'ko-introductions',
  ],
};
