'use client';

import { usePathname } from 'next/navigation';
import { brandForPath } from '@/lib/brand-scope';
import { CyberText, CyberLogo } from '@/components/cybersecurity/cyber-logo';
import Link from 'next/link';
import { ArrowUp, Github, Link2, Mail, MapPin, MessageCircle } from 'lucide-react';

import { BrandLockup } from '@/components/brand-lockup';
import { cybersecurityCommunity } from '@/lib/company';
import { CONTACT_EMAIL, CONTACT_EMAIL_HREF, WHATSAPP_HREF } from '@/lib/contact';
import { SOCIAL_PROFILES } from '@/lib/site';

const footerGroups = [
  {
    title: 'Explore SuleZeen',
    links: [
      { href: '/supply-chain', label: 'SuleZeen Supply Chain' },
      { href: cybersecurityCommunity.href, label: cybersecurityCommunity.name },
      { href: '/studio', label: 'SuleZeen Studio' },
      { href: '/learn', label: 'Free online courses' },
      // Linked here so the route is reachable rather than sitemap-only.
      { href: '/solutions', label: 'Industry solutions' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/company', label: 'About' },
      { href: '/community', label: 'Research' },
      { href: '/contact', label: 'Contact' },
      { href: '/investors', label: 'For investors' },
      { href: '/request-a-quote', label: 'Request a quote' },
    ],
  },
  {
    title: 'Data sources',
    links: [
      { href: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog', label: 'CISA KEV catalogue', external: true },
      { href: 'https://nvd.nist.gov/', label: 'NIST NVD', external: true },
      { href: 'https://www.first.org/epss/', label: 'FIRST EPSS', external: true },
    ],
  },
];

const cyberFooterGroups = [
  {
    title: 'Research and tools',
    links: [
      { href: '/community', label: 'Research and explainers' },
      { href: '/platform', label: 'Security tools' },
      { href: '/integrations', label: 'Integration planning' },
    ],
  },
  {
    title: 'Security services',
    links: [
      { href: '/cybersecurity#services', label: 'All services and prices' },
      { href: '/cybersecurity/pci-dss-readiness', label: 'PCI DSS readiness' },
      { href: '/cybersecurity/penetration-testing', label: 'Penetration testing' },
      { href: '/solutions', label: 'Industry solutions' },
      { href: '/contact?securityReview=1', label: 'Request a security review' },
    ],
  },
  footerGroups[2],
];

export function SiteFooter() {
  const cyber = brandForPath(usePathname()) === 'cyber';
  return (
    <footer className="border-t border-hairline bg-surface">
      <div className="shell py-14">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div data-reveal className="max-w-sm">
            <BrandLockup />

            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              {cyber ? 'Cybersecurity services for Nigerian organisations: penetration testing, compliance readiness, detection and response, and security engineering. ZeenTheCyber is part of SuleZeen.' : <>A technology company in Lagos, Nigeria: supply chain technology, cybersecurity through <CyberLogo variant="inline" />, and technology training through SuleZeen Studio.</>}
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

          {(cyber ? cyberFooterGroups : footerGroups).map((group) => (
            <div key={group.title} data-reveal>
              <p className="text-[0.8125rem] font-semibold text-foreground">{group.title}</p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    {'external' in link && link.external ? (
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
            {cyber ? <Link href="/company" className="hover:text-foreground">About the parent company</Link> : 'Supply chain. Cybersecurity. Tech training. Built in Nigeria.'}
          </p>
        </div>
      </div>
    </footer>
  );
}
