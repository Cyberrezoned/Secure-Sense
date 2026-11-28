'use client';

import Link from 'next/link';
import { Check, Circle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useProgress } from '@/lib/learn/progress';
import { stepId } from '@/lib/learn/rules';

type OutlineModule = { title: string; summary: string; steps: Array<{ slug: string; title: string; minutes?: number }> };

export function CourseOutline({ course, modules }: { course: string; modules: OutlineModule[] }) {
  const progress = useProgress();
  const steps = modules.flatMap(module => module.steps);
  const isDone = (slug: string) => progress.done.includes(stepId(course, slug));
  const completed = steps.filter(step => isDone(step.slug)).length;
  const next = steps.find(step => !isDone(step.slug));
  const percent = Math.round((completed / steps.length) * 100);

  return (
    <div>
      <div className="surface flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">{completed} of {steps.length} steps complete</p>
          <div className="mt-3 h-2 max-w-md bg-muted" role="progressbar" aria-label="Course progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}>
            <div className="h-full bg-primary" style={{ width: `${percent}%` }} />
          </div>
        </div>
        <Button asChild size="lg">
          <Link href={next ? `/learn/${course}/${next.slug}` : `/learn/${course}/project`}>
            {completed === 0 ? 'Start the course' : next ? 'Continue' : 'Go to the project'}
          </Link>
        </Button>
      </div>

      <ol className="mt-10 border-t border-hairline">
        {modules.map((module, index) => (
          <li key={module.title} className="grid gap-5 border-b border-hairline py-8 md:grid-cols-[1fr_1.4fr] md:gap-10">
            <div>
              <p className="section-index">Module {index + 1}</p>
              <h3 className="mt-3 font-headline text-2xl font-semibold">{module.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{module.summary}</p>
            </div>
            <ul>
              {module.steps.map(step => (
                <li key={step.slug}>
                  <Link href={`/learn/${course}/${step.slug}`} className="flex items-center gap-3 border-b border-hairline py-3 text-sm hover:text-primary">
                    {isDone(step.slug) ? <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" /> : <Circle className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />}
                    <span className="min-w-0 flex-1">{step.title}{isDone(step.slug) ? <span className="sr-only">, completed</span> : null}</span>
                    <span className="shrink-0 text-xs text-muted-foreground">{step.minutes ? `${step.minutes} min` : 'Quiz'}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
