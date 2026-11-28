import { CyberText } from '@/components/cybersecurity/cyber-logo';
import { DeliveryAchievements } from '@/components/company/delivery-achievements';
import { StandardsSlider } from '@/components/company/standards-slider';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { COMPANY_DESCRIPTION } from '@/lib/company';
import { CALL_HREF } from '@/lib/contact';
import { pageMetadata } from '@/lib/page-metadata';
import { JsonLd, breadcrumbs } from '@/components/json-ld';

export const metadata = pageMetadata('About the Company', 'SuleZeen is a Lagos technology company working on agricultural trade records, security services, tech education and the ZeenTheCyber community.', '/company');

const practices = [
  {
    number: '01',
    name: 'Supply-chain infrastructure',
    description: 'Commodity records connect farmers, warehouse operators, merchants and financiers. Our work covers the path from a graded delivery to a verified warehouse receipt, an offtake order and a financing decision.',
    detail: 'Electronic warehouse receipts / signed records / escrow workflows',
    href: '/supply-chain',
  },
  {
    number: '02',
    name: 'Cybersecurity',
    description: 'SuleZeen provides offensive security, detection and response, and compliance engineering. ZeenTheCyber is its cybersecurity community for research, learning, awareness and tools.',
    detail: 'Security services / community research / learning and awareness / tools',
    href: '/cybersecurity',
  },
];

const brands = [
  {
    name: 'SuleZeen',
    role: 'Company',
    description: 'The Nigerian Web3 technology company bringing verifiable trust to agricultural trade, supported by supply-chain infrastructure, cybersecurity, and the ZeenTheCyber community.',
  },
  {
    name: 'ZeenTheCyber',
    role: 'Cybersecurity community',
    description: 'A SuleZeen cybersecurity community for research, learning, awareness and tools, with access to SuleZeen security services.',
    href: '/cybersecurity',
  },
  {
    name: 'SuleZeen Studio',
    role: 'Creative and learning studio',
    description: 'Training in cybersecurity, cloud engineering, software development and AI development, plus content creation, social media management and monetization education.',
    href: '/studio',
  },
];

export default function CompanyPage() {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@graph': [breadcrumbs({ name: 'Company', path: '/company' })] }} />
      <section className="shell editorial-section">
        <p className="section-index">Company / Nigeria</p>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-20">
          <h1 className="editorial-title">SuleZeen.</h1>
          <p className="max-w-xl text-xl leading-relaxed text-muted-foreground md:text-2xl">{COMPANY_DESCRIPTION}</p>
        </div>
        <p className="mt-12 flex flex-wrap items-baseline justify-between gap-4 border-t border-hairline pt-6 text-sm text-muted-foreground">See where it is. Know it arrived.<Link href="/investors" className="text-link">Company bio for investors<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></p>
      </section>

      <DeliveryAchievements />

      <section className="border-y border-hairline">
        <div className="shell editorial-section grid gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
          <div>
            <p className="section-index">01 / Why these practices</p>
            <h2 className="mt-6 max-w-sm font-headline text-3xl font-semibold leading-tight md:text-4xl">Who did what, under whose authority?</h2>
          </div>
          <div className="max-w-2xl space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>A warehouse receipt records a delivery. An access log records an action. Both become useful when the people relying on them can establish who created the record, what changed and who had permission to act.</p>
            <p>That is the engineering concern linking our two practices: identity, authenticity, access controls and accountable records. In commodity trade, these questions sit behind custody and financing decisions. In cybersecurity, they shape prevention, investigation and evidence.</p>
            <p>Web3 is central to that vision. Our agricultural marketplace direction brings dispatch, produce tracking and verified handover together, with Base as the intended network for on-chain milestones. Supply-chain engineering and cybersecurity support the integrity of the records and the systems around them.</p>
          </div>
        </div>
      </section>

      <section className="shell editorial-section">
        <p className="section-index">02 / Our two practices</p>
        <div data-stagger="fade" className="mt-10 border-t border-hairline">
          {practices.map((practice) => (
            <article key={practice.name} className="grid gap-6 border-b border-hairline py-10 md:grid-cols-[3rem_1fr_1.2fr] md:gap-8 lg:py-12">
              <span className="font-mono text-sm text-primary" aria-hidden="true">{practice.number}</span>
              <h2 className="max-w-sm font-headline text-2xl font-semibold leading-tight md:text-3xl">{practice.name}</h2>
              <div>
                <p className="text-base leading-7 text-muted-foreground"><CyberText>{practice.description}</CyberText></p>
                <p className="mt-5 text-xs leading-6 text-muted-foreground">{practice.detail}</p>
                <Link href={practice.href} className="text-link mt-6">Explore {practice.name}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-hairline bg-surface">
        <div className="shell editorial-section">
          <div className="grid gap-6 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
            <p className="section-index">03 / Company and brands</p>
            <h2 className="max-w-xl font-headline text-3xl font-semibold leading-tight md:text-4xl">A clear role for each name.</h2>
          </div>
          <dl data-stagger="fade" className="mt-12 border-t border-hairline">
            {brands.map((brand) => (
              <div key={brand.name} className="grid gap-4 border-b border-hairline py-7 md:grid-cols-[1fr_1fr_2fr] md:gap-8">
                <dt className="text-lg font-semibold"><CyberText>{brand.name}</CyberText></dt>
                <dd className="text-sm text-muted-foreground">{brand.role}</dd>
                <dd>
                  <p className="text-sm leading-7 text-muted-foreground"><CyberText>{brand.description}</CyberText></p>
                  {brand.href ? <Link href={brand.href} className="text-link mt-4">Explore <CyberText>{brand.name}</CyberText><ArrowRight className="h-4 w-4" aria-hidden="true" /></Link> : null}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section data-reveal="fade" className="shell editorial-section grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
        <div>
          <p className="section-index">Work with SuleZeen</p>
          <h2 className="mt-5 max-w-xl font-headline text-3xl font-semibold leading-tight md:text-4xl">Start with the system you need to build or secure.</h2>
        </div>
        <div className="md:justify-self-end">
          <Link href={CALL_HREF} className="text-link">Book a consultation<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </section>
      <StandardsSlider />
    </>
  );
}
