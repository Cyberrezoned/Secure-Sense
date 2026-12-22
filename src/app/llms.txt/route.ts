import { COMPANY_DESCRIPTION, businesses } from '@/lib/company';
import { companyFaqs } from '@/lib/company-faqs';
import { courses } from '@/lib/learn';
import { securityServices, servicePath } from '@/lib/services';
import { SITE_NAME, SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

/** Plain-text company summary for AI assistants (llmstxt.org). Built from the same data as the pages, so it cannot drift. */
export function GET() {
  const link = (name: string, path: string, note?: string) => `- [${name}](${SITE_URL}${path})${note ? `: ${note}` : ''}`;
  const body = [
    `# ${SITE_NAME}`,
    `> ${COMPANY_DESCRIPTION}`,
    'SuleZeen is also written "Sule Zeen". SuleZeen is the parent group. Each business has its own section of this website. SuleZeen Logistics was previously called SuleZeen Supply Chain, and SuleZeen Academy was previously called SuleZeen Studio. SuleZeen Logistics provides technology. On-chain delivery milestones on Base are planned; the current product and workflow illustrations are not live Base transactions.',
    '## Businesses',
    businesses.map(item => link(item.name, item.href, item.description)).join('\n'),
    '## Cybersecurity services and prices',
    securityServices.map(service => link(
      service.name,
      servicePath(service),
      `${service.summary} ${service.pricing.kind === 'fixed' ? `Fixed fee, ${service.timeline}.` : service.pricing.note} Visitors can view the price on this page by entering an email address.`,
    )).join('\n'),
    '## Free online courses',
    [link('All courses', '/learn'), ...courses.map(course => link(course.title, `/learn/${course.slug}`, course.tagline))].join('\n'),
    '## Common questions',
    companyFaqs.map(faq => `### ${faq.q}\n\n${faq.a}`).join('\n\n'),
    '## Company pages',
    [
      link('Home', '/', 'overview of the group'),
      link('Company', '/company', 'what the group does and its three businesses'),
      link('For investors', '/investors', 'company bio and current stage'),
      link('Security research', '/community', 'articles and explainers'),
      link('Security tools', '/platform', 'exploited-vulnerability data from CISA and analysis tools'),
      link('Contact the group', '/contact', 'email, WhatsApp and calls'),
      ...businesses.map(item => link(`Contact ${item.name}`, `${item.href}/contact`)),
      link('Privacy policy', '/privacy'),
      link('Terms of use', '/terms'),
    ].join('\n'),
  ].join('\n\n');
  return new Response(`${body}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
