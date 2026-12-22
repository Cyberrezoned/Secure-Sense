import { EnquiryPage } from '@/components/contact/enquiry-page';
import { CONTACT_EMAIL } from '@/lib/contact';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata(
  'Contact Our Security Team',
  'Contact ZeenTheCyber about penetration testing, PCI DSS or ISO 27001 readiness, detection and response, or a security review for a buyer.',
  '/cybersecurity/contact',
);

export default function CybersecurityContactPage() {
  return (
    <EnquiryPage
      brand="cyber"
      name="ZeenTheCyber"
      title="Talk to our security team."
      description="Start with a free 15-minute call. We agree what is in scope, then send you a fixed quote before any work begins."
      formTitle="What do you need to secure?"
      formDescription={`Tell us what a buyer, auditor or regulator is asking for, your deadline and any known gaps. Your request goes to ${CONTACT_EMAIL}.`}
      securityReview
    />
  );
}
