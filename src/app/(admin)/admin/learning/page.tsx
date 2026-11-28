import type { Metadata } from 'next';
import { revalidatePath } from 'next/cache';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';

import { authorizeAdmin } from '@/lib/admin/access';
import { findCourse } from '@/lib/learn';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'Course reviews',
  robots: { index: false, follow: false, nocache: true },
};

type Submission = { id: string; email: string; course: string; link: string; notes: string | null; status: string; feedback: string | null; created_at: string };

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

async function review(form: FormData) {
  'use server';
  // Server actions can be called directly, so check again here.
  if (!(await isAdmin())) notFound();
  const id = String(form.get('id'));
  const status = String(form.get('status'));
  if (!/^[0-9a-f-]{36}$/i.test(id) || !['submitted', 'passed', 'needs_work'].includes(status)) return;
  await database(`project_submissions?id=eq.${id}`, {
    method: 'PATCH',
    body: JSON.stringify({ status, feedback: String(form.get('feedback') ?? '').slice(0, 4000) || null }),
  });
  revalidatePath('/admin/learning');
}

export default async function LearningAdminPage() {
  if (!(await isAdmin())) notFound();

  const [submissionsResponse, learnersResponse] = await Promise.all([
    database('project_submissions?select=*&order=created_at.desc&limit=200'),
    database('learner_progress?select=user_id', { headers: { prefer: 'count=exact', range: '0-0' } }),
  ]);

  const configured = submissionsResponse !== null;
  const submissions: Submission[] = submissionsResponse?.ok ? await submissionsResponse.json() : [];
  const learners = learnersResponse?.headers.get('content-range')?.split('/')[1];

  return (
    <main className="shell max-w-4xl py-10">
      <h1 className="display-2">Course reviews</h1>
      {!configured ? (
        <p className="mt-5 leading-7">Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY, then run supabase/schema.sql.</p>
      ) : !submissionsResponse.ok ? (
        <p className="mt-5 leading-7">The database did not answer (status {submissionsResponse.status}). Check the keys and that supabase/schema.sql has been run.</p>
      ) : (
        <>
          <p className="mt-4 text-sm text-muted-foreground">Learners with saved progress: {learners ?? 'unknown'}. Projects shown: {submissions.length}.</p>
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
