import Link from 'next/link';
import {
  ArrowRight, CalendarDays, CircleCheck, ClipboardCheck, Coins, CreditCard, FileSearch,
  Handshake, Layers, Mail, Phone, Settings, ShieldCheck, Tag, TrendingUp, Users, Wrench,
} from 'lucide-react';
import { CyberLogo } from '@/components/cybersecurity/cyber-logo';
import { JsonLd, breadcrumbs } from '@/components/json-ld';
import { pageMetadata } from '@/lib/page-metadata';
import { SITE_URL } from '@/lib/site';
import { CONTACT_EMAIL, WHATSAPP_DISPLAY, emailHref, whatsappHref } from '@/lib/contact';
import { PCI_DSS_OFFER } from '@/lib/offers';
import styles from './pci.module.css';

const PATH = '/cybersecurity/pci-dss-readiness';

export const metadata = pageMetadata(
  'PCI DSS Compliance Readiness',
  'A fixed-fee PCI DSS v4.0.1 readiness engagement: gap assessment, remediation guidance, policies and an evidence pack, delivered in 4–6 weeks.',
  PATH,
);

const benefits = [
  { icon: ShieldCheck, label: 'Reduce payment risk' },
  { icon: Handshake, label: 'Meet acquirer and partner requirements' },
  { icon: CreditCard, label: 'Protect cardholder data' },
  { icon: TrendingUp, label: 'Strengthen customer trust' },
];

const scope = [
  'Understand your business, payment setup and cardholder data flow',
  'Assess your environment against PCI DSS v4.0.1 requirements',
  'Identify gaps, risks and remediation needs',
  'Provide remediation guidance and validation',
  'Develop or update the required security policies and documentation',
  'Prepare compliance evidence and a readiness report',
];

const deliverables = [
  { icon: FileSearch, label: 'PCI DSS gap assessment report' },
  { icon: Wrench, label: 'Remediation plan and validation' },
  { icon: Layers, label: 'Security policies and compliance documentation' },
  { icon: ClipboardCheck, label: 'PCI DSS readiness report with evidence pack' },
];

const reasons = [
  { icon: Users, label: 'Practical, industry-aligned PCI DSS expertise' },
  { icon: Settings, label: 'End-to-end support from assessment to readiness' },
  { icon: ShieldCheck, label: 'A cybersecurity partner for financial and payment businesses' },
];

const naira = (amount: number) => `₦${amount.toLocaleString('en-NG')}`;

const ENQUIRY_EMAIL_HREF = emailHref(
  'PCI DSS readiness enquiry',
  'Hello ZeenTheCyber,\n\nI would like to start a PCI DSS Compliance Readiness engagement.\nOrganisation:\nHow we accept card payments:\nOur acquirer or partner deadline:\nValidation route (SAQ or QSA), if known:',
);
const ENQUIRY_WHATSAPP_HREF = whatsappHref('Hello ZeenTheCyber, I would like to discuss the PCI DSS Compliance Readiness engagement. Our organisation: ');

export default function PciDssReadinessPage() {
  const { fee, milestones, timeline } = PCI_DSS_OFFER;
  return (
    <div className={styles.page} data-motion-area="cyber">
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@graph': [
          breadcrumbs({ name: 'ZeenTheCyber', path: '/cybersecurity' }, { name: 'PCI DSS Compliance Readiness', path: PATH }),
          {
            '@type': 'Service',
            name: 'PCI DSS Compliance Readiness',
            description: 'Gap assessment, remediation guidance, policies and an evidence pack to prepare for PCI DSS v4.0.1 validation.',
            areaServed: 'NG',
            provider: { '@id': `${SITE_URL}/#organization` },
            offers: { '@type': 'Offer', price: fee, priceCurrency: 'NGN' },
          },
        ],
      }} />

      <section className={styles.hero} aria-labelledby="pci-title">
        <div className={`${styles.container} ${styles.heroGrid}`}>
          <div>
            <p className={styles.kicker}><CyberLogo variant="inline" /> · Compliance readiness</p>
            <h1 id="pci-title">PCI DSS Compliance <span>Readiness</span></h1>
            <p className={styles.heroCopy}>
              Get your payment environment ready for PCI DSS v4.0.1, protect cardholder data,
              and build trust with your customers, partners and regulators.
            </p>
            <div className={styles.heroActions}>
              <a href={ENQUIRY_EMAIL_HREF} className={styles.ctaPrimary}>Get started today <ArrowRight size={18} aria-hidden="true" /></a>
              <a href={ENQUIRY_WHATSAPP_HREF} className={styles.ctaGhost}>Ask on WhatsApp</a>
            </div>
          </div>
          <div className={styles.feeCard}>
            <p className={styles.feeLabel}>Fixed professional fee</p>
            <p className={styles.feeAmount}>{naira(fee)}</p>
            <p className={styles.feeNote}><Tag size={16} aria-hidden="true" /> All-inclusive readiness engagement, fixed price</p>
            <dl className={styles.feeFacts}>
              <div><dt>Timeline</dt><dd>{timeline}</dd></div>
              <div><dt>Standard</dt><dd>PCI DSS v4.0.1</dd></div>
            </dl>
          </div>
        </div>
        <div className={styles.container}>
          <ul className={styles.benefits} aria-label="What the engagement helps you do">
            {benefits.map(({ icon: Icon, label }) => <li key={label}><Icon size={26} aria-hidden="true" /><span>{label}</span></li>)}
          </ul>
        </div>
      </section>

      <section className={`${styles.container} ${styles.body}`} aria-label="Engagement details">
        <div className={styles.column}>
          <h2>Our offer</h2>
          <p className={styles.lede}>
            A comprehensive PCI DSS Compliance Readiness engagement that assesses your current
            environment, closes compliance gaps, and prepares you for a successful PCI DSS v4.0.1
            validation (SAQ or QSA).
          </p>
          <h2 className={styles.spaced}>Scope of work</h2>
          <ul className={styles.checklist}>
            {scope.map(item => <li key={item}><CircleCheck size={20} aria-hidden="true" />{item}</li>)}
          </ul>
        </div>

        <div className={styles.column}>
          <div className={styles.panel}>
            <h2>Key deliverables</h2>
            <ul className={styles.iconList}>
              {deliverables.map(({ icon: Icon, label }) => <li key={label}><Icon size={22} aria-hidden="true" />{label}</li>)}
            </ul>
          </div>
          <div className={styles.split}>
            <div className={styles.panel}>
              <h3><CalendarDays size={20} aria-hidden="true" /> Timeline</h3>
              <p className={styles.bigStat}>{timeline}</p>
              <p className={styles.small}>From project kickoff</p>
            </div>
            <div className={styles.panel}>
              <h3><Coins size={20} aria-hidden="true" /> Payment milestones</h3>
              <ul className={styles.milestones}>
                {milestones.map(m => <li key={m.stage}>
                  <strong>{m.percent}% ({naira(fee * m.percent / 100)})</strong>
                  <span>{m.stage}</span>
                </li>)}
              </ul>
            </div>
          </div>
          <p className={styles.small}>
            This engagement prepares you for validation. Your Report on Compliance or Self-Assessment
            Questionnaire is accepted by your acquirer, or completed with a Qualified Security Assessor.
          </p>
        </div>
      </section>

      <section className={styles.why} aria-labelledby="why-title">
        <div className={`${styles.container} ${styles.whyGrid}`}>
          <h2 id="why-title">Why ZeenTheCyber?</h2>
          <ul>
            {reasons.map(({ icon: Icon, label }) => <li key={label}><Icon size={26} aria-hidden="true" /><span>{label}</span></li>)}
          </ul>
        </div>
      </section>

      <section className={`${styles.container} ${styles.contact}`} aria-label="Start the engagement">
        <a href={ENQUIRY_EMAIL_HREF} className={styles.ctaPrimary}>Get started today <ArrowRight size={18} aria-hidden="true" /></a>
        <a href={ENQUIRY_EMAIL_HREF} className={styles.contactItem}><Mail size={20} aria-hidden="true" />{CONTACT_EMAIL}</a>
        <a href={ENQUIRY_WHATSAPP_HREF} className={styles.contactItem}><Phone size={20} aria-hidden="true" />{WHATSAPP_DISPLAY}</a>
        <Link href="/cybersecurity#security-scope" className={styles.contactItem}>See all security services <ArrowRight size={16} aria-hidden="true" /></Link>
      </section>
    </div>
  );
}
