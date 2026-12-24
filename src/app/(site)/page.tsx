import Link from 'next/link';
import { ArrowDown, ArrowRight } from 'lucide-react';

import { CtaBanner } from '@/components/company/cta-banner';
import { DeliveryAchievements } from '@/components/company/delivery-achievements';
import { ProductReel } from '@/components/company/product-reel';
import { CyberText } from '@/components/cybersecurity/cyber-logo';
import { JsonLd } from '@/components/json-ld';
import { Stage } from '@/components/three/stage';
import { COMPANY_DESCRIPTION, businesses } from '@/lib/company';
import { companyFaqs } from '@/lib/company-faqs';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata('Technology Group: Logistics, Cybersecurity and Training in Nigeria', COMPANY_DESCRIPTION, '/');

const BADGES = { '/logistics': 'icon-truck', '/cybersecurity': 'icon-shield', '/academy': 'icon-screen' } as const;

export default function HomePage() {
  return (
    <div data-motion-area="home">
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: companyFaqs.map(faq => ({ '@type': 'Question' as const, name: faq.q, acceptedAnswer: { '@type': 'Answer' as const, text: faq.a } })),
      }} />
      <section className="shell pb-14 pt-12 sm:pt-16 lg:pb-20 lg:pt-20">
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:items-end lg:gap-16">
          <h1 className="home-title"><span className="headline-line"><span>One group.</span></span>{' '}<span className="headline-line"><span>Three specialist</span></span>{' '}<span className="headline-line"><span>businesses.</span></span></h1>
          <div className="hero-follow max-w-md lg:pb-1">
            <p className="text-xl leading-relaxed tracking-tight sm:text-2xl">SuleZeen is a technology group in Lagos, Nigeria. Our businesses help produce reach its buyers, defend organisations, and train people in tech.</p>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-4">
              <a href="#businesses" className="text-link">Find the business you need<ArrowDown className="h-4 w-4" aria-hidden="true" /></a>
              <Link href="/company" className="text-link">About the group<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
        <Stage scene="businesses" className="mt-10 h-[380px] sm:h-[440px] lg:h-[560px]" labels={businesses.map(({ name, href }) => ({ text: name, href }))} />
      </section>

      <section id="businesses" aria-labelledby="businesses-title" className="scroll-mt-24 border-y border-hairline bg-surface">
        <div className="shell editorial-section">
          <h2 id="businesses-title" className="display-2 max-w-3xl">Go straight to the business you need.</h2>
          <div className="mt-10 border-t border-foreground/20" data-stagger="fade">
            {businesses.map(item => (
              <article key={item.href} className="grid gap-6 border-b border-foreground/20 py-10 lg:grid-cols-[1fr_1.1fr_1fr] lg:gap-14">
                <div>
                  <Stage scene={BADGES[item.href]} className="h-[130px] w-[150px] -ml-3" />
                  <h3 className="text-2xl font-semibold sm:text-3xl"><CyberText>{item.name}</CyberText></h3>
                  <p className="mt-3 text-sm text-muted-foreground">For {item.audience.charAt(0).toLowerCase() + item.audience.slice(1)}</p>
                </div>
                <p className="text-lg leading-8">{item.summary}</p>
                <div>
                  <ul className="space-y-2 text-sm leading-6 text-muted-foreground">{item.offers.map(offer => <li key={offer}>{offer}</li>)}</ul>
                  <Link href={item.href} className="text-link mt-6">Visit <CyberText>{item.name}</CyberText><ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-14 lg:pt-20"><ProductReel /></div>

      <DeliveryAchievements />

      <section id="about" aria-labelledby="about-title" className="scroll-mt-24 border-t border-hairline">
        <div className="shell editorial-section grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <h2 id="about-title" className="display-2">About SuleZeen</h2>
          <div>
            {companyFaqs.map(faq => <div key={faq.q} className="border-t border-hairline py-6 last:border-b">
              <h3 className="text-lg font-semibold">{faq.q}</h3>
              <p className="mt-2 max-w-2xl leading-7 text-muted-foreground">{faq.a}</p>
            </div>)}
          </div>
        </div>
      </section>

      <div className="shell pb-12"><CtaBanner eyebrow="Work with SuleZeen" title="Partner with the group." description="For partnerships, investment and work that involves more than one of our businesses." primaryHref="/contact" primaryLabel="Contact the group" secondaryHref="/investors" secondaryLabel="For investors" /></div>
    </div>
  );
}
