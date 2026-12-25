import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

import { DeliveryAchievements } from '@/components/company/delivery-achievements';
import { JsonLd, breadcrumbs } from '@/components/json-ld';
import { Stage } from '@/components/three/stage';
import { ShareLinks } from '@/components/share-links';
import { SULEZEEN_MVP_URL } from '@/lib/company';
import { CALL_HREF, emailHref } from '@/lib/contact';
import { investorBio } from '@/lib/investor-bio';
import { pageMetadata } from '@/lib/page-metadata';
import { SITE_URL } from '@/lib/site';

export const metadata = pageMetadata('For Investors', 'Group bio, current stage and 2026 delivery record of SuleZeen, a Lagos technology group in logistics, cybersecurity and training.', '/investors');

export default function InvestorsPage() {
  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@graph': [
          breadcrumbs({ name: 'For investors', path: '/investors' }),
          { '@type': 'AboutPage', name: 'SuleZeen for investors', url: `${SITE_URL}/investors`, description: investorBio.short, about: { '@id': `${SITE_URL}/#organization` } },
        ],
      }} />

      <section className="shell editorial-section">
        <p className="section-index">For investors</p>
        <h1 className="editorial-title mt-8 max-w-4xl">One Nigerian group. Three technology businesses.</h1>
        <Stage scene="group" className="mt-10 h-[300px] sm:h-[380px] lg:h-[460px]" />
        <div className="mt-10 max-w-3xl space-y-6 text-lg leading-relaxed text-muted-foreground">
          {investorBio.long.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
          <a href={emailHref('Investor enquiry')} className="text-link">Email us about investing<ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
          <a href={SULEZEEN_MVP_URL} className="text-link">See the SuleZeen Logistics MVP<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
        </div>
      </section>

      <section className="border-y border-hairline bg-surface">
        <div className="shell editorial-section">
          <div className="flex items-center justify-between gap-6">
            <h2 className="display-2">The group at a glance.</h2>
            <Stage scene="icon-globe" className="h-[150px] w-[170px] shrink-0" />
          </div>
          <dl className="mt-10 border-t border-hairline">
            {investorBio.facts.map(([term, detail]) => (
              <div key={term} data-swing className="grid gap-2 border-b border-hairline py-6 md:grid-cols-[14rem_1fr] md:gap-8">
                <dt className="text-sm font-semibold">{term}</dt>
                <dd className="max-w-3xl text-sm leading-7 text-muted-foreground">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <DeliveryAchievements />

      <section className="shell pb-20">
        <h2 className="display-2">Short bio.</h2>
        <p className="mt-4 text-sm text-muted-foreground">For programme applications, event listings and introductions.</p>
        <blockquote className="mt-6 max-w-3xl border-l-2 border-primary pl-6 text-lg leading-relaxed">{investorBio.short}</blockquote>
        <p className="mt-8 max-w-3xl text-sm leading-7 text-muted-foreground">
          This page is general company information. It is not an offer to sell or a solicitation to buy securities. Achievements are reported by the company for the stated period.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link href={CALL_HREF} className="text-link">Book a conversation<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
        <div className="mt-10 max-w-3xl">
          <ShareLinks path="/investors" title="SuleZeen: a technology group in logistics, cybersecurity and training" />
        </div>
      </section>
    </>
  );
}
