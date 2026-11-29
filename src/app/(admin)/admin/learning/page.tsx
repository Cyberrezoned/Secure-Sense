import type { Metadata } from 'next';
import { revalidatePath } from 'next/cache';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';

import { authorizeAdmin } from '@/lib/admin/access';
import { courseSteps, courses, findCourse } from '@/lib/learn';
import { runFollowUps } from '@/lib/learn/follow-up';
import { mailConfigured } from '@/lib/learn/mail';
import { normalise } from '@/lib/learn/progress-shape';
import { stageComplete, stepId } from '@/lib/learn/rules';
import { learnerStats } from '@/lib/learn/stats';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'Course reviews',
  robots: { index: false, follow: false, nocache: true },
};

type Submission = { id: string; user_id: string; email: string; course: string; link: string; notes: string | null; status: string; feedback: string | null; created_at: string };
type AuthUser = { id: string; email?: string; created_at: string; last_sign_in_at?: string | null; email_confirmed_at?: string | null };

async function isAdmin() {
  const access = await authorizeAdmin(process.env, (await headers()).get('authorization'));
  return access.outcome === 'allow';
}

async function database(path: string, init: RequestInit = {}) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return fetch(`${url}/rest/v1/${path}`, {
    ...init,
    cache: 'no-store',
    headers: { apikey: key, authorization: `Bearer ${key}`, 'content-type': 'application/json', ...init.headers },
  });
}

async function authAdmin(path: string) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return fetch(`${url}/auth/v1/admin/${path}`, { cache: 'no-store', headers: { apikey: key, authorization: `Bearer ${key}` } });
}

async function review(form: FormData) {
  'use server';
  // Server actions can be called directly, so check again here.
  if (!(await isAdmin())) notFound();
  const id = String(form.get('id'));
  const status = String(form.get('status'));
  if (!/^[0-9a-f-]{36}$/i.test(id) || !['submitted', 'passed', 'needs_work'].includes(status)) return;
  const saved = await database(`project_submissions?id=eq.${id}&select=user_id`, {
    method: 'PATCH',
    headers: { prefer: 'return=representation' },
    body: JSON.stringify({ status, feedback: String(form.get('feedback') ?? '').slice(0, 4000) || null }),
  });
  // Tell the learner now rather than at the next daily run. The email log
  // stops the daily run sending the same review again.
  const [row] = saved?.ok ? ((await saved.json()) as Array<{ user_id: string }>) : [];
  if (row && status !== 'submitted' && mailConfigured()) {
    await runFollowUps({ onlyUser: row.user_id }).catch(error => console.error('Review email failed', error));
  }
  revalidatePath('/admin/learning');
}

export default async function LearningAdminPage() {
  if (!(await isAdmin())) notFound();

  const [submissionsResponse, progressResponse, usersResponse, mailResponse] = await Promise.all([
    database('project_submissions?select=*&order=created_at.desc&limit=200'),
    database('learner_progress?select=user_id,data,updated_at'),
    authAdmin('users?page=1&per_page=500'),
    database('learner_mail?select=user_id,kind'),
  ]);
  const progress: Array<{ user_id: string; data: unknown; updated_at: string }> = progressResponse?.ok ? await progressResponse.json() : [];
  const users: AuthUser[] = usersResponse?.ok ? ((await usersResponse.json()) as { users: AuthUser[] }).users : [];
  const mail: Array<{ user_id: string; kind: string }> = mailResponse?.ok ? await mailResponse.json() : [];
  const learnerRows = users.map(user => {
    const row = progress.find(item => item.user_id === user.id);
    const record = normalise(row?.data);
    const finished = courses.filter(course => stageComplete(record.done, course.slug, courseSteps(course).map(step => step.slug)));
    const active = courses.filter(course => !finished.includes(course) && courseSteps(course).some(step => record.done.includes(stepId(course.slug, step.slug))));
    const stats = learnerStats(record, courses.map(course => {
      const steps = courseSteps(course);
      return { slug: course.slug, steps: steps.map(step => step.slug), quizSteps: steps.filter(step => step.kind === 'quiz').map(step => step.slug) };
    }));
    return {
      xp: stats.xp,
      level: stats.level,
      id: user.id,
      email: user.email ?? 'unknown',
      joined: user.created_at,
      confirmed: Boolean(user.email_confirmed_at),
      lastActive: row?.updated_at ?? user.last_sign_in_at ?? null,
      steps: record.done.length,
      finished: finished.map(course => course.title),
      active: active.map(course => course.title),
      emails: !mail.some(item => item.user_id === user.id && item.kind === 'unsubscribed'),
    };
  }).sort((a, b) => (b.lastActive ?? '').localeCompare(a.lastActive ?? ''));

  const configured = submissionsResponse !== null;
  const submissions: Submission[] = submissionsResponse?.ok ? await submissionsResponse.json() : [];

  return (
    <main className="shell max-w-4xl py-10">
      <h1 className="display-2">Course reviews</h1>
      {!configured ? (
        <p className="mt-5 leading-7">Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY, then run supabase/schema.sql.</p>
      ) : !submissionsResponse.ok ? (
        <p className="mt-5 leading-7">The database did not answer (status {submissionsResponse.status}). Check the keys and that supabase/schema.sql has been run.</p>
      ) : (
        <>
          <p className="mt-4 text-sm text-muted-foreground">Learner accounts: {users.length}. With saved progress: {progress.length}. Projects shown: {submissions.length}. Course emails {mailConfigured() ? 'are on' : 'are not configured'}.</p>

          <h2 className="mt-10 font-headline text-xl font-semibold">Learners</h2>
          {learnerRows.length === 0 ? <p className="mt-4">No learner accounts yet.</p> : (
            <div className="mt-4 overflow-x-auto border border-hairline">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-surface text-xs text-muted-foreground">
                  <tr><th className="p-3 font-medium">Email</th><th className="p-3 font-medium">Last active</th><th className="p-3 font-medium">Level / XP</th><th className="p-3 font-medium">Steps</th><th className="p-3 font-medium">Finished</th><th className="p-3 font-medium">In progress</th><th className="p-3 font-medium">Emails</th></tr>
                </thead>
                <tbody>
                  {learnerRows.map(learner => (
                    <tr key={learner.id} className="border-t border-hairline align-top">
                      <td className="break-all p-3">{learner.email}{learner.confirmed ? '' : ' (not confirmed)'}</td>
                      <td className="whitespace-nowrap p-3">{learner.lastActive ? new Date(learner.lastActive).toLocaleDateString('en-GB', { dateStyle: 'medium' }) : 'Never'}</td>
                      <td className="whitespace-nowrap p-3 tabular-nums">{learner.level} / {learner.xp}</td>
                      <td className="p-3 tabular-nums">{learner.steps}</td>
                      <td className="p-3">{learner.finished.join(', ') || 'None'}</td>
                      <td className="p-3">{learner.active.join(', ') || 'None'}</td>
                      <td className="p-3">{learner.emails ? 'On' : 'Off'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <h2 className="mt-12 font-headline text-xl font-semibold">Project reviews</h2>
          <p className="mt-2 text-sm text-muted-foreground">Saving a result of Passed or Needs work emails the learner straight away.</p>
          {submissions.length === 0 ? <p className="mt-8">No projects have been submitted yet.</p> : null}
          <ul className="mt-8 space-y-6">
            {submissions.map(item => (
              <li key={item.id} className="surface p-5">
                <p className="font-semibold">{findCourse(item.course)?.title ?? item.course}</p>
                <p className="mt-1 break-words text-sm text-muted-foreground">{item.email}, {new Date(item.created_at).toLocaleDateString('en-GB', { dateStyle: 'medium' })}</p>
                <p className="mt-3 break-all text-sm">
                  {item.link.startsWith('https://') ? <a href={item.link} target="_blank" rel="noopener noreferrer nofollow" className="underline underline-offset-4">{item.link}</a> : item.link}
                </p>
                {item.notes ? <p className="mt-3 whitespace-pre-wrap text-sm leading-7">{item.notes}</p> : null}
                <form action={review} className="mt-4 space-y-3 border-t border-hairline pt-4">
                  <input type="hidden" name="id" value={item.id} />
                  <label className="block text-sm font-medium">Result
                    <select name="status" defaultValue={item.status} className="mt-1 block h-10 w-full max-w-xs border border-input bg-background px-3 text-sm">
                      <option value="submitted">Waiting for review</option>
                      <option value="passed">Passed</option>
                      <option value="needs_work">Needs work</option>
                    </select>
                  </label>
                  <label className="block text-sm font-medium">Feedback to the learner
                    <textarea name="feedback" defaultValue={item.feedback ?? ''} maxLength={4000} rows={3} className="mt-1 block w-full border border-input bg-background p-3 text-sm" />
                  </label>
                  <button type="submit" className="h-10 bg-primary px-4 text-sm font-medium text-primary-foreground">Save review</button>
                </form>
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  );
}
