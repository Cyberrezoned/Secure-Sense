import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CalendarDays, CircleCheck, Coins, Mail, Phone, Settings, ShieldCheck, Tag, Users } from 'lucide-react';
import { CyberLogo } from '@/components/cybersecurity/cyber-logo';
import { FloatingCta } from '@/components/cybersecurity/floating-cta';
import { JsonLd, breadcrumbs } from '@/components/json-ld';
import { pageMetadata } from '@/lib/page-metadata';
import { SITE_URL } from '@/lib/site';
import { CONTACT_EMAIL, WHATSAPP_DISPLAY, emailHref, whatsappHref } from '@/lib/contact';
import { findSecurityService, naira, securityServices, servicePath } from '@/lib/services';
import styles from './service.module.css';

type ServicePageProps = { params: Promise<{ service: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => securityServices.map(service => ({ service: service.slug }));

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const service = findSecurityService((await params).service);
  if (!service) return {};
  return pageMetadata(service.name, service.summary, servicePath(service));
}

const reasons = [
  { icon: Users, label: 'Over 20 engineers across offensive, defensive and compliance practices' },
  { icon: Settings, label: 'End-to-end support, from first assessment to final handover' },
  { icon: ShieldCheck, label: 'Clear scope, honest boundaries and evidence you can use' },
];

export default async function SecurityServicePage({ params }: ServicePageProps) {
  const service = findSecurityService((await params).service);
  if (!service) notFound();

  const path = servicePath(service);
  const emailLink = emailHref(service.enquiry.subject, service.enquiry.body);
  const whatsappLink = whatsappHref(`Hello ZeenTheCyber, I would like to discuss ${service.name}. Our organisation: `);
  const others = securityServices.filter(item => item.slug !== service.slug);
  const { pricing } = service;
  const ServiceIcon = service.icon;

  return (
    <div className={styles.page} data-motion-area="cyber">
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@graph': [
          breadcrumbs({ name: 'ZeenTheCyber', path: '/cybersecurity' }, { name: service.name, path }),
          {
            '@type': 'Service',
            name: service.name,
            description: service.summary,
            areaServed: 'NG',
            provider: { '@id': `${SITE_URL}/#organization` },
            ...(pricing.kind === 'fixed' ? { offers: { '@type': 'Offer', price: pricing.fee, priceCurrency: 'NGN' } } : {}),
          },
          {
            '@type': 'FAQPage',
            mainEntity: service.faqs.map(faq => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } })),
          },
        ],
      }} />

      <section className={styles.hero} aria-labelledby="service-title">
        <div className={`${styles.container} ${styles.heroGrid}`}>
          <div>
            <p className={styles.kicker}><CyberLogo variant="inline" /> <span aria-hidden="true">·</span> <Link href="/cybersecurity#services">Services</Link> <span aria-hidden="true">/</span> {service.label}</p>
            <h1 id="service-title">{service.headline} <span>{service.accent}</span></h1>
            <p className={styles.heroCopy}>{service.summary}</p>
            <div className={styles.heroActions}>
              <a href={emailLink} className={styles.ctaPrimary}>Get started today <ArrowRight size={18} aria-hidden="true" /></a>
              <a href={whatsappLink} className={styles.ctaGhost}>Ask on WhatsApp</a>
            </div>
          </div>
          <div className={styles.feeCard}>
            <ServiceIcon className={styles.feeIcon} size={34} aria-hidden="true" />
            {pricing.kind === 'fixed' ? <>
              <p className={styles.feeLabel}>Fixed professional fee</p>
              <p className={styles.feeAmount}>{naira(pricing.fee)}</p>
              <p className={styles.feeNote}><Tag size={16} aria-hidden="true" /> {pricing.note}</p>
            </> : <>
              <p className={styles.feeLabel}>Engagement</p>
              <p className={styles.feeScoped}>Scoped to your environment</p>
              <p className={styles.feeNote}><Tag size={16} aria-hidden="true" /> {pricing.note}</p>
            </>}
            <dl className={styles.feeFacts}>
              <div><dt>Timeline</dt><dd>{service.timeline}</dd></div>
              <div><dt>First step</dt><dd>Free 15-min call</dd></div>
            </dl>
          </div>
        </div>
        <div className={styles.container}>
          <ul className={styles.benefits} aria-label={`What ${service.label} gives you`}>
            {service.outcomes.map(({ icon: Icon, title }) => <li key={title}><Icon size={26} aria-hidden="true" /><span>{title}</span></li>)}
          </ul>
        </div>
      </section>

      <section className={`${styles.container} ${styles.entails}`} aria-labelledby="entails-title">
        <p className={styles.eyebrow}>What it entails</p>
        <h2 id="entails-title" className={styles.bigTitle}>Step by step,<br /><span>nothing hidden.</span></h2>
        <ol className={styles.phases}>
          {service.phases.map((phase, index) => <li key={phase.title}>
            <span className={styles.phaseNumber}>{String(index + 1).padStart(2, '0')}</span>
            <h3>{phase.title}</h3>
            <p>{phase.text}</p>
          </li>)}
        </ol>
      </section>

      <section className={styles.detailBand} aria-label="Coverage and deliverables">
        <div className={`${styles.container} ${styles.detailGrid}`}>
          <div>
            <p className={styles.eyebrow}>{service.coverage.title}</p>
            <ul className={styles.chips}>{service.coverage.items.map(item => <li key={item}>{item}</li>)}</ul>
            <p className={`${styles.eyebrow} ${styles.spaced}`}>Built for</p>
            <ul className={styles.checklist}>
              {service.audience.map(item => <li key={item}><CircleCheck size={20} aria-hidden="true" />{item}</li>)}
            </ul>
          </div>
          <div className={styles.panel}>
            <h2>What you walk away with</h2>
            <ul className={styles.iconList}>
              {service.deliverables.map(({ icon: Icon, title }) => <li key={title}><Icon size={22} aria-hidden="true" />{title}</li>)}
            </ul>
            <div className={styles.split}>
              <div>
                <h3><CalendarDays size={18} aria-hidden="true" /> Timeline</h3>
                <p className={styles.bigStat}>{service.timeline}</p>
                <p className={styles.small}>{pricing.kind === 'fixed' ? 'From project kickoff' : 'Set with you during scoping'}</p>
              </div>
              <div>
                <h3><Coins size={18} aria-hidden="true" /> {pricing.kind === 'fixed' ? 'Payment milestones' : 'Pricing'}</h3>
                {pricing.kind === 'fixed' ? <ul className={styles.milestones}>
                  {pricing.milestones.map(m => <li key={m.stage}>
                    <strong>{m.percent}% ({naira(pricing.fee * m.percent / 100)})</strong>
                    <span>{m.stage}</span>
                  </li>)}
                </ul> : <p className={styles.small}>{pricing.note}</p>}
              </div>
            </div>
          </div>
        </div>
        <p className={`${styles.container} ${styles.boundary}`}><strong>Agreed before work begins.</strong> {service.boundary}</p>
      </section>

      <section className={styles.why} aria-labelledby="why-title">
        <div className={`${styles.container} ${styles.whyGrid}`}>
          <h2 id="why-title">Why ZeenTheCyber?</h2>
          <ul>
            {reasons.map(({ icon: Icon, label }) => <li key={label}><Icon size={26} aria-hidden="true" /><span>{label}</span></li>)}
          </ul>
        </div>
      </section>

      <section className={`${styles.container} ${styles.faqs}`} aria-labelledby="faq-title">
        <h2 id="faq-title" className={styles.bigTitle}>Questions,<br /><span>answered.</span></h2>
        <div>
          {service.faqs.map(faq => <details key={faq.q} className={styles.faq}>
            <summary>{faq.q}</summary>
            <p>{faq.a}</p>
          </details>)}
        </div>
      </section>

      <section className={styles.cta} aria-labelledby="cta-title">
        <div className={styles.container}>
          <h2 id="cta-title">Ready when you are.</h2>
          <p>Tell us what you need. We&apos;ll scope it with you on a free 15-minute call, with no obligation.</p>
          <div className={styles.ctaRow}>
            <a href={emailLink} className={styles.ctaPrimary}>Get started today <ArrowRight size={18} aria-hidden="true" /></a>
            <a href={emailLink} className={styles.contactItem}><Mail size={20} aria-hidden="true" />{CONTACT_EMAIL}</a>
            <a href={whatsappLink} className={styles.contactItem}><Phone size={20} aria-hidden="true" />{WHATSAPP_DISPLAY}</a>
          </div>
        </div>
      </section>

      <section className={`${styles.container} ${styles.others}`} aria-labelledby="others-title">
        <p className={styles.eyebrow}>More from ZeenTheCyber</p>
        <h2 id="others-title" className={styles.bigTitle}>Explore our other services.</h2>
        <div className={styles.otherGrid}>
          {others.map(item => {
            const Icon = item.icon;
            return <Link key={item.slug} href={servicePath(item)} className={styles.otherCard}>
              <Icon size={28} aria-hidden="true" />
              <h3>{item.label}</h3>
              <p>{item.hook}</p>
              <span>Explore <ArrowRight size={16} aria-hidden="true" /></span>
            </Link>;
          })}
        </div>
      </section>
      <FloatingCta />
    </div>
  );
}
