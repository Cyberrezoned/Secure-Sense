import { EnquiryPage } from '@/components/contact/enquiry-page';
import { CONTACT_EMAIL } from '@/lib/contact';
import { pageMetadata } from '@/lib/page-metadata';
import { studioInterest } from '@/lib/studio-growth';
import { TECH_INTEREST_PREFIX } from '@/lib/studio-tracks';

export const metadata = pageMetadata(
  'Contact',
  'Contact SuleZeen Academy about technology training, creator training, youth and community programmes, or content and social media services.',
  '/academy/contact',
);

export default async function AcademyContactPage({ searchParams }: { searchParams: Promise<{ studioPath?: string | string[] }> }) {
  const interest = studioInterest((await searchParams).studioPath);
  return (
    <EnquiryPage
      brand="academy"
      name="SuleZeen Academy"
      title="Tell us what you want to learn."
      description="Ask about tech training, creator training or a programme for your school or community. We will share current formats, fees and availability."
      formTitle={interest?.startsWith(TECH_INTEREST_PREFIX) ? 'Tell us where you are starting.' : interest ? 'Let’s plan your next step as a creator.' : 'Start with your goal.'}
      formDescription={interest ? `Your interest: ${interest}. Tell us where you are starting and what you want help with. Your enquiry goes to ${CONTACT_EMAIL}.` : `Tell us your goal and the time you can give each week. Your enquiry goes to ${CONTACT_EMAIL}.`}
      studioInterest={interest}
    />
  );
}
