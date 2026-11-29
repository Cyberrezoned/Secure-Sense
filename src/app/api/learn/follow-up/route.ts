import { runFollowUps } from '@/lib/learn/follow-up';
import { mailConfigured } from '@/lib/learn/mail';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

/**
 * Daily learner emails: welcome, course results, project reviews and a reminder
 * after a quiet week. Vercel Cron calls it with CRON_SECRET. Add ?dry=1 to see
 * what would be sent without sending anything.
 */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  // Unlike the news refresh, this sends email, so the secret is required.
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) {
    return new Response(null, { status: 401 });
  }
  if (!mailConfigured()) return Response.json({ error: 'SMTP or LEARN_MAIL_SECRET is not configured.' }, { status: 503 });
  const dryRun = new URL(request.url).searchParams.get('dry') === '1';
  const report = await runFollowUps({ dryRun });
  return Response.json(report, { status: 'error' in report ? 503 : 200 });
}
