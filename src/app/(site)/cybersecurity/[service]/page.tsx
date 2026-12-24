import type { Metadata } from 'next';
import Link from 'next/link';
import { Stage } from '@/components/three/stage';
import { notFound } from 'next/navigation';
import { ContactBand, SECURITY_CONTACT_PATH } from '@/components/cybersecurity/contact-band';
import { PriceAmount, PriceForm, PriceValue } from '@/components/cybersecurity/price-gate';
import styles from '@/components/cybersecurity/corporate.module.css';
import { JsonLd, breadcrumbs } from '@/components/json-ld';
import { emailHref, whatsappHref } from '@/lib/contact';
import { pageMetadata } from '@/lib/page-metadata';
import { findSecurityService, securityServices, servicePath } from '@/lib/services';
import { SITE_URL } from '@/lib/site';

type ServicePageProps = { params: Promise<{ service: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => securityServices.map(service => ({ service: service.slug }));

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const service = findSecurityService((await params).service);
  if (!service) return {};
  return pageMetadata(service.name, service.summary, servicePath(service));
}

export default async function SecurityServicePage({ params }: ServicePageProps) {
  const service = findSecurityService((await params).service);
  if (!service) notFound();

  const path = servicePath(service);
  const emailLink = emailHref(service.enquiry.subject, service.enquiry.body);
  const whatsappLink = whatsappHref(`Hello ZeenTheCyber, I would like to discuss ${service.name}. Our organisation: `);
  const others = securityServices.filter(item => item.slug !== service.slug);
  const { pricing } = service;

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
          },
          {
            '@type': 'FAQPage',
            mainEntity: service.faqs.map(faq => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } })),
          },
        ],
      }} />

      <section className={styles.hero} aria-labelledby="service-title">
        <div className="shell">
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/cybersecurity">ZeenTheCyber</Link><span aria-hidden="true">/</span>
            <Link href="/cybersecurity#services">Services</Link><span aria-hidden="true">/</span>
            <span aria-current="page">{service.label}</span>
          </nav>
          <div className={styles.heroGrid}>
            <div>
              <h1 id="service-title">{service.name}</h1>
              <p className={styles.lead}>{service.summary}</p>
              <div className={styles.actions}>
                <Link href={SECURITY_CONTACT_PATH} className={styles.button}>Contact our team</Link>
                <a href={emailLink} className={styles.buttonQuiet}>Email your requirements</a>
              </div>
            </div>
            <div>
            <Stage scene="scanner" className={styles.heroScene} />
            <dl className={styles.summary}>
              <div><dt>Price</dt><dd><PriceValue slug={service.slug} formId="prices" /></dd></div>
              <div><dt>Timeline</dt><dd>{service.timeline}</dd></div>
              <div><dt>First step</dt><dd>Free 15-minute call</dd></div>
            </dl>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="entails-title">
        <div className={`shell ${styles.split}`}>
          <div>
            <h2 id="entails-title">What the engagement includes</h2>
            <Stage scene="icon-clipboard" className="mt-6 h-[150px] w-[170px] -ml-3" />
          </div>
          <ol className={`${styles.rows} ${styles.numbered}`}>
            {service.phases.map(phase => <li key={phase.title}><h3>{phase.title}</h3><p>{phase.text}</p></li>)}
          </ol>
        </div>
      </section>

      <section className={`${styles.section} ${styles.tint}`} aria-labelledby="coverage-title">
        <div className={`shell ${styles.split}`}>
          <div>
            <h2 id="coverage-title">{service.coverage.title}</h2>
            <Stage scene="icon-magnifier" className="mt-6 h-[150px] w-[170px] -ml-3" />
          </div>
          <ul className={`${styles.list} ${styles.columns}`}>{service.coverage.items.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
        <div className={`shell ${styles.split}`}>
          <h2>Who it is for</h2>
          <ul className={styles.list}>{service.audience.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="deliverables-title">
        <div className={`shell ${styles.split}`}>
          <div>
            <h2 id="deliverables-title">Deliverables and terms</h2>
            <p className={styles.note}>{service.boundary}</p>
          </div>
          <div>
            <h3 className={styles.subhead}>What you receive</h3>
            <ul className={styles.list}>{service.deliverables.map(item => <li key={item}>{item}</li>)}</ul>
            <div className={styles.terms}>
              <PriceForm id="prices" service={service.slug} />
              {pricing.kind === 'fixed' ? <table className={styles.table}>
                <caption>Payment schedule</caption>
                <thead><tr><th scope="col">Stage</th><th scope="col">Share</th><th scope="col">Amount</th></tr></thead>
                <tbody>{pricing.milestones.map((item, stage) => <tr key={item.stage}>
                  <th scope="row">{item.stage}</th><td>{item.percent}%</td><td><PriceAmount slug={service.slug} stage={stage} /></td>
                </tr>)}</tbody>
                <tfoot><tr><th scope="row">Total fixed fee</th><td>100%</td><td><PriceAmount slug={service.slug} /></td></tr></tfoot>
              </table> : <>
                <h3 className={styles.subhead}>Pricing</h3>
                <p className={styles.note}><strong><PriceValue slug={service.slug} formId="prices" /></strong><br />{pricing.note}</p>
              </>}
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.tint}`} aria-labelledby="faq-title">
        <div className={`shell ${styles.split}`}>
          <h2 id="faq-title">Common questions</h2>
          <div>{service.faqs.map(faq => <details key={faq.q} className={styles.faq}><summary>{faq.q}</summary><p>{faq.a}</p></details>)}</div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="others-title">
        <div className={`shell ${styles.split}`}>
          <h2 id="others-title">Other services</h2>
          <dl className={styles.rows}>
            {others.map(item => <div key={item.slug}><dt><Link href={servicePath(item)}>{item.name}</Link></dt><dd>{item.hook}</dd></div>)}
          </dl>
        </div>
      </section>

      <ContactBand title={`Discuss ${service.name}`} emailLink={emailLink} whatsappLink={whatsappLink} />
    </div>
  );
}
