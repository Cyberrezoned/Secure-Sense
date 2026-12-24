import { CyberText } from '@/components/cybersecurity/cyber-logo';
import { DeliveryAchievements } from '@/components/company/delivery-achievements';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { COMPANY_DESCRIPTION, businesses } from '@/lib/company';
import { pageMetadata } from '@/lib/page-metadata';
import { JsonLd, breadcrumbs } from '@/components/json-ld';
import { Stage } from '@/components/three/stage';

export const metadata = pageMetadata('About the Group', COMPANY_DESCRIPTION, '/company');

const BADGES = { '/logistics': 'icon-truck', '/cybersecurity': 'icon-shield', '/academy': 'icon-screen' } as const;

export default function CompanyPage() {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@graph': [breadcrumbs({ name: 'About the group', path: '/company' })] }} />
      <section className="shell editorial-section">
        <p className="section-index">About the group</p>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-20">
          <h1 className="editorial-title">SuleZeen.</h1>
          <p className="max-w-xl text-xl leading-relaxed text-muted-foreground md:text-2xl">{COMPANY_DESCRIPTION}</p>
        </div>
        <Stage scene="group" className="mt-10 h-[360px] sm:h-[420px] lg:h-[520px]" labels={businesses.map(({ name, href }) => ({ text: name, href }))} />
        <p className="mt-12 flex flex-wrap items-baseline justify-between gap-4 border-t border-hairline pt-6 text-sm text-muted-foreground">Lagos, Nigeria<Link href="/investors" className="text-link">Group bio for investors<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></p>
      </section>

      <section className="border-y border-hairline bg-surface">
        <div className="shell editorial-section">
          <h2 className="display-2">Three businesses, each with one focus.</h2>
          <div data-stagger="fade" className="mt-10 border-t border-hairline">
            {businesses.map(item => (
              <article key={item.name} className="grid gap-6 border-b border-hairline py-10 md:grid-cols-[1fr_1.4fr] md:gap-12 lg:py-12">
                <div>
                  <Stage scene={BADGES[item.href]} className="h-[130px] w-[150px] -ml-3" />
                  <h3 className="max-w-sm font-headline text-2xl font-semibold leading-tight md:text-3xl"><CyberText>{item.name}</CyberText></h3>
                  <p className="mt-3 text-sm text-muted-foreground">{item.category}</p>
                </div>
                <div>
                  <p className="leading-7 text-muted-foreground"><CyberText>{item.description}</CyberText></p>
                  <Link href={item.href} className="text-link mt-6">Visit <CyberText>{item.name}</CyberText><ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="shell editorial-section grid gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
        <h2 className="max-w-sm font-headline text-3xl font-semibold leading-tight md:text-4xl">Why one group?</h2>
        <div className="max-w-2xl space-y-6 text-lg leading-relaxed text-muted-foreground">
          <p>A delivery record and an access log have something in common. Both are only useful if people can trust who made them, what changed and who had permission.</p>
          <p>SuleZeen Logistics applies that idea to produce moving between farms, warehouses and buyers. ZeenTheCyber applies it to the systems organisations depend on. SuleZeen Academy teaches the skills behind both.</p>
          <p>Each business has its own customers, pages and enquiries. The group connects them and sets the direction.</p>
        </div>
      </section>

      <DeliveryAchievements />

      <section data-reveal="fade" className="shell editorial-section grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
        <div>
          <p className="section-index">Work with SuleZeen</p>
          <h2 className="mt-5 max-w-xl font-headline text-3xl font-semibold leading-tight md:text-4xl">Talk to the group.</h2>
        </div>
        <div className="md:justify-self-end">
          <Link href="/contact" className="text-link">Contact us<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  );
}
