import Link from 'next/link';
import { ArrowRight, Lock } from 'lucide-react';

import { JsonLd, breadcrumbs } from '@/components/json-ld';
import { Stage } from '@/components/three/stage';
import { SaveCourse, SavedCourses } from '@/components/learn/save-course';
import { courses, findCourse, lessonCount, studyHours } from '@/lib/learn';
import type { Course } from '@/lib/learn/types';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata(
  'Free Online Tech Courses',
  'Free self-paced courses from SuleZeen Academy in AI, data analytics, content creation, cybersecurity, cloud computing and software development, with advanced courses that unlock as you progress.',
  '/learn',
);

const introductions = courses.filter(course => !course.requires);
const advanced = courses.filter(course => course.requires);

function CourseCard({ course }: { course: Course }) {
  const required = course.requires ? findCourse(course.requires) : undefined;
  return (
    <article data-tilt className="surface flex flex-col p-7 sm:p-9">
      <div className="-mr-3 -mt-3 flex items-start justify-between gap-3">
        <p className="section-index pt-3">{course.level} / Free</p>
        <SaveCourse slug={course.slug} title={course.title} />
      </div>
      <h3 className="mt-5 font-headline text-3xl font-semibold">{course.title}</h3>
      <p className="mt-4 leading-8 text-muted-foreground">{course.tagline}</p>
      {required ? (
        <p className="mt-4 flex items-start gap-2 text-sm font-semibold"><Lock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />Unlocks after {required.title}</p>
      ) : null}
      <p className="mt-5 text-sm">{course.modules.length} modules, {lessonCount(course)} lessons, about {studyHours(course)} hours with activities</p>
      <ul className="mt-6 flex-1 divide-y divide-hairline border-y border-hairline text-sm">
        {course.modules.map(module => <li key={module.slug} className="py-3">{module.title}</li>)}
      </ul>
      <Link href={`/learn/${course.slug}`} className="text-link mt-7">View {course.title}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
    </article>
  );
}

export default function LearnPage() {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@graph': [breadcrumbs({ name: 'Courses', path: '/learn' })] }} />
      <section className="shell editorial-section grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
        <div>
        <p className="section-index">SuleZeen Academy / Online courses</p>
        <h1 className="editorial-title mt-8 max-w-4xl">Learn tech skills at your own pace.</h1>
        <p className="lede mt-8 max-w-2xl">Free courses with short lessons, activities, quizzes and a final project. Start without an account, or sign in to save progress across devices and get your results by email.</p>
        <p className="mt-6 flex flex-wrap gap-6"><Link href="/learn/dashboard" className="text-link">Open learning dashboard<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link><Link href="/learn/account" className="text-link">Your account and results<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></p>
        </div>
        <Stage scene="books" className="h-[280px] sm:h-[340px] lg:h-[420px]" />
      </section>

      <SavedCourses courses={courses.map(({ slug, title }) => ({ slug, title }))} />

      <section className="shell pb-16 md:pb-20" aria-labelledby="intro-courses">
        <h2 id="intro-courses" className="font-headline text-3xl font-semibold">Start here</h2>
        <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">Introduction courses for beginners. Finish one to unlock its advanced course.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {introductions.map(course => <CourseCard key={course.slug} course={course} />)}
        </div>
      </section>

      <section className="shell pb-20 md:pb-24" aria-labelledby="advanced-courses">
        <div className="flex items-center gap-2">
          <Stage scene="icon-cap" className="h-[90px] w-[100px] shrink-0 -ml-3" />
          <h2 id="advanced-courses" className="font-headline text-3xl font-semibold">Advanced courses</h2>
        </div>
        <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">The next stage. Each one opens when you have finished every lesson and quiz in its introduction course.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {advanced.map(course => <CourseCard key={course.slug} course={course} />)}
        </div>
      </section>
    </>
  );
}
