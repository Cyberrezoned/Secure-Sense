import { Award, Flame, ShieldCheck } from 'lucide-react';
import { Stage } from '@/components/three/stage';

import { AccountPanel } from '@/components/learn/account-panel';
import { AuthScene } from '@/components/learn/auth-scene';
import { LearnerResults, type CourseSummary } from '@/components/learn/learner-results';
import { courseSteps, courses, lessonCount, prerequisiteFor } from '@/lib/learn';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = {
  ...pageMetadata('Your Learning Account', 'Sign in or create a free SuleZeen Academy account to save course progress across devices and see your results.', '/learn/account'),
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

const perks = [
  { Icon: Flame, text: 'Earn XP for every lesson and quiz', colour: '#ffba98' },
  { Icon: Award, text: 'Unlock advanced courses and badges', colour: '#ffd166' },
  { Icon: ShieldCheck, text: 'Progress saved on every device', colour: '#7fc0ff' },
];

export default function AccountPage() {
  return (
    <>
      <AuthScene
        intro={
          <div>
            <p className="pt-12 font-code text-xs uppercase tracking-widest text-[#bdf35c] lg:pt-0">SuleZeen Academy / Learning account</p>
            <h1 className="mt-5 text-5xl font-black leading-[1.02] tracking-tight text-[#f4f3eb] sm:text-6xl">Level up your <span className="text-[#bdf35c]">tech skills.</span></h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-[#dfe6d8]">Free courses in AI, data, content creation, cybersecurity, cloud and software. Create an account to keep your progress, results and badges in one place.</p>
            <ul className="mt-8 flex flex-col gap-3">
              {perks.map(({ Icon, text, colour }) => (
                <li key={text} className="flex items-center gap-3 font-semibold text-[#f4f3eb]">
                  <span className="badge-tile h-10 w-10" style={{ background: colour, width: '2.5rem', height: '2.5rem' }}><Icon className="h-5 w-5" aria-hidden="true" /></span>
                  {text}
                </li>
              ))}
            </ul>
            <Stage scene="icon-key" className="mt-6 hidden h-[160px] w-[200px] lg:block" />
          </div>
        }
      >
        <AccountPanel courses={summaries} />
      </AuthScene>
      <div className="shell max-w-3xl pb-16 md:pb-20">
        <LearnerResults courses={summaries} />
      </div>
    </>
  );
}
