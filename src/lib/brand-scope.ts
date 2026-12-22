export type Brand = 'sulezeen' | 'logistics' | 'cyber' | 'academy';

const owned: Array<[Exclude<Brand, 'sulezeen'>, string[]]> = [
  ['logistics', ['/logistics']],
  ['academy', ['/academy', '/learn']],
  ['cyber', ['/cybersecurity', '/community', '/platform', '/integrations', '/solutions', '/products']],
];

/** Shared route ownership for page styling, menus, footers and share images. Every other page belongs to the parent group. */
export function brandForPath(path: string): Brand {
  return owned.find(([, routes]) => routes.some(route => path === route || path.startsWith(`${route}/`)))?.[0] ?? 'sulezeen';
}
