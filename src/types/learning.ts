import type { ImageProps } from 'expo-image';

// To add a language: add its code here, then its details in data/languages.ts.
export type LanguageCode = 'en' | 'ar' | 'ja' | 'ko';

export type Language = {
  code: LanguageCode;
  /** Shown in the app, in Indonesian. */
  name: string;
  /** Used in the instructions of the AI teacher, which are in English. */
  englishName: string;
  nativeName: string;
  /** Flag image URL. Uses a country code (jp), not a language code (ja). */
  flag: string;
  /** Sample text for the language list, such as "12,7 juta". */
  learners: string;
  /** Used to greet the user, such as "Hello". */
  greeting: string;
};

export type Level = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export type Unit = {
  id: string;
  languageCode: LanguageCode;
  /** Position within the language, starting at 1. */
  order: number;
  level: Level;
  title: string;
  description: string;
};

export type VocabularyItem = {
  id: string;
  term: string;
  translation: string;
  /** Reading help for languages that don't use the Latin alphabet. */
  pronunciation?: string;
};

export type Phrase = {
  id: string;
  text: string;
  translation: string;
  pronunciation?: string;
};

/** Check `activity.type` to know which fields an activity has. */
export type Activity =
  | {
      id: string;
      type: 'listen-and-repeat';
      /** The id of a phrase in the same lesson. */
      phraseId: string;
    }
  | {
      id: string;
      type: 'multiple-choice';
      question: string;
      options: string[];
      /** Must match one of the options exactly. */
      answer: string;
    }
  | {
      id: string;
      type: 'conversation';
      /** The situation the user acts out with the AI teacher. */
      scenario: string;
    };

/** What the Vision Agent needs to teach a lesson by voice. */
export type AiTeacher = {
  /** Tells the agent how to run this lesson. The user never sees it. */
  prompt: string;
  /** The first thing the teacher says out loud. */
  openingLine: string;
};

export type Lesson = {
  id: string;
  unitId: string;
  /** Position within the unit, starting at 1. */
  order: number;
  title: string;
  goal: string;
  /** Shown on the lesson card while the lesson is selected. */
  image: ImageProps['source'];
  durationMinutes: number;
  xp: number;
  vocabulary: VocabularyItem[];
  phrases: Phrase[];
  activities: Activity[];
  aiTeacher: AiTeacher;
};

export type Progress = {
  dailyGoalXp: number;
  streakDays: number;
  completedLessonIds: string[];
  /** The lesson planned for today, one for each language. */
  todayLessonIds: string[];
};
