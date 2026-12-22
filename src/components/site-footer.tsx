'use client';

import { usePathname } from 'next/navigation';
import { brandForPath } from '@/lib/brand-scope';
import { CyberText } from '@/components/cybersecurity/cyber-logo';
import Link from 'next/link';
import { ArrowUp, Github, Link2, Mail, MapPin, MessageCircle } from 'lucide-react';

import { BrandLockup } from '@/components/brand-lockup';
import { brandMenus } from '@/lib/brand-menus';
import { CONTACT_EMAIL, CONTACT_EMAIL_HREF, WHATSAPP_HREF } from '@/lib/contact';
import { SOCIAL_PROFILES } from '@/lib/site';

export function SiteFooter() {
  const brand = brandForPath(usePathname());
  const { about, footer } = brandMenus[brand];
  return (
    <footer className="border-t border-hairline bg-surface">
      <div className="shell py-14">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div data-reveal className="max-w-sm">
            <BrandLockup />

            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              {about}
            </p>

            <div className="mt-6 space-y-2.5 text-sm text-muted-foreground">
              <a
                href={CONTACT_EMAIL_HREF}
                className="flex items-center gap-2.5 hover:text-foreground"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                {CONTACT_EMAIL}
              </a>
              <a
                href={WHATSAPP_HREF}
                className="flex items-center gap-2.5 hover:text-foreground"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                WhatsApp +234 814 403 6429
              </a>
              <p className="flex items-center gap-2.5">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Lagos, Nigeria
              </p>
              <a
                href="https://github.com/Cyberrezoned"
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center gap-2.5 hover:text-foreground"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                github.com/Cyberrezoned
              </a>
              {SOCIAL_PROFILES.map(profile => (
                <a key={profile} href={profile} target="_blank" rel="me noreferrer noopener" className="flex items-center gap-2.5 hover:text-foreground">
                  <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {new URL(profile).hostname.replace(/^www\./, '')}{new URL(profile).pathname.replace(/\/$/, '')}
                </a>
              ))}
            </div>
          </div>

          {footer.map((group) => (
            <div key={group.title} data-reveal>
              <p className="text-[0.8125rem] font-semibold text-foreground">{group.title}</p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="text-sm text-muted-foreground hover:text-foreground"
                      >
                        <CyberText>{link.label}</CyberText>
                      </a>
                    ) : (
                      <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground">
                        <CyberText>{link.label}</CyberText>
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-hairline pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} SuleZeen. All rights reserved.</p>
          <p className="flex gap-4">
            <Link href="/privacy" className="hover:text-foreground">Privacy policy</Link>
            <Link href="/terms" className="hover:text-foreground">Terms of use</Link>
          </p>
          <a className="footer-top" href="#main">Back to top <ArrowUp size={14} aria-hidden="true" /></a>
          <p>
            {brand === 'sulezeen' ? 'Logistics. Cybersecurity. Training. Built in Nigeria.' : <Link href="/" className="hover:text-foreground">Part of the SuleZeen group</Link>}
          </p>
        </div>
      </div>
    </footer>
  );
}
