import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

import { Stage } from '@/components/three/stage';
import { LessonBody } from '@/components/learn/lesson-body';
import { LessonComplete } from '@/components/learn/lesson-complete';
import { QuizForm } from '@/components/learn/quiz-form';
import { UnlockGate } from '@/components/learn/unlock-gate';
import { courseSteps, courses, findCourse, prerequisiteFor } from '@/lib/learn';
import { pageMetadata } from '@/lib/page-metadata';

type StepPageProps = { params: Promise<{ course: string; step: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  courses.flatMap(course => courseSteps(course).map(step => ({ course: course.slug, step: step.slug })));

async function resolve(params: StepPageProps['params']) {
  const { course: courseSlug, step: stepSlug } = await params;
  const course = findCourse(courseSlug);
  if (!course) return null;
  const steps = courseSteps(course);
  const index = steps.findIndex(step => step.slug === stepSlug);
  if (index < 0) return null;
  const step = steps[index];
  const courseModule = course.modules.find(item => item.slug === step.module)!;
  return { course, steps, index, step, courseModule, lesson: courseModule.lessons.find(item => item.slug === step.slug) };
}

export async function generateMetadata({ params }: StepPageProps): Promise<Metadata> {
  const found = await resolve(params);
  if (!found) return {};
  const { course, step, lesson, courseModule } = found;
  const description = lesson
    ? `${lesson.takeaways[0]} A lesson from the free ${course.title} course.`
    : `Check what you learned about ${courseModule.title.toLowerCase()} in the free ${course.title} course.`;
  const metadata = pageMetadata(`${step.title} | ${course.title}`, description, `/learn/${course.slug}/${step.slug}`);
  // Quizzes are practice screens, not search results.
  return lesson ? metadata : { ...metadata, robots: { index: false, follow: true } };
}

export default async function StepPage({ params }: StepPageProps) {
  const found = await resolve(params);
  if (!found) notFound();
  const { course, steps, index, step, courseModule, lesson } = found;

  const base = `/learn/${course.slug}`;
  const next = steps[index + 1];
  const nextHref = next ? `${base}/${next.slug}` : `${base}/project`;
  const nextLabel = !next ? 'Go to the project' : next.kind === 'quiz' ? 'Take the quiz' : 'Next lesson';
  const previous = steps[index - 1];

  return (
    <div className="shell max-w-3xl py-10 md:py-14">
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <Link href={base} className="inline-flex items-center gap-2 underline underline-offset-4"><ArrowLeft className="h-4 w-4" aria-hidden="true" />{course.title}</Link>
      </nav>
      <header className="mt-6 flex items-end justify-between gap-4 border-b border-hairline pb-6">
        <div>
        <p className="section-index">{courseModule.title} / Step {index + 1} of {steps.length}</p>
        <h1 className="display-2 mt-4">{step.title}</h1>
        {lesson ? <p className="mt-3 text-sm text-muted-foreground">About {lesson.minutes} minutes</p> : null}
        </div>
        {/* A lightbulb for lessons, a clipboard for quizzes. */}
        <Stage scene={lesson ? 'icon-bulb' : 'icon-clipboard'} className="hidden h-[150px] w-[160px] shrink-0 sm:block" />
      </header>

      <UnlockGate requires={prerequisiteFor(course)}>
      {lesson ? (
        <article>
          <LessonBody body={lesson.body} />
          <section className="surface mt-10 p-6">
            <h2 className="font-headline text-xl font-semibold">Activity</h2>
            <p className="mt-3 leading-8">{lesson.activity}</p>
          </section>
          <section className="mt-10">
            <h2 className="font-headline text-xl font-semibold">Key points</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-muted-foreground">{lesson.takeaways.map(item => <li key={item}>{item}</li>)}</ul>
          </section>
          <LessonComplete key={step.slug} course={course.slug} step={step.slug} nextHref={nextHref} nextLabel={nextLabel} />
        </article>
      ) : (
        // Only the questions and options are passed to the browser, never the answers.
        <QuizForm
          key={step.slug}
          course={course.slug}
          module={courseModule.slug}
          step={step.slug}
          questions={courseModule.quiz.map(({ q, options }) => ({ q, options }))}
          nextHref={nextHref}
          nextLabel={next ? 'Continue' : 'Go to the project'}
        />
      )}
      </UnlockGate>

      {previous ? (
        <p className="mt-10 border-t border-hairline pt-5 text-sm">
          <Link href={`${base}/${previous.slug}`} className="underline underline-offset-4">Previous: {previous.title}</Link>
        </p>
      ) : null}
    </div>
  );
}
