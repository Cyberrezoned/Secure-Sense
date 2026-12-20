import type { LucideIcon } from 'lucide-react';
import {
  Activity, BellRing, Bug, Building2, ClipboardCheck, Cloud, CodeXml, CreditCard, FileSearch, FileText,
  Fingerprint, Handshake, KeyRound, Landmark, Layers, Radar, Rocket, ScanSearch, ShieldCheck, Siren,
  Target, TrendingUp, Users, Wrench,
} from 'lucide-react';

/**
 * ZeenTheCyber security services. Every service page, the services showcase
 * and the sitemap are generated from this list, so edit the copy here.
 */

type Item = { icon: LucideIcon; title: string; text?: string };

export type SecurityService = {
  slug: string;
  name: string;
  /** Short label for cards and navigation. */
  label: string;
  /** Big, bold hero line. Rendered with `accent` highlighted on its own line. */
  headline: string;
  accent: string;
  /** One punchy line for cards. */
  hook: string;
  summary: string;
  icon: LucideIcon;
  outcomes: Item[];
  /** What the engagement entails, phase by phase. */
  phases: { title: string; text: string }[];
  coverage: { title: string; items: string[] };
  deliverables: Item[];
  audience: string[];
  timeline: string;
  pricing:
    | { kind: 'fixed'; fee: number; note: string; milestones: { percent: number; stage: string }[] }
    | { kind: 'scoped'; note: string };
  boundary: string;
  faqs: { q: string; a: string }[];
  enquiry: { subject: string; body: string };
};

export const securityServices: SecurityService[] = [
  {
    slug: 'pci-dss-readiness',
    name: 'PCI DSS Compliance Readiness',
    label: 'PCI DSS readiness',
    headline: 'PCI DSS Compliance',
    accent: 'Readiness.',
    hook: 'Get card-payment ready for PCI DSS v4.0.1 in 4–6 weeks, at one fixed price.',
    summary: 'Get your payment environment ready for PCI DSS v4.0.1, protect cardholder data, and build trust with your customers, partners and regulators.',
    icon: CreditCard,
    outcomes: [
      { icon: ShieldCheck, title: 'Reduce payment risk' },
      { icon: Handshake, title: 'Meet acquirer and partner requirements' },
      { icon: CreditCard, title: 'Protect cardholder data' },
      { icon: TrendingUp, title: 'Strengthen customer trust' },
    ],
    phases: [
      { title: 'Map your payment world', text: 'We learn how your business takes card payments and trace exactly where cardholder data is captured, sent, processed and stored. That map sets your PCI DSS scope.' },
      { title: 'Assess against v4.0.1', text: 'Every applicable PCI DSS v4.0.1 requirement is checked against your systems, people and processes, including the requirements that became mandatory in March 2025.' },
      { title: 'Find the gaps and the risks', text: 'Each gap is recorded with its risk, the requirement it breaks and what it will take to close, so you can fix the most important things first.' },
      { title: 'Fix and validate', text: 'We guide your team through remediation, then check every fix so it holds up when your assessor looks at it.' },
      { title: 'Write what PCI DSS expects', text: 'We develop or update the security policies, procedures and documentation the standard requires, tailored to how you actually operate.' },
      { title: 'Hand over the evidence', text: 'You receive a readiness report and an organised evidence pack, ready for your SAQ or a QSA assessment.' },
    ],
    coverage: {
      title: 'Where we look',
      items: ['Cardholder data flows and storage', 'Network segmentation and firewalls', 'Access control and MFA', 'Logging and monitoring', 'Vulnerability management and scanning', 'Secure software and payment pages', 'Third-party and service provider risk', 'Security policies and awareness'],
    },
    deliverables: [
      { icon: FileSearch, title: 'PCI DSS gap assessment report' },
      { icon: Wrench, title: 'Remediation plan and validation' },
      { icon: Layers, title: 'Security policies and compliance documentation' },
      { icon: ClipboardCheck, title: 'PCI DSS readiness report with evidence pack' },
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
    headline: 'Find the way in',
    accent: 'before attackers do.',
    hook: 'Ethical hackers test your web apps, APIs, cloud and identity the way a real attacker would.',
    summary: 'Our offensive security team attacks your systems with your permission, proves what an attacker could reach, and shows you exactly how to close each door.',
    icon: Target,
    outcomes: [
      { icon: Bug, title: 'Find exploitable weaknesses' },
      { icon: FileSearch, title: 'Proof, not guesswork' },
      { icon: Wrench, title: 'Fixes ranked by risk' },
      { icon: Handshake, title: 'Pass buyer security reviews' },
    ],
    phases: [
      { title: 'Scope and rules of engagement', text: 'Together we agree the targets, the techniques we may use, test accounts, testing windows and emergency contacts. Nothing is touched outside the signed scope.' },
      { title: 'Reconnaissance and threat modelling', text: 'We map your attack surface the way an attacker would: exposed services, subdomains, APIs, leaked credentials and how your business logic can be abused.' },
      { title: 'Testing and exploitation', text: 'Manual testing, backed by tools, against the OWASP Top 10, API and cloud misconfigurations, broken access control and identity weaknesses. Findings are exploited safely to prove their real impact.' },
      { title: 'Evidence and reporting', text: 'Every finding comes with reproduction steps, screenshots, a severity rating and a business-impact explanation that your leadership can read.' },
      { title: 'Remediation support', text: 'We walk your engineers through the fixes and answer questions while they work, so issues are closed properly rather than patched over.' },
      { title: 'Retest', text: 'Once fixes are in place we retest each finding and confirm in writing which ones are closed.' },
    ],
    coverage: {
      title: 'What we test',
      items: ['Web applications', 'REST and GraphQL APIs', 'Mobile app back ends', 'Cloud environments (AWS, Azure, GCP)', 'Identity, SSO and MFA', 'External network perimeter', 'Internal network and Active Directory', 'Red team and social engineering, on request'],
    },
    deliverables: [
      { icon: FileText, title: 'Executive summary for leadership' },
      { icon: FileSearch, title: 'Technical report with reproducible findings' },
      { icon: Wrench, title: 'Prioritised remediation plan' },
      { icon: ClipboardCheck, title: 'Retest results and closure letter' },
    ],
    audience: ['Startups facing a customer or investor security review', 'Banks, fintechs and regulated businesses with annual testing duties', 'Teams launching a new product, API or cloud migration'],
    timeline: 'Agreed at scoping',
    pricing: { kind: 'scoped', note: 'Priced on the systems in scope. You get a fixed quote after a free 15-minute scoping call.' },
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
    headline: 'See the attack.',
    accent: 'Stop the attack.',
    hook: 'Detection rules, alert tuning and incident playbooks, so real threats get caught and handled fast.',
    summary: 'We turn your security tools into a working early-warning system: the right logs, detections that fire on real attacks, less alert noise, and a clear plan for what happens next.',
    icon: Radar,
    outcomes: [
      { icon: Radar, title: 'Catch real attacks earlier' },
      { icon: BellRing, title: 'Less noise, more signal' },
      { icon: Siren, title: 'A plan when it happens' },
      { icon: Activity, title: 'Coverage you can measure' },
    ],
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
      { icon: Radar, title: 'Detection coverage map against MITRE ATT&CK' },
      { icon: CodeXml, title: 'Tested detection rule set' },
      { icon: FileText, title: 'Triage runbooks and incident playbooks' },
      { icon: Users, title: 'Escalation matrix and tabletop report' },
    ],
    audience: ['Organisations with a SIEM or EDR that is not catching much', 'Security teams drowning in alerts', 'Businesses that need an incident response plan for regulators or insurers'],
    timeline: 'Agreed at scoping',
    pricing: { kind: 'scoped', note: 'Project or retainer. You get a fixed quote after a free 15-minute scoping call.' },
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
    headline: 'Audit-ready,',
    accent: 'without the scramble.',
    hook: 'ISO 27001, SOC 2, PCI DSS, NDPA, CBN and SEC readiness, with controls that actually work.',
    summary: 'We turn frameworks into working controls, named owners and organised evidence, so your audit is a checkpoint, not a fire drill.',
    icon: Landmark,
    outcomes: [
      { icon: ClipboardCheck, title: 'Walk into audits prepared' },
      { icon: Landmark, title: 'Meet regulator expectations' },
      { icon: Handshake, title: 'Win enterprise deals' },
      { icon: Users, title: 'Clear owners for every control' },
    ],
    phases: [
      { title: 'Scope and applicability', text: 'We work out which frameworks and regulations apply to you, and which systems, teams and suppliers fall inside them.' },
      { title: 'Gap assessment', text: 'Your current controls are measured against each requirement. Every gap is recorded with its risk and the effort to close it.' },
      { title: 'Control design and ownership', text: 'We design practical controls that fit how you work, and assign a named owner to each one.' },
      { title: 'Policies and evidence register', text: 'We write or update the policies and procedures, and set up an evidence register so proof is collected as you go, not the week before the audit.' },
      { title: 'Internal readiness review', text: 'A mock audit tests your controls and evidence the way an assessor would, then we close what it finds.' },
      { title: 'Audit support', text: 'We stand beside your team during the external audit, answer assessor questions and help with any findings.' },
    ],
    coverage: {
      title: 'Frameworks and regulations',
      items: ['ISO/IEC 27001', 'SOC 2', 'PCI DSS v4.0.1', 'Nigeria Data Protection Act (NDPA)', 'CBN cybersecurity frameworks', 'SEC Nigeria requirements', 'NIST CSF 2.0', 'CIS Controls'],
    },
    deliverables: [
      { icon: FileSearch, title: 'Gap assessment and risk register' },
      { icon: Layers, title: 'Control mappings across frameworks' },
      { icon: FileText, title: 'Policies, procedures and evidence register' },
      { icon: Wrench, title: 'Remediation plan with named owners' },
    ],
    audience: ['Startups selling to banks and large enterprises', 'Fintechs and regulated institutions facing CBN or SEC reviews', 'Organisations processing personal data under the NDPA'],
    timeline: 'Agreed at scoping',
    pricing: { kind: 'scoped', note: 'Priced on frameworks and scope. You get a fixed quote after a free 15-minute scoping call.' },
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
    headline: 'Security built in,',
    accent: 'not bolted on.',
    hook: 'Hardened apps, locked-down cloud and identity, and a development pipeline that catches flaws early.',
    summary: 'We work alongside your engineers to design and build security into your applications, cloud and identity systems, then verify that it holds.',
    icon: CodeXml,
    outcomes: [
      { icon: Cloud, title: 'Locked-down cloud' },
      { icon: KeyRound, title: 'Strong identity and access' },
      { icon: CodeXml, title: 'Safer code, shipped faster' },
      { icon: Rocket, title: 'Security that scales with you' },
    ],
    phases: [
      { title: 'Architecture review and threat modelling', text: 'We walk through how your system is built, identify what an attacker would target, and agree the security changes worth making.' },
      { title: 'Cloud configuration review', text: 'Your AWS, Azure or GCP setup is checked against CIS Benchmarks for exposed storage, weak network rules, over-privileged roles and missing logging.' },
      { title: 'Identity and access hardening', text: 'We tighten MFA, single sign-on, privileged access and least-privilege roles, where most real-world breaches start.' },
      { title: 'Application hardening', text: 'Your applications are reviewed against OWASP ASVS. Together we fix authentication, authorisation, input handling and secrets management.' },
      { title: 'Secure development pipeline', text: 'We add code scanning, dependency checks, secret detection and security gates to your CI/CD pipeline, tuned so they help developers rather than block them.' },
      { title: 'Verify and hand over', text: 'Every change is tested against the criteria agreed at the start, documented, and handed to your team to own.' },
    ],
    coverage: {
      title: 'Where we work',
      items: ['AWS, Azure and Google Cloud', 'Kubernetes and containers', 'Microsoft Entra ID, Okta and Google Workspace', 'Web and mobile applications', 'APIs and microservices', 'GitHub, GitLab and Azure DevOps pipelines', 'Secrets and key management', 'Infrastructure as code'],
    },
    deliverables: [
      { icon: Building2, title: 'Architecture and threat model review' },
      { icon: ScanSearch, title: 'Cloud and identity hardening report' },
      { icon: Wrench, title: 'Implemented configuration changes' },
      { icon: Fingerprint, title: 'Secure development pipeline and guidance' },
    ],
    audience: ['Engineering teams building or scaling a product', 'Companies moving to the cloud or re-architecting', 'Organisations that want security inside the development process'],
    timeline: 'Agreed at scoping',
    pricing: { kind: 'scoped', note: 'Project or embedded engineering. You get a fixed quote after a free 15-minute scoping call.' },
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
