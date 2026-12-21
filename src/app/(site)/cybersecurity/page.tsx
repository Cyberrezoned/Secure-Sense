import Link from 'next/link';
import { NicheNews } from '@/components/news/niche-news';
import { ContactBand, SECURITY_CONTACT_PATH } from '@/components/cybersecurity/contact-band';
import { ServicesDirectory } from '@/components/cybersecurity/services-directory';
import styles from '@/components/cybersecurity/corporate.module.css';
import { JsonLd, breadcrumbs } from '@/components/json-ld';
import { achievements } from '@/lib/achievements';
import { cybersecurityCommunity } from '@/lib/company';
import { SECURITY_REVIEW_EMAIL_HREF, SECURITY_REVIEW_WHATSAPP_HREF } from '@/lib/contact';
import { pageMetadata } from '@/lib/page-metadata';
import { findSecurityService, naira, priceOffer, securityServices, servicePath } from '@/lib/services';
import { SITE_URL } from '@/lib/site';

export const metadata = pageMetadata(
  'Cybersecurity Services in Nigeria',
  'Penetration testing, PCI DSS and ISO 27001 readiness, detection and response, and security engineering for Nigerian organisations. Fixed quotes before work begins.',
  cybersecurityCommunity.href,
);

const facts = [
  { value: 'Over 20', label: 'Engineers across offensive, defensive and compliance practices' },
  { value: achievements.find(item => item.id === 'vapt')?.value, label: 'Vulnerability assessment and penetration testing engagements completed in 2026' },
  { value: 'ISO/IEC 27001', label: 'Information security management systems set up in 2026 to support readiness' },
];

const stages = [
  { name: 'Scope', text: 'We agree the systems, requirements, deliverables, timeline and price in writing.' },
  { name: 'Assess', text: 'Our engineers test systems and controls, and record evidence for every finding.' },
  { name: 'Remediate', text: 'We rank findings by risk, assign owners and support your team through each fix.' },
  { name: 'Verify and hand over', text: 'We check the fixes and hand over the reports, evidence and documentation.' },
];

const environments = [
  { name: 'Commercial platforms', text: 'Your licensed SIEM, endpoint protection, cloud and identity platforms.' },
  { name: 'Open-source tools', text: 'Wazuh, Suricata and Sigma for monitoring, network detection and portable detection rules.' },
  { name: 'Mixed environments', text: 'Commercial and open-source systems connected through shared alerts, workflows and evidence.' },
];

const standards = [
  { name: 'PCI DSS v4.0.1', text: 'Payment card data security', href: 'https://www.pcisecuritystandards.org/document_library/' },
  { name: 'ISO/IEC 27001', text: 'Information security management', href: 'https://www.iso.org/standard/27001' },
  { name: 'Nigeria Data Protection Act', text: 'Personal data handling and privacy governance', href: 'https://ndpc.gov.ng/' },
  { name: 'Central Bank of Nigeria', text: 'Cybersecurity requirements for financial institutions', href: 'https://www.cbn.gov.ng/' },
  { name: 'SEC Nigeria', text: 'Risk and governance requirements for capital-market operators', href: 'https://sec.gov.ng/' },
  { name: 'NIST CSF 2.0', text: 'Security strategy and governance', href: 'https://www.nist.gov/cyberframework' },
  { name: 'CIS Controls', text: 'System hardening and operational security', href: 'https://www.cisecurity.org/controls/v8-1' },
  { name: 'OWASP ASVS', text: 'Application security verification', href: 'https://asvs.owasp.org/' },
];

const resources = [
  { name: 'Security research', text: 'Technical explainers on phishing, cloud security and identity.', href: '/community' },
  { name: 'Security tools', text: 'Live vulnerability intelligence and article analysis.', href: '/platform' },
  { name: 'Integrations', text: 'How a security alert moves from a chat channel to a closed engineering ticket.', href: '/integrations' },
];

const groupServices = [
  { name: 'Supply chain', text: 'Vehicle dispatch, produce tracking and verified handover for agricultural marketplaces.', href: '/supply-chain' },
  { name: 'SuleZeen Studio', text: 'Technology training, content production and social media management.', href: '/studio' },
  { name: 'Courses', text: 'Self-paced courses with lessons, quizzes and projects.', href: '/learn' },
];

export default function CybersecurityPage() {
  const pci = findSecurityService('pci-dss-readiness');
  return (
    <div className={styles.page} data-motion-area="cyber">
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@graph': [
          breadcrumbs({ name: 'ZeenTheCyber', path: '/cybersecurity' }),
          ...securityServices.map(service => ({
            '@type': 'Service' as const,
            name: service.name,
            description: service.summary,
            url: `${SITE_URL}${servicePath(service)}`,
            offers: priceOffer(service),
            areaServed: 'NG',
            provider: { '@id': `${SITE_URL}/#organization` },
          })),
        ],
      }} />

      <section className={styles.hero} aria-labelledby="security-title">
        <div className={`shell ${styles.heroGrid}`}>
          <div>
            <h1 id="security-title">Security testing, compliance and engineering for Nigerian organisations</h1>
            <p className={styles.lead}>ZeenTheCyber helps banks, fintechs and growing businesses find security weaknesses, fix them, and show the evidence to customers, auditors and regulators.</p>
            <div className={styles.actions}>
              <Link href={SECURITY_CONTACT_PATH} className={styles.button}>Contact our team</Link>
              <a href="#services" className={styles.buttonQuiet}>View services and pricing</a>
            </div>
          </div>
          {pci?.pricing.kind === 'fixed' && <div className={styles.summary}>
            <h2>{pci.name}</h2>
            <dl>
              <div><dt>Standard</dt><dd>PCI DSS v4.0.1</dd></div>
              <div><dt>Fixed fee</dt><dd>{naira(pci.pricing.fee)}</dd></div>
              <div><dt>Timeline</dt><dd>{pci.timeline}</dd></div>
            </dl>
            <Link href={servicePath(pci)}>View the engagement</Link>
          </div>}
        </div>
      </section>

      <section id="delivery" className={styles.facts} aria-label="Our record">
        <div className="shell">
          <dl>{facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>
          <p className={styles.note}>Company-reported. 2026 work covers January to 17 November.</p>
        </div>
      </section>

      <ServicesDirectory />

      <section className={`${styles.section} ${styles.tint}`} aria-labelledby="delivery-model-title">
        <div className={`shell ${styles.split}`}>
          <div>
            <h2 id="delivery-model-title">How we deliver</h2>
            <p className={styles.intro}>Work moves through four stages, so you know what happens next and who owns it.</p>
          </div>
          <ol className={`${styles.rows} ${styles.numbered}`}>
            {stages.map(stage => <li key={stage.name}><h3>{stage.name}</h3><p>{stage.text}</p></li>)}
          </ol>
        </div>
        <div className={`shell ${styles.split}`}>
          <div>
            <h2>The tools you already use</h2>
            <p className={styles.intro}>You do not need to replace your security platforms to work with us.</p>
          </div>
          <dl className={styles.rows}>
            {environments.map(item => <div key={item.name}><dt>{item.name}</dt><dd>{item.text}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="standards-title">
        <div className={`shell ${styles.split}`}>
          <div>
            <h2 id="standards-title">Standards and regulations</h2>
            <p className={styles.intro}>We agree which of these apply to you when we scope the work.</p>
            <p className={styles.note}>Links go to official sources. These references describe the scope of our work and do not imply certification or endorsement.</p>
          </div>
          <dl className={styles.rows}>
            {standards.map(item => <div key={item.name}><dt><a href={item.href}>{item.name}</a></dt><dd>{item.text}</dd></div>)}
          </dl>
        </div>
      </section>

      <div className={styles.tint}><NicheNews topic="cyber" /></div>

      <section className={styles.section} aria-labelledby="resources-title">
        <div className={`shell ${styles.split}`}>
          <h2 id="resources-title">Research and tools</h2>
          <dl className={styles.rows}>
            {resources.map(item => <div key={item.name}><dt><Link href={item.href}>{item.name}</Link></dt><dd>{item.text}</dd></div>)}
          </dl>
        </div>
        <div className={`shell ${styles.split}`}>
          <h2>Also from SuleZeen</h2>
          <dl className={styles.rows}>
            {groupServices.map(item => <div key={item.name}><dt><Link href={item.href}>{item.name}</Link></dt><dd>{item.text}</dd></div>)}
          </dl>
        </div>
      </section>

      <ContactBand title="Discuss your security requirements" emailLink={SECURITY_REVIEW_EMAIL_HREF} whatsappLink={SECURITY_REVIEW_WHATSAPP_HREF} />
    </div>
  );
}
