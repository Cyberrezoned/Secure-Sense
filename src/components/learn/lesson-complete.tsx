'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useProgress, writeProgress } from '@/lib/learn/progress';
import { stepId } from '@/lib/learn/rules';

export function LessonComplete({ course, step, nextHref, nextLabel }: { course: string; step: string; nextHref: string; nextLabel: string }) {
  const router = useRouter();
  const done = useProgress().done.includes(stepId(course, step));

  function complete() {
    writeProgress(current => ({ ...current, done: [...new Set([...current.done, stepId(course, step)])] }));
    router.push(nextHref);
  }

  return (
    <div className="mt-10 flex flex-wrap items-center gap-4">
      <Button size="lg" onClick={complete}>{done ? nextLabel : 'Mark complete and continue'}</Button>
      {done ? <p className="text-sm text-muted-foreground">You have completed this lesson.</p> : null}
    </div>
  );
}
