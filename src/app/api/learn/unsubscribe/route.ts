import { unsubscribeLearner } from '@/lib/learn/follow-up';
import { validUnsubscribe } from '@/lib/learn/mail';

export const dynamic = 'force-dynamic';

/**
 * Stops follow-up emails. Mail apps call this directly for one-click
 * unsubscribe (RFC 8058); the unsubscribe page's button posts here too.
 * Only POST changes anything, so link scanners that open URLs cannot.
 */
export async function POST(request: Request) {
  const url = new URL(request.url);
  const user = url.searchParams.get('u') ?? '';
  const token = url.searchParams.get('t') ?? '';
  if (!validUnsubscribe(user, token)) return new Response('This unsubscribe link is not valid.', { status: 400 });
  try {
    await unsubscribeLearner(user);
  } catch {
    return new Response('We could not update your settings. Please try again.', { status: 503 });
  }
  const fromPage = (request.headers.get('content-type') ?? '').includes('form') && !url.searchParams.has('one-click');
  return fromPage
    ? Response.redirect(new URL(`/learn/unsubscribe?done=1`, url), 303)
    : new Response(null, { status: 204 });
}
