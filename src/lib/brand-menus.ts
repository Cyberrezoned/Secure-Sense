import type { Brand } from '@/lib/brand-scope';

type MenuLink = { href: string; label: string; external?: boolean };
type Menu = {
  nav: MenuLink[];
  /** Where this brand's enquiries go. Each brand keeps its visitors on its own pages. */
  contact: MenuLink;
  about: string;
  footer: Array<{ title: string; links: MenuLink[] }>;
};

const groupLinks: MenuLink[] = [
  { href: '/', label: 'SuleZeen group' },
  { href: '/company', label: 'About the group' },
];

/** One menu and one footer per brand, so each front door only offers its own work. */
export const brandMenus: Record<Brand, Menu> = {
  sulezeen: {
    nav: [
      { href: '/logistics', label: 'Logistics' },
      { href: '/cybersecurity', label: 'ZeenTheCyber' },
      { href: '/academy', label: 'Academy' },
      { href: '/company', label: 'Company' },
      { href: '/investors', label: 'Investors' },
    ],
    contact: { href: '/contact', label: 'Contact us' },
    about: 'A technology group in Lagos, Nigeria, with three specialist businesses in logistics, cybersecurity and training.',
    footer: [
      {
        title: 'Our businesses',
        links: [
          { href: '/logistics', label: 'SuleZeen Logistics' },
          { href: '/cybersecurity', label: 'ZeenTheCyber' },
          { href: '/academy', label: 'SuleZeen Academy' },
        ],
      },
      {
        title: 'The group',
        links: [
          { href: '/company', label: 'About' },
          { href: '/investors', label: 'For investors' },
        ],
      },
      {
        title: 'Get in touch',
        links: [
          { href: '/contact', label: 'Contact' },
          { href: '/request-a-quote', label: 'Request a quote' },
        ],
      },
    ],
  },
  logistics: {
    nav: [
      { href: '/logistics', label: 'Overview' },
      { href: '/logistics#how-it-works', label: 'How it works' },
      { href: '/logistics#maize-pilot', label: 'Field pilot' },
      { href: '/logistics#who-it-is-for', label: 'Who it is for' },
      { href: '/logistics#news', label: 'News' },
    ],
    contact: { href: '/logistics/contact', label: 'Contact Logistics' },
    about: 'Technology for agricultural logistics in Nigeria: dispatch, produce tracking and verified handover. SuleZeen Logistics is part of SuleZeen.',
    footer: [
      {
        title: 'The product',
        links: [
          { href: '/logistics#how-it-works', label: 'How it works' },
          { href: '/logistics#maize-pilot', label: 'Nasarawa to Lagos pilot' },
          { href: '/logistics#who-it-is-for', label: 'Who it is for' },
        ],
      },
      {
        title: 'More',
        links: [
          { href: '/logistics#news', label: 'Food and logistics news' },
          { href: '/logistics/contact', label: 'Contact Logistics' },
        ],
      },
      { title: 'Parent group', links: groupLinks },
    ],
  },
  cyber: {
    nav: [
      { href: '/cybersecurity', label: 'Overview' },
      { href: '/cybersecurity#services', label: 'Services' },
      { href: '/cybersecurity#news', label: 'News' },
      { href: '/community', label: 'Research' },
      { href: '/platform', label: 'Security tools' },
      { href: '/integrations', label: 'Integrations' },
    ],
    contact: { href: '/cybersecurity/contact', label: 'Contact our team' },
    about: 'Cybersecurity services for Nigerian organisations: penetration testing, compliance readiness, detection and response, and security engineering. ZeenTheCyber is part of SuleZeen.',
    footer: [
      {
        title: 'Security services',
        links: [
          { href: '/cybersecurity#services', label: 'All services and prices' },
          { href: '/cybersecurity/pci-dss-readiness', label: 'PCI DSS readiness' },
          { href: '/cybersecurity/penetration-testing', label: 'Penetration testing' },
          { href: '/solutions', label: 'Industry solutions' },
          { href: '/cybersecurity/contact', label: 'Request a security review' },
        ],
      },
      {
        title: 'Research and tools',
        links: [
          { href: '/community', label: 'Research and explainers' },
          { href: '/platform', label: 'Security tools' },
          { href: '/integrations', label: 'Integration planning' },
          ...groupLinks,
        ],
      },
      {
        title: 'Data sources',
        links: [
          { href: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog', label: 'CISA KEV catalogue', external: true },
          { href: 'https://nvd.nist.gov/', label: 'NIST NVD', external: true },
          { href: 'https://www.first.org/epss/', label: 'FIRST EPSS', external: true },
        ],
      },
    ],
  },
  academy: {
    nav: [
      { href: '/academy', label: 'Overview' },
      { href: '/academy#tech', label: 'Tech training' },
      { href: '/learn', label: 'Free courses' },
      { href: '/academy#learn', label: 'Creator training' },
      { href: '/academy#planner', label: 'Content planner' },
    ],
    contact: { href: '/academy/contact', label: 'Contact the Academy' },
    about: 'Technology and creator training from Lagos, Nigeria, with free online courses you can start today. SuleZeen Academy is part of SuleZeen.',
    footer: [
      {
        title: 'Learn',
        links: [
          { href: '/academy#tech', label: 'Tech training' },
          { href: '/learn', label: 'Free online courses' },
          { href: '/learn/dashboard', label: 'Learning dashboard' },
          { href: '/learn/account', label: 'Your account' },
        ],
      },
      {
        title: 'Create',
        links: [
          { href: '/academy#learn', label: 'Creator training' },
          { href: '/academy#earn', label: 'Ways to earn' },
          { href: '/academy#planner', label: 'Content planner' },
          { href: '/academy/contact', label: 'Contact the Academy' },
        ],
      },
      { title: 'Parent group', links: groupLinks },
    ],
  },
};
