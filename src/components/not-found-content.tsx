import { CyberText } from '@/components/cybersecurity/cyber-logo';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Stage } from '@/components/three/stage';

const destinations = [
  { href: '/logistics', label: 'SuleZeen Logistics' },
  { href: '/cybersecurity', label: 'ZeenTheCyber' },
  { href: '/academy', label: 'SuleZeen Academy' },
  { href: '/learn', label: 'Free online courses' },
];

/** The body of the 404 page, shared by the root and the site-wide not-found pages. */
export function NotFoundContent() {
  return (
    <section className="shell grid gap-10 py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-32">
      <div>
      <p className="eyebrow">Error 404</p>
      <h1 className="display-1 mt-5 max-w-2xl">This page does not exist.</h1>
      <p className="lede mt-5 max-w-xl">
        The address may be mistyped, or the page may have moved. These are the main destinations.
      </p>

      <ul className="mt-10 grid max-w-2xl gap-px overflow-hidden rounded-md border border-hairline bg-hairline sm:grid-cols-2">
        {destinations.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="flex items-center justify-between gap-4 bg-card px-5 py-4 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              <CyberText>{item.label}</CyberText>
              <ArrowRight className="h-4 w-4 text-primary" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/">Back to home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/contact">Contact us</Link>
        </Button>
      </div>
      </div>
      <Stage scene="lost" className="h-[300px] sm:h-[380px] lg:h-[460px]" />
    </section>
  );
}
