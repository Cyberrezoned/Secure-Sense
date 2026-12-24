import type { Metadata } from 'next';
import Link from 'next/link';

import { Stage } from '@/components/three/stage';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Course Emails',
  robots: { index: false, follow: false },
};

type Props = { searchParams: Promise<{ u?: string; t?: string; done?: string }> };

export default async function UnsubscribePage({ searchParams }: Props) {
  const { u, t, done } = await searchParams;
  const valid = typeof u === 'string' && typeof t === 'string' && /^[0-9a-f-]{36}$/i.test(u) && /^[\w-]{20,}$/.test(t);

  return (
    <div className="shell max-w-xl py-14 md:py-20">
      <div className="flex items-center justify-between gap-4">
        <h1 className="display-2">Course emails.</h1>
        <Stage scene="icon-envelope" className="hidden h-[140px] w-[150px] shrink-0 sm:block" />
      </div>
      {done ? (
        <p className="lede mt-5">Done. We will not send you any more course follow-up emails. Sign-in links still arrive when you ask for one.</p>
      ) : valid ? (
        <>
          <p className="lede mt-5">Stop welcome, results, project review and reminder emails about your SuleZeen courses?</p>
          <form method="post" action={`/api/learn/unsubscribe?u=${encodeURIComponent(u)}&t=${encodeURIComponent(t)}`} className="mt-8">
            <Button type="submit" size="lg">Stop course emails</Button>
          </form>
        </>
      ) : (
        <p className="lede mt-5">This link is incomplete. Open the link from the bottom of a course email again.</p>
      )}
      <p className="mt-10"><Link href="/learn" className="text-link">Back to the courses</Link></p>
    </div>
  );
}
