'use client';

import { motion } from 'motion/react';
import { BarChart3, BookOpen, Brain, Clapperboard, Cloud, Code2, ShieldCheck, Star, type LucideIcon } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';
import { useProgress } from '@/lib/learn/progress';
import { PASS_PERCENT, stageComplete } from '@/lib/learn/rules';
import type { CourseSummary } from './learner-results';

/** Each course's badge colour and icon, matched by words in its address. */
const looks: Array<{ match: string; Icon: LucideIcon; colour: string }> = [
  { match: 'cyber', Icon: ShieldCheck, colour: '#7fc0ff' },
  { match: 'cloud', Icon: Cloud, colour: '#9ee6d8' },
  { match: 'software', Icon: Code2, colour: '#bdf35c' },
  { match: 'data', Icon: BarChart3, colour: '#ffd166' },
  { match: 'content', Icon: Clapperboard, colour: '#ffba98' },
  { match: 'ai', Icon: Brain, colour: '#d8c8f5' },
];
export const courseLook = (slug: string) => looks.find(look => slug.includes(look.match)) ?? { Icon: BookOpen, colour: '#bdf35c' };

const XP_PER_LEVEL = 250;

/**
 * A game-style summary of real progress: lessons, quizzes passed, projects
 * saved and courses finished earn XP; nothing here is invented.
 */
export function PlayerCard({ email, courses }: { email: string; courses: CourseSummary[] }) {
  const progress = useProgress();
  const still = usePrefersReducedMotion();
  const quizSteps = new Set(courses.flatMap(course => course.quizzes.map(quiz => `${course.slug}/${quiz.step}`)));
  const lessons = progress.done.filter(id => !quizSteps.has(id)).length;
  const quizzes = Object.entries(progress.quizzes).filter(([, score]) => score >= PASS_PERCENT).length;
  const projects = Object.keys(progress.projects).length;
  const finished = courses.filter(course => stageComplete(progress.done, course.slug, course.steps));
  const xp = lessons * 10 + quizzes * 25 + projects * 50 + finished.length * 100;
  const level = Math.floor(xp / XP_PER_LEVEL) + 1;
  const intoLevel = xp % XP_PER_LEVEL;
  const name = progress.name.trim() || email.split('@')[0];

  return (
    <div>
      <div className="flex items-center gap-4">
        <motion.div
          className="badge-tile shrink-0 text-xl font-black"
          style={{ background: '#bdf35c', width: '3.75rem', height: '3.75rem' }}
          initial={still ? false : { rotate: -20, scale: 0.6 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 220, damping: 12 }}
          aria-hidden="true"
        >
          {name.charAt(0).toUpperCase()}
        </motion.div>
        <div className="min-w-0">
          <p className="truncate text-lg font-black">{name}</p>
          <p className="flex items-center gap-1.5 text-sm font-bold text-[#526054]"><Star className="h-4 w-4 fill-[#ffd166] text-[#c79a2e]" aria-hidden="true" />Level {level} learner</p>
        </div>
      </div>

      <div className="mt-5">
        <div className="flex justify-between text-xs font-bold text-[#526054]"><span>{xp} XP</span><span>{XP_PER_LEVEL - intoLevel} XP to level {level + 1}</span></div>
        <div className="xp-bar mt-1.5" role="progressbar" aria-label="Progress to next level" aria-valuemin={0} aria-valuemax={XP_PER_LEVEL} aria-valuenow={intoLevel}>
          <motion.div className="xp-fill" initial={still ? false : { width: 0 }} animate={{ width: `${(intoLevel / XP_PER_LEVEL) * 100}%` }} transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }} />
        </div>
      </div>

      <dl className="mt-5 grid grid-cols-3 gap-2 text-center">
        {[['Lessons', lessons], ['Quizzes passed', quizzes], ['Courses done', finished.length]].map(([label, value]) => (
          <div key={label} className="rounded-xl bg-[#f0f2ec] px-2 py-3">
            <dt className="text-[0.6875rem] font-bold uppercase tracking-wide text-[#526054]">{label}</dt>
            <dd className="mt-1 text-xl font-black tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-5 text-sm font-bold">Course badges</p>
      <ul className="mt-2 flex flex-wrap gap-2" aria-label="Course badges">
        {courses.filter(course => !course.requires).map((course, index) => {
          const earned = finished.includes(course);
          const { Icon, colour } = courseLook(course.slug);
          return (
            <motion.li
              key={course.slug}
              className={`badge-tile ${earned ? '' : 'badge-locked'}`}
              style={earned ? { background: colour } : undefined}
              title={`${course.title}${earned ? ': earned' : ': not yet earned'}`}
              initial={still ? false : { opacity: 0, y: 12, rotateY: 90 }}
              animate={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ delay: 0.3 + index * 0.08, type: 'spring', stiffness: 200, damping: 16 }}
            >
              <Icon className="h-6 w-6" aria-hidden="true" />
              <span className="sr-only">{course.title}: {earned ? 'earned' : 'not yet earned'}</span>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
