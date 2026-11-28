'use server';

import { findCourse } from './index';
import { PASS_PERCENT } from './rules';

export type QuizResult =
  | { score: number; passed: boolean; results: Array<{ correct: boolean; why?: string }> }
  | { error: string };

/** Grading happens here so the correct answers are never sent with the page. */
export async function gradeQuiz(courseSlug: string, moduleSlug: string, answers: number[]): Promise<QuizResult> {
  const quiz = findCourse(courseSlug)?.modules.find(module => module.slug === moduleSlug)?.quiz;
  if (!quiz || !Array.isArray(answers) || answers.length !== quiz.length) {
    return { error: 'Answer every question, then check again.' };
  }

  const results = quiz.map((question, index) => {
    const correct = answers[index] === question.answer;
    return correct ? { correct, why: question.why } : { correct };
  });
  const score = Math.round((results.filter(result => result.correct).length / quiz.length) * 100);
  return { score, passed: score >= PASS_PERCENT, results };
}
