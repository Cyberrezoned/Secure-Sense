import Link from 'next/link';
import { securityServices, servicePath } from '@/lib/services';
import { PriceForm, PriceValue } from './price-gate';
import styles from './corporate.module.css';

/** Every ZeenTheCyber service with what the client receives and how it is priced. */
export function ServicesDirectory({ id = 'services', title = 'Services and pricing' }: { id?: string; title?: string }) {
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-title`}>
      <div className="shell">
        <h2 id={`${id}-title`}>{title}</h2>
        <p className={styles.intro}>Every engagement has a written scope, agreed deliverables and a fixed quote before work begins.</p>
        <PriceForm id={`${id}-prices`} />
        <div className={styles.directory}>
          <div className={styles.directoryHead} aria-hidden="true"><span>Service</span><span>What you receive</span><span>Price</span></div>
          {securityServices.map(service => (
            <article key={service.slug} data-swing className={styles.service}>
              <div>
                <h3><Link href={servicePath(service)}>{service.name}</Link></h3>
                <p>{service.hook}</p>
              </div>
              <ul aria-label="What you receive">{service.deliverables.slice(0, 3).map(item => <li key={item}>{item}</li>)}</ul>
              <div>
                <p className={styles.price}><PriceValue slug={service.slug} formId={`${id}-prices`} /></p>
                <p>{service.pricing.kind === 'fixed' ? `Fixed fee, ${service.timeline}` : `Starting price for ${service.pricing.covers.toLowerCase().replace('api', 'API')}`}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
