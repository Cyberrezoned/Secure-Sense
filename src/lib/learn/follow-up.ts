// Server only: uses the Supabase service role key.
import { courseSteps, courses, findCourse } from './index';
import { sendLearnerMail, type LearnerMessage } from './mail';
import { normalise, type Progress } from './progress-shape';
import { PASS_PERCENT, stageComplete, stepId } from './rules';
import { service } from './server';

type User = { id: string; email?: string; email_confirmed_at?: string | null };
type ProgressRow = { user_id: string; data: unknown; updated_at: string };
type Submission = { id: string; user_id: string; course: string; status: string; feedback: string | null };
type Sent = { user_id: string; kind: string; sent_at: string };

const DAY = 24 * 60 * 60 * 1000;
/** Keep each run small: Zoho limits sending, and a function has a time limit. */
const MAX_PER_RUN = 60;

async function allUsers(call: NonNullable<ReturnType<typeof service>>) {
  const users: User[] = [];
  for (let page = 1; page <= 50; page++) {
    const { users: batch } = await call<{ users: User[] }>(`/auth/v1/admin/users?page=${page}&per_page=500`);
    users.push(...batch);
    if (batch.length < 500) break;
  }
  return users;
}

function firstStepLeft(course: (typeof courses)[number], progress: Progress) {
  return courseSteps(course).find(step => !progress.done.includes(stepId(course.slug, step.slug)));
}

/** Pick the single most useful email for a learner right now, or nothing. */
function nextMessage(user: User & { email: string }, progress: Progress, updatedAt: number | null, submissions: Submission[], sent: Map<string, number>, now: number) {
  const base = { to: user.email, userId: user.id };

  for (const item of submissions) {
    if (item.status !== 'passed' && item.status !== 'needs_work') continue;
    const kind = `review:${item.id}:${item.status}`;
    if (sent.has(kind)) continue;
    const course = findCourse(item.course);
    const title = course?.title ?? item.course;
    const passed = item.status === 'passed';
    return { kind, message: {
      ...base,
      subject: passed ? `Your ${title} project passed` : `Feedback on your ${title} project`,
      heading: passed ? 'Your project passed.' : 'Your project needs a little more work.',
      preheader: passed ? `We reviewed your ${title} project. Your record of completion is ready.` : `We reviewed your ${title} project and left feedback.`,
      paragraphs: [
        passed ? `Good news: we reviewed your final project for ${title} and it passed.` : `We reviewed your final project for ${title}. It needs some more work before it passes.`,
        ...(item.feedback ? [`Reviewer feedback:\n${item.feedback}`] : []),
        passed ? 'You can now print your record of completion from the course page.' : 'Update your project, then save it again from the project page. We will review it again.',
      ],
      action: { label: passed ? 'Open your record of completion' : 'Open the project', href: `/learn/${item.course}/${passed ? 'certificate' : 'project'}` },
    } satisfies LearnerMessage };
  }

  for (const course of courses) {
    const steps = courseSteps(course);
    const kind = `complete:${course.slug}`;
    if (sent.has(kind) || !stageComplete(progress.done, course.slug, steps.map(step => step.slug))) continue;
    const scores = steps.filter(step => step.kind === 'quiz').map(step => {
      const score = progress.quizzes[stepId(course.slug, step.slug)];
      return `- ${step.title.replace(/^Quiz: /, '')}: ${score ?? 0}%${(score ?? 0) >= PASS_PERCENT ? '' : ' (below the pass mark)'}`;
    });
    const unlocked = courses.filter(item => item.requires === course.slug);
    const hasProject = Boolean(progress.projects[course.slug]);
    return { kind, message: {
      ...base,
      subject: `You finished ${course.title}`,
      heading: 'Course complete. Well done.',
      preheader: `Your quiz results for ${course.title}${unlocked.length ? `, and ${unlocked[0].title} is now open` : ''}.`,
      paragraphs: [
        `You have completed every lesson and quiz in ${course.title}.`,
        'Your quiz results:',
        scores.join('\n'),
        hasProject ? 'Your final project is saved. If you sent it for review, we will email you when it has been checked.' : 'One step left for your record of completion: save your final project.',
        ...(unlocked.length ? [`You have also unlocked ${unlocked.map(item => item.title).join(' and ')}.`] : []),
      ],
      action: hasProject && unlocked[0]
        ? { label: `Start ${unlocked[0].title}`, href: `/learn/${unlocked[0].slug}` }
        : { label: hasProject ? 'Open your results' : 'Do the final project', href: hasProject ? '/learn/account' : `/learn/${course.slug}/project` },
    } satisfies LearnerMessage };
  }

  if (!sent.has('welcome')) {
    return { kind: 'welcome', message: {
      ...base,
      subject: 'Welcome to SuleZeen Studio courses',
      heading: 'Welcome. Your course account is ready.',
      preheader: 'Your progress now saves to your account, on any device.',
      paragraphs: [
        'Your progress now saves to your account, so you can pick up on your phone where you left off on your laptop.',
        'How the courses work:',
        '- Read each short lesson and try the activity\n- Pass each module quiz with 70% or more\n- Save a final project to print a record of completion\n- Finish an introduction course to unlock its advanced course',
        'You can see your progress, quiz results and project reviews at any time on your account page.',
      ],
      action: { label: 'Choose a course', href: '/learn' },
      note: 'Courses cover AI, data analytics, content creation, cybersecurity, cloud computing and software development. They are free.',
    } satisfies LearnerMessage };
  }

  // A gentle reminder after a week without progress, at most every two weeks.
  const lastNudge = Math.max(0, ...[...sent].filter(([kind]) => kind.startsWith('nudge:')).map(([, at]) => at));
  if (updatedAt && now - updatedAt > 7 * DAY && now - lastNudge > 14 * DAY) {
    const course = courses.find(item => {
      const steps = courseSteps(item).map(step => step.slug);
      return steps.some(step => progress.done.includes(stepId(item.slug, step))) && !stageComplete(progress.done, item.slug, steps);
    });
    const step = course && firstStepLeft(course, progress);
    if (course && step) {
      const steps = courseSteps(course);
      const finished = steps.filter(item => progress.done.includes(stepId(course.slug, item.slug))).length;
      return { kind: `nudge:${new Date(now).toISOString().slice(0, 10)}`, message: {
        ...base,
        subject: `Pick up ${course.title} where you left off`,
        heading: 'Ready for your next lesson?',
        preheader: `Next up in ${course.title}: ${step.title}.`,
        paragraphs: [
          `You have completed ${finished} of ${steps.length} steps in ${course.title}.`,
          `Your next step is "${step.title}". Most lessons take about 10 to 15 minutes.`,
        ],
        action: { label: 'Continue the course', href: `/learn/${course.slug}/${step.slug}` },
      } satisfies LearnerMessage };
    }
  }
  return null;
}

export type FollowUpReport = { learners: number; sent: number; failed: number; skipped: number; dryRun: boolean; kinds: Record<string, number> };

export async function runFollowUps({ dryRun = false, now = Date.now(), onlyUser }: { dryRun?: boolean; now?: number; onlyUser?: string } = {}): Promise<FollowUpReport | { error: string }> {
  const call = service();
  if (!call) return { error: 'Supabase is not configured.' };

  const [users, rows, submissions, sentRows] = await Promise.all([
    allUsers(call),
    call<ProgressRow[]>('/rest/v1/learner_progress?select=user_id,data,updated_at'),
    call<Submission[]>('/rest/v1/project_submissions?select=id,user_id,course,status,feedback'),
    call<Sent[]>('/rest/v1/learner_mail?select=user_id,kind,sent_at'),
  ]);
  const progressBy = new Map(rows.map(row => [row.user_id, row]));
  const sentBy = new Map<string, Map<string, number>>();
  for (const row of sentRows) {
    if (!sentBy.has(row.user_id)) sentBy.set(row.user_id, new Map());
    sentBy.get(row.user_id)!.set(row.kind, Date.parse(row.sent_at));
  }

  const report: FollowUpReport = { learners: users.length, sent: 0, failed: 0, skipped: 0, dryRun, kinds: {} };
  for (const user of onlyUser ? users.filter(item => item.id === onlyUser) : users) {
    if (report.sent + report.failed >= MAX_PER_RUN) break;
    const sent = sentBy.get(user.id) ?? new Map<string, number>();
    if (!user.email || !user.email_confirmed_at || sent.has('unsubscribed')) { report.skipped++; continue; }
    const row = progressBy.get(user.id);
    const next = nextMessage(
      { ...user, email: user.email },
      normalise(row?.data),
      row ? Date.parse(row.updated_at) : null,
      submissions.filter(item => item.user_id === user.id),
      sent,
      now,
    );
    if (!next) continue;
    const type = next.kind.split(':')[0];
    report.kinds[type] = (report.kinds[type] ?? 0) + 1;
    if (dryRun) { report.sent++; continue; }
    try {
      await sendLearnerMail(next.message);
      await call('/rest/v1/learner_mail', {
        method: 'POST',
        headers: { prefer: 'resolution=ignore-duplicates,return=minimal' },
        body: JSON.stringify({ user_id: user.id, kind: next.kind }),
      });
      report.sent++;
    } catch (error) {
      report.failed++;
      console.error('Follow-up email failed', next.kind, error instanceof Error ? error.message : error);
    }
  }
  return report;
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
