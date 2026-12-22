import type { Metadata } from 'next';
import { SITE_NAME, SITE_URL, SOCIAL_IMAGE } from '@/lib/site';
import { brandForPath, type Brand } from '@/lib/brand-scope';

/** Routes that draw their own social card with an opengraph-image file. */
const OWN_SOCIAL_IMAGE = new Set(['/investors']);

/** Name, browser-tab icon and share image for each business. The parent group uses the site defaults. */
const subBrands: Record<Exclude<Brand, 'sulezeen'>, { name: string; icon: string; image: typeof SOCIAL_IMAGE }> = {
  logistics: {
    name: 'SuleZeen Logistics',
    icon: '/images/logistics/mark.svg',
    image: { url: '/images/logistics/logistics-social.png', width: 1200, height: 630, alt: 'SuleZeen Logistics: dispatch, tracking and verified handover for agricultural marketplaces' },
  },
  cyber: {
    name: 'ZeenTheCyber',
    icon: '/images/zeenthecyber/shield.svg',
    image: { url: '/images/zeenthecyber/zeenthecyber-social.png', width: 1200, height: 630, alt: 'ZeenTheCyber: security testing, compliance and engineering for Nigerian organisations' },
  },
  academy: {
    name: 'SuleZeen Academy',
    icon: '/images/academy/mark.svg',
    image: { url: '/images/academy/academy-social.png', width: 1200, height: 630, alt: 'SuleZeen Academy: tech and creator training, with free online courses' },
  },
};

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = `${SITE_URL}${path}`;
  const brand = brandForPath(path);
  const own = brand === 'sulezeen' ? undefined : subBrands[brand];
  const siteName = own?.name ?? SITE_NAME;
  const socialTitle = title === siteName ? title : `${title} | ${siteName}`;
  const images = OWN_SOCIAL_IMAGE.has(path) ? {} : { images: [own?.image ?? SOCIAL_IMAGE] };
  return {
    title: own ? { absolute: socialTitle } : title,
    description,
    alternates: { canonical: url },
    ...(own ? { icons: { icon: [{ url: own.icon, type: 'image/svg+xml', sizes: 'any' }] } } : {}),
    openGraph: { type: 'website', siteName, title: socialTitle, description, url, ...images, locale: 'en_NG' },
    twitter: { card: 'summary_large_image', title: socialTitle, description, ...images },
  };
}
