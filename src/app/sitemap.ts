import type { MetadataRoute } from 'next';

import { articles } from '@/lib/articles';
import { courseSteps, courses } from '@/lib/learn';
import { SITE_URL } from '@/lib/site';
import { securityServices, servicePath } from '@/lib/services';

/** Public routes only. The Signal Desk is deliberately absent. */
const routes: Array<{ path: string; priority: number; changeFrequency: 'daily' | 'weekly' | 'monthly' }> = [
  { path: '/', priority: 1, changeFrequency: 'weekly' },
  { path: '/academy', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/logistics', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/cybersecurity', priority: 0.9, changeFrequency: 'monthly' },
  ...securityServices.map(service => ({ path: servicePath(service), priority: 0.8, changeFrequency: 'monthly' as const })),
  { path: '/platform', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/solutions', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/integrations', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/community', priority: 0.7, changeFrequency: 'weekly' },
  { path: '/logistics/contact', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/cybersecurity/contact', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/academy/contact', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/company', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/contact', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/request-a-quote', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/investors', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/learn', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/learn/dashboard', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/privacy', priority: 0.3, changeFrequency: 'monthly' },
  { path: '/terms', priority: 0.3, changeFrequency: 'monthly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...routes.map(({ path, priority, changeFrequency }) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency,
      priority,
    })),
    ...courses.flatMap(course => [
      `/learn/${course.slug}`,
      `/learn/${course.slug}/project`,
      ...courseSteps(course).filter(step => step.kind === 'lesson').map(step => `/learn/${course.slug}/${step.slug}`),
    ].map(path => ({ url: `${SITE_URL}${path}`, changeFrequency: 'monthly' as const, priority: 0.6 }))),
    ...articles.map(article => ({
      url: `${SITE_URL}/community/blog/${article.slug}`,
      lastModified: article.updated,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];
}
