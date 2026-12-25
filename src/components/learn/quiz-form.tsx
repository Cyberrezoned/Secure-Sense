'use client';

import Link from 'next/link';
import { useState, useTransition, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { gradeQuiz, type QuizResult } from '@/lib/learn/actions';
import { useProgress, writeProgress } from '@/lib/learn/progress';
import { PASS_PERCENT, stepId } from '@/lib/learn/rules';

export function QuizForm({ course, module, step, questions, nextHref, nextLabel }: {
  course: string;
  module: string;
  step: string;
  questions: Array<{ q: string; options: string[] }>;
  nextHref: string;
  nextLabel: string;
}) {
  const [answers, setAnswers] = useState<number[]>(() => questions.map(() => -1));
  const [result, setResult] = useState<QuizResult | null>(null);
  const [pending, start] = useTransition();
  const best = useProgress().quizzes[stepId(course, step)];
  const graded = result && 'results' in result ? result : null;

  function submit(event: FormEvent) {
    event.preventDefault();
    start(async () => {
      try {
        const next = await gradeQuiz(course, module, answers);
        setResult(next);
        if ('results' in next) {
          const id = stepId(course, step);
          writeProgress(current => ({
            ...current,
            quizzes: { ...current.quizzes, [id]: Math.max(next.score, current.quizzes[id] ?? 0) },
            done: next.passed ? [...new Set([...current.done, id])] : current.done,
          }));
        }
      } catch {
        setResult({ error: 'We could not check your answers. Check your connection and try again.' });
      }
    });
  }

  return (
    <form onSubmit={submit} className="mt-8">
      <p className="text-sm text-muted-foreground">Pass mark {PASS_PERCENT}%. You can try again.{best !== undefined ? ` Your best score: ${best}%.` : ''}</p>
      {questions.map((question, index) => (
        <fieldset key={question.q} className="mt-8 border-t border-hairline pt-6">
          <legend className="float-left w-full font-semibold leading-7">{index + 1}. {question.q}</legend>
          <div className="clear-both pt-3">
            {question.options.map((option, choice) => (
              <label key={option} className="mt-2 flex cursor-pointer items-start gap-3 border border-hairline p-3 text-sm leading-6 has-[:checked]:border-primary has-[:checked]:bg-primary/10">
                <input
                  type="radio"
                  className="mt-1"
                  name={`q${index}`}
                  checked={answers[index] === choice}
                  onChange={() => {
                    setAnswers(current => current.map((value, position) => position === index ? choice : value));
                    setResult(null);
                  }}
                />
                {option}
              </label>
            ))}
          </div>
          {graded ? (
            <p className="mt-3 text-sm leading-7">
              <strong>{graded.results[index].correct ? 'Correct.' : 'Not quite.'}</strong> {graded.results[index].why ?? 'Look back at this module’s lessons and try again.'}
            </p>
          ) : null}
        </fieldset>
      ))}
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg" disabled={pending || answers.includes(-1)} data-progress={pending || undefined} className="progress-button data-[progress]:opacity-100">{pending ? 'Checking…' : 'Check my answers'}</Button>
        {graded?.passed ? <Button asChild size="lg" variant="outline"><Link href={nextHref}>{nextLabel}</Link></Button> : null}
      </div>
      <p className="mt-4 text-sm font-semibold" role="status">
        {graded ? `You scored ${graded.score}%. ${graded.passed ? 'Passed.' : 'Not passed yet.'}` : result && 'error' in result ? result.error : ''}
      </p>
    </form>
  );
}
