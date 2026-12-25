import { TiltLayer } from '@/components/tilt-layer';
import { InteractionLayer } from '@/components/interaction-layer';
import { SiteHeader } from '@/components/site-header';
import { buildSearchIndex } from '@/lib/search-index';
import { BrandScope } from '@/components/brand-scope';
import { SiteFooter } from '@/components/site-footer';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { JsonLd } from '@/components/json-ld';
import { SITE_NAME, SITE_URL, SOCIAL_PROFILES } from '@/lib/site';
import { COMPANY_DESCRIPTION, businesses } from '@/lib/company';
import { securityServices } from '@/lib/services';
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from '@/lib/contact';
import './public-motion.css';
import '../micro-interactions.css';

/** Public marketing chrome. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: SITE_NAME, alternateName: 'Sule Zeen', url: SITE_URL, description: COMPANY_DESCRIPTION,
            logo: { '@type': 'ImageObject', url: `${SITE_URL}/images/brand/sulezeen-logo.png` },
            email: CONTACT_EMAIL,
            address: { '@type': 'PostalAddress', addressLocality: 'Lagos', addressCountry: 'NG' },
            contactPoint: { '@type': 'ContactPoint', contactType: 'enquiries', email: CONTACT_EMAIL, telephone: `+${WHATSAPP_NUMBER}`, areaServed: 'NG', availableLanguage: 'en' },
            brand: businesses.map(item => ({ '@type': 'Brand' as const, name: item.name, description: item.description, url: `${SITE_URL}${item.href}` })),
            makesOffer: businesses.map(item => ({
              '@type': 'Offer' as const,
              itemOffered: { '@type': 'Service' as const, name: item.name, serviceType: item.category, description: item.description, url: `${SITE_URL}${item.href}`, areaServed: 'NG' },
            })),
            knowsAbout: ['Agricultural logistics technology', 'Cybersecurity', ...securityServices.map(service => service.name), 'Technology training', 'Creator training'],
            sameAs: ['https://github.com/Cyberrezoned', ...SOCIAL_PROFILES],
          },
          { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: SITE_URL, name: SITE_NAME, alternateName: 'Sule Zeen', publisher: { '@id': `${SITE_URL}/#organization` }, inLanguage: 'en-NG' },
        ],
      }} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <BrandScope>
        <SiteHeader searchItems={buildSearchIndex()} />
        <main id="main" tabIndex={-1} className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <TiltLayer />
        <InteractionLayer />
      </BrandScope>
      {/* Public pages only, so internal workspaces are never measured. */}
      {process.env.VERCEL === '1' ? <><Analytics /><SpeedInsights /></> : null}
    </>
  );
}
