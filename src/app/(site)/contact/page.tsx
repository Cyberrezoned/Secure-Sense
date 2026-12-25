import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { EnquiryPage } from '@/components/contact/enquiry-page';
import { CyberText } from '@/components/cybersecurity/cyber-logo';
import { businesses } from '@/lib/company';
import { CONTACT_EMAIL } from '@/lib/contact';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata(
  'Contact',
  'Contact the SuleZeen group in Lagos, or go straight to SuleZeen Logistics, ZeenTheCyber or SuleZeen Academy.',
  '/contact',
);

export default function ContactPage() {
  return (
    <EnquiryPage
      brand="sulezeen"
      name="SuleZeen"
      title="Contact the SuleZeen group."
      description="For partnerships, investment and general questions. If you know which business you need, go straight to its team below."
      formTitle="Send the group an enquiry."
      formDescription={`Tell us about your organisation and what you need. This form sends your details to ${CONTACT_EMAIL}.`}
    >
      <section className="shell pb-20 md:pb-24" aria-labelledby="teams-title">
        <h2 id="teams-title" className="display-2">Contact a business directly</h2>
        <ul className="mt-8 border-t border-hairline">
          {businesses.map(item => (
            <li key={item.href} data-swing className="grid gap-3 border-b border-hairline py-6 md:grid-cols-[1fr_1.4fr_auto] md:items-center md:gap-8">
              <p className="text-xl font-semibold"><CyberText>{item.name}</CyberText></p>
              <p className="text-sm leading-7 text-muted-foreground">{item.summary}</p>
              <Link href={`${item.href}/contact`} className="text-link" aria-label={`Contact ${item.name}`}>Contact<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </li>
          ))}
        </ul>
      </section>
    </EnquiryPage>
  );
}
