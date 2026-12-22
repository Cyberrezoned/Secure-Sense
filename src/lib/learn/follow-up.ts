// Server only: uses the Supabase service role key.
import { getHeadlines, type NewsStory } from '@/lib/news';
import { courseSteps, courses, findCourse } from './index';
import { sendLearnerMail, type LearnerMessage } from './mail';
import { normalise, type Progress } from './progress-shape';
import { PASS_PERCENT, stageComplete, stepId } from './rules';
import { service } from './server';
import { learnerStats, XP_PER_LEVEL, type StatsCourse } from './stats';
import type { Course } from './types';

type User = { id: string; email?: string; email_confirmed_at?: string | null };
type ProgressRow = { user_id: string; data: unknown; updated_at: string };
type Submission = { id: string; user_id: string; course: string; status: string; feedback: string | null };
type Sent = { user_id: string; kind: string; sent_at: string };
type Topic = 'cyber' | 'studio';
type Plan = { kinds: string[]; message: LearnerMessage };
export type Context = {
  user: { id: string; email: string };
  progress: Progress;
  updatedAt: number | null;
  submissions: Submission[];
  sent: Map<string, number>;
  now: number;
  news: Record<Topic, NewsStory[]>;
};

const DAY = 24 * 60 * 60 * 1000;
/** Keep each run small: Zoho limits sending, and a function has a time limit. */
const MAX_PER_RUN = 40;
const PARALLEL = 4;
/** Quiet days before a progress reminder, and the gap between reminders. */
const REMIND_AFTER_DAYS = 5;
const REMIND_EVERY_DAYS = 7;

const statsCourses: StatsCourse[] = courses.map(course => {
  const steps = courseSteps(course);
  return { slug: course.slug, steps: steps.map(step => step.slug), quizSteps: steps.filter(step => step.kind === 'quiz').map(step => step.slug) };
});

const encouragements = [
  'Small steps add up. Fifteen minutes today keeps your momentum going.',
  'You have already done the hardest part: starting. The next lesson is a short one.',
  'Every lesson you finish is a skill you keep. Pick up where you left off.',
  'Consistency beats cramming. One lesson a day finishes a course in a few weeks.',
  'You are closer than you think. Your next step is waiting for you.',
];

function hash(text: string) {
  let value = 0;
  for (let i = 0; i < text.length; i++) value = (value * 31 + text.charCodeAt(i)) >>> 0;
  return value;
}

function isoWeek(time: number) {
  const date = new Date(time);
  const day = (date.getUTCDay() + 6) % 7;
  date.setUTCDate(date.getUTCDate() - day + 3);
  const firstThursday = new Date(Date.UTC(date.getUTCFullYear(), 0, 4));
  const week = 1 + Math.round(((date.getTime() - firstThursday.getTime()) / DAY - 3 + ((firstThursday.getUTCDay() + 6) % 7)) / 7);
  return `${date.getUTCFullYear()}-W${String(week).padStart(2, '0')}`;
}

/** Where a learner stands in one course. */
function courseState(course: Course, progress: Progress) {
  const steps = courseSteps(course);
  const isDone = (slug: string) => progress.done.includes(stepId(course.slug, slug));
  const finished = steps.filter(step => isDone(step.slug)).length;
  const modulesDone = course.modules.filter(module => steps.filter(step => step.module === module.slug).every(step => isDone(step.slug)));
  const next = steps.find(step => !isDone(step.slug));
  const nextLesson = next && course.modules.flatMap(module => module.lessons).find(lesson => lesson.slug === next.slug);
  return {
    steps,
    finished,
    percent: Math.round((finished / steps.length) * 100),
    started: finished > 0,
    complete: stageComplete(progress.done, course.slug, steps.map(step => step.slug)),
    modulesDone,
    next,
    nextLesson,
    nextModule: next && course.modules.find(module => module.slug === next.module),
  };
}

const topicFor = (slug: string): Topic => (slug.includes('cyber') ? 'cyber' : 'studio');

function headlines(context: Context, topics: Topic[], count: number) {
  const seen = new Set<string>();
  const stories = topics.flatMap(topic => context.news[topic].slice(0, count + 2))
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
    .filter(story => !seen.has(story.url) && seen.add(story.url))
    .slice(0, count);
  return stories.map(story => ({
    title: story.title,
    href: story.url,
    meta: `${story.publisher} · ${new Date(story.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}`,
  }));
}

const count = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

function statsLine(progress: Progress) {
  const stats = learnerStats(progress, statsCourses);
  return {
    stats,
    line: `Level ${stats.level} learner · ${stats.xp} XP · ${count(stats.lessons, 'lesson')} · ${count(stats.quizzes, 'quiz', 'quizzes')} passed · ${count(stats.finished.length, 'course')} finished`,
    toNext: `${XP_PER_LEVEL - stats.intoLevel} XP to level ${stats.level + 1}`,
  };
}

/** Pick the single most useful email for a learner right now, in stage order, or nothing. */
export function nextPlan(context: Context): Plan | null {
  const { user, progress, sent, now, submissions } = context;
  const base = { to: user.email, userId: user.id };
  const states = courses.map(course => ({ course, state: courseState(course, progress) }));

  // 1. Welcome, once, before anything else.
  if (!sent.has('welcome')) {
    return { kinds: ['welcome'], message: {
      ...base,
      subject: 'Welcome to SuleZeen Academy courses',
      heading: 'Welcome. Your course account is ready.',
      preheader: 'Your progress now saves to your account, on any device.',
      paragraphs: [
        'Your progress now saves to your account, so you can pick up on your phone where you left off on your laptop.',
        'How the courses work:',
        '- Read each short lesson and try the activity\n- Pass each module quiz with 70% or more\n- Save a final project to print a record of completion\n- Finish an introduction course to unlock its advanced course',
        'We will email you as you clear each stage, with your results and what comes next, plus a short weekly roundup of news from the fields you are learning.',
      ],
      action: { label: 'Choose a course', href: '/learn' },
      note: 'Courses cover AI, data analytics, content creation, cybersecurity, cloud computing and software development. They are free.',
    } };
  }

  // 2. Project review results.
  for (const item of submissions) {
    if (item.status !== 'passed' && item.status !== 'needs_work') continue;
    const kind = `review:${item.id}:${item.status}`;
    if (sent.has(kind)) continue;
    const title = findCourse(item.course)?.title ?? item.course;
    const passed = item.status === 'passed';
    return { kinds: [kind], message: {
      ...base,
      subject: passed ? `Your ${title} project passed` : `Feedback on your ${title} project`,
      heading: passed ? 'Your project passed.' : 'Your project needs a little more work.',
      preheader: passed ? `We reviewed your ${title} project. Your record of completion is ready.` : `We reviewed your ${title} project and left feedback.`,
      paragraphs: [
        passed ? `Good news: we reviewed your final project for ${title} and it passed. +${50} XP is already on your profile.` : `We reviewed your final project for ${title}. It needs some more work before it passes.`,
        ...(item.feedback ? [`Reviewer feedback:\n${item.feedback}`] : []),
        passed ? 'You can now print your record of completion from the course page.' : 'Update your project, then save it again from the project page. We will review it again.',
      ],
      action: { label: passed ? 'Open your record of completion' : 'Open the project', href: `/learn/${item.course}/${passed ? 'certificate' : 'project'}` },
    } };
  }

  // 3. Course complete, with every quiz result and what it unlocks.
  for (const { course, state } of states) {
    const kind = `complete:${course.slug}`;
    if (sent.has(kind) || !state.complete) continue;
    const scores = state.steps.filter(step => step.kind === 'quiz').map(step => {
      const score = progress.quizzes[stepId(course.slug, step.slug)] ?? 0;
      return `- ${step.title.replace(/^Quiz: /, '')}: ${score}%${score >= PASS_PERCENT ? '' : ' (below the pass mark)'}`;
    });
    const unlocked = courses.filter(item => item.requires === course.slug);
    const hasProject = Boolean(progress.projects[course.slug]);
    const { line } = statsLine(progress);
    return {
      // Covers this course's stage emails too, so they are never sent late.
      kinds: [kind, `start:${course.slug}`, ...course.modules.map(module => `module:${course.slug}/${module.slug}`)],
      message: {
        ...base,
        subject: `You finished ${course.title}`,
        heading: 'Course complete. Well done.',
        preheader: `Your quiz results for ${course.title}${unlocked.length ? `, and ${unlocked[0].title} is now open` : ''}.`,
        paragraphs: [
          `You have completed every lesson and quiz in ${course.title}.`,
          'Your quiz results:',
          scores.join('\n'),
          `Your profile now: ${line}.`,
          hasProject ? 'Your final project is saved. If you sent it for review, we will email you when it has been checked.' : 'One step left for your record of completion: save your final project.',
          ...(unlocked.length ? [`You have also unlocked ${unlocked.map(item => item.title).join(' and ')}.`] : []),
        ],
        action: hasProject && unlocked[0]
          ? { label: `Start ${unlocked[0].title}`, href: `/learn/${unlocked[0].slug}` }
          : { label: hasProject ? 'Open your results' : 'Do the final project', href: hasProject ? '/learn/account' : `/learn/${course.slug}/project` },
      },
    };
  }

  // 4. Stage cleared: every module finished since the last stage email.
  const cleared = states.flatMap(({ course, state }) => state.complete ? [] : state.modulesDone
    .filter(module => !sent.has(`module:${course.slug}/${module.slug}`))
    .map(module => ({ course, state, module })));
  if (cleared.length) {
    const lines = cleared.map(({ course, module }) => {
      const index = course.modules.findIndex(item => item.slug === module.slug) + 1;
      const score = progress.quizzes[stepId(course.slug, `quiz-${module.slug}`)];
      return `- ${course.title}, module ${index} of ${course.modules.length}: ${module.title}${score !== undefined ? ` (quiz ${score}%)` : ''}`;
    });
    const latest = cleared[cleared.length - 1];
    const { line, toNext } = statsLine(progress);
    const preview = latest.state.nextLesson?.takeaways[0];
    return {
      kinds: [...cleared.map(({ course, module }) => `module:${course.slug}/${module.slug}`), ...cleared.map(({ course }) => `start:${course.slug}`)],
      message: {
        ...base,
        subject: cleared.length === 1 ? `Stage cleared: ${latest.module.title}` : `${cleared.length} stages cleared in your courses`,
        heading: 'Stage cleared!',
        preheader: `${latest.course.title} is now ${latest.state.percent}% complete.`,
        paragraphs: [
          cleared.length === 1 ? 'You finished a module and passed its quiz:' : 'You finished these modules and passed their quizzes:',
          lines.join('\n'),
          `${latest.course.title} is now ${latest.state.percent}% complete. ${line}. ${toNext}.`,
          ...(latest.state.nextModule ? [`Up next: ${latest.state.nextModule.title}. ${latest.state.nextModule.summary}`] : []),
          ...(preview ? [`A taste of your next lesson: ${preview}`] : []),
        ],
        action: latest.state.next
          ? { label: 'Start the next module', href: `/learn/${latest.course.slug}/${latest.state.next.slug}` }
          : { label: 'Open the course', href: `/learn/${latest.course.slug}` },
      },
    };
  }

  // 5. A great start: the first lesson of a new course.
  for (const { course, state } of states) {
    if (!state.started || state.complete || sent.has(`start:${course.slug}`)) continue;
    const firstModule = course.modules[0];
    return { kinds: [`start:${course.slug}`], message: {
      ...base,
      subject: `Great start on ${course.title}`,
      heading: 'Great start. Keep going!',
      preheader: `You are ${state.percent}% into ${course.title}.`,
      paragraphs: [
        `You have started ${course.title} and you are already ${state.percent}% of the way through.`,
        `Finish "${firstModule.title}" and pass its quiz to clear your first stage. Every lesson earns 10 XP, every quiz you pass earns 25.`,
        'What this course covers:',
        course.modules.map((module, index) => `- Module ${index + 1}: ${module.title}`).join('\n'),
      ],
      action: state.next ? { label: `Continue: ${state.next.title}`, href: `/learn/${course.slug}/${state.next.slug}` } : { label: 'Open the course', href: `/learn/${course.slug}` },
    } };
  }

  // 6. A progress reminder after a quiet spell, with encouragement and news.
  const reminders = [...sent].filter(([kind]) => kind.startsWith('reminder:')).map(([, at]) => at);
  const lastReminder = Math.max(0, ...reminders);
  const welcomedAt = sent.get('welcome') ?? now;
  const quietSince = context.updatedAt ?? welcomedAt;
  if (now - quietSince > REMIND_AFTER_DAYS * DAY && now - lastReminder > REMIND_EVERY_DAYS * DAY) {
    const active = states.filter(({ state }) => state.started && !state.complete)
      .sort((a, b) => b.state.percent - a.state.percent)[0];
    const kind = `reminder:${new Date(now).toISOString().slice(0, 10)}`;
    const cheer = encouragements[hash(user.id + kind) % encouragements.length];
    if (active?.state.next) {
      const { course, state } = active;
      const next = active.state.next;
      const preview = state.nextLesson?.takeaways[0];
      const { line } = statsLine(progress);
      return { kinds: [kind], message: {
        ...base,
        subject: `You are ${state.percent}% through ${course.title}. Ready for the next step?`,
        heading: 'Your next lesson is waiting.',
        preheader: `Next up: ${next.title}.`,
        paragraphs: [
          cheer,
          `You have finished ${state.finished} of ${state.steps.length} steps in ${course.title}. Next up: "${next.title}"${state.nextLesson ? `, about ${state.nextLesson.minutes} minutes` : ''}.`,
          ...(preview ? [`In it you will learn: ${preview}`] : []),
          `Your profile: ${line}.`,
        ],
        action: { label: 'Continue where you left off', href: `/learn/${course.slug}/${next.slug}` },
        links: { heading: 'Worth reading this week', items: headlines(context, [topicFor(course.slug)], 2) },
      } };
    }
    if (!states.some(({ state }) => state.started)) {
      return { kinds: [kind], message: {
        ...base,
        subject: 'Your first lesson takes about 10 minutes',
        heading: 'Ready to start your first course?',
        preheader: 'Pick a free course and finish your first lesson today.',
        paragraphs: [
          cheer,
          'Six free introduction courses are waiting for you. Each one unlocks an advanced course when you finish it:',
          courses.filter(course => !course.requires).map(course => `- ${course.title}`).join('\n'),
        ],
        action: { label: 'Choose your first course', href: '/learn' },
        links: { heading: 'What is happening in tech', items: headlines(context, ['cyber', 'studio'], 3) },
      } };
    }
  }

  // 7. The weekly newsletter: a personal snapshot plus the latest news.
  const week = `newsletter:${isoWeek(now)}`;
  if (!sent.has(week) && now - welcomedAt > 2 * DAY) {
    const { stats, line, toNext } = statsLine(progress);
    const active = states.filter(({ state }) => state.started && !state.complete).sort((a, b) => b.state.percent - a.state.percent)[0];
    const topics: Topic[] = active ? [topicFor(active.course.slug), topicFor(active.course.slug) === 'cyber' ? 'studio' : 'cyber'] : ['cyber', 'studio'];
    const tipSource = (active?.course ?? courses[hash(week) % courses.length]).modules.flatMap(module => module.lessons);
    const tip = tipSource[hash(user.id + week) % tipSource.length]?.takeaways[0];
    const nextCourse = courses.find(course => !stats.finished.includes(course.slug) && !states.find(item => item.course === course)?.state.started
      && (!course.requires || stats.finished.includes(course.requires)));
    return { kinds: [week], message: {
      ...base,
      subject: `Your week at SuleZeen Academy: ${active ? `${active.state.percent}% through ${active.course.title}` : 'new reads and your next course'}`,
      heading: 'Your week at SuleZeen Academy',
      preheader: active ? `Next up: ${active.state.next?.title ?? active.course.title}. Plus this week in tech.` : 'This week in tech, and a course to start.',
      paragraphs: [
        `Your profile: ${line}. ${toNext}.`,
        active
          ? `You are ${active.state.percent}% through ${active.course.title}. Next up: "${active.state.next?.title}".`
          : stats.finished.length ? `You have finished ${stats.finished.length} course${stats.finished.length === 1 ? '' : 's'}. Ready for the next one?` : 'You have not started a course yet. Your first lesson takes about 10 minutes.',
        ...(tip ? [`Tip of the week: ${tip}`] : []),
        ...(nextCourse ? [`Open to you now: ${nextCourse.title}. ${nextCourse.tagline}`] : []),
      ],
      action: active?.state.next
        ? { label: 'Continue learning', href: `/learn/${active.course.slug}/${active.state.next.slug}` }
        : { label: nextCourse ? `Start ${nextCourse.title}` : 'Browse the courses', href: nextCourse ? `/learn/${nextCourse.slug}` : '/learn' },
      links: { heading: 'This week in tech', items: headlines(context, topics, 4) },
    } };
  }
  return null;
}

export type FollowUpReport = { learners: number; sent: number; failed: number; skipped: number; dryRun: boolean; kinds: Record<string, number>; preview?: Array<{ to: string; subject: string }> };

export async function latestNews(): Promise<Record<Topic, NewsStory[]>> {
  const [cyber, studio] = await Promise.all([
    getHeadlines('cyber').catch(() => []),
    getHeadlines('studio').catch(() => []),
  ]);
  return { cyber, studio };
}

export async function runFollowUps({ dryRun = false, now = Date.now(), onlyUser }: { dryRun?: boolean; now?: number; onlyUser?: string } = {}): Promise<FollowUpReport | { error: string }> {
  const call = service();
  if (!call) return { error: 'Supabase is not configured.' };

  const [users, rows, submissions, sentRows, news] = await Promise.all([
    allUsers(call),
    call<ProgressRow[]>('/rest/v1/learner_progress?select=user_id,data,updated_at'),
    call<Submission[]>('/rest/v1/project_submissions?select=id,user_id,course,status,feedback'),
    call<Sent[]>('/rest/v1/learner_mail?select=user_id,kind,sent_at'),
    latestNews(),
  ]);
  const progressBy = new Map(rows.map(row => [row.user_id, row]));
  const sentBy = new Map<string, Map<string, number>>();
  for (const row of sentRows) {
    if (!sentBy.has(row.user_id)) sentBy.set(row.user_id, new Map());
    sentBy.get(row.user_id)!.set(row.kind, Date.parse(row.sent_at));
  }

  const report: FollowUpReport = { learners: users.length, sent: 0, failed: 0, skipped: 0, dryRun, kinds: {}, ...(dryRun ? { preview: [] } : {}) };
  const plans: Array<{ userId: string; plan: Plan }> = [];
  for (const user of onlyUser ? users.filter(item => item.id === onlyUser) : users) {
    if (plans.length >= MAX_PER_RUN) break;
    const sent = sentBy.get(user.id) ?? new Map<string, number>();
    if (!user.email || !user.email_confirmed_at || sent.has('unsubscribed')) { report.skipped++; continue; }
    const row = progressBy.get(user.id);
    const plan = nextPlan({
      user: { id: user.id, email: user.email },
      progress: normalise(row?.data),
      updatedAt: row ? Date.parse(row.updated_at) : null,
      submissions: submissions.filter(item => item.user_id === user.id),
      sent,
      now,
      news,
    });
    if (plan) plans.push({ userId: user.id, plan });
  }

  for (const { plan } of plans) {
    const type = plan.kinds[0].split(':')[0];
    report.kinds[type] = (report.kinds[type] ?? 0) + 1;
  }
  if (dryRun) {
    report.sent = plans.length;
    report.preview = plans.map(({ plan }) => ({ to: plan.message.to.replace(/^(.).*@/, '$1***@'), subject: plan.message.subject }));
    return report;
  }

  // Send a few at a time so a full run stays inside the function's time limit.
  for (let i = 0; i < plans.length; i += PARALLEL) {
    await Promise.all(plans.slice(i, i + PARALLEL).map(async ({ userId, plan }) => {
      try {
        await sendLearnerMail(plan.message);
        await call('/rest/v1/learner_mail', {
          method: 'POST',
          headers: { prefer: 'resolution=ignore-duplicates,return=minimal' },
          body: JSON.stringify([...new Set(plan.kinds)].map(kind => ({ user_id: userId, kind }))),
        });
        report.sent++;
      } catch (error) {
        report.failed++;
        console.error('Follow-up email failed', plan.kinds[0], error instanceof Error ? error.message : error);
      }
    }));
  }
  return report;
}

async function allUsers(call: NonNullable<ReturnType<typeof service>>) {
  const users: User[] = [];
  for (let page = 1; page <= 50; page++) {
    const { users: batch } = await call<{ users: User[] }>(`/auth/v1/admin/users?page=${page}&per_page=500`);
    users.push(...batch);
    if (batch.length < 500) break;
  }
  return users;
}

/** Record that a learner does not want follow-up emails. */
export async function unsubscribeLearner(userId: string) {
  const call = service();
  if (!call) throw new Error('Supabase is not configured.');
  await call('/rest/v1/learner_mail', {
    method: 'POST',
    headers: { prefer: 'resolution=ignore-duplicates,return=minimal' },
    body: JSON.stringify({ user_id: userId, kind: 'unsubscribed' }),
  });
}

/** Turn follow-up emails back on for a learner. */
export async function resubscribeLearner(userId: string) {
  const call = service();
  if (!call) throw new Error('Supabase is not configured.');
  await call(`/rest/v1/learner_mail?user_id=eq.${userId}&kind=eq.unsubscribed`, { method: 'DELETE' });
}

export async function learnerWantsEmails(userId: string) {
  const call = service();
  if (!call) throw new Error('Supabase is not configured.');
  const rows = await call<Array<{ kind: string }>>(`/rest/v1/learner_mail?select=kind&user_id=eq.${userId}&kind=eq.unsubscribed`);
  return rows.length === 0;
}

/** Delete a learner's account. Progress, submissions and email records go with it (on delete cascade). */
export async function deleteLearner(userId: string) {
  const call = service();
  if (!call) throw new Error('Supabase is not configured.');
  await call(`/auth/v1/admin/users/${userId}`, { method: 'DELETE' });
}
