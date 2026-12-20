import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { naira, securityServices, servicePath } from '@/lib/services';
import styles from './services-showcase.module.css';

/** Bold, full-width band presenting every ZeenTheCyber service as its own feature. */
export function ServicesShowcase({ id = 'services', eyebrow = 'ZeenTheCyber services' }: { id?: string; eyebrow?: string }) {
  const [featured, ...rest] = securityServices;
  const FeaturedIcon = featured.icon;
  return (
    <section id={id} className={styles.band} aria-labelledby={`${id}-title`}>
      <div className={styles.inner}>
        <div className={styles.head}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h2 id={`${id}-title`}>Five ways we make you<br /><span>harder to breach.</span></h2>
          <p className={styles.lede}>Each service is a clear engagement with a defined scope, real deliverables and a handover your team can use. Pick one to see exactly what it involves.</p>
        </div>

        <div className={styles.grid}>
          <Link href={servicePath(featured)} className={`${styles.card} ${styles.featured}`}>
            <div className={styles.cardTop}>
              <FeaturedIcon size={34} aria-hidden="true" />
              <span className={styles.badge}>Fixed-price offer</span>
            </div>
            <h3>{featured.name}</h3>
            <p>{featured.hook}</p>
            {featured.pricing.kind === 'fixed' && <p className={styles.price}>{naira(featured.pricing.fee)}<small>Fixed fee · {featured.timeline}</small></p>}
            <span className={styles.more}>See the full offer <ArrowRight size={18} aria-hidden="true" /></span>
          </Link>
          {rest.map((service, index) => {
            const Icon = service.icon;
            return <Link key={service.slug} href={servicePath(service)} className={styles.card}>
              <div className={styles.cardTop}>
                <Icon size={30} aria-hidden="true" />
                <span className={styles.number}>0{index + 2}</span>
              </div>
              <h3>{service.label}</h3>
              <p>{service.hook}</p>
              <span className={styles.more}>What it entails <ArrowRight size={18} aria-hidden="true" /></span>
            </Link>;
          })}
        </div>
      </div>
    </section>
  );
}
