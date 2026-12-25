import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { NotFoundContent } from '@/components/not-found-content';
import { buildSearchIndex } from '@/lib/search-index';

/**
 * Root 404, for addresses that match no route at all.
 *
 * The root layout is the document shell only, so this supplies the site chrome
 * itself. A missing course or service inside the site uses (site)/not-found.tsx
 * instead, which sits inside the site layout and so must not add a second header.
 */
export const metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="sulezeen-theme relative flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader searchItems={buildSearchIndex()} />
      <main id="main" className="flex-1">
        <NotFoundContent />
      </main>
      <SiteFooter />
    </div>
  );
}
