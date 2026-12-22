/**
 * Prints the follow-up email each sample learner would receive, and writes
 * HTML previews to the folder given as the first argument. Sends nothing.
 * Run: node node_modules/tsx/dist/cli.mjs scripts/preview-follow-ups.mts <folder>
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { courseSteps, courses } from '../src/lib/learn/index.ts';
import { renderEmailHtml } from '../src/lib/learn/email-layout.ts';
import { latestNews, nextPlan, type Context } from '../src/lib/learn/follow-up.ts';
import { emptyProgress } from '../src/lib/learn/progress-shape.ts';

const out = process.argv[2] ?? 'tmp/email-previews';
mkdirSync(out, { recursive: true });
const DAY = 86400000;
const now = Date.now();
const news = await latestNews();
const cyber = courses.find(course => course.slug === 'introduction-to-cybersecurity')!;
const steps = courseSteps(cyber);
const ids = (count: number) => steps.slice(0, count).map(step => `${cyber.slug}/${step.slug}`);
const moduleOne = steps.filter(step => step.module === cyber.modules[0].slug).length;
const sent = (...kinds: Array<[string, number]>) => new Map(kinds);

const scenarios: Array<[string, Partial<Context>]> = [
  ['1-welcome', { sent: sent() }],
  ['2-great-start', { progress: { ...emptyProgress, done: ids(2) }, sent: sent(['welcome', now - DAY]) }],
  ['3-stage-cleared', { progress: { ...emptyProgress, done: ids(moduleOne), quizzes: { [`${cyber.slug}/quiz-${cyber.modules[0].slug}`]: 100 } }, sent: sent(['welcome', now - 3 * DAY], [`start:${cyber.slug}`, now - 2 * DAY]) }],
  ['4-reminder', { progress: { ...emptyProgress, done: ids(moduleOne + 2) }, updatedAt: now - 6 * DAY, sent: sent(['welcome', now - 20 * DAY], [`start:${cyber.slug}`, now - 15 * DAY], [`module:${cyber.slug}/${cyber.modules[0].slug}`, now - 10 * DAY], [`newsletter:x`, now]) }],
  ['5-first-course-reminder', { updatedAt: null, sent: sent(['welcome', now - 6 * DAY]) }],
  ['6-newsletter', { progress: { ...emptyProgress, done: ids(moduleOne + 2) }, updatedAt: now - DAY, sent: sent(['welcome', now - 20 * DAY], [`start:${cyber.slug}`, now - 15 * DAY], [`module:${cyber.slug}/${cyber.modules[0].slug}`, now - 10 * DAY]) }],
  ['7-course-complete', { progress: { ...emptyProgress, done: steps.map(step => `${cyber.slug}/${step.slug}`), quizzes: Object.fromEntries(steps.filter(step => step.kind === 'quiz').map((step, i) => [`${cyber.slug}/${step.slug}`, [100, 75, 100, 75][i]])) }, sent: sent(['welcome', now - 9 * DAY]) }],
];

for (const [name, partial] of scenarios) {
  const plan = nextPlan({ user: { id: `sample-${name}`, email: 'learner@example.com' }, progress: emptyProgress, updatedAt: now - DAY, submissions: [], sent: new Map(), now, news, ...partial } as Context);
  if (!plan) { console.log(name, '-> no email'); continue; }
  console.log(name, '->', plan.kinds.join(', '), '|', plan.message.subject);
  writeFileSync(`${out}/${name}.html`, renderEmailHtml({ ...plan.message, preheader: plan.message.preheader ?? '', heading: plan.message.heading ?? plan.message.subject, footer: 'You get these emails because you have a SuleZeen Academy course account. {link}', footerLink: { label: 'Stop course emails', href: '#' } }));
}
console.log('headlines available: cyber', news.cyber.length, '| studio', news.studio.length);
