'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { writeProgress, emptyProgress } from '@/lib/learn/progress';
import { accountsEnabled, getSupabase } from '@/lib/learn/supabase';

export function AccountPanel() {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [signedIn, setSignedIn] = useState<string | null>(null);
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const [emails, setEmails] = useState<boolean | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  /** Calls the account endpoint as the signed-in learner. */
  async function account(method: 'GET' | 'PATCH' | 'DELETE', body?: unknown) {
    const loading = getSupabase();
    if (!loading) return null;
    const { data } = await (await loading).auth.getSession();
    if (!data.session) return null;
    return fetch('/api/learn/account', {
      method,
      headers: { authorization: `Bearer ${data.session.access_token}`, ...(body ? { 'content-type': 'application/json' } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  useEffect(() => {
    if (!signedIn) { setEmails(null); return; }
    let active = true;
    account('GET').then(async response => {
      if (active && response?.ok) setEmails(((await response.json()) as { emails: boolean }).emails);
    }).catch(() => {});
    return () => { active = false; };
  }, [signedIn]);

  async function toggleEmails() {
    if (emails === null) return;
    setBusy(true);
    const response = await account('PATCH', { emails: !emails }).catch(() => null);
    if (response?.ok) {
      setEmails(!emails);
      setNotice(!emails ? 'Course emails are on.' : 'Course emails are off. Sign-in links still arrive when you ask for one.');
    } else {
      setNotice('We could not save that. Please try again.');
    }
    setBusy(false);
  }

  async function deleteAccount() {
    if (!confirmDelete) { setConfirmDelete(true); return; }
    setBusy(true);
    const response = await account('DELETE').catch(() => null);
    if (response?.ok) {
      const loading = getSupabase();
      if (loading) await (await loading).auth.signOut().catch(() => {});
      writeProgress(() => emptyProgress);
      setNotice('Your account and everything saved in it have been deleted.');
    } else {
      setNotice('We could not delete the account. Please email admin@zeenthecyber.online.');
    }
    setConfirmDelete(false);
    setBusy(false);
  }

  useEffect(() => {
    const loading = getSupabase();
    if (!loading) return;
    let unsubscribe = () => {};
    let active = true;
    loading.then(supabase => {
      if (!active) return;
      const { data } = supabase.auth.onAuthStateChange((_event, session) => setSignedIn(session?.user.email ?? null));
      unsubscribe = () => data.subscription.unsubscribe();
    });
    return () => { active = false; unsubscribe(); };
  }, []);

  if (!accountsEnabled) {
    return (
      <div className="surface mt-10 p-6">
        <p className="leading-7">Accounts are not open yet. You can still take every course: your progress is saved in this browser on this device.</p>
        <Button asChild className="mt-5"><Link href="/learn">See the courses</Link></Button>
      </div>
    );
  }

  async function signIn(event: FormEvent) {
    event.preventDefault();
    const loading = getSupabase();
    if (!loading) return;
    setBusy(true);
    const supabase = await loading;
    const { error } = await supabase.auth.signInWithOtp({ email: email.trim(), options: { emailRedirectTo: `${window.location.origin}/learn/account` } });
    setNotice(error ? 'We could not send the link. Wait a minute and try again.' : 'Check your email and open the sign-in link on this device.');
    setBusy(false);
  }

  async function signOut() {
    const loading = getSupabase();
    if (loading) await (await loading).auth.signOut();
    setNotice('Signed out. Progress has been cleared from this browser and is kept in your account.');
  }

  return (
    <div className="surface mt-10 p-6">
      {signedIn ? (
        <>
          <p className="break-words leading-7">Signed in as <strong>{signedIn}</strong>. Your progress is saved to your account.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button asChild><Link href="/learn">Go to courses</Link></Button>
            <Button variant="outline" onClick={signOut}>Sign out</Button>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-5">
            <div>
              <p className="font-semibold">Course emails</p>
              <p className="text-sm leading-6 text-muted-foreground">Welcome, results, project reviews and an occasional reminder.</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={emails === true}
              aria-label="Course emails"
              disabled={emails === null || busy}
              onClick={toggleEmails}
              className="inline-flex min-h-11 min-w-20 items-center justify-center border border-input px-4 text-sm font-semibold disabled:opacity-50 aria-checked:bg-primary aria-checked:text-primary-foreground"
            >
              {emails === null ? '…' : emails ? 'On' : 'Off'}
            </button>
          </div>
          <div className="mt-5 border-t border-hairline pt-5">
            <p className="font-semibold">Delete your account</p>
            <p className="text-sm leading-6 text-muted-foreground">Removes your account, saved progress, project submissions and email settings. This cannot be undone.</p>
            <Button variant={confirmDelete ? 'destructive' : 'outline'} className="mt-3" disabled={busy} onClick={deleteAccount}>
              {confirmDelete ? 'Yes, delete everything' : 'Delete account'}
            </Button>
            {confirmDelete ? <Button variant="ghost" className="ml-2 mt-3" onClick={() => setConfirmDelete(false)}>Cancel</Button> : null}
          </div>
        </>
      ) : (
        <form onSubmit={signIn} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="account-email">Email address</Label>
            <Input id="account-email" type="email" required autoComplete="email" value={email} onChange={event => setEmail(event.target.value)} />
            <p className="text-xs text-muted-foreground">We email you a link. There is no password.</p>
          </div>
          <label className="flex items-start gap-3 text-sm leading-6">
            <input type="checkbox" required className="mt-1" checked={consent} onChange={event => setConsent(event.target.checked)} />
            <span>I am 18 or older, or my parent or guardian agrees, and I have read the <Link href="/privacy" className="underline underline-offset-4">privacy policy</Link>.</span>
          </label>
          <Button type="submit" disabled={busy}>{busy ? 'Sending…' : 'Email me a sign-in link'}</Button>
        </form>
      )}
      <p className="mt-4 text-sm font-semibold" role="status">{notice}</p>
    </div>
  );
}
