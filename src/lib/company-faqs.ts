import { COMPANY_DESCRIPTION, businesses } from '@/lib/company';
import { CONTACT_EMAIL, WHATSAPP_DISPLAY } from '@/lib/contact';

const [logistics, cyber, academy] = businesses;

/** Questions people ask about the company. Shown on the homepage and reused in structured data and llms.txt. */
export const companyFaqs = [
  { q: 'What does SuleZeen do?', a: COMPANY_DESCRIPTION },
  { q: 'What is SuleZeen Logistics?', a: logistics.description },
  { q: 'What is ZeenTheCyber?', a: cyber.description },
  { q: 'What is SuleZeen Academy?', a: academy.description },
  { q: 'How much do the cybersecurity services cost?', a: 'PCI DSS Compliance Readiness has a fixed fee. The other services have starting prices in naira, set by what is in scope. Enter your email on any service page to view them. You get a fixed quote after a free 15-minute scoping call.' },
  { q: 'How do I contact SuleZeen?', a: `Email ${CONTACT_EMAIL} or send a WhatsApp message to ${WHATSAPP_DISPLAY}. SuleZeen is based in Lagos, Nigeria.` },
];
