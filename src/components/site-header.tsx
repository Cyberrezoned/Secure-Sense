'use client';

import { CyberText } from '@/components/cybersecurity/cyber-logo';


import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, type CSSProperties } from 'react';
import { Menu } from 'lucide-react';
import { motion } from 'motion/react';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { BrandLockup } from '@/components/brand-lockup';
import { ThemeToggle } from '@/components/theme-toggle';
import { SearchExpand } from '@/components/search-expand';
import type { SearchItem } from '@/lib/search-index';
import { cn } from '@/lib/utils';
import { brandForPath } from '@/lib/brand-scope';
import { brandMenus } from '@/lib/brand-menus';
import { CALL_HREF } from '@/lib/contact';
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';
import { INSTANT, calmMotion } from '@/lib/motion-tokens';

function isActive(pathname: string, { href, label }: { href: string; label: string }) {
  // A brand's Overview is one page, not everything beneath it.
  return pathname === href || label !== 'Overview' && pathname.startsWith(`${href}/`);
}

export function SiteHeader({ searchItems = [] }: { searchItems?: SearchItem[] }) {
  const pathname = usePathname();
  const { nav: navItems, contact } = brandMenus[brandForPath(pathname)];
  const [open, setOpen] = useState(false);
  const reduced = usePrefersReducedMotion();
  // Origin-aware menu: where the menu button sits, relative to the menu panel, so the panel grows out of it.
  const [origin, setOrigin] = useState<CSSProperties>({});
  const rememberOrigin = (button: HTMLElement) => {
    const box = button.getBoundingClientRect();
    const width = Math.min(window.innerWidth * .86, 384);
    setOrigin({ '--ox': `${box.left + box.width / 2 - (window.innerWidth - width)}px`, '--oy': `${box.top + box.height / 2}px` } as CSSProperties);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-surface">
      <div className="shell flex h-20 items-center justify-between gap-2 sm:gap-6">
        <div className="flex items-center gap-8 xl:gap-14">
          <BrandLockup />

          <nav aria-label="Main" className="hidden items-center gap-5 lg:flex xl:gap-7">
            {navItems.map((item) => {
              const active = isActive(pathname, item);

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
          <SearchExpand items={searchItems} />
          <ThemeToggle />
          <Link href={contact.href} className="nav-link hidden xl:inline-flex">Contact</Link>
          <Button asChild size="sm" data-magnetic>
            <a href={CALL_HREF}>Book a call</a>
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Open navigation" onPointerDown={event => rememberOrigin(event.currentTarget)} onKeyDown={event => rememberOrigin(event.currentTarget)}>
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="origin-menu w-[86vw] max-w-sm border-hairline p-0" style={origin}>
              <div className="flex h-full flex-col p-6">
                <SheetTitle className="sr-only">Navigation</SheetTitle>
                <BrandLockup onNavigate={() => setOpen(false)} />
                <div className="mt-6"><SearchExpand items={searchItems} alwaysOpen onNavigate={() => setOpen(false)} /></div>

                <nav aria-label="Main" className="public-menu mt-8 flex flex-col">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        'border-b border-hairline py-3 text-[0.9375rem] font-medium transition-colors',
                        isActive(pathname, item)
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
                    <Link href={contact.href} onClick={() => setOpen(false)}>
                      {contact.label}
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
