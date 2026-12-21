/**
 * Published research articles. The community list, the article pages and the
 * sitemap all read this file, so an article cannot appear in one and not another.
 * Keep the guidance defensive: no attack tooling or step-by-step intrusion.
 */
export type ArticleSection = { heading: string; paragraphs?: string[]; items?: string[] };

export type Article = {
  slug: string;
  title: string;
  summary: string;
  author: string;
  published: string;
  updated: string;
  intro: string;
  sections: ArticleSection[];
};

export const articles: Article[] = [
  {
    // Numeric slugs are kept so existing links continue to work.
    slug: '1',
    title: 'Understanding Zero-Day Vulnerabilities',
    summary: 'What a zero-day is, what to do while no fix exists, and what to do when one ships.',
    author: 'ZeenTheCyber Research',
    published: '2024-07-15',
    updated: '2026-11-28',
    intro: 'A zero-day is a software flaw that attackers can use before a fix is available. The name refers to the time the people responsible have had to repair it: none.',
    sections: [
      {
        heading: 'Why they matter',
        paragraphs: [
          'Patching cannot protect you from a flaw that has no patch. Stuxnet, found in 2010, used several previously unknown Windows flaws. Log4Shell, disclosed in December 2021, affected a logging library buried inside products whose owners did not know they used it.',
        ],
      },
      {
        heading: 'While there is no fix',
        items: [
          'Keep an inventory of what you run, including libraries and appliances, so you can tell quickly whether you are exposed.',
          'Apply the mitigations the vendor publishes, such as disabling a feature or restricting network access.',
          'Give accounts and services only the access they need, and separate networks so one compromised system does not open the rest.',
          'Collect logs somewhere an attacker cannot easily alter, and look for behaviour that is unusual for that system.',
          'Keep backups you have actually restored from.',
        ],
      },
      {
        heading: 'When a fix ships',
        items: [
          'Patch internet-facing and business-critical systems first.',
          'Check the CISA Known Exploited Vulnerabilities catalogue to see whether the flaw is being used in real attacks.',
          'Confirm the new version is running. A downloaded update is not an applied one.',
          'Review logs from before the patch. Installing a fix does not remove an attacker who is already inside.',
        ],
      },
    ],
  },
  {
    slug: '2',
    title: 'A Guide to Phishing Attack Prevention',
    summary: 'How to recognise phishing, what to do if you clicked, and the controls an organisation can set up.',
    author: 'ZeenTheCyber Research',
    published: '2024-07-12',
    updated: '2026-11-28',
    intro: 'Phishing tries to get you to hand over a password, send money or run a file by pretending to be someone you trust. It arrives by email, text message, phone call and social media.',
    sections: [
      {
        heading: 'Warning signs',
        items: [
          'Pressure to act now: an account closing, a payment overdue, a manager who needs something quietly.',
          'A sender address or web address that is close to the real one but not the same.',
          'A request to sign in, share a one-time code or change bank details.',
          'An attachment or link you were not expecting, even from someone you know.',
        ],
      },
      {
        heading: 'Before you act',
        paragraphs: [
          'Contact the person or organisation through a route you already trust, such as a saved number or a bookmarked site. Do not use the contact details inside the message. Never read a one-time code to a caller.',
        ],
      },
      {
        heading: 'If you already clicked',
        items: [
          'Change the password from a device you trust, and change it anywhere else you reused it.',
          'Sign out other sessions and check for new forwarding rules, recovery addresses or connected apps.',
          'Call your bank immediately if you shared payment details or sent money.',
          'Report it to your IT or security team. In Nigeria you can also report incidents to ngCERT.',
        ],
      },
      {
        heading: 'What an organisation can set up',
        items: [
          'Publish SPF, DKIM and DMARC records so others can reject mail that forges your domain. These do not stop look-alike domains.',
          'Require multi-factor authentication, preferably passkeys or security keys, which resist phishing.',
          'Require a second check, outside email, for new payees and changed bank details.',
          'Make reporting easy and thank people who report, including those who clicked first.',
        ],
      },
    ],
  },
];

export const findArticle = (slug: string) => articles.find(article => article.slug === slug);

const dateFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' });
export const formatArticleDate = (date: string) => dateFormat.format(new Date(`${date}T00:00:00Z`));
