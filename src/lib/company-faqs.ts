import { COMPANY_DESCRIPTION, businesses } from '@/lib/company';
import { CONTACT_EMAIL, WHATSAPP_DISPLAY } from '@/lib/contact';
import { findSecurityService, naira } from '@/lib/services';

const [supplyChain, cyber, studio] = businesses;
const pci = findSecurityService('pci-dss-readiness');
const pciPrice = pci?.pricing.kind === 'fixed'
  ? `${pci.name} has a fixed fee of ${naira(pci.pricing.fee)} and takes ${pci.timeline}. `
  : '';

/** Questions people ask about the company. Shown on the homepage and reused in structured data and llms.txt. */
export const companyFaqs = [
  { q: 'What does SuleZeen do?', a: COMPANY_DESCRIPTION },
  { q: 'What is SuleZeen Supply Chain?', a: supplyChain.description },
  { q: 'What is ZeenTheCyber?', a: cyber.description },
  { q: 'What is SuleZeen Studio?', a: studio.description },
  { q: 'How much do the cybersecurity services cost?', a: `${pciPrice}Other security services are quoted at a fixed price after a free 15-minute scoping call.` },
  { q: 'How do I contact SuleZeen?', a: `Email ${CONTACT_EMAIL} or send a WhatsApp message to ${WHATSAPP_DISPLAY}. SuleZeen is based in Lagos, Nigeria.` },
];
