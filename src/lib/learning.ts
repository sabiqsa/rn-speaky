import { lessons } from '@/data/lessons';
import { progress } from '@/data/progress';
import { units } from '@/data/units';
import type { LanguageCode } from '@/types/learning';

/** Everything the Home screen shows about the selected language. */
export function getHomeLearning(languageCode: LanguageCode) {
  const languageUnits = units
    .filter((unit) => unit.languageCode === languageCode)
    .sort((a, b) => a.order - b.order);
  const languageLessons = languageUnits.flatMap((unit) =>
    lessons.filter((lesson) => lesson.unitId === unit.id).sort((a, b) => a.order - b.order),
  );

  // The first unfinished lesson, or the last one when all of them are finished.
  const currentLesson =
    languageLessons.find(({ id }) => !progress.completedLessonIds.includes(id)) ??
    languageLessons.at(-1);
  const currentUnit = languageUnits.find(({ id }) => id === currentLesson?.unitId);

  const todayLesson =
    languageLessons.find(({ id }) => progress.todayLessonIds.includes(id)) ?? currentLesson;
  const isTodayLessonDone =
    todayLesson !== undefined && progress.completedLessonIds.includes(todayLesson.id);

  return {
    currentUnit,
    todayLesson,
    isTodayLessonDone,
    todayXp: isTodayLessonDone ? todayLesson.xp : 0,
  };
}
