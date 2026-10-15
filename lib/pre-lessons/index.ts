import { basics } from "./basics";
import { fromZero } from "./from-zero";
import { nextLevel } from "./next-level";
import type { PreLesson } from "./types";

export type { ChordShape, PracticeStep, PreLesson, PreLessonSection } from "./types";

export const PRE_LESSONS_PATH = "/przed-lekcja";

export const preLessons: PreLesson[] = [fromZero, basics, nextLevel];

export const preLessonPath = (lesson: Pick<PreLesson, "slug">) => `${PRE_LESSONS_PATH}/${lesson.slug}`;

export const findPreLesson = (slug: string) => preLessons.find((lesson) => lesson.slug === slug);

/** Lekcja dla odpowiedzi z pytania o poziom w Cal.com; bez odpowiedzi — od zera. */
export function preLessonForLevel(calLevel: string | null | undefined): PreLesson {
  return preLessons.find((lesson) => calLevel && lesson.calLevels.includes(calLevel)) ?? fromZero;
}
