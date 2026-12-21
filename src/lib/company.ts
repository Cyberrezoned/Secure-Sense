export const SULEZEEN_MVP_URL = 'https://sulezeen.zeenthecyber.online/';

/** One plain description of the whole company. Page metadata, structured data, llms.txt and the About page all use it. */
export const COMPANY_DESCRIPTION =
  'SuleZeen is a technology company in Lagos, Nigeria, with three businesses: supply chain technology for agricultural marketplaces, cybersecurity services through ZeenTheCyber, and technology training and content production through SuleZeen Studio.';

/** The three businesses, in the words search engines and AI assistants should repeat. */
export const businesses = [
  {
    name: 'SuleZeen Supply Chain',
    href: '/supply-chain',
    category: 'Agricultural supply chain technology',
    description: 'SuleZeen Supply Chain provides technology for Nigerian agricultural marketplaces: vehicle dispatch, produce tracking in transit and verified handover to the buyer. SuleZeen tested it with a truckload of dried maize from Nasarawa to Lagos.',
  },
  {
    name: 'ZeenTheCyber',
    href: '/cybersecurity',
    category: 'Cybersecurity services',
    description: 'ZeenTheCyber is the cybersecurity business of SuleZeen. It provides penetration testing, PCI DSS readiness, detection and response, compliance engineering and security engineering to Nigerian organisations. It also publishes free security research and tools.',
  },
  {
    name: 'SuleZeen Studio',
    href: '/studio',
    category: 'Technology training and content production',
    description: 'SuleZeen Studio is the training and content business of SuleZeen. It teaches cybersecurity, cloud engineering, software development and AI development, and works on content creation and social media management. It also offers free self-paced online courses.',
  },
] as const;

export const cybersecurityCommunity = {
  name: 'ZeenTheCyber',
  href: '/cybersecurity',
  description: 'ZeenTheCyber is the cybersecurity business of SuleZeen. It provides security services to Nigerian organisations and publishes threat research and practical security tools.',
} as const;

export const COMPANY_NEXT_CHAPTER =
  'SuleZeen Studio brings together tech training, content creation, social media management, AI-assisted production, and digital awareness for people building online.';

export const COMPANY_TAGLINE = 'See where it is. Know it arrived.';
export const COMPANY_TITLE = 'SuleZeen | Supply Chain, Cybersecurity and Tech Training';

export const COMPANY_PURPOSE =
  'SuleZeen secures the infrastructure that trade runs on — and builds the digital rails that Nigerian commerce moves across.';

export const studio = {
  name: 'SuleZeen Studio',
  tagline: 'Create. Build a channel. Learn to earn.',
  description: 'SuleZeen Studio teaches cybersecurity, cloud engineering, software development and AI development, alongside content creation, social media and ways to earn online.',
  metaDescription: 'Learn cybersecurity, cloud, software and AI development, content creation and ways to earn online with SuleZeen Studio in Nigeria.',
  audience: 'For young people, emerging creators, freelancers, and small businesses building skills they can earn from.',
  formats: ['Practical tutorials', 'Content production', 'Workshops and training', 'Awareness programmes'],
  series: [
    { title: 'Create with AI', description: 'Turn a brief into ideas, scripts, visuals, and edits. Learn to give useful instructions, check outputs, and keep your own voice.', example: 'From a rough idea to a publishable story.', output: 'A creative brief, script, and reviewed draft' },
    { title: 'Build for each platform', description: 'Develop YouTube videos, short-form clips, carousels, and website articles. Adapt the story, pacing, framing, and next step to the audience.', example: 'One idea. Different ways to tell it.', output: 'A video outline and a cross-platform content plan' },
    { title: 'Manage social media', description: 'Work with social media management tools to plan calendars, organise assets, schedule approved posts, respond to a community, and review performance.', example: 'Give your content a working rhythm.', output: 'A content calendar and approval workflow' },
    { title: 'Understand monetisation', description: 'Explore sponsorships, services, digital products, and platform revenue. Learn to shape an offer, prepare a media kit, and assess which model fits your work.', example: 'Connect what you create to what you offer.', output: 'An offer outline and a media-kit structure' },
    { title: 'Stay informed and secure', description: 'Create and learn through cybersecurity education, information cues, scam awareness, account safety, and AI awareness, including how to question synthetic content.', example: 'Know what to trust. Know what to protect.', output: 'An awareness brief and an account-safety checklist' },
  ],
} as const;

export const practices = [
  {
    name: 'Supply Chain',
    href: '/supply-chain',
    summary: 'Dispatch, produce tracking and verified handover for agricultural marketplaces.',
    description: 'SuleZeen puts Web3 at the core of its agricultural trade vision: dispatch, produce tracking, and verified handover for Nigerian marketplaces, with Base as the intended network for on-chain milestones. Commodity workflows connect smallholder farmers, warehouses, merchants, and financiers through signed delivery records, electronic warehouse receipts, offtake orders, and financing coordination. The current workflow illustration uses hash-chained records; it does not demonstrate a live Base transaction. Mobile PWA and web-console access are designed for low-connectivity Nigerian environments without an app-store installation.',
  },
  {
    name: cybersecurityCommunity.name,
    href: cybersecurityCommunity.href,
    summary: 'Penetration testing, compliance readiness, detection and security engineering.',
    description: 'ZeenTheCyber is the cybersecurity business of SuleZeen. It offers penetration testing, detection and response, security engineering, and audit-readiness support across commercial, open-source, and mixed environments. Open-source options include Wazuh, Suricata and Sigma. Service hours and response commitments are agreed for each engagement.',
  },
] as const;
