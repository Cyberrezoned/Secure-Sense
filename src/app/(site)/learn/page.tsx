import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { JsonLd, breadcrumbs } from '@/components/json-ld';
import { courses, lessonCount, studyHours } from '@/lib/learn';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata(
  'Free Online AI and Data Courses',
  'Free self-paced courses from SuleZeen Studio: Introduction to AI, Data Science and Analytics with AI, and AI for Content Creation.',
  '/learn',
);

export default function LearnPage() {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@graph': [breadcrumbs({ name: 'Courses', path: '/learn' })] }} />
      <section className="shell editorial-section">
        <p className="section-index">SuleZeen Studio / Online courses</p>
        <h1 className="editorial-title mt-8 max-w-4xl">Learn AI and data at your own pace.</h1>
        <p className="lede mt-8 max-w-2xl">Free courses with short lessons, activities, quizzes and a final project. Start without an account.</p>
        <p className="mt-6 flex flex-wrap gap-6"><Link href="/learn/dashboard" className="text-link">Open learning dashboard<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link><Link href="/learn/account" className="text-link">Your account<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></p>
      </section>

      <section className="shell pb-20 md:pb-24" aria-label="Courses">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {courses.map(course => (
            <article key={course.slug} className="surface flex flex-col p-7 sm:p-9">
              <p className="section-index">{course.level} / Free</p>
              <h2 className="mt-5 font-headline text-3xl font-semibold">{course.title}</h2>
              <p className="mt-4 leading-8 text-muted-foreground">{course.tagline}</p>
              <p className="mt-5 text-sm">{course.modules.length} modules, {lessonCount(course)} lessons, about {studyHours(course)} hours with activities</p>
              <ul className="mt-6 flex-1 divide-y divide-hairline border-y border-hairline text-sm">
                {course.modules.map(module => <li key={module.slug} className="py-3">{module.title}</li>)}
              </ul>
              <Link href={`/learn/${course.slug}`} className="text-link mt-7">View {course.title}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
