import { Stage } from '@/components/three/stage';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { ProjectForm } from '@/components/learn/project-form';
import { UnlockGate } from '@/components/learn/unlock-gate';
import { courses, findCourse, prerequisiteFor } from '@/lib/learn';
import { pageMetadata } from '@/lib/page-metadata';

type ProjectPageProps = { params: Promise<{ course: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => courses.map(course => ({ course: course.slug }));

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const course = findCourse((await params).course);
  if (!course) return {};
  return pageMetadata(`Final Project | ${course.title}`, course.project.brief.slice(0, 155), `/learn/${course.slug}/project`);
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const course = findCourse((await params).course);
  if (!course) notFound();
  const { project } = course;

  return (
    <div className="shell max-w-3xl py-10 md:py-14">
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground"><Link href={`/learn/${course.slug}`} className="underline underline-offset-4">{course.title}</Link></nav>
      <div className="mt-8 flex items-start justify-between gap-6">
        <div>
          <p className="section-index">Final project</p>
          <h1 className="display-2 mt-4">{project.title}</h1>
        </div>
        <Stage scene="icon-rocket" className="h-[170px] w-[130px] shrink-0" />
      </div>
      <p className="mt-5 leading-8">{project.brief}</p>
      <h2 className="mt-10 font-headline text-xl font-semibold">Hand in</h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-muted-foreground">{project.deliverables.map(item => <li key={item}>{item}</li>)}</ul>
      <h2 className="mt-10 font-headline text-xl font-semibold">Check your work</h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-muted-foreground">{project.checks.map(item => <li key={item}>{item}</li>)}</ul>
      <UnlockGate requires={prerequisiteFor(course)}><ProjectForm course={course.slug} /></UnlockGate>
      <p className="mt-8"><Link href={`/learn/${course.slug}/certificate`} className="text-link">Record of completion</Link></p>
    </div>
  );
}
