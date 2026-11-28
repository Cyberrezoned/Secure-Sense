/** Server-side course catalogue. Quiz answers live here, so do not import it from a client component. */
import { aiContent } from './courses/ai-content';
import { dataScience } from './courses/data-science';
import { introAi } from './courses/intro-ai';
import type { Course } from './types';

export const courses: Course[] = [introAi, dataScience, aiContent];
export const findCourse = (slug: string) => courses.find(course => course.slug === slug);

export type Step = { slug: string; title: string; kind: 'lesson' | 'quiz'; module: string; minutes?: number };

export function courseSteps(course: Course): Step[] {
  return course.modules.flatMap(module => [
    ...module.lessons.map(lesson => ({ slug: lesson.slug, title: lesson.title, kind: 'lesson' as const, module: module.slug, minutes: lesson.minutes })),
    { slug: `quiz-${module.slug}`, title: `Quiz: ${module.title}`, kind: 'quiz' as const, module: module.slug },
  ]);
}

export const lessonCount = (course: Course) => course.modules.reduce((total, module) => total + module.lessons.length, 0);

/** Reading time plus about the same again for the activities. */
export const studyHours = (course: Course) => Math.ceil(course.modules.reduce((total, module) => total + module.lessons.reduce((sum, lesson) => sum + lesson.minutes, 0), 0) * 2 / 60);
