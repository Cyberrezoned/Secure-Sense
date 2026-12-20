'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Check, Lock } from 'lucide-react';
import { useProgress } from '@/lib/learn/progress';
import { PASS_PERCENT, stageComplete, stepId } from '@/lib/learn/rules';
import { getLearnerApi } from '@/lib/learn/cloudflare';

export type CourseSummary = {
  slug: string;
  title: string;
  level: string;
  requires?: { slug: string; title: string; steps: string[] };
  steps: string[];
  lessons: number;
  quizzes: Array<{ step: string; title: string }>;
};

type Review = { course: string; status: string; feedback: string | null };
const reviewLabel: Record<string, string> = { submitted: 'Waiting for review', passed: 'Passed', needs_work: 'Needs work' };

/** Each course's progress, quiz results and project review for the learner on this device or account. */
export function LearnerResults({ courses }: { courses: CourseSummary[] }) {
  const progress = useProgress();
  const [reviews, setReviews] = useState<Record<string, Review>>({});
  const [reviewsError, setReviewsError] = useState<string | null>(null);

  useEffect(() => {
    const loading = getLearnerApi();
    if (!loading) return;
    let active = true;
    let requestId = 0;
    let unsubscribe = () => {};
    loading.then(supabase => {
      const load = async (currentRequestId: number) => {
        const { data, error } = await supabase.from('project_submissions')
          .select('course, status, feedback');
        if (error) throw new Error(error.message ?? 'Could not load project reviews.');
        if (!active || currentRequestId !== requestId) return;
        const nextReviews: Record<string, Review> = {};
        for (const row of data ?? []) {
          if (
            typeof row === 'object' &&
            row !== null &&
            'course' in row &&
            typeof row.course === 'string' &&
            'status' in row &&
            typeof row.status === 'string' &&
            'feedback' in row &&
            (row.feedback === null || typeof row.feedback === 'string')
          ) {
            nextReviews[row.course] = {
              course: row.course,
              status: row.status,
              feedback: row.feedback,
            };
          }
        }
        setReviews(nextReviews);
        setReviewsError(null);
      };
      const { data } = supabase.auth.onAuthStateChange((_event, session) => {
        const currentRequestId = ++requestId;
        if (session) {
          window.setTimeout(() => {
            if (currentRequestId !== requestId) return;
            void load(currentRequestId).catch(error => {
              if (!active || currentRequestId !== requestId) return;
              console.error('Could not load project reviews.', error);
              setReviewsError('Project reviews could not be loaded. Refresh and try again.');
            });
          }, 0);
        } else if (active) {
          setReviews({});
          setReviewsError(null);
        }
      });
      unsubscribe = () => data.subscription.unsubscribe();
    });
    return () => { active = false; unsubscribe(); };
  }, []);

  const started = courses.filter(course => course.steps.some(step => progress.done.includes(stepId(course.slug, step))) || progress.projects[course.slug]);

  return (
    <section className="mt-14" aria-labelledby="results-heading">
      <h2 id="results-heading" className="font-headline text-2xl font-semibold">Your learning</h2>
      {reviewsError ? <p className="mt-4 text-sm text-destructive" role="status">{reviewsError}</p> : null}
      {started.length === 0 ? (
        <p className="mt-4 leading-7 text-muted-foreground">You have not started a course yet. <Link href="/learn" className="underline underline-offset-4">Choose a course</Link> to begin.</p>
      ) : null}
      <ul className="mt-6 space-y-5">
        {courses.map(course => {
          const finished = course.steps.filter(step => progress.done.includes(stepId(course.slug, step))).length;
          const percent = Math.round((finished / course.steps.length) * 100);
          const complete = stageComplete(progress.done, course.slug, course.steps);
          const locked = course.requires && !stageComplete(progress.done, course.requires.slug, course.requires.steps);
          const project = progress.projects[course.slug];
          const review = reviews[course.slug];
          if (!finished && !project && course.requires === undefined) return null;
          return (
            <li key={course.slug} className="surface p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-headline text-lg font-semibold"><Link href={`/learn/${course.slug}`} className="hover:text-primary">{course.title}</Link></h3>
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{course.level}</span>
              </div>
              {locked ? (
                <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground"><Lock className="h-4 w-4" aria-hidden="true" />Unlocks after {course.requires!.title}.</p>
              ) : (
                <>
                  <p className="mt-3 text-sm font-semibold">{complete ? <span className="inline-flex items-center gap-1.5 text-primary"><Check className="h-4 w-4" aria-hidden="true" />All lessons and quizzes complete</span> : `${finished} of ${course.steps.length} steps complete`}</p>
                  <div className="mt-2 h-2 bg-muted" role="progressbar" aria-label={`${course.title} progress`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}><div className="h-full bg-primary" style={{ width: `${percent}%` }} /></div>
                  {course.quizzes.some(quiz => progress.quizzes[stepId(course.slug, quiz.step)] !== undefined) ? (
                    <table className="mt-5 w-full text-left text-sm">
                      <caption className="sr-only">Quiz results for {course.title}</caption>
                      <thead><tr className="border-b border-hairline text-xs text-muted-foreground"><th className="py-2 font-medium">Quiz</th><th className="py-2 text-right font-medium">Best score</th></tr></thead>
                      <tbody>
                        {course.quizzes.map(quiz => {
                          const score = progress.quizzes[stepId(course.slug, quiz.step)];
                          return (
                            <tr key={quiz.step} className="border-b border-hairline">
                              <td className="py-2 pr-3">{quiz.title}</td>
                              <td className="py-2 text-right tabular-nums">{score === undefined ? 'Not taken' : `${score}% ${score >= PASS_PERCENT ? '(passed)' : '(try again)'}`}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  ) : null}
                  <div className="mt-4 text-sm leading-7">
                    <p><span className="font-semibold">Final project:</span> {review ? reviewLabel[review.status] ?? review.status : project ? 'Saved on this device' : 'Not started'}</p>
                    {review?.feedback ? <p className="mt-1 whitespace-pre-wrap text-muted-foreground">Feedback: {review.feedback}</p> : null}
                  </div>
                  <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                    <Link href={`/learn/${course.slug}`} className="underline underline-offset-4">{complete ? 'Review the course' : 'Continue'}</Link>
                    {complete && project ? <Link href={`/learn/${course.slug}/certificate`} className="underline underline-offset-4">Record of completion</Link> : null}
                  </p>
                </>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
