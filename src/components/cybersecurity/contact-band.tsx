import Link from 'next/link';
import { CONTACT_EMAIL, WHATSAPP_DISPLAY } from '@/lib/contact';
import styles from './corporate.module.css';

export const SECURITY_CONTACT_PATH = '/cybersecurity/contact';

/** Closing contact section for the ZeenTheCyber pages. */
export function ContactBand({ title, emailLink, whatsappLink }: { title: string; emailLink: string; whatsappLink: string }) {
  return (
    <section className={styles.contact} aria-labelledby="contact-title">
      <div className={`shell ${styles.contactGrid}`}>
        <div>
          <h2 id="contact-title">{title}</h2>
          <p>Tell us what you need, your deadline and who is asking for it. We scope the work with you on a free 15-minute call, then send a fixed quote.</p>
          <div className={styles.actions}><Link href={SECURITY_CONTACT_PATH} className={styles.button} data-magnetic>Contact our team</Link></div>
        </div>
        <dl>
          <div><dt>Email</dt><dd><a href={emailLink}>{CONTACT_EMAIL}</a></dd></div>
          <div><dt>WhatsApp</dt><dd><a href={whatsappLink}>{WHATSAPP_DISPLAY}</a></dd></div>
        </dl>
      </div>
    </section>
  );
}
