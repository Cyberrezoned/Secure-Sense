import type { Metadata } from 'next';
import { SITE_NAME, SITE_URL, SOCIAL_IMAGE } from '@/lib/site';
import { brandForPath } from '@/lib/brand-scope';

/** Routes that draw their own social card with an opengraph-image file. */
const OWN_SOCIAL_IMAGE = new Set(['/studio', '/investors']);

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = `${SITE_URL}${path}`;
  const cyber = brandForPath(path) === 'cyber';
  const siteName = cyber ? 'ZeenTheCyber' : SITE_NAME;
  const socialTitle = title === siteName ? title : `${title} | ${siteName}`;
  const image = cyber ? { url: '/images/zeenthecyber/zeenthecyber-social.png', width: 1200, height: 630, alt: 'ZeenTheCyber: security testing, compliance and engineering for Nigerian organisations' } : SOCIAL_IMAGE;
  const images = OWN_SOCIAL_IMAGE.has(path) ? {} : { images: [image] };
  return {
    title: cyber ? { absolute: socialTitle } : title,
    description,
    alternates: { canonical: url },
    ...(cyber ? { icons: { icon: [{ url: '/images/zeenthecyber/shield.svg', type: 'image/svg+xml', sizes: 'any' }] } } : {}),
    openGraph: { type: 'website', siteName, title: socialTitle, description, url, ...images, locale: 'en_NG' },
    twitter: { card: 'summary_large_image', title: socialTitle, description, ...images },
  };
}
