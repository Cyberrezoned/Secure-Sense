'use client';

import { useActionState, useEffect, useState, useSyncExternalStore } from 'react';
import { requestPrices } from '@/lib/actions';
import { emailHref } from '@/lib/contact';
import type { PriceList } from '@/lib/services';
import styles from './corporate.module.css';

/*
 * Prices never ship with the page. The server returns them once a visitor gives
 * an email address, and they stay in this tab until it closes. Do not pass a
 * price to these components as a prop: that would put it in the page source.
 */
const KEY = 'zeen-prices';
const EVENT = 'zeen-prices-change';
let memory: string | null = null;

const read = () => {
  try { return sessionStorage.getItem(KEY) ?? memory; } catch { return memory; }
};
const subscribe = (notify: () => void) => {
  window.addEventListener(EVENT, notify);
  return () => window.removeEventListener(EVENT, notify);
};
const save = (prices: PriceList) => {
  memory = JSON.stringify(prices);
  try { sessionStorage.setItem(KEY, memory); } catch { /* Storage is blocked: memory lasts for this page. */ }
  window.dispatchEvent(new Event(EVENT));
};

function usePrices(): PriceList | null {
  const stored = useSyncExternalStore(subscribe, read, () => null);
  if (!stored) return null;
  try { return JSON.parse(stored) as PriceList; } catch { return null; }
}

/** The price once unlocked; until then a link to the email form. */
export function PriceValue({ slug, formId }: { slug: string; formId: string }) {
  const price = usePrices()?.[slug];
  return price ? <>{price.label}</> : <a href={`#${formId}`} className={styles.priceLink}>View price</a>;
}

/** One payment-schedule amount, or the total when no stage is given. */
export function PriceAmount({ slug, stage }: { slug: string; stage?: number }) {
  const price = usePrices()?.[slug];
  if (!price) return <span className={styles.locked}>Enter email to view</span>;
  return <>{stage === undefined ? price.label : price.stages[stage]}</>;
}

export function PriceForm({ id, service }: { id: string; service?: string }) {
  const unlocked = usePrices() !== null;
  // Controlled, so an error does not clear what the visitor typed.
  const [email, setEmail] = useState('');
  const [state, action, pending] = useActionState(requestPrices, {});

  useEffect(() => { if (state.prices) save(state.prices); }, [state.prices]);

  return (
    <div id={id} className={styles.gate}>
      <p role="status" className={unlocked ? undefined : 'sr-only'}>
        {unlocked ? 'Prices are now shown for all services. We will reply to your email with any help you need.' : ''}
      </p>
      {!unlocked && <form action={action}>
        <input type="hidden" name="service" value={service ?? ''} />
        <div className="absolute left-[-9999px]" aria-hidden="true">
          <label htmlFor={`${id}-website`}>Leave this field empty</label>
          <input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <label htmlFor={`${id}-email`}>Enter your work email to view prices</label>
        <div className={styles.gateRow}>
          <input id={`${id}-email`} name="email" type="email" value={email} onChange={event => setEmail(event.target.value)} required maxLength={254} autoComplete="email" placeholder="you@company.com" aria-describedby={`${id}-note`} aria-invalid={state.error ? true : undefined} />
          <button type="submit" disabled={pending} data-progress={pending || undefined} className="progress-button">{pending ? 'Checking…' : 'View prices'}</button>
        </div>
        {state.error && <p role="alert" className={styles.gateError}>{state.error} <a href={emailHref('Price request', 'Hello ZeenTheCyber,\n\nPlease send me your service prices.')}>Email us instead</a></p>}
        <p id={`${id}-note`} className={styles.note}>We use your email to follow up on this request. It does not add you to a newsletter. See our <a href="/privacy">privacy policy</a>.</p>
      </form>}
    </div>
  );
}
