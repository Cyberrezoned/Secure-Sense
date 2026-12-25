import { NotFoundContent } from '@/components/not-found-content';

/**
 * 404 for a missing page inside the site, such as an unknown course or service.
 * The site layout already draws the header and footer, so this is only the body.
 */
export const metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
};

export default function SiteNotFound() {
  return <NotFoundContent />;
}
