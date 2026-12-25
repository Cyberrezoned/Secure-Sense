import { Stage } from '@/components/three/stage';
import { ArrowRight } from 'lucide-react';

import { PageHero } from '@/components/company/page-hero';
import { SectionHeading } from '@/components/company/section-heading';
import { RequestQuoteForm } from '@/components/request-a-quote/request-quote-form';
import { Button } from '@/components/ui/button';
import type { Brand } from '@/lib/brand-scope';
import { CALL_HREF, CONTACT_EMAIL, GOOGLE_MEET_HREF, WHATSAPP_DISPLAY, emailHref, whatsappHref } from '@/lib/contact';

/** One contact page layout for every business. The words and form options change with the brand. */
export function EnquiryPage({ brand, name, title, description, formTitle, formDescription, studioInterest, securityReview, children }: {
  brand: Brand;
  name: string;
  title: string;
  description: string;
  formTitle: string;
  formDescription: string;
  studioInterest?: string;
  securityReview?: boolean;
  children?: React.ReactNode;
}) {
  const ways = [
    { badge: 'icon-chat' as const, term: 'WhatsApp', text: 'Ask a question or arrange a time to speak.', href: whatsappHref(`Hello ${name}, I would like to enquire about: `), label: WHATSAPP_DISPLAY },
    { badge: 'icon-envelope' as const, term: 'Email', text: 'Send details, documents or a follow-up.', href: emailHref(`${name} enquiry`), label: CONTACT_EMAIL },
    {
      badge: GOOGLE_MEET_HREF ? 'icon-video' as const : 'icon-phone' as const,
      term: GOOGLE_MEET_HREF ? 'Google Meet' : 'Call',
      text: GOOGLE_MEET_HREF ? 'Join our room at the time we have agreed.' : 'Message us to agree a time.',
      href: CALL_HREF,
      label: GOOGLE_MEET_HREF ? 'Open Google Meet' : 'Discuss a time on WhatsApp',
    },
  ];
  return (
    <>
      <PageHero
        eyebrow={`${name} / Contact`}
        title={title}
        description={description}
        scene="mail"
        actions={
          <>
            <Button asChild size="lg" data-magnetic><a href="#engagement-form">Send an enquiry<ArrowRight className="h-4 w-4" aria-hidden="true" /></a></Button>
            <Button asChild variant="outline" size="lg"><a href={ways[0].href}>Message us on WhatsApp</a></Button>
          </>
        }
      />

      <section className="shell py-14 md:py-16" aria-label="Ways to reach us">
        <dl data-stagger className="grid gap-8 md:grid-cols-3">
          {ways.map(way => (
            <div key={way.term} data-swing className="border-t-2 border-primary pt-5">
              <Stage scene={way.badge} className="mb-1 h-[110px] w-[130px] -ml-3" />
              <dt className="font-semibold">{way.term}</dt>
              <dd className="mt-2 text-sm leading-7 text-muted-foreground">{way.text}</dd>
              <dd className="mt-3"><a href={way.href} className="break-all text-sm font-medium text-primary underline-offset-4 hover:underline">{way.label}</a></dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="engagement-form" className="shell scroll-mt-24 pb-20 md:pb-24">
        <SectionHeading title={formTitle} description={formDescription} eyebrow="Enquiry form" />
        <div className="mt-10 surface p-6 md:p-8">
          <RequestQuoteForm key={studioInterest ?? brand} brand={brand} studioInterest={studioInterest} securityReview={securityReview} />
        </div>
      </section>
      {children}
    </>
  );
}
