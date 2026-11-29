'use client';

import Link from 'next/link';
import { Lock } from 'lucide-react';
import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { useProgress } from '@/lib/learn/progress';
import { stageComplete, stepId } from '@/lib/learn/rules';

export type Prerequisite = { slug: string; title: string; steps: string[] };

/**
 * Advanced courses open once the learner has finished the introduction.
 * This is a learning path, not access control: the lessons are free and public.
 */
export function UnlockGate({ requires, children }: { requires?: Prerequisite; children: ReactNode }) {
  const { done } = useProgress();
  if (!requires || stageComplete(done, requires.slug, requires.steps)) return <>{children}</>;
  const finished = requires.steps.filter(step => done.includes(stepId(requires.slug, step))).length;
  const percent = Math.round((finished / requires.steps.length) * 100);
  return (
    <div className="surface mt-10 p-6 sm:p-8">
      <p className="flex items-center gap-2 font-semibold"><Lock className="h-4 w-4" aria-hidden="true" />Unlocks after {requires.title}</p>
      <p className="mt-3 leading-7 text-muted-foreground">Finish every lesson and quiz in {requires.title} to open this course. Progress counts whether you are signed in or not.</p>
      <p className="mt-5 text-sm font-semibold">{finished} of {requires.steps.length} steps complete</p>
      <div className="mt-2 h-2 max-w-md bg-muted" role="progressbar" aria-label={`${requires.title} progress`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}>
        <div className="h-full bg-primary" style={{ width: `${percent}%` }} />
      </div>
      <Button asChild className="mt-6"><Link href={`/learn/${requires.slug}`}>{finished ? 'Continue' : 'Start'} {requires.title}</Link></Button>
    </div>
  );
}
