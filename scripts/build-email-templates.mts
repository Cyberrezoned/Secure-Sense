/**
 * Builds the Supabase Auth email templates in supabase/email-templates/ from
 * the same design as the course follow-up emails (src/lib/learn/email-layout.ts).
 * Run: node node_modules/tsx/dist/cli.mjs scripts/build-email-templates.mts
 * Then copy the folder to the server (see supabase/email-templates/README.md).
 * {{ .ConfirmationURL }} and the other {{ }} values are filled in by Supabase.
 */
import { writeFileSync } from 'node:fs';
import { renderEmailHtml, type EmailContent } from '../src/lib/learn/email-layout.ts';

const signInFooter = 'You received this because someone asked to sign in to SuleZeen Academy courses with this email address. If that was not you, you can ignore this email; nothing will change.';
const link = '{{ .ConfirmationURL }}';
const code = '{{ .Token }}';

const templates: Record<string, { subject: string; content: EmailContent }> = {
  confirmation: {
    subject: 'Your SuleZeen Academy verification code',
    content: {
      preheader: 'Your verification code is inside. It expires in one hour.',
      heading: 'Verify your email to finish creating your account.',
      paragraphs: [
        'Welcome to SuleZeen Academy courses. Enter this code on the sign-up screen to verify your email. Your account is then active and your progress saves to it on any device.',
      ],
      code: { label: 'Your verification code', value: code },
      action: { label: 'Or verify with one tap', href: link },
      note: 'The code and link work once and expire in one hour. Never share this code: SuleZeen will never ask you for it.',
      footer: signInFooter,
    },
  },
  magic_link: {
    subject: 'Your SuleZeen Academy sign-in code',
    content: {
      preheader: 'Your sign-in code is inside. It expires in one hour.',
      heading: 'Sign in to your courses.',
      paragraphs: ['Enter this code on the sign-in screen, or use the button to sign in on this device.'],
      code: { label: 'Your sign-in code', value: code },
      action: { label: 'Sign in with one tap', href: link },
      note: 'The code and link work once and expire in one hour. Never share this code: SuleZeen will never ask you for it.',
      footer: signInFooter,
    },
  },
  recovery: {
    subject: 'Reset your SuleZeen Academy password',
    content: {
      preheader: 'Your password reset code is inside. It expires in one hour.',
      heading: 'Reset your password.',
      paragraphs: ['We received a request to reset the password on your SuleZeen Academy course account. Enter this code on the reset screen, then choose a new password.'],
      code: { label: 'Your reset code', value: code },
      action: { label: 'Or reset with one tap', href: link },
      note: 'The code and link work once and expire in one hour. Never share this code.',
      footer: 'If you did not ask for this, ignore this email. Your password stays as it is.',
    },
  },
  email_change: {
    subject: 'Confirm your new email address',
    content: {
      preheader: 'Confirm the change to your course account email.',
      heading: 'Confirm your new email address.',
      paragraphs: ['You asked to change the email address on your SuleZeen Academy course account to {{ .NewEmail }}. Confirm the change below.'],
      action: { label: 'Confirm the change', href: link },
      footer: 'If you did not ask for this change, ignore this email and contact us at admin@zeenthecyber.online.',
    },
  },
  invite: {
    subject: 'You are invited to SuleZeen Academy courses',
    content: {
      preheader: 'Accept your invitation to free courses in AI, data, cybersecurity, cloud and software.',
      heading: 'You are invited to learn with SuleZeen Academy.',
      paragraphs: ['You have been invited to SuleZeen Academy courses: free, self-paced lessons with quizzes, projects and records of completion.'],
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
