/**
 * Builds the Supabase Auth email templates in supabase/email-templates/ from
 * the same design as the course follow-up emails (src/lib/learn/email-layout.ts).
 * Run: node node_modules/tsx/dist/cli.mjs scripts/build-email-templates.mts
 * Then copy the folder to the server (see supabase/email-templates/README.md).
 * {{ .ConfirmationURL }} and the other {{ }} values are filled in by Supabase.
 */
import { writeFileSync } from 'node:fs';
import { renderEmailHtml, type EmailContent } from '../src/lib/learn/email-layout.ts';

const signInFooter = 'You received this because someone asked to sign in to SuleZeen Studio courses with this email address. If that was not you, you can ignore this email; nothing will change.';
const link = '{{ .ConfirmationURL }}';

const templates: Record<string, { subject: string; content: EmailContent }> = {
  confirmation: {
    subject: 'Confirm your email for SuleZeen Studio courses',
    content: {
      preheader: 'One tap to confirm your email and start saving your course progress.',
      heading: 'Confirm your email to start learning.',
      paragraphs: [
        'Welcome to SuleZeen Studio courses. Confirm this email address and you will be signed in, with your progress saved to your account on any device.',
      ],
      action: { label: 'Confirm and sign in', href: link },
      note: 'This link works once and expires in one hour. Open it on the device where you want to study.',
      footer: signInFooter,
    },
  },
  magic_link: {
    subject: 'Your SuleZeen Studio sign-in link',
    content: {
      preheader: 'Tap to sign in. No password needed.',
      heading: 'Sign in to your courses.',
      paragraphs: ['Tap the button below to sign in to SuleZeen Studio courses. There is no password to remember.'],
      action: { label: 'Sign in', href: link },
      note: 'This link works once and expires in one hour. Open it on the device where you want to study.',
      footer: signInFooter,
    },
  },
  recovery: {
    subject: 'Get back into your SuleZeen Studio account',
    content: {
      preheader: 'Use this link to get back into your course account.',
      heading: 'Get back into your account.',
      paragraphs: ['We received a request to recover your SuleZeen Studio course account. Tap the button to sign in.'],
      action: { label: 'Recover my account', href: link },
      note: 'This link works once and expires in one hour.',
      footer: 'If you did not ask for this, ignore this email. Your account stays as it is.',
    },
  },
  email_change: {
    subject: 'Confirm your new email address',
    content: {
      preheader: 'Confirm the change to your course account email.',
      heading: 'Confirm your new email address.',
      paragraphs: ['You asked to change the email address on your SuleZeen Studio course account to {{ .NewEmail }}. Confirm the change below.'],
      action: { label: 'Confirm the change', href: link },
      footer: 'If you did not ask for this change, ignore this email and contact us at admin@zeenthecyber.online.',
    },
  },
  invite: {
    subject: 'You are invited to SuleZeen Studio courses',
    content: {
      preheader: 'Accept your invitation to free courses in AI, data, cybersecurity, cloud and software.',
      heading: 'You are invited to learn with SuleZeen Studio.',
      paragraphs: ['You have been invited to SuleZeen Studio courses: free, self-paced lessons with quizzes, projects and records of completion.'],
      action: { label: 'Accept the invitation', href: link },
      footer: 'If you were not expecting this invitation, you can ignore this email.',
    },
  },
};

const subjects: Record<string, string> = {};
for (const [name, { subject, content }] of Object.entries(templates)) {
  writeFileSync(`supabase/email-templates/${name}.html`, renderEmailHtml(content));
  subjects[name] = subject;
}
writeFileSync('supabase/email-templates/subjects.json', JSON.stringify(subjects, null, 2) + '\n');
console.log('Wrote', Object.keys(templates).length, 'templates');
