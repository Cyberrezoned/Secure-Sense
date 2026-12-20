'use client';

import { CyberText } from '@/components/cybersecurity/cyber-logo';


import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu } from 'lucide-react';
import { motion } from 'motion/react';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { BrandLockup } from '@/components/brand-lockup';
import { ThemeToggle } from '@/components/theme-toggle';
import { cn } from '@/lib/utils';
import { cybersecurityCommunity } from '@/lib/company';
import { brandForPath } from '@/lib/brand-scope';
import { CALL_HREF } from '@/lib/contact';
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';
import { INSTANT, calmMotion } from '@/lib/motion-tokens';

const companyNavItems = [
  { href: '/supply-chain', label: 'Supply Chain' },
  { href: cybersecurityCommunity.href, label: cybersecurityCommunity.name },
  { href: '/studio', label: 'Studio' },
  { href: '/learn', label: 'Courses' },
  { href: '/company', label: 'Company' },
];

const communityNavItems = [
  { href: '/cybersecurity', label: 'Overview' },
  { href: '/cybersecurity#services', label: 'Services' },
  { href: '/cybersecurity#news', label: 'News' },
  { href: '/community', label: 'Research' },
  { href: '/platform', label: 'Security tools' },
  { href: '/integrations', label: 'Integrations' },
];

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const navItems = brandForPath(pathname) === 'cyber' ? communityNavItems : companyNavItems;
  const [open, setOpen] = useState(false);
  const reduced = usePrefersReducedMotion();

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-surface">
      <div className="shell flex h-20 items-center justify-between gap-2 sm:gap-6">
        <div className="flex items-center gap-8 xl:gap-14">
          <BrandLockup />

          <nav aria-label="Main" className="hidden items-center gap-5 lg:flex xl:gap-7">
            {navItems.map((item) => {
              const active = isActive(pathname, item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="nav-link"
                  data-active={active || undefined}
                  aria-current={active ? 'page' : undefined}
                >
                  <CyberText>{item.label}</CyberText>
                  {/* One bar for the whole nav: it slides to the section being opened. */}
                  {active ? (
                    <motion.span
                      layoutId="nav-indicator"
                      className="nav-indicator"
                      transition={{ layout: reduced ? INSTANT : { duration: calmMotion.duration, ease: calmMotion.ease } }}
                      aria-hidden="true"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Button asChild size="sm">
            <a href={CALL_HREF}>Book a call</a>
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Open navigation">
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[86vw] max-w-sm border-hairline p-0">
              <div className="flex h-full flex-col p-6">
                <SheetTitle className="sr-only">Navigation</SheetTitle>
                <BrandLockup onNavigate={() => setOpen(false)} />

                <nav aria-label="Main" className="public-menu mt-8 flex flex-col">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        'border-b border-hairline py-3 text-[0.9375rem] font-medium transition-colors',
                        isActive(pathname, item.href)
                          ? 'text-foreground'
                          : 'text-muted-foreground hover:text-foreground'
                      )}
                    >
                      <CyberText>{item.label}</CyberText>
                    </Link>
                  ))}
                </nav>

                <div className="mt-auto flex flex-col gap-2 pt-8">
                  <Button asChild>
                    <a href={CALL_HREF} onClick={() => setOpen(false)}>
                      Book a call
                    </a>
                  </Button>
                  <Button asChild variant="outline">
                    <Link href="/request-a-quote" onClick={() => setOpen(false)}>
                      Request a quote
                    </Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <span className="reading-progress" aria-hidden="true" />
    </header>
  );
}
