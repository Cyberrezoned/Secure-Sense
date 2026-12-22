import { EnquiryPage } from '@/components/contact/enquiry-page';
import { CONTACT_EMAIL } from '@/lib/contact';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata(
  'Contact',
  'Talk to SuleZeen Logistics about dispatch, produce tracking and verified handover for an agricultural marketplace, warehouse or trade route in Nigeria.',
  '/logistics/contact',
);

export default function LogisticsContactPage() {
  return (
    <EnquiryPage
      brand="logistics"
      name="SuleZeen Logistics"
      title="Tell us what you move."
      description="Talk to us about tracking a trade route, connecting a warehouse, or trying the product with your marketplace."
      formTitle="Your route and your produce."
      formDescription={`Tell us what you move, where it starts and where it ends. Your enquiry goes to ${CONTACT_EMAIL}.`}
    />
  );
}
