'use client';

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { HoldButton } from '@/components/hold-button';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, BadgeCheck, LogOut, MailCheck, PartyPopper } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';
import { emptyProgress, writeProgress } from '@/lib/learn/progress';
import { accountsEnabled, cloudflareAuthUrl, getLearnerApi } from '@/lib/learn/cloudflare';
import type { CourseSummary } from './learner-results';
import { OtpInput } from './otp-input';
import { PasswordInput } from './password-input';
import { PlayerCard } from './player-card';

type Mode = 'signin' | 'signup' | 'verify' | 'code' | 'code-verify' | 'forgot' | 'reset' | 'new-password';
type Notice = { tone: 'ok' | 'error'; text: string } | null;
type AuthError = { message?: string; code?: string; status?: number } | null;

const MIN_PASSWORD = 8;
const RESEND_SECONDS = 60;

/** Plain-language messages for the errors Supabase Auth returns. */
function explain(error: AuthError) {
  const code = (error?.code ?? '').toLowerCase();
  const message = (error?.message ?? '').toLowerCase();
  if (code === 'invalid_credentials') return 'That email and password do not match. Check them, or reset your password.';
  if (code === 'invalid_email_or_password' || code === 'email_not_verified' || code === 'email_not_confirmed') {
    return code === 'email_not_verified' || code === 'email_not_confirmed'
      ? 'Verify your email first. Enter the code we sent you, or send a new one.'
      : 'That email and password do not match. Check them, or reset your password.';
  }
  if (code === 'user_already_exists' || message.includes('already registered')) return 'An account with this email already exists. Sign in instead.';
  if (code === 'weak_password' || message.includes('password should be')) return `Choose a stronger password of at least ${MIN_PASSWORD} characters.`;
  if (code === 'otp_expired' || code === 'invalid_otp' || message.includes('token has expired')) return 'That code is wrong or has expired. Check it, or send a new one.';
  if (code === 'too_many_attempts' || code.includes('rate_limit') || error?.status === 429) return 'Too many attempts. Wait a minute, then try again.';
  if (code === 'email_address_invalid' || code === 'invalid_email') return 'Enter a real email address.';
  if (message.includes('sending') || message.includes('email')) return 'We could not send the email right now. Please try again in a few minutes.';
  return 'Something went wrong. Please try again.';
}

function Field({ id, label, children, hint }: { id: string; label: string; children: ReactNode; hint?: string }) {
  return (
    <div>
      <label htmlFor={id} className="auth-label">{label}</label>
      {children}
      {hint ? <p className="mt-1.5 text-xs text-[#526054]">{hint}</p> : null}
    </div>
  );
}

export function AccountPanel({ courses }: { courses: CourseSummary[] }) {
  const still = usePrefersReducedMotion();
  const [mode, setMode] = useState<Mode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [code, setCode] = useState('');
  const [consent, setConsent] = useState(false);
  const [signedIn, setSignedIn] = useState<string | null>(null);
  const [notice, setNotice] = useState<Notice>(null);
  const [busy, setBusy] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [celebrate, setCelebrate] = useState(false);
  const [emails, setEmails] = useState<boolean | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const modeRef = useRef<Mode>(mode);
  modeRef.current = mode;

  useEffect(() => {
    const loading = getLearnerApi();
    if (!loading) return;
    let unsubscribe = () => {};
    let active = true;
    loading.then(supabase => {
      if (!active) return;
      const { data } = supabase.auth.onAuthStateChange((event, session) => {
        setSignedIn(session?.user.email ?? null);
        // Someone opened the reset link from the email instead of typing the code.
        // The code-based reset has already saved the new password, so only the
        // email link needs this step.
        if (event === 'PASSWORD_RECOVERY' && modeRef.current !== 'reset') setMode('new-password');
      });
      unsubscribe = () => data.subscription.unsubscribe();
    });
    return () => { active = false; unsubscribe(); };
  }, []);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setTimeout(() => setCooldown(value => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  /** Calls the account endpoint as the signed-in learner. */
  async function account(method: 'GET' | 'PATCH' | 'DELETE', body?: unknown) {
    const loading = getLearnerApi();
    if (!loading) return null;
    const { data } = await (await loading).auth.getSession();
    if (!data.session) return null;
    return fetch(`${cloudflareAuthUrl}/api/learn/account`, {
      method,
      credentials: 'include',
      headers: body ? { 'content-type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  useEffect(() => {
    if (!signedIn) { setEmails(null); return; }
    let active = true;
    account('GET').then(async response => {
      if (!response?.ok) throw new Error(`Account settings request failed (HTTP ${response?.status ?? 'no response'}).`);
      const body: unknown = await response.json();
      if (typeof body !== 'object' || body === null || !('emails' in body) || typeof body.emails !== 'boolean') {
        throw new Error('Account settings response was invalid.');
      }
      if (active) setEmails(body.emails);
    }).catch(error => {
      if (!active) return;
      console.error('Could not load course email settings.', error);
      setNotice({ tone: 'error', text: 'Could not load your email settings. Refresh and try again.' });
    });
    return () => { active = false; };
  }, [signedIn]);

  if (!accountsEnabled) {
    return (
      <div>
        <h2 className="text-2xl font-black">Accounts open soon.</h2>
        <p className="mt-3 leading-7 text-[#526054]">You can still take every course. Your progress is saved in this browser on this device.</p>
        <Link href="/learn" className="auth-primary mt-6">See the courses<ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
      </div>
    );
  }

  function go(next: Mode, message: Notice = null) {
    setMode(next);
    setNotice(message);
    setCode('');
  }

  async function run(task: (learnerApi: Awaited<NonNullable<ReturnType<typeof getLearnerApi>>>) => Promise<void>) {
    const loading = getLearnerApi();
    if (!loading || busy) return;
    setBusy(true);
    setNotice(null);
    try {
      await task(await loading);
    } catch {
      setNotice({ tone: 'error', text: 'Something went wrong. Check your connection and try again.' });
    }
    setBusy(false);
  }

  const redirect = () => `${window.location.origin}/learn/account`;
  const cleanEmail = () => email.trim().toLowerCase();

  function signUp(event: FormEvent) {
    event.preventDefault();
    if (password.length < MIN_PASSWORD) return setNotice({ tone: 'error', text: `Use at least ${MIN_PASSWORD} characters for your password.` });
    if (password !== confirm) return setNotice({ tone: 'error', text: 'The two passwords do not match.' });
    void run(async supabase => {
      const { data, error } = await supabase.auth.signUp({ email: cleanEmail(), password, options: { emailRedirectTo: redirect() } });
      if (error) return setNotice({ tone: 'error', text: explain(error) });
      if (data.session) { setPassword(''); setConfirm(''); return; }
      setCooldown(RESEND_SECONDS);
      go('verify', { tone: 'ok', text: `We sent a 6-digit code to ${cleanEmail()}. It expires in one hour.` });
    });
  }

  function signIn(event: FormEvent) {
    event.preventDefault();
    void run(async supabase => {
      const { error } = await supabase.auth.signInWithPassword({ email: cleanEmail(), password });
      if (error?.code === 'email_not_confirmed') return go('verify', { tone: 'error', text: explain(error) });
      if (error) return setNotice({ tone: 'error', text: explain(error) });
      setPassword('');
    });
  }

  function verify(type: 'email' | 'recovery' | 'magiclink') {
    return (event: FormEvent) => {
      event.preventDefault();
      if (code.length !== 6) return setNotice({ tone: 'error', text: 'Enter all 6 digits of the code.' });
      if (type === 'recovery' && password.length < MIN_PASSWORD) return setNotice({ tone: 'error', text: `Use at least ${MIN_PASSWORD} characters for your new password.` });
      void run(async supabase => {
        const { error } = await supabase.auth.verifyOtp({ email: cleanEmail(), token: code, type });
        if (error) return setNotice({ tone: 'error', text: explain(error) });
        if (type === 'recovery') {
          const { error: updateError } = await supabase.auth.updateUser({ password });
          if (updateError) return setNotice({ tone: 'error', text: explain(updateError) });
        }
        setPassword(''); setConfirm(''); setCode('');
        if (type === 'recovery') setMode('signin');
        if (type === 'email') {
          const { data: sessionData } = await supabase.auth.getSession();
          if (!sessionData.session) {
            setMode('signin');
            setCelebrate(false);
            setNotice({ tone: 'ok', text: 'Email verified. Sign in with your password to continue.' });
            return;
          }
        }
        setCelebrate(mode === 'verify');
        setNotice({ tone: 'ok', text: type === 'email' ? 'Email verified. You are signed in.' : type === 'recovery' ? 'Password changed. Sign in with your new password.' : 'You are signed in.' });
      });
    };
  }

  function resend() {
    void run(async supabase => {
      const { error } = mode === 'verify'
        ? await supabase.auth.resend({ type: 'signup', email: cleanEmail(), options: { emailRedirectTo: redirect() } })
        : mode === 'reset'
          ? await supabase.auth.resetPasswordForEmail(cleanEmail(), { redirectTo: redirect() })
          : await supabase.auth.signInWithOtp({ email: cleanEmail(), options: { shouldCreateUser: false, emailRedirectTo: redirect() } });
      if (error) return setNotice({ tone: 'error', text: explain(error) });
      setCooldown(RESEND_SECONDS);
      setNotice({ tone: 'ok', text: `A new code is on its way to ${cleanEmail()}.` });
    });
  }

  function requestCode(kind: 'code' | 'forgot') {
    return (event: FormEvent) => {
      event.preventDefault();
      void run(async supabase => {
        const { error } = kind === 'code'
          ? await supabase.auth.signInWithOtp({ email: cleanEmail(), options: { shouldCreateUser: false, emailRedirectTo: redirect() } })
          : await supabase.auth.resetPasswordForEmail(cleanEmail(), { redirectTo: redirect() });
        // Do not reveal whether an account exists: the next step looks the same either way.
        if (error && !/not.?found|signups not allowed/i.test(`${error.code} ${error.message}`)) return setNotice({ tone: 'error', text: explain(error) });
        setCooldown(RESEND_SECONDS);
        go(kind === 'code' ? 'code-verify' : 'reset', { tone: 'ok', text: `If ${cleanEmail()} has an account, a 6-digit code is on its way.` });
      });
    };
  }

  function setNewPassword(event: FormEvent) {
    event.preventDefault();
    if (password.length < MIN_PASSWORD) return setNotice({ tone: 'error', text: `Use at least ${MIN_PASSWORD} characters.` });
    void run(async supabase => {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) return setNotice({ tone: 'error', text: explain(error) });
      setPassword('');
      go('signin', { tone: 'ok', text: 'Password changed.' });
    });
  }

  async function signOut() {
    if (busy) return;
    setBusy(true);
    try {
      const loading = getLearnerApi();
      if (!loading) throw new Error('Learner accounts are unavailable.');
      const { error } = await (await loading).auth.signOut();
      if (error) {
        console.error('Could not sign out.', error);
        setNotice({ tone: 'error', text: 'Could not sign out. Please try again.' });
        return;
      }
      setCelebrate(false);
      go('signin', { tone: 'ok', text: 'Signed out. Your progress is kept in your account.' });
    } catch (error) {
      console.error('Could not sign out.', error);
      setNotice({ tone: 'error', text: 'Could not sign out. Please try again.' });
    } finally {
      setBusy(false);
    }
  }

  async function toggleEmails() {
    if (emails === null) return;
    setBusy(true);
    const response = await account('PATCH', { emails: !emails }).catch(error => {
      console.error('Could not update course email settings.', error);
      return null;
    });
    if (response?.ok) {
      setEmails(!emails);
      setNotice({ tone: 'ok', text: !emails ? 'Course emails are on.' : 'Course emails are off. Sign-in codes still arrive when you ask for one.' });
    } else {
      setNotice({ tone: 'error', text: 'We could not save that. Please try again.' });
    }
    setBusy(false);
  }

  async function deleteAccount() {
    if (!confirmDelete) { setConfirmDelete(true); return; }
    setBusy(true);
    const response = await account('DELETE').catch(error => {
      console.error('Could not delete the learner account.', error);
      return null;
    });
    if (response?.ok) {
      const loading = getLearnerApi();
      if (loading) {
        try {
          const { error } = await (await loading).auth.signOut();
          if (error) console.error('The account was deleted, but the session could not be cleared.', error);
        } catch (error) {
          console.error('The account was deleted, but the session could not be cleared.', error);
        }
      }
      setSignedIn(null);
      setEmails(null);
      writeProgress(() => emptyProgress);
      go('signin', { tone: 'ok', text: 'Your account and everything saved in it have been deleted.' });
    } else {
      setNotice({ tone: 'error', text: 'We could not delete the account. Please email admin@zeenthecyber.online.' });
    }
    setConfirmDelete(false);
    setBusy(false);
  }

  const noticeBox = (
    <div aria-live="polite" className="empty:hidden">
      {notice ? <p className={`mt-4 ${notice.tone === 'ok' ? 'auth-notice-ok' : 'auth-notice-error'}`} role={notice.tone === 'error' ? 'alert' : 'status'}>{notice.text}</p> : null}
    </div>
  );

  const swap = still ? {} : { initial: { opacity: 0, x: 24 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -24 }, transition: { duration: 0.22 } };

  if (signedIn && mode !== 'new-password') {
    return (
      <div>
        <AnimatePresence>
          {celebrate ? (
            <motion.p
              className="mb-5 flex items-center gap-2 rounded-xl bg-[#eaf8d2] px-4 py-3 font-bold text-[#2f4a14]"
              initial={still ? false : { scale: 0.6, opacity: 0, rotate: -4 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 12 }}
            >
              <PartyPopper className="h-5 w-5" aria-hidden="true" />Account verified. Welcome aboard!
            </motion.p>
          ) : null}
        </AnimatePresence>
        <PlayerCard email={signedIn} courses={courses} />
        <p className="mt-5 flex items-center gap-2 break-all text-sm text-[#526054]"><BadgeCheck className="h-4 w-4 shrink-0 text-[#4f7d1f]" aria-hidden="true" />Signed in as {signedIn}</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <Link href="/learn" className="auth-primary">Go to courses<ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
          <button type="button" disabled={busy} onClick={signOut} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-[#c3cec5] font-bold hover:border-[#192820] disabled:opacity-50"><LogOut className="h-4 w-4" aria-hidden="true" />Sign out</button>
        </div>
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#e3e7df] pt-5">
          <div>
            <p className="font-bold">Course emails</p>
            <p className="text-sm leading-6 text-[#526054]">Welcome, results, project reviews and an occasional reminder.</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={emails === true}
            aria-label="Course emails"
            disabled={emails === null || busy}
            onClick={toggleEmails}
            className={`relative h-8 w-14 shrink-0 rounded-full transition-colors disabled:opacity-50 ${emails ? 'bg-[#192820]' : 'bg-[#c3cec5]'}`}
          >
            {/* Toggle squash: the knob squashes each time it slides. */}
            <span key={String(emails)} className={`toggle-squash absolute top-1 h-6 w-6 rounded-full transition-all ${emails ? 'left-7 bg-[#bdf35c]' : 'left-1 bg-white'}`} />
          </button>
        </div>
        <div className="mt-5 border-t border-[#e3e7df] pt-5">
          <p className="font-bold">Delete your account</p>
          <p className="text-sm leading-6 text-[#526054]">Removes your account, saved progress, project submissions and email settings. This cannot be undone.</p>
          <div className="mt-3 flex flex-wrap gap-3">
            {/* Second step is a hold to confirm, so the account is never deleted by a slip of the finger. */}
            {confirmDelete ? (
              <HoldButton styled={false} disabled={busy} onConfirm={deleteAccount} doneLabel="Deleting…" className="min-h-11 rounded-xl bg-[#7a1a12] px-4 text-sm font-bold text-white">Hold to delete everything</HoldButton>
            ) : (
              <button type="button" disabled={busy} onClick={deleteAccount} className="min-h-11 rounded-xl border-2 border-[#c3cec5] px-4 text-sm font-bold hover:border-[#b42318] hover:text-[#b42318]">Delete account</button>
            )}
            {confirmDelete ? <button type="button" className="auth-link" onClick={() => setConfirmDelete(false)}>Cancel</button> : null}
          </div>
        </div>
        {noticeBox}
      </div>
    );
  }

  const back = (target: Mode, label = 'Back') => (
    <button type="button" className="mb-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-[#526054] hover:text-[#192820]" onClick={() => go(target)}>
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />{label}
    </button>
  );

  const emailField = (
    <Field id="auth-email" label="Email address">
      <input id="auth-email" className="auth-input" type="email" required autoComplete="email" value={email} onChange={event => setEmail(event.target.value)} />
    </Field>
  );

  const resendButton = (
    <button type="button" className="auth-link" disabled={busy || cooldown > 0} onClick={resend}>
      {cooldown > 0 ? `Send a new code in ${cooldown}s` : 'Send a new code'}
    </button>
  );

  return (
    <div>
      {mode === 'signin' || mode === 'signup' ? (
        <div className="auth-tabs" role="tablist" aria-label="Sign in or create an account">
          {(['signin', 'signup'] as const).map(tab => (
            <button key={tab} type="button" role="tab" aria-selected={mode === tab} className="auth-tab isolate" onClick={() => go(tab)}>
              {mode === tab ? (still ? <span className="auth-tab-marker" /> : <motion.span layoutId="auth-tab" className="auth-tab-marker" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />) : null}
              {tab === 'signin' ? 'Sign in' : 'Create account'}
            </button>
          ))}
        </div>
      ) : null}

      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={mode} {...swap} className="mt-6">
          {mode === 'signin' ? (
            <form onSubmit={signIn} className="space-y-4">
              {emailField}
              <Field id="auth-password" label="Password">
                <PasswordInput id="auth-password" required autoComplete="current-password" value={password} onChange={event => setPassword(event.target.value)} />
              </Field>
              <button type="submit" className="auth-primary progress-button" data-progress={busy || undefined} disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}<ArrowRight className="h-5 w-5" aria-hidden="true" /></button>
              <div className="flex flex-wrap justify-between gap-3 pt-1">
                <button type="button" className="auth-link" onClick={() => go('code')}>Email me a sign-in code</button>
                <button type="button" className="auth-link" onClick={() => go('forgot')}>Forgot password?</button>
              </div>
            </form>
          ) : mode === 'signup' ? (
            <form onSubmit={signUp} className="space-y-4">
              {emailField}
              <Field id="auth-new-password" label="Create a password" hint={`At least ${MIN_PASSWORD} characters. A short phrase is easy to remember.`}>
                <PasswordInput id="auth-new-password" required minLength={MIN_PASSWORD} autoComplete="new-password" value={password} onChange={event => setPassword(event.target.value)} />
              </Field>
              <Field id="auth-confirm" label="Type it again">
                <PasswordInput id="auth-confirm" required autoComplete="new-password" value={confirm} onChange={event => setConfirm(event.target.value)} />
              </Field>
              <label className="flex items-start gap-3 text-sm leading-6">
                <input type="checkbox" required className="mt-1 h-4 w-4 accent-[#192820]" checked={consent} onChange={event => setConsent(event.target.checked)} />
                <span>I am 18 or older, or my parent or guardian agrees, and I have read the <Link href="/privacy" className="underline underline-offset-4">privacy policy</Link>.</span>
              </label>
              <button type="submit" className="auth-primary progress-button" data-progress={busy || undefined} disabled={busy}>{busy ? 'Creating your account…' : 'Create account'}<ArrowRight className="h-5 w-5" aria-hidden="true" /></button>
              <p className="text-xs text-[#526054]">We email you a 6-digit code to verify your address before your account is active.</p>
            </form>
          ) : mode === 'verify' || mode === 'code-verify' ? (
            <form onSubmit={verify(mode === 'verify' ? 'email' : 'magiclink')} className="space-y-5">
              {back(mode === 'verify' ? 'signup' : 'code')}
              <div className="flex items-center gap-3">
                <span className="badge-tile shrink-0" style={{ background: '#ffd166' }}><MailCheck className="h-6 w-6" aria-hidden="true" /></span>
                <div>
                  <h2 id="otp-heading" className="text-xl font-black">{mode === 'verify' ? 'Verify your email' : 'Enter your sign-in code'}</h2>
                  <p className="break-all text-sm text-[#526054]">Code sent to {cleanEmail() || 'your email'}</p>
                </div>
              </div>
              {mode === 'verify' && !email ? emailField : null}
              <OtpInput value={code} onChange={setCode} disabled={busy} labelledBy="otp-heading" />
              <button type="submit" className="auth-primary progress-button" data-progress={busy || undefined} disabled={busy || code.length !== 6}>{busy ? 'Checking…' : mode === 'verify' ? 'Verify and activate' : 'Sign in'}<BadgeCheck className="h-5 w-5" aria-hidden="true" /></button>
              <p className="text-sm">No email? Check spam, then {resendButton}.</p>
            </form>
          ) : mode === 'code' || mode === 'forgot' ? (
            <form onSubmit={requestCode(mode)} className="space-y-4">
              {back('signin', 'Back to sign in')}
              <h2 className="text-xl font-black">{mode === 'code' ? 'Sign in with a code' : 'Reset your password'}</h2>
              <p className="text-sm leading-6 text-[#526054]">{mode === 'code' ? 'We email you a 6-digit code. No password needed.' : 'We email you a 6-digit code, then you choose a new password.'}</p>
              {emailField}
              <button type="submit" className="auth-primary progress-button" data-progress={busy || undefined} disabled={busy}>{busy ? 'Sending…' : 'Email me a code'}<ArrowRight className="h-5 w-5" aria-hidden="true" /></button>
              <button type="button" className="auth-link" onClick={() => go(mode === 'code' ? 'code-verify' : 'reset')}>I already have a code</button>
            </form>
          ) : mode === 'reset' ? (
            <form onSubmit={verify('recovery')} className="space-y-5">
              {back('forgot')}
              <h2 id="otp-heading" className="text-xl font-black">Enter your reset code</h2>
              {!email ? emailField : <p className="break-all text-sm text-[#526054]">Code sent to {cleanEmail()}</p>}
              <OtpInput value={code} onChange={setCode} disabled={busy} labelledBy="otp-heading" />
              <Field id="auth-reset-password" label="New password" hint={`At least ${MIN_PASSWORD} characters.`}>
                <PasswordInput id="auth-reset-password" required minLength={MIN_PASSWORD} autoComplete="new-password" value={password} onChange={event => setPassword(event.target.value)} />
              </Field>
              <button type="submit" className="auth-primary progress-button" data-progress={busy || undefined} disabled={busy || code.length !== 6}>{busy ? 'Saving…' : 'Save new password'}<ArrowRight className="h-5 w-5" aria-hidden="true" /></button>
              <p className="text-sm">No email? Check spam, then {resendButton}.</p>
            </form>
          ) : (
            <form onSubmit={setNewPassword} className="space-y-4">
              <h2 className="text-xl font-black">Choose a new password</h2>
              <Field id="auth-recover-password" label="New password" hint={`At least ${MIN_PASSWORD} characters.`}>
                <PasswordInput id="auth-recover-password" required minLength={MIN_PASSWORD} autoComplete="new-password" value={password} onChange={event => setPassword(event.target.value)} />
              </Field>
              <button type="submit" className="auth-primary progress-button" data-progress={busy || undefined} disabled={busy}>{busy ? 'Saving…' : 'Save new password'}<ArrowRight className="h-5 w-5" aria-hidden="true" /></button>
            </form>
          )}
        </motion.div>
      </AnimatePresence>
      {noticeBox}
    </div>
  );
}
