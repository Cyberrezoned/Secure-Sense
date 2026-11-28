'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { accountsEnabled, getSupabase } from '@/lib/learn/supabase';

export function AccountPanel() {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [signedIn, setSignedIn] = useState<string | null>(null);
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);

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
