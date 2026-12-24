import { LegalPage, type LegalSection } from '@/components/legal-page';
import { CONTACT_EMAIL } from '@/lib/contact';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata(
  'Terms of Use',
  'The terms that apply when you use the SuleZeen website, its tools, learning material and published content.',
  '/terms',
);

const sections: LegalSection[] = [
  {
    id: 'use',
    heading: 'Using this site',
    paragraphs: [
      'These terms apply to this website. By using it you agree to them. Services we deliver, including security work, logistics work and training, are governed by a separate written agreement or the terms confirmed with you before you pay.',
    ],
  },
  {
    id: 'information',
    heading: 'Information, not advice',
    paragraphs: [
      'Articles, news summaries, frameworks and tools are general information. They are not legal, financial, investment or professional security advice for your situation. Check important decisions with a qualified person.',
      'Demonstrations, workflow drawings, sample records, portraits and role descriptions marked or presented as illustrative are not real transactions, people or endorsements.',
    ],
  },
  {
    id: 'learning',
    heading: 'Learning and earning',
    paragraphs: [
      'Academy topics, plans and worksheets help you learn. They do not enrol you in instructor-led training.',
      'Our free online courses are self-paced. A record of completion shows that lessons, quizzes and a self-submitted project were marked complete. It does not verify identity and is not a professional certification or accredited qualification.',
      'Nothing here guarantees a job, platform eligibility, customers or income. Submit only your own work and links you are allowed to share. If you are under 18, you need a parent or guardian’s agreement to open an account.',
    ],
  },
  {
    id: 'acceptable',
    heading: 'Acceptable use',
    items: [
      'Use security material only on systems you own or have written permission to test.',
      'Do not attack, overload, scrape at harmful volume or try to get around the access controls of this site.',
      'Do not submit unlawful content, malware, or other people’s personal or confidential information to our forms or tools.',
    ],
  },
  {
    id: 'ownership',
    heading: 'Content and ownership',
    paragraphs: [
      'The SuleZeen, SuleZeen Logistics, ZeenTheCyber and SuleZeen Academy names, logos, text and design belong to SuleZeen unless stated otherwise. You may share links and quote short extracts with attribution.',
      'News headlines, excerpts and images belong to their publishers, and framework names and marks belong to their owners. Showing them does not imply endorsement or certification.',
    ],
  },
  {
    id: 'liability',
    heading: 'Availability and liability',
    paragraphs: ['We try to keep the site accurate and available but provide it as it is. Live data comes from third parties and can be late, incomplete or unavailable. To the extent the law allows, we are not liable for loss caused by relying on the site or being unable to use it.'],
  },
  {
    id: 'law',
    heading: 'Law and contact',
    paragraphs: [`These terms are governed by the laws of the Federal Republic of Nigeria. We may update them and will change the effective date when we do. Questions go to ${CONTACT_EMAIL}.`],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of use"
      badge="icon-document"
      summary="The rules for using this website, its tools and its published material."
      effective="28 November 2026"
      sections={sections}
      other={{ href: '/privacy', label: 'privacy policy' }}
    />
  );
}
