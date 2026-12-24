import { LegalPage, type LegalSection } from '@/components/legal-page';
import { CONTACT_EMAIL } from '@/lib/contact';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata(
  'Privacy Policy',
  'What SuleZeen collects through this website, why, who processes it, and the rights you have under the Nigeria Data Protection Act.',
  '/privacy',
);

// Keep this in step with the code: if the site starts collecting or sending
// something new, this page has to say so.
const sections: LegalSection[] = [
  {
    id: 'who',
    heading: 'Who we are',
    paragraphs: [
      `SuleZeen is a technology company based in Lagos, Nigeria. For information collected through this website we are the data controller. Write to us about privacy at ${CONTACT_EMAIL}.`,
      'This policy covers this website. Other services, including the SuleZeen Logistics MVP on its own subdomain and any work under a signed agreement, may have their own terms.',
    ],
  },
  {
    id: 'collect',
    heading: 'What we collect',
    items: [
      ['Enquiry form', 'Your name, company or channel name, email address, phone number if you give it, team size, industry, timeline, the services you select and your message.'],
      ['Price requests', 'The email address you enter to view our security prices, and which service you were looking at.'],
      ['Messages you send us', 'Whatever you include when you email or message us on WhatsApp, together with your contact details.'],
      ['Article analysis', 'The text you paste into the analysis tool. It is sent to Google’s Gemini API to produce a summary, tags and a content review. Do not paste confidential or personal information.'],
      ['Course accounts', 'If you sign in to our courses: your email address, the lessons and quizzes you complete, your quiz scores, the name you put on your record of completion, and the project links and notes you send us. Our reviewers can see your submissions.'],
      ['Course emails', 'If you have a course account we email you sign-in, verification and password-reset codes when you ask for them. We also send a welcome email, your results when you finish a course, the outcome of a project review, and a reminder if you have not studied for a week. Every one of these has a link to stop them; sign-in codes still arrive when you request one.'],
      ['Technical logs', 'Our hosting provider records standard request information such as IP address, browser, pages requested and time. We also use your IP address briefly to limit repeated form submissions and abuse.'],
      ['Usage measurement', 'On our hosted site we use Vercel Web Analytics and Speed Insights to see which pages are visited and how quickly they load, and Cloudflare Web Analytics for aggregate traffic and performance. They are designed to work without advertising cookies and report in aggregate.'],
    ],
  },
  {
    id: 'device',
    heading: 'What stays in your browser',
    paragraphs: ['The site does not set advertising or cross-site tracking cookies. It uses your browser’s storage for these things:'],
    items: [
      'Your light, dark or system theme choice.',
      'A content planner draft, only when you choose to save one. It stays on your device and is not sent to us.',
      'Our security prices, after you ask to view them, until you close the tab.',
      'Your course progress and saved project. Without an account it stays on your device. With an account it is also saved to your account, and signing in keeps you signed in on that browser until you sign out.',
    ],
  },
  {
    id: 'why',
    heading: 'Why we use it',
    items: [
      ['To answer you', 'To reply to enquiries, follow up when you ask to view prices, and take steps you ask for before any agreement.'],
      ['To run the tools you choose', 'To return an analysis when you submit text, and to keep your course progress and send course emails when you sign in. You can decline by not using the tool, and stop course emails at any time.'],
      ['To keep the site safe and working', 'To prevent abuse, fix faults and understand which pages are useful. We rely on our legitimate interest in running a secure service.'],
      ['To meet legal duties', 'Where the law requires us to keep or disclose information.'],
    ],
  },
  {
    id: 'share',
    heading: 'Who else processes it',
    paragraphs: ['We do not sell personal information. These providers process it so the site can work, and some may do so outside Nigeria:'],
    items: [
      ['Vercel', 'Hosting, request logs and usage measurement.'],
      ['Resend', 'Delivery of enquiry and price-request emails to our inbox and of course sign-in codes to you.'],
      ['Zoho', 'Sending course emails from our mailbox.'],
      ['Cloudflare', 'Delivering the site, protecting it from attacks, aggregate traffic analytics, and storing course accounts, progress and project submissions.'],
      ['Google', 'Processing of text submitted to the article analysis tool.'],
      ['Upstash', 'Counting recent submissions to limit abuse, where enabled.'],
      ['News publishers', 'The news sections load images directly from publishers’ servers, which receive your IP address and browser details as with any web request.'],
      ['Links you follow', 'WhatsApp, Google Meet, GitHub, social networks and other sites have their own privacy policies once you open them.'],
    ],
  },
  {
    id: 'keep',
    heading: 'How long we keep it',
    paragraphs: ['We keep enquiry information for as long as we need it to deal with your request, manage any work that follows and meet legal or accounting duties. We keep course account information while your account exists. Ask us to delete either and we will do so unless we have to keep it.'],
  },
  {
    id: 'rights',
    heading: 'Your rights',
    paragraphs: [
      'Under the Nigeria Data Protection Act 2023 you can ask us for a copy of your personal information, ask us to correct or delete it, restrict or object to its use, ask for it in a portable form, and withdraw consent where we rely on it. Email us to make a request. We may need to confirm who you are.',
      'If you have a course account you can do two of these yourself on your account page: turn course emails off or on, and delete your account together with your saved progress, project submissions and email settings.',
      'You can also complain to the Nigeria Data Protection Commission.',
    ],
  },
  {
    id: 'children',
    heading: 'Young people',
    paragraphs: ['The Academy is open to young people. If you are under 18, ask a parent or guardian to contact us for you. If you believe a child has sent us personal information without that consent, tell us and we will delete it.'],
  },
  {
    id: 'security',
    heading: 'Security and changes',
    paragraphs: [
      'We use encrypted connections and limit access to enquiry information. No method of transmission or storage is completely secure.',
      'If our handling of information changes, we will update this page and its effective date.',
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      badge="icon-lock"
      summary="What this website collects, why, who processes it and what you can ask us to do."
      effective="21 December 2026"
      sections={sections}
      other={{ href: '/terms', label: 'terms of use' }}
    />
  );
}
