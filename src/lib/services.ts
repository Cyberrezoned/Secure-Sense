/**
 * ZeenTheCyber security services. Every service page, the services directory
 * and the sitemap are generated from this list, so edit the copy here.
 */

export type SecurityService = {
  slug: string;
  name: string;
  /** Short label for cards and navigation. */
  label: string;
  /** One line for the services directory. */
  hook: string;
  summary: string;
  /** What the engagement entails, phase by phase. */
  phases: { title: string; text: string }[];
  coverage: { title: string; items: string[] };
  deliverables: string[];
  audience: string[];
  timeline: string;
  pricing:
    | { kind: 'fixed'; fee: number; note: string; milestones: { percent: number; stage: string }[] }
    /** A published starting price. `covers` says what it buys, so nobody mistakes it for a full quote. */
    | { kind: 'from'; fee: number; covers: string; note: string };
  boundary: string;
  faqs: { q: string; a: string }[];
  enquiry: { subject: string; body: string };
};

export const securityServices: SecurityService[] = [
  {
    slug: 'pci-dss-readiness',
    name: 'PCI DSS Compliance Readiness',
    label: 'PCI DSS readiness',
    hook: 'Prepare your card-payment environment for PCI DSS v4.0.1 validation.',
    summary: 'We prepare your payment environment for PCI DSS v4.0.1 validation: scope, gap assessment, remediation, documentation and an organised evidence pack.',
    phases: [
      { title: 'Map the payment environment', text: 'We learn how your business takes card payments and trace exactly where cardholder data is captured, sent, processed and stored. That map sets your PCI DSS scope.' },
      { title: 'Assess against v4.0.1', text: 'Every applicable PCI DSS v4.0.1 requirement is checked against your systems, people and processes, including the requirements that became mandatory in March 2025.' },
      { title: 'Record gaps and risks', text: 'Each gap is recorded with its risk, the requirement it breaks and what it will take to close, so you can fix the most important things first.' },
      { title: 'Fix and validate', text: 'We guide your team through remediation, then check every fix so it holds up when your assessor looks at it.' },
      { title: 'Prepare the documentation', text: 'We develop or update the security policies, procedures and documentation the standard requires, tailored to how you actually operate.' },
      { title: 'Hand over the evidence', text: 'You receive a readiness report and an organised evidence pack, ready for your SAQ or a QSA assessment.' },
    ],
    coverage: {
      title: 'Where we look',
      items: ['Cardholder data flows and storage', 'Network segmentation and firewalls', 'Access control and MFA', 'Logging and monitoring', 'Vulnerability management and scanning', 'Secure software and payment pages', 'Third-party and service provider risk', 'Security policies and awareness'],
    },
    deliverables: [
      'PCI DSS gap assessment report',
      'Remediation plan and validation',
      'Security policies and compliance documentation',
      'PCI DSS readiness report with evidence pack',
    ],
    audience: ['Fintechs, payment service providers and switches', 'Merchants and e-commerce businesses that accept cards', 'Organisations asked by an acquirer or partner to prove PCI DSS compliance'],
    timeline: '4–6 weeks',
    pricing: {
      kind: 'fixed',
      fee: 2_400_000,
      note: 'All-inclusive readiness engagement, fixed price',
      milestones: [
        { percent: 40, stage: 'Mobilisation and project kickoff' },
        { percent: 40, stage: 'Assessment and remediation' },
        { percent: 20, stage: 'Final deliverables and closeout' },
      ],
    },
    boundary: 'This engagement prepares you for validation. Your Self-Assessment Questionnaire or Report on Compliance is accepted by your acquirer, or completed with a Qualified Security Assessor.',
    faqs: [
      { q: 'Will we be PCI DSS certified at the end?', a: 'You will be ready for validation. The formal sign-off comes from your acquirer, through a Self-Assessment Questionnaire, or from a Qualified Security Assessor.' },
      { q: 'Do we need an SAQ or a QSA?', a: 'It depends on how you take card payments and how many transactions you process. We confirm the right route during the first phase.' },
      { q: 'What do we need to prepare?', a: 'A named contact, access to the people who run your payment systems, and any existing policies or past assessment reports.' },
    ],
    enquiry: {
      subject: 'PCI DSS readiness enquiry',
      body: 'Hello ZeenTheCyber,\n\nI would like to start a PCI DSS Compliance Readiness engagement.\nOrganisation:\nHow we accept card payments:\nOur acquirer or partner deadline:\nValidation route (SAQ or QSA), if known:',
    },
  },
  {
    slug: 'penetration-testing',
    name: 'Penetration Testing & Red Teaming',
    label: 'Penetration testing',
    hook: 'Authorised testing of your web applications, APIs, cloud and identity systems.',
    summary: 'We test your systems with your written authorisation, demonstrate what an attacker could reach, and give your team a prioritised plan to fix it.',
    phases: [
      { title: 'Scope and rules of engagement', text: 'Together we agree the targets, the techniques we may use, test accounts, testing windows and emergency contacts. Nothing is touched outside the signed scope.' },
      { title: 'Reconnaissance and threat modelling', text: 'We map your attack surface the way an attacker would: exposed services, subdomains, APIs, leaked credentials and how your business logic can be abused.' },
      { title: 'Testing and exploitation', text: 'Manual testing, backed by tools, against the OWASP Top 10, API and cloud misconfigurations, broken access control and identity weaknesses. Findings are exploited safely to prove their real impact.' },
      { title: 'Evidence and reporting', text: 'Every finding comes with reproduction steps, screenshots, a severity rating and a business-impact explanation that your leadership can read.' },
      { title: 'Remediation support', text: 'We walk your engineers through the fixes and answer questions while they work, so issues are fully closed.' },
      { title: 'Retest', text: 'Once fixes are in place we retest each finding and confirm in writing which ones are closed.' },
    ],
    coverage: {
      title: 'What we test',
      items: ['Web applications', 'REST and GraphQL APIs', 'Mobile app back ends', 'Cloud environments (AWS, Azure, GCP)', 'Identity, SSO and MFA', 'External network perimeter', 'Internal network and Active Directory', 'Red team and social engineering, on request'],
    },
    deliverables: [
      'Executive summary for leadership',
      'Technical report with reproducible findings',
      'Prioritised remediation plan',
      'Retest results and closure letter',
    ],
    audience: ['Startups facing a customer or investor security review', 'Banks, fintechs and regulated businesses with annual testing duties', 'Teams launching a new product, API or cloud migration'],
    timeline: 'Agreed at scoping',
    pricing: {
      kind: 'from',
      fee: 2_500_000,
      covers: 'One web application or API',
      note: 'The starting price covers a manual test of one web application or one API, the reports and one retest. Cloud, network, mobile and red team work is quoted separately. You get a fixed quote after a free 15-minute scoping call.',
    },
    boundary: 'Testing only happens against systems you own or are authorised to test, within the targets, techniques and windows agreed in writing beforehand.',
    faqs: [
      { q: 'Will testing take our systems down?', a: 'We test carefully and agree testing windows in advance. Higher-risk techniques are only used with explicit approval, and we stop immediately if something looks unstable.' },
      { q: 'Is this the same as a vulnerability scan?', a: 'No. Scanners list possible issues. A penetration test proves which ones an attacker can actually exploit, and what they could reach.' },
      { q: 'Can the report go to our customers?', a: 'Yes. Alongside the full technical report we can provide a shorter summary you can share with buyers and partners.' },
    ],
    enquiry: {
      subject: 'Penetration testing enquiry',
      body: 'Hello ZeenTheCyber,\n\nI would like a penetration test.\nWhat needs testing (web app, API, cloud, network):\nWhy now (customer review, launch, compliance):\nPreferred timeline:',
    },
  },
  {
    slug: 'detection-and-response',
    name: 'Detection & Response',
    label: 'Detection & response',
    hook: 'Detection rules, alert tuning and incident response playbooks for your monitoring tools.',
    summary: 'We improve how your security tools detect attacks and how your team responds: log coverage, tested detection rules, fewer false positives and documented incident procedures.',
    phases: [
      { title: 'Visibility review', text: 'We check which logs you collect from endpoints, servers, cloud, identity and network, and map that coverage against MITRE ATT&CK to show your blind spots.' },
      { title: 'Detection engineering', text: 'We write and test detection rules for the attacks that matter to your business, in your SIEM or as portable Sigma rules.' },
      { title: 'Alert tuning', text: 'Noisy rules are tuned, enriched and ranked so analysts spend their time on real threats, not false positives.' },
      { title: 'Incident response playbooks', text: 'Step-by-step playbooks for phishing, ransomware, account takeover and data leaks, with clear owners and escalation paths.' },
      { title: 'Tabletop exercise', text: 'We run a realistic attack scenario with your team to test the playbooks and find the gaps before a real incident does.' },
      { title: 'Ongoing monitoring, if you need it', text: 'Optional continued monitoring, rule maintenance and incident support, with hours and response times agreed in writing.' },
    ],
    coverage: {
      title: 'Tools we work with',
      items: ['Microsoft Sentinel and Defender', 'Splunk and Elastic', 'Wazuh', 'Suricata network detection', 'Sigma detection rules', 'CrowdStrike and other EDR', 'Cloud-native logging (AWS, Azure, GCP)', 'Microsoft Entra ID and Okta logs'],
    },
    deliverables: [
      'Detection coverage map against MITRE ATT&CK',
      'Tested detection rule set',
      'Triage runbooks and incident playbooks',
      'Escalation matrix and tabletop report',
    ],
    audience: ['Organisations that need better results from an existing SIEM or EDR', 'Security teams with a high volume of false alerts', 'Businesses that need an incident response plan for regulators or insurers'],
    timeline: 'Agreed at scoping',
    pricing: {
      kind: 'from',
      fee: 2_800_000,
      covers: 'One monitoring platform',
      note: 'The starting price covers a one-off project on one monitoring platform: the visibility review, detection rules and tuning, playbooks and one tabletop exercise. Ongoing monitoring and software licences are quoted separately. You get a fixed quote after a free 15-minute scoping call.',
    },
    boundary: 'Monitoring hours, response commitments and any 24/7 coverage are defined in the service agreement before work begins.',
    faqs: [
      { q: 'Do we need to buy a SIEM first?', a: 'No. We can work with what you already have, or build on open-source tools such as Wazuh and Suricata if you are starting from scratch.' },
      { q: 'Do you offer 24/7 monitoring?', a: 'Ongoing monitoring is available, and the hours and response times are agreed in writing. We never imply round-the-clock cover that is not in your agreement.' },
    ],
    enquiry: {
      subject: 'Detection and response enquiry',
      body: 'Hello ZeenTheCyber,\n\nI would like help with detection and response.\nOur current security tools (SIEM, EDR, cloud):\nWhat is not working today:\nDo we need ongoing monitoring:',
    },
  },
  {
    slug: 'compliance-engineering',
    name: 'Compliance Engineering',
    label: 'Compliance engineering',
    hook: 'Audit readiness for ISO/IEC 27001, SOC 2, PCI DSS, NDPA, CBN and SEC requirements.',
    summary: 'We translate frameworks and regulations into working controls, named owners and organised evidence, and support your team through the audit.',
    phases: [
      { title: 'Scope and applicability', text: 'We work out which frameworks and regulations apply to you, and which systems, teams and suppliers fall inside them.' },
      { title: 'Gap assessment', text: 'Your current controls are measured against each requirement. Every gap is recorded with its risk and the effort to close it.' },
      { title: 'Control design and ownership', text: 'We design practical controls that fit how you work, and assign a named owner to each one.' },
      { title: 'Policies and evidence register', text: 'We write or update the policies and procedures, and set up an evidence register so evidence is collected throughout the year.' },
      { title: 'Internal readiness review', text: 'A mock audit tests your controls and evidence the way an assessor would, then we close what it finds.' },
      { title: 'Audit support', text: 'We support your team during the external audit, answer assessor questions and help with any findings.' },
    ],
    coverage: {
      title: 'Frameworks and regulations',
      items: ['ISO/IEC 27001', 'SOC 2', 'PCI DSS v4.0.1', 'Nigeria Data Protection Act (NDPA)', 'CBN cybersecurity frameworks', 'SEC Nigeria requirements', 'NIST CSF 2.0', 'CIS Controls'],
    },
    deliverables: [
      'Gap assessment and risk register',
      'Control mappings across frameworks',
      'Policies, procedures and evidence register',
      'Remediation plan with named owners',
    ],
    audience: ['Startups selling to banks and large enterprises', 'Fintechs and regulated institutions facing CBN or SEC reviews', 'Organisations processing personal data under the NDPA'],
    timeline: 'Agreed at scoping',
    pricing: {
      kind: 'from',
      fee: 3_500_000,
      covers: 'One framework',
      note: 'The starting price covers readiness for one framework, such as ISO/IEC 27001, in one organisation. Fees charged by the certification body, assessor or regulator are separate. You get a fixed quote after a free 15-minute scoping call.',
    },
    boundary: 'The engagement supports audit readiness. Formal certification or assurance is determined by the relevant independent assessor or regulator.',
    faqs: [
      { q: 'Can you certify us?', a: 'No. Certification comes from an accredited, independent certification body or assessor. We make sure you are ready for them.' },
      { q: 'We need more than one framework. Do we start from zero each time?', a: 'No. We map one set of controls across several frameworks, so the same evidence serves ISO 27001, SOC 2 and PCI DSS where they overlap.' },
    ],
    enquiry: {
      subject: 'Compliance engineering enquiry',
      body: 'Hello ZeenTheCyber,\n\nI would like help getting audit-ready.\nFrameworks or regulations we need:\nAudit or deadline date:\nWhat we already have in place:',
    },
  },
  {
    slug: 'security-engineering',
    name: 'Security Engineering',
    label: 'Security engineering',
    hook: 'Hardening for applications, cloud and identity, with security checks in your development pipeline.',
    summary: 'We work with your engineers to secure applications, cloud and identity systems, then verify every change against agreed criteria.',
    phases: [
      { title: 'Architecture review and threat modelling', text: 'We walk through how your system is built, identify what an attacker would target, and agree the security changes worth making.' },
      { title: 'Cloud configuration review', text: 'Your AWS, Azure or GCP setup is checked against CIS Benchmarks for exposed storage, weak network rules, over-privileged roles and missing logging.' },
      { title: 'Identity and access hardening', text: 'We strengthen MFA, single sign-on, privileged access and least-privilege roles.' },
      { title: 'Application hardening', text: 'Your applications are reviewed against OWASP ASVS. Together we fix authentication, authorisation, input handling and secrets management.' },
      { title: 'Secure development pipeline', text: 'We add code scanning, dependency checks, secret detection and security gates to your CI/CD pipeline, tuned to limit false positives for developers.' },
      { title: 'Verify and hand over', text: 'Every change is tested against the criteria agreed at the start, documented, and handed to your team to own.' },
    ],
    coverage: {
      title: 'Where we work',
      items: ['AWS, Azure and Google Cloud', 'Kubernetes and containers', 'Microsoft Entra ID, Okta and Google Workspace', 'Web and mobile applications', 'APIs and microservices', 'GitHub, GitLab and Azure DevOps pipelines', 'Secrets and key management', 'Infrastructure as code'],
    },
    deliverables: [
      'Architecture and threat model review',
      'Cloud and identity hardening report',
      'Implemented configuration changes',
      'Secure development pipeline and guidance',
    ],
    audience: ['Engineering teams building or scaling a product', 'Companies moving to the cloud or re-architecting', 'Organisations that want security inside the development process'],
    timeline: 'Agreed at scoping',
    pricing: {
      kind: 'from',
      fee: 3_000_000,
      covers: 'One application or cloud account',
      note: 'The starting price covers a review and hardening project for one application or one cloud account. Larger environments and embedded engineering are quoted separately. You get a fixed quote after a free 15-minute scoping call.',
    },
    boundary: 'System ownership, change approvals and verification criteria are agreed with your engineering team before any change is made.',
    faqs: [
      { q: 'Do you just advise, or do you make the changes?', a: 'Both. We can recommend changes for your team to make, or implement them directly with your approval.' },
      { q: 'Will this slow our developers down?', a: 'The aim is the opposite. Checks are tuned to catch real problems early, when they are cheapest to fix.' },
    ],
    enquiry: {
      subject: 'Security engineering enquiry',
      body: 'Hello ZeenTheCyber,\n\nI would like help with security engineering.\nOur stack (cloud, identity, languages):\nWhat we want to improve:\nPreferred timeline:',
    },
  },
];

export const findSecurityService = (slug: string) => securityServices.find(service => service.slug === slug);

export const servicePath = (service: Pick<SecurityService, 'slug'>) => `/cybersecurity/${service.slug}`;

export const naira = (amount: number) => `₦${amount.toLocaleString('en-NG')}`;

export const priceLabel = ({ pricing }: Pick<SecurityService, 'pricing'>) => `${pricing.kind === 'from' ? 'From ' : ''}${naira(pricing.fee)}`;

export type PriceList = Record<string, { label: string; stages: string[] }>;

/** Every price, for the server to return after a visitor gives an email. Keep it out of pages, structured data and llms.txt. */
export const priceList = (): PriceList => Object.fromEntries(securityServices.map(service => [service.slug, {
  label: priceLabel(service),
  stages: service.pricing.kind === 'fixed' ? service.pricing.milestones.map(item => naira(service.pricing.fee * item.percent / 100)) : [],
}]));
