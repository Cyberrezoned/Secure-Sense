import { ArrowRight, ClipboardCheck, Shield } from 'lucide-react';
import Link from 'next/link';

import { CtaBanner } from '@/components/company/cta-banner';
import { PageHero } from '@/components/company/page-hero';
import { SectionHeading } from '@/components/company/section-heading';
import { RequestQuoteForm } from '@/components/request-a-quote/request-quote-form';
import { Button } from '@/components/ui/button';
import { emailHref } from '@/lib/contact';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata(
  'Request a Quote',
  'Scope SuleZeen security or supply-chain work, or inquire about ZeenTheCyber community research, learning and awareness.',
  '/request-a-quote'
);

export default function RequestQuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Request a Quote"
        title="Scope the right engagement with SuleZeen."
        description="Discuss a Studio content or learning partnership, commodity supply-chain infrastructure, or SuleZeen security services. You can also ask about ZeenTheCyber community research, learning, awareness and tools."
        actions={
          <>
            <Button asChild size="lg">
              <Link href={emailHref('SuleZeen project enquiry')}>
                Email the team
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </>
        }
        aside={
          <div className="space-y-4">
            {[
              {
                title: 'Assessment requests',
                description: 'Penetration tests, red teaming, architecture reviews, and security validation projects.',
                icon: Shield,
              },
              {
                title: 'Ongoing programmes',
                description: 'Compliance readiness, detection and response, and security operations work.',
                icon: ClipboardCheck,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="rounded-md border border-hairline bg-surface p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-md border border-primary/20 bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <p className="font-medium text-foreground">{item.title}</p>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.description}</p>
                </div>
              );
            })}
          </div>
        }
      />

      <section className="shell py-20 md:py-24">
        <SectionHeading
          eyebrow="Enquiry form"
          title="Tell us what you need."
          description="Describe your organisation, the work you have in mind and your timing. We will reply by email."
        />
        <div className="mt-10 surface p-6 md:p-8">
          <RequestQuoteForm />
        </div>
      </section>

      <div className="shell pb-20 md:pb-24">
        <CtaBanner
          title="Need a broader conversation before you request a quote?"
          description="Email us to discuss strategy, partnerships, or multi-phase programs before you define the scope."
          primaryHref={emailHref('Strategy or partnership enquiry')}
          primaryLabel="Email the team"
          secondaryHref="/cybersecurity"
          secondaryLabel="Explore the community"
        />
      </div>
    </>
  );
}
