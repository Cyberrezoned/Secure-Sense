import { SULEZEEN_MVP_URL } from '@/lib/company';
import { courses } from '@/lib/learn';

type Diagram = { title: string; steps: string[] };
type Subject = { subject: string; cover: string; alt: string; diagrams: Diagram[] };

const presentation: Record<string, Subject> = {
  'introduction-to-ai': {
    subject: 'AI foundations', cover: 'classifier', alt: 'Layered worksheets showing three dispatch records classified as signed or in review',
    diagrams: [
      { title: 'From examples to a classifier', steps: ['Label examples', 'Train a model', 'Predict a label', 'Check the prediction'] },
      { title: 'From a broad field to a specific method', steps: ['Artificial intelligence', 'Machine learning', 'Deep learning'] },
    ],
  },
  'data-science-and-analytics-with-ai': {
    subject: 'Data analytics', cover: 'analysis', alt: 'An illustrated worksheet comparing delivery totals with a bar chart',
    diagrams: [{ title: 'From records to an answer', steps: ['Ask a question', 'Clean the records', 'Compare totals', 'Explain the result'] }],
  },
  'ai-for-content-creation': {
    subject: 'Content creation', cover: 'storyboard', alt: 'Three storyboard frames showing a delivery being counted and signed for',
    diagrams: [{ title: 'From brief to reviewed draft', steps: ['Define the audience', 'Write a brief', 'Generate a draft', 'Check and edit'] }],
  },
  'introduction-to-cybersecurity': {
    subject: 'Cybersecurity', cover: 'classifier', alt: 'Layered worksheets showing three dispatch records classified as signed or in review',
    diagrams: [{ title: 'How an attack is stopped', steps: ['Spot the warning signs', 'Pause and verify', 'Contain the damage', 'Report and recover'] }],
  },
  'introduction-to-cloud-computing': {
    subject: 'Cloud computing', cover: 'analysis', alt: 'An illustrated worksheet comparing delivery totals with a bar chart',
    diagrams: [{ title: 'From code to a live website', steps: ['Write the page', 'Push to Git', 'Host builds it', 'Served over HTTPS'] }],
  },
  'introduction-to-software-development': {
    subject: 'Software development', cover: 'classifier', alt: 'Layered worksheets showing three dispatch records classified as signed or in review',
    diagrams: [{ title: 'From idea to working program', steps: ['Inputs', 'Processing', 'Outputs', 'Test and fix'] }],
  },
};

// Only this public projection of the local curriculum is sent to the browser.
const catalog = courses.map(course => {
  const href = '/learn/' + course.slug;
  const subject = presentation[course.slug] ?? {
    subject: course.title, cover: 'classifier', alt: 'A set of learning cards', diagrams: [],
  };
  return {
    ...subject, href, title: course.title, description: course.tagline, level: course.level,
    modules: course.modules.map(module => ({
      slug: module.slug, title: module.title, description: module.summary,
      lessons: module.lessons.map(lesson => ({
        title: lesson.title, minutes: lesson.minutes, href: href + '/' + lesson.slug,
        description: lesson.takeaways[0] ?? module.summary,
      })),
    })),
  };
});

export type Strand = (typeof catalog)[number]['modules'][number];
const featuredModules = ['what-ai-is', 'generative-ai', 'spreadsheets', 'writing', 'publishing'];

export interface Lab {
  slug: string;
  title: string;
  subject: string;
  description: string;
  source: string;
  prompt: string;
  options: { label: string; feedback: string; correct?: boolean }[];
  related: { label: string; href: string };
}
export const labs: Lab[] = [
  {
    slug: 'handover-review', title: 'Review a handover', subject: 'AI foundations',
    description: 'Check an AI summary against a delivery receipt.',
    source: 'Dispatch D-14  /  24 bags sent  /  22 bags counted  /  Buyer signature pending',
    prompt: 'An assistant wrote “All 24 bags received and signed for.” Which update can the dispatcher support?',
    options: [
      { label: 'Close the delivery as complete', feedback: 'The dispatch quantity only tells you what left the depot. Compare it with the count at handover.' },
      { label: 'Record 22 counted and request confirmation', correct: true, feedback: 'The count supports 22 bags. Keep the two-bag difference and missing signature open for review.' },
      { label: 'Record two bags as damaged', feedback: 'The receipt records a difference in quantity. You still need evidence of the cause.' },
    ],
    related: { label: 'See how SuleZeen Logistics tracks a delivery', href: '/logistics' },
  },
  {
    slug: 'dispatch-data', title: 'Clean dispatch data', subject: 'Data analytics',
    description: 'Find a duplicate before reporting delivery volume.',
    source: 'Signed receipts\nD-21   12 crates\nD-22    8 crates\nD-21   12 crates',
    prompt: 'Each delivery has one unique receipt ID. How many crates should the weekly summary include?',
    options: [
      { label: '32 crates', feedback: 'That sum counts D-21 twice. Group by receipt ID before adding the quantities.' },
      { label: '12 crates', feedback: 'D-22 is a separate signed delivery. Include it alongside one copy of D-21.' },
      { label: '20 crates', correct: true, feedback: 'One D-21 receipt plus one D-22 receipt gives 12 + 8 = 20 crates.' },
    ],
    related: { label: 'Open the data analytics course', href: '/learn/data-science-and-analytics-with-ai' },
  },
  {
    slug: 'creator-brief', title: 'Shape a creator brief', subject: 'Content creation',
    description: 'Choose a prompt for a short instructional video.',
    source: 'Audience: first-time sellers\nFormat: 30-second vertical video\nApproved fact: buyers count each crate at handover',
    prompt: 'Which brief gives an AI writer enough direction for a usable first draft?',
    options: [
      { label: 'Write a viral ad for every buyer', feedback: 'Give the writer a specific audience, a time limit and the fact it can use.' },
      { label: 'Draft three shots for first-time sellers showing the crate count in 30 seconds', correct: true, feedback: 'This sets an audience, format, length and evidence. A creator can now review the script against the brief.' },
      { label: 'Promise that all deliveries arrive on time', feedback: 'The approved fact covers counting crates. It gives no evidence about delivery times.' },
    ],
    related: { label: 'Try the content planner', href: '/academy#planner' },
  },
  {
    slug: 'privacy-review', title: 'Prepare a safe sample', subject: 'AI foundations',
    description: 'Prepare example support tickets for an AI exercise.',
    source: 'Goal: classify tickets as billing, access or delivery. The export also contains customer emails, phone numbers and free-text notes.',
    prompt: 'Which sample would you use in a classroom prompt?',
    options: [
      { label: 'Paste the export as received', feedback: 'The task needs ticket topics. Contact details add unnecessary personal information.' },
      { label: 'Remove the email column and keep the rest', feedback: 'Phone numbers and free-text notes can still identify a customer.' },
      { label: 'Write fictional tickets with only the details needed to classify them', correct: true, feedback: 'A fictional ticket such as “My invoice lists two deliveries” exercises the classification task without sharing a customer record.' },
    ],
    related: { label: 'Explore ZeenTheCyber', href: '/cybersecurity' },
  },
];

export const challenge = {
  id: 'ai-at-work', title: 'AI at work', reward: 50,
  questions: [
    { text: 'A generated summary gives a delivery count. What should you check first?', options: ['Its tone', 'The signed source records', 'Its length'], answer: 1 },
    { text: 'Which field helps identify duplicate handover records?', options: ['A unique receipt ID', 'The colour of the truck', 'The report title'], answer: 0 },
    { text: 'Which detail helps an assistant draft a useful video script?', options: ['A longer greeting', 'An unrelated example', 'The audience and target length'], answer: 2 },
    { text: 'Which input is suitable for a public classroom AI exercise?', options: ['A real customer phone list', 'Fictional support tickets', 'An access token'], answer: 1 },
    { text: 'How can you check whether a classifier works on new tickets?', options: ['Test it on labelled examples held back from training', 'Count its training rows only', 'Choose the longest output'], answer: 0 },
  ],
};
export const tour = [
  ['Welcome to the courses dashboard', 'Study the Academy’s free AI and data courses at your own pace.'],
  ['Choose your course', 'Switch between AI foundations, data analytics and content creation on Home.'],
  ['Open a lesson', 'Start the first lesson here, or open Learn for every module.'],
  ['Try the daily challenge', 'Answer five questions and collect XP when you finish.'],
  ['Practise in Labs', 'Review a dispatch record, check a dataset or work through a creator brief.'],
  ['See what SuleZeen builds', 'Home also lists our businesses: SuleZeen Logistics, ZeenTheCyber security services and the Academy.'],
  ['Settings', 'Open You to turn on tap sounds or replay this tour.'],
] as const;

/** SuleZeen's products, shown on the dashboard Home tab and in search. */
export const products = [
  {
    id: 'supply-chain', name: 'SuleZeen Logistics', href: '/logistics',
    description: 'Dispatch vehicles, track produce in transit and confirm handover with the buyer.',
    extra: { label: 'Open the MVP', href: SULEZEEN_MVP_URL },
  },
  {
    id: 'cyber', name: 'ZeenTheCyber', href: '/cybersecurity',
    description: 'Penetration testing, compliance readiness, detection and response, and security engineering, with free research and tools.',
    extra: { label: 'Read the research', href: '/community' },
  },
  {
    id: 'studio', name: 'SuleZeen Academy', href: '/academy',
    description: 'Tech training, creator education and free online courses.',
    extra: { label: 'Browse all courses', href: '/learn' },
  },
];

const strands = catalog.flatMap(course => course.modules.map(module => ({
  ...module, cover: course.cover, alt: course.alt, featured: featuredModules.includes(module.slug),
})));

export const dashboardData = { catalog, strands, subjects: catalog.filter(course => course.level !== 'Advanced').map(course => course.subject), labs, products, challenge, tour };
export type DashboardData = typeof dashboardData;
