'use client';

import { useEffect, useState } from 'react';
import { Phone } from 'lucide-react';
import { GOOGLE_MEET_HREF, SECURITY_REVIEW_WHATSAPP_HREF } from '@/lib/contact';
import styles from './floating-cta.module.css';

/** "Book a free call" button that appears once the visitor has scrolled past the hero. */
export function FloatingCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight * 0.8);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <a
      href={GOOGLE_MEET_HREF ?? SECURITY_REVIEW_WHATSAPP_HREF}
      className={`${styles.cta} ${visible ? styles.visible : ''}`}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
    >
      <Phone size={18} aria-hidden="true" />
      Book a free 15-min call
    </a>
  );
}
