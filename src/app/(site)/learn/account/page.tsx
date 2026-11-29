import { AccountPanel } from '@/components/learn/account-panel';
import { LearnerResults, type CourseSummary } from '@/components/learn/learner-results';
import { courseSteps, courses, lessonCount, prerequisiteFor } from '@/lib/learn';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = {
  ...pageMetadata('Your Learning Account', 'Sign in to keep your SuleZeen course progress across devices and see your results.', '/learn/account'),
  robots: { index: false, follow: true },
};

// Only titles and step names go to the browser; quiz answers stay on the server.
const summaries: CourseSummary[] = courses.map(course => {
  const steps = courseSteps(course);
  return {
    slug: course.slug,
    title: course.title,
    level: course.level,
    requires: prerequisiteFor(course),
    steps: steps.map(step => step.slug),
    lessons: lessonCount(course),
    quizzes: steps.filter(step => step.kind === 'quiz').map(step => ({ step: step.slug, title: step.title.replace(/^Quiz: /, '') })),
  };
});

export default function AccountPage() {
  return (
    <div className="shell max-w-3xl py-14 md:py-20">
      <h1 className="display-1">Your account.</h1>
      <p className="lede mt-5">Keep your course progress across devices, see your quiz results and project reviews, and get emails about your progress.</p>
      <AccountPanel />
      <LearnerResults courses={summaries} />
    </div>
  );
}
