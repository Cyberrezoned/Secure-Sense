import type { Graph, Thing, WithContext } from 'schema-dts';
import { SITE_URL } from '@/lib/site';

/** Structured data for search engines. `<` is escaped so content cannot close the tag. */
export function JsonLd({ data }: { data: Graph | WithContext<Thing> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

/** Breadcrumb trail from the home page to the current one. */
export function breadcrumbs(...trail: Array<{ name: string; path: string }>) {
  return {
    '@type': 'BreadcrumbList' as const,
    itemListElement: [{ name: 'Home', path: '/' }, ...trail].map((item, index) => ({
      '@type': 'ListItem' as const,
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
