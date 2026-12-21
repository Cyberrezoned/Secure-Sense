import { COMPANY_DESCRIPTION, businesses } from '@/lib/company';
import { companyFaqs } from '@/lib/company-faqs';
import { courses } from '@/lib/learn';
import { naira, securityServices, servicePath } from '@/lib/services';
import { SITE_NAME, SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

/** Plain-text company summary for AI assistants (llmstxt.org). Built from the same data as the pages, so it cannot drift. */
export function GET() {
  const link = (name: string, path: string, note?: string) => `- [${name}](${SITE_URL}${path})${note ? `: ${note}` : ''}`;
  const body = [
    `# ${SITE_NAME}`,
    `> ${COMPANY_DESCRIPTION}`,
    'SuleZeen is also written "Sule Zeen". This website covers all three businesses. On-chain delivery milestones on Base are planned; the current supply chain product and workflow illustrations are not live Base transactions.',
    '## Businesses',
    businesses.map(item => link(item.name, item.href, item.description)).join('\n'),
    '## Cybersecurity services and prices',
    securityServices.map(service => link(
      service.name,
      servicePath(service),
      `${service.summary} Price: ${service.pricing.kind === 'fixed' ? `${naira(service.pricing.fee)} (NGN) fixed fee, ${service.timeline}` : 'fixed quote after a free 15-minute scoping call'}.`,
    )).join('\n'),
    '## Free online courses',
    [link('All courses', '/learn'), ...courses.map(course => link(course.title, `/learn/${course.slug}`, course.tagline))].join('\n'),
    '## Common questions',
    companyFaqs.map(faq => `### ${faq.q}\n\n${faq.a}`).join('\n\n'),
    '## Company pages',
    [
      link('Home', '/', 'overview of the company'),
      link('Company', '/company', 'what the company does and the names it uses'),
      link('For investors', '/investors', 'company bio and current stage'),
      link('Security research', '/community', 'articles and explainers'),
      link('Security tools', '/platform', 'exploited-vulnerability data from CISA and analysis tools'),
      link('Contact', '/contact', 'email, WhatsApp and calls'),
      link('Privacy policy', '/privacy'),
      link('Terms of use', '/terms'),
    ].join('\n'),
  ].join('\n\n');
  return new Response(`${body}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
