import { articles } from '@/lib/articles';
import { brandMenus } from '@/lib/brand-menus';
import { courses } from '@/lib/learn';
import { securityServices, servicePath } from '@/lib/services';

export type SearchItem = { title: string; href: string; group: string };

const groups: Record<string, string> = { sulezeen: 'SuleZeen group', logistics: 'SuleZeen Logistics', cyber: 'ZeenTheCyber', academy: 'SuleZeen Academy' };

/**
 * A small list of the site's main pages for the header search: every menu and
 * footer link, each course, each ZeenTheCyber service and each research article.
 * Built on the server, so the course content itself never ships to the browser.
 */
export function buildSearchIndex(): SearchItem[] {
  const items: SearchItem[] = [];
  const seen = new Set<string>();
  const push = (item: SearchItem) => {
    if (item.href.startsWith('http') || item.href.includes('#') || seen.has(item.href)) return;
    seen.add(item.href);
    items.push(item);
  };
  for (const course of courses) push({ title: course.title, href: `/learn/${course.slug}`, group: 'Free course' });
  for (const service of securityServices) push({ title: service.name, href: servicePath(service), group: 'ZeenTheCyber service' });
  for (const article of articles) push({ title: article.title, href: `/community/blog/${article.slug}`, group: 'Research' });
  for (const [brand, menu] of Object.entries(brandMenus)) {
    const group = groups[brand] ?? 'SuleZeen';
    for (const link of [...menu.nav, menu.contact, ...menu.footer.flatMap(column => column.links)]) push({ title: link.label, href: link.href, group });
  }
  return items;
}
