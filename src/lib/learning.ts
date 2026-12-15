import { lessons } from '@/data/lessons';
import { progress } from '@/data/progress';
import { units } from '@/data/units';
import type { LanguageCode, Lesson } from '@/types/learning';

/** All lessons of a language, in the order they are taught. */
export function getLanguageLessons(languageCode: LanguageCode) {
  return units
    .filter((unit) => unit.languageCode === languageCode)
    .sort((a, b) => a.order - b.order)
    .flatMap((unit) =>
      lessons.filter((lesson) => lesson.unitId === unit.id).sort((a, b) => a.order - b.order),
    );
}

export function isLessonCompleted(lessonId: string) {
  return progress.completedLessonIds.includes(lessonId);
}

/** The first unfinished lesson, or the last one when all of them are finished. */
export function getCurrentLesson(languageLessons: Lesson[]) {
  return languageLessons.find(({ id }) => !isLessonCompleted(id)) ?? languageLessons.at(-1);
}

export function getLessonUnit(lesson: Lesson | undefined) {
  return units.find(({ id }) => id === lesson?.unitId);
}

/** Everything the Home screen shows about the selected language. */
export function getHomeLearning(languageCode: LanguageCode) {
  const languageLessons = getLanguageLessons(languageCode);
  const currentLesson = getCurrentLesson(languageLessons);
  const currentUnit = getLessonUnit(currentLesson);

  const todayLesson =
    languageLessons.find(({ id }) => progress.todayLessonIds.includes(id)) ?? currentLesson;
  const isTodayLessonDone = todayLesson !== undefined && isLessonCompleted(todayLesson.id);

  return {
    currentUnit,
    todayLesson,
    isTodayLessonDone,
    todayXp: isTodayLessonDone ? todayLesson.xp : 0,
  };
}
