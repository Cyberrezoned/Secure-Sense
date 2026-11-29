import type { Progress } from './progress-shape';
import { PASS_PERCENT, stageComplete, stepId } from './rules';

/** The minimum a stats calculation needs to know about a course. Safe for the browser. */
export type StatsCourse = { slug: string; steps: string[]; quizSteps: string[] };

export const XP_PER_LEVEL = 250;
export const XP = { lesson: 10, quiz: 25, project: 50, course: 100 } as const;

export type LearnerStats = {
  lessons: number;
  quizzes: number;
  projects: number;
  finished: string[];
  xp: number;
  level: number;
  intoLevel: number;
};

/**
 * One calculation of a learner's results, used by the account page, the admin
 * page and every email, so they always agree. Only steps and courses that
 * exist today count: progress left over from renamed or removed lessons is ignored.
 */
export function learnerStats(progress: Progress, courses: StatsCourse[]): LearnerStats {
  const quizIds = new Set(courses.flatMap(course => course.quizSteps.map(step => stepId(course.slug, step))));
  const lessonIds = new Set(courses.flatMap(course => course.steps.map(step => stepId(course.slug, step))).filter(id => !quizIds.has(id)));
  const lessons = new Set(progress.done.filter(id => lessonIds.has(id))).size;
  const quizzes = [...quizIds].filter(id => (progress.quizzes[id] ?? 0) >= PASS_PERCENT).length;
  const projects = courses.filter(course => progress.projects[course.slug]).length;
  const finished = courses.filter(course => stageComplete(progress.done, course.slug, course.steps)).map(course => course.slug);
  const xp = lessons * XP.lesson + quizzes * XP.quiz + projects * XP.project + finished.length * XP.course;
  return { lessons, quizzes, projects, finished, xp, level: Math.floor(xp / XP_PER_LEVEL) + 1, intoLevel: xp % XP_PER_LEVEL };
}
