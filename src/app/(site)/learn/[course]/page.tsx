import { Stage } from '@/components/three/stage';
import { SaveCourse } from '@/components/learn/save-course';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { JsonLd, breadcrumbs } from '@/components/json-ld';
import { CourseOutline } from '@/components/learn/course-outline';
import { UnlockGate } from '@/components/learn/unlock-gate';
import { ShareLinks } from '@/components/share-links';
import { courseSteps, courses, findCourse, lessonCount, prerequisiteFor, studyHours } from '@/lib/learn';
import { pageMetadata } from '@/lib/page-metadata';
import { SITE_URL } from '@/lib/site';

type CoursePageProps = { params: Promise<{ course: string }> };

export const generateStaticParams = () => courses.map(course => ({ course: course.slug }));

export async function generateMetadata({ params }: CoursePageProps): Promise<Metadata> {
  const course = findCourse((await params).course);
  return course ? pageMetadata(`${course.title}: Free Course`, course.tagline, `/learn/${course.slug}`) : {};
}

/** A 3D badge for the course topic. Content courses are checked first, since their slugs also mention AI. */
function courseBadge(slug: string) {
  if (slug.includes('content')) return 'icon-camera' as const;
  if (slug.includes('data')) return 'icon-chart' as const;
  if (slug.includes('cyber')) return 'icon-shield' as const;
  if (slug.includes('cloud')) return 'icon-cloud' as const;
  if (slug.includes('software')) return 'icon-laptop' as const;
  return 'icon-robot' as const;
}

export default async function CoursePage({ params }: CoursePageProps) {
  const course = findCourse((await params).course);
  if (!course) notFound();

  const path = `/learn/${course.slug}`;
  const steps = courseSteps(course);
  const requires = prerequisiteFor(course);

  return (
    <div className="shell py-14 md:py-20">
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@graph': [
          breadcrumbs({ name: 'Courses', path: '/learn' }, { name: course.title, path }),
          {
            '@type': 'Course',
            name: course.title,
            description: course.summary,
            url: `${SITE_URL}${path}`,
            educationalLevel: course.level,
            isAccessibleForFree: true,
            teaches: course.outcomes,
            provider: { '@id': `${SITE_URL}/#organization` },
          },
        ],
      }} />

      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground"><Link href="/learn" className="underline underline-offset-4">Courses</Link></nav>
      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,48rem)_1fr] lg:items-center">
      <header className="max-w-3xl">
        <div className="flex items-start gap-2">
          <h1 className="display-1">{course.title}</h1>
          <SaveCourse slug={course.slug} title={course.title} />
        </div>
        <p className="lede mt-5">{course.summary}</p>
        {requires ? <p className="mt-5 text-sm font-semibold">Advanced course. Opens after you finish <Link href={`/learn/${requires.slug}`} className="underline underline-offset-4">{requires.title}</Link>.</p> : null}
        <p className="mt-5 text-sm">{course.level}. Free. {lessonCount(course)} lessons, about {studyHours(course)} hours with activities. {course.audience}</p>
      </header>
      <Stage scene={courseBadge(course.slug)} className="h-[200px] w-[220px] lg:h-[260px] lg:w-full" />
      </div>

      <div className="mt-12 grid gap-10 border-y border-hairline py-10 md:grid-cols-2">
        <section>
          <h2 className="font-headline text-xl font-semibold">What you will be able to do</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-muted-foreground">{course.outcomes.map(item => <li key={item}>{item}</li>)}</ul>
        </section>
        <section>
          <h2 className="font-headline text-xl font-semibold">What you need</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-muted-foreground">{course.prerequisites.map(item => <li key={item}>{item}</li>)}</ul>
          <p className="mt-5 text-sm leading-7 text-muted-foreground">Finish every lesson and quiz and save your project to print a record of completion. It is not a professional certification.</p>
        </section>
      </div>

      <div className="mt-12">
        <h2 className="mb-6 font-headline text-2xl font-semibold">Course contents</h2>
        <UnlockGate requires={requires}>
        <CourseOutline
          course={course.slug}
          modules={course.modules.map(module => ({
            title: module.title,
            summary: module.summary,
            steps: steps.filter(step => step.module === module.slug).map(({ slug, title, minutes }) => ({ slug, title, minutes })),
          }))}
        />
        </UnlockGate>
      </div>

      <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
        <Link href={`${path}/project`} className="text-link">Final project</Link>
        <Link href={`${path}/certificate`} className="text-link">Record of completion</Link>
      </div>
      <div className="mt-12 max-w-3xl"><ShareLinks path={path} title={`${course.title}: a free course from SuleZeen Academy`} /></div>
    </div>
  );
}
