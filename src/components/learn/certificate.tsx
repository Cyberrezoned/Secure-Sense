'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useProgress, writeProgress } from '@/lib/learn/progress';
import { stepId } from '@/lib/learn/rules';

export function Certificate({ course, title, steps }: { course: string; title: string; steps: string[] }) {
  const progress = useProgress();
  const remaining = steps.filter(step => !progress.done.includes(stepId(course, step))).length;
  const project = progress.projects[course];

  if (remaining > 0 || !project) {
    return (
      <div className="surface mt-10 p-6">
        <h2 className="font-headline text-2xl font-semibold">Not ready yet.</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-muted-foreground">
          {remaining > 0 ? <li>{remaining} lessons or quizzes still to complete.</li> : null}
          {!project ? <li>Your final project has not been saved.</li> : null}
        </ul>
        <Button asChild className="mt-6"><Link href={`/learn/${course}`}>Back to the course</Link></Button>
      </div>
    );
  }

  const completed = new Date(project.submittedAt).toLocaleDateString('en-GB', { dateStyle: 'long' });

  return (
    <div className="mt-10">
      <div className="max-w-sm space-y-2 print:hidden">
        <Label htmlFor="learner-name">Name on your certificate</Label>
        <Input id="learner-name" maxLength={80} value={progress.name} onChange={event => {
          const name = event.target.value;
          writeProgress(current => ({ ...current, name }));
        }} />
      </div>
      <div className="certificate mt-8 border-2 border-primary p-8 text-center sm:p-14">
        <p className="section-index">SuleZeen Academy</p>
        <p className="mt-8 font-headline text-3xl font-semibold sm:text-4xl">Record of completion</p>
        <p className="mt-8 text-muted-foreground">This records that</p>
        <p className="mt-3 break-words font-headline text-2xl font-semibold sm:text-3xl">{progress.name.trim() || 'Your name'}</p>
        <p className="mt-6 text-muted-foreground">completed the self-paced course</p>
        <p className="mt-3 font-headline text-xl font-semibold sm:text-2xl">{title}</p>
        <p className="mt-6 text-sm text-muted-foreground">{completed}</p>
        <p className="mx-auto mt-10 max-w-md text-xs leading-6 text-muted-foreground">Lessons, quizzes and a self-submitted project. This is not a professional certification or an accredited qualification, and identity has not been verified.</p>
      </div>
      <Button className="mt-6 print:hidden" onClick={() => window.print()} disabled={!progress.name.trim()}>Print or save as PDF</Button>
    </div>
  );
}
