export const SULEZEEN_MVP_URL = 'https://sulezeen.zeenthecyber.online/';

/** One plain description of the whole group. Page metadata, structured data, llms.txt and the About page all use it. */
export const COMPANY_DESCRIPTION =
  'SuleZeen is a technology group in Lagos, Nigeria, with three specialist businesses: SuleZeen Logistics for agricultural logistics technology, ZeenTheCyber for cybersecurity services, and SuleZeen Academy for technology and creator training.';

/** The three businesses, in the words search engines and AI assistants should repeat. */
export const businesses = [
  {
    name: 'SuleZeen Logistics',
    href: '/logistics',
    category: 'Agricultural logistics technology',
    summary: 'Dispatch, produce tracking and verified handover for agricultural marketplaces.',
    description: 'SuleZeen Logistics provides technology for moving produce through Nigerian agricultural marketplaces: vehicle dispatch, tracking in transit and verified handover to the buyer. It tested the idea with a truckload of dried maize from Nasarawa to Lagos. SuleZeen Logistics is the agricultural logistics business of SuleZeen.',
    audience: 'Marketplaces, warehouses, farmers and merchants',
    offers: ['Vehicle dispatch', 'Produce tracking in transit', 'Verified handover and delivery records'],
  },
  {
    name: 'ZeenTheCyber',
    href: '/cybersecurity',
    category: 'Cybersecurity services',
    summary: 'Security testing, compliance readiness and risk reduction for Nigerian organisations.',
    description: 'ZeenTheCyber is the cybersecurity business of SuleZeen. It provides penetration testing, PCI DSS readiness, detection and response, compliance engineering and security engineering to Nigerian organisations. It also publishes free security research and tools.',
    audience: 'Banks, fintechs and growing businesses',
    offers: ['Penetration testing and red teaming', 'PCI DSS and ISO/IEC 27001 readiness', 'Detection, response and security engineering'],
  },
  {
    name: 'SuleZeen Academy',
    href: '/academy',
    category: 'Technology and creator training',
    summary: 'Tech training, creator education and free online courses.',
    description: 'SuleZeen Academy is the education and creator business of SuleZeen. It teaches cybersecurity, cloud engineering, software development and AI development, and trains creators in content, social media and ways to earn online. It also offers free self-paced online courses.',
    audience: 'Young people, career changers, creators and freelancers',
    offers: ['Four technology training tracks', 'Creator training and planning tools', 'Free self-paced online courses'],
  },
] as const;

export const cybersecurityCommunity = { name: 'ZeenTheCyber', href: '/cybersecurity' } as const;

export const COMPANY_TITLE = 'SuleZeen | Technology Group in Lagos, Nigeria';

export const academy = {
  metaDescription: 'Learn cybersecurity, cloud, software and AI development, content creation and ways to earn online with SuleZeen Academy in Nigeria.',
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
