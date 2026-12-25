'use client';

import Link from 'next/link';
import { useEffect, useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useProgress, writeProgress } from '@/lib/learn/progress';
import { accountsEnabled, getLearnerApi } from '@/lib/learn/cloudflare';

type Review = { status: string; feedback: string | null };

function isReview(value: unknown): value is Review {
  return typeof value === 'object' &&
    value !== null &&
    'status' in value &&
    typeof value.status === 'string' &&
    'feedback' in value &&
    (value.feedback === null || typeof value.feedback === 'string');
}

export function ProjectForm({ course }: { course: string }) {
  const entry = useProgress().projects[course];
  const [link, setLink] = useState('');
  const [notes, setNotes] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const [user, setUser] = useState<{ id: string; email: string } | null>(null);
  const [review, setReview] = useState<Review | null>(null);

  useEffect(() => {
    if (!entry) return;
    setLink(entry.link);
    setNotes(entry.notes);
  }, [entry]);

  useEffect(() => {
    const loading = getLearnerApi();
    if (!loading) return;
    let active = true;
    let requestId = 0;
    let unsubscribe = () => {};
    loading.then(supabase => {
      const load = async (session: { user: { id: string; email: string } } | null) => {
        const currentRequestId = ++requestId;
        try {
          const signedIn = session?.user;
          if (!signedIn?.email) {
            setUser(null);
            setReview(null);
            return;
          }
          setUser({ id: signedIn.id, email: signedIn.email });
          const { data: row, error } = await supabase.from('project_submissions')
            .select('status, feedback')
            .eq('course', course)
            .maybeSingle();
          if (error) throw new Error(error.message ?? 'Could not load project review.');
          if (!active || currentRequestId !== requestId) return;
          if (row === null) {
            setReview(null);
          } else if (isReview(row)) {
            setReview(row);
          } else {
            throw new Error('Project review response was invalid.');
          }
        } catch (error) {
          if (!active || currentRequestId !== requestId) return;
          console.error('Could not load the project submission.', error);
          setUser(null);
          setNotice('Could not verify your account or load the project review. Refresh and try again.');
        }
      };
      const { data } = supabase.auth.onAuthStateChange((_event, session) => {
        void load(session);
      });
      unsubscribe = () => data.subscription.unsubscribe();
    });
    return () => { active = false; unsubscribe(); };
  }, [course]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!link.startsWith('https://')) {
      setNotice('Enter a link that starts with https://');
      return;
    }
    setBusy(true);
    const record = { link: link.trim(), notes: notes.trim(), submittedAt: new Date().toISOString() };
    try {
      writeProgress(current => ({ ...current, projects: { ...current.projects, [course]: record } }));
      const loading = getLearnerApi();
      if (loading && user) {
        const learnerApi = await loading;
        const { error } = await learnerApi.rpc('submit_course_project', {
          p_user_id: user.id, p_course: course, p_link: record.link, p_notes: record.notes,
        });
        setNotice(error ? 'Saved in this browser, but it did not reach us. Please try again.' : 'Submitted for review.');
        if (!error) setReview({ status: 'submitted', feedback: null });
      } else {
        setNotice('Saved in this browser. It has not been sent to anyone.');
      }
    } catch (error) {
      console.error('Could not submit the project.', error);
      setNotice('Saved in this browser, but it did not reach us. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="surface mt-10 space-y-5 p-6">
      {accountsEnabled && !user ? <p className="text-sm leading-7"><Link href="/learn/account" className="underline underline-offset-4">Sign in</Link> to send your project for review.</p> : null}
      {review ? (
        <p className="border-l-2 border-primary pl-4 text-sm leading-7"><strong>Status: {review.status.replace('_', ' ')}.</strong>{review.feedback ? ` ${review.feedback}` : ''}</p>
      ) : null}
      <div className="space-y-2">
        <Label htmlFor="project-link">Link to your work</Label>
        <Input id="project-link" type="url" required maxLength={500} placeholder="https://…" value={link} onChange={event => setLink(event.target.value)} />
        <p className="text-xs text-muted-foreground">A shared document, folder, notebook or published post. Check the sharing settings and leave out private information.</p>
      </div>
      <div className="space-y-2">
        <Label htmlFor="project-notes">Notes for the reviewer</Label>
        <Textarea id="project-notes" rows={5} maxLength={4000} value={notes} onChange={event => setNotes(event.target.value)} />
      </div>
      <Button type="submit" disabled={busy} data-progress={busy || undefined} className="progress-button data-[progress]:opacity-100">{busy ? 'Saving…' : user ? 'Submit for review' : 'Save my project'}</Button>
      <p className="text-sm font-semibold" role="status">{notice}</p>
    </form>
  );
}
