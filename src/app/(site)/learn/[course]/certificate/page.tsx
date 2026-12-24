import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { Stage } from '@/components/three/stage';
import { Certificate } from '@/components/learn/certificate';
import { courseSteps, courses, findCourse } from '@/lib/learn';
import { pageMetadata } from '@/lib/page-metadata';

type CertificatePageProps = { params: Promise<{ course: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => courses.map(course => ({ course: course.slug }));

export async function generateMetadata({ params }: CertificatePageProps): Promise<Metadata> {
  const course = findCourse((await params).course);
  if (!course) return {};
  return {
    ...pageMetadata(`Record of Completion | ${course.title}`, `Print your record of completion for ${course.title}.`, `/learn/${course.slug}/certificate`),
    robots: { index: false, follow: true },
  };
}

export default async function CertificatePage({ params }: CertificatePageProps) {
  const course = findCourse((await params).course);
  if (!course) notFound();

  return (
    <div className="shell max-w-3xl py-10 md:py-14">
      <div className="print:hidden">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground"><Link href={`/learn/${course.slug}`} className="underline underline-offset-4">{course.title}</Link></nav>
        <div className="mt-6 flex items-center justify-between gap-4">
          <h1 className="display-2">Record of completion.</h1>
          <Stage scene="icon-trophy" className="hidden h-[150px] w-[160px] shrink-0 sm:block" />
        </div>
      </div>
      <Certificate course={course.slug} title={course.title} steps={courseSteps(course).map(step => step.slug)} />
    </div>
  );
}
