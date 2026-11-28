'use client';

import Link from 'next/link';
import { useEffect, useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useProgress, writeProgress } from '@/lib/learn/progress';
import { accountsEnabled, getSupabase } from '@/lib/learn/supabase';

type Review = { status: string; feedback: string | null };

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
    const loading = getSupabase();
    if (!loading) return;
    let active = true;
    loading.then(async supabase => {
      const { data } = await supabase.auth.getSession();
      const signedIn = data.session?.user;
      if (!active || !signedIn?.email) return;
      setUser({ id: signedIn.id, email: signedIn.email });
      const { data: row } = await supabase.from('project_submissions').select('status, feedback').eq('course', course).maybeSingle();
      if (active && row) setReview(row);
    });
    return () => { active = false; };
  }, [course]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!link.startsWith('https://')) {
      setNotice('Enter a link that starts with https://');
      return;
    }
    setBusy(true);
    const record = { link: link.trim(), notes: notes.trim(), submittedAt: new Date().toISOString() };
    writeProgress(current => ({ ...current, projects: { ...current.projects, [course]: record } }));

    const loading = getSupabase();
    if (loading && user) {
      const supabase = await loading;
      // A resubmission replaces the earlier one and returns to the review queue.
      await supabase.from('project_submissions').delete().eq('user_id', user.id).eq('course', course);
      const { error } = await supabase.from('project_submissions').insert({
        user_id: user.id, email: user.email, course, link: record.link, notes: record.notes,
      });
      setNotice(error ? 'Saved in this browser, but it did not reach us. Please try again.' : 'Submitted for review.');
      if (!error) setReview({ status: 'submitted', feedback: null });
    } else {
      setNotice('Saved in this browser. It has not been sent to anyone.');
    }
    setBusy(false);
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
      <Button type="submit" disabled={busy}>{busy ? 'Saving…' : user ? 'Submit for review' : 'Save my project'}</Button>
      <p className="text-sm font-semibold" role="status">{notice}</p>
    </form>
  );
}
