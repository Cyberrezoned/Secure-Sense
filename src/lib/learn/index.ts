/** Server-side course catalogue. Quiz answers live here, so do not import it from a client component. */
import { advancedAiContent } from './courses/advanced-ai-content';
import { advancedCloud } from './courses/advanced-cloud';
import { advancedCyber } from './courses/advanced-cyber';
import { advancedData } from './courses/advanced-data';
import { advancedSoftware } from './courses/advanced-software';
import { aiContent } from './courses/ai-content';
import { dataScience } from './courses/data-science';
import { introAi } from './courses/intro-ai';
import { introCloud } from './courses/intro-cloud';
import { introCyber } from './courses/intro-cyber';
import { introSoftware } from './courses/intro-software';
import { PASS_PERCENT } from './rules';
import type { Course, Question } from './types';

/**
 * Quiz options are written with the answer in any position, which drifts
 * towards the second option. Shuffle each question in a fixed order seeded by
 * its text, so the page and the grader always agree and guessing one letter
 * does not pass a quiz.
 */
function seededOrder(text: string, length: number) {
  let seed = 2166136261;
  for (let i = 0; i < text.length; i++) seed = Math.imul(seed ^ text.charCodeAt(i), 16777619) >>> 0;
  const order = Array.from({ length }, (_, i) => i);
  for (let i = length - 1; i > 0; i--) {
    seed = Math.imul(seed ^ (seed >>> 15), 2246822519) >>> 0;
    const j = seed % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

function shuffleModuleQuiz(quiz: Question[]) {
  // Try a few fixed salts until no single option position holds most answers.
  let best: Question[] = quiz;
  let bestPeak = Infinity;
  for (let salt = 0; salt < 32; salt++) {
    const shuffled = quiz.map(question => {
      const order = seededOrder(`${question.q}#${salt}`, question.options.length);
      return { ...question, options: order.map(i => question.options[i]), answer: order.indexOf(question.answer) };
    });
    const counts = new Map<number, number>();
    shuffled.forEach(question => counts.set(question.answer, (counts.get(question.answer) ?? 0) + 1));
    const peak = Math.max(...counts.values());
    if (peak < bestPeak) { best = shuffled; bestPeak = peak; }
    if (peak * 100 < PASS_PERCENT * quiz.length && peak <= Math.ceil(quiz.length / 2)) break;
  }
  return best;
}

function shuffleQuizzes(course: Course): Course {
  return { ...course, modules: course.modules.map(module => ({ ...module, quiz: shuffleModuleQuiz(module.quiz) })) };
}

/** Introductions first; each advanced course opens once its introduction is finished. */
const catalogue: Course[] = [
  introAi, dataScience, aiContent, introCyber, introCloud, introSoftware,
  advancedData, advancedAiContent, advancedCyber, advancedCloud, advancedSoftware,
];
export const courses: Course[] = catalogue.map(shuffleQuizzes);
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

/** What a learner must finish before this course opens, in a form safe to pass to the browser. */
export function prerequisiteFor(course: Course) {
  const required = course.requires ? findCourse(course.requires) : undefined;
  return required ? { slug: required.slug, title: required.title, steps: courseSteps(required).map(step => step.slug) } : undefined;
}
