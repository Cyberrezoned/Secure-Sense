// Server only: reads SMTP and signing secrets. Never import from a client component.
import { createHmac, timingSafeEqual } from 'node:crypto';
import nodemailer from 'nodemailer';

import { SITE_URL } from '@/lib/site';

/**
 * Learner emails go out through the SMTP mailbox in SMTP_* (Zoho for SuleZeen).
 * Every message carries a one-click unsubscribe link signed with LEARN_MAIL_SECRET.
 */
export function mailConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS && process.env.LEARN_MAIL_SECRET);
}

let transport: nodemailer.Transporter | null = null;
function transporter() {
  const port = Number(process.env.SMTP_PORT || 465);
  transport ??= nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
  return transport;
}

export function unsubscribeToken(userId: string) {
  return createHmac('sha256', process.env.LEARN_MAIL_SECRET ?? '').update(`unsubscribe:${userId}`).digest('base64url');
}

export function validUnsubscribe(userId: string, token: string) {
  if (!process.env.LEARN_MAIL_SECRET || !/^[0-9a-f-]{36}$/i.test(userId)) return false;
  const expected = Buffer.from(unsubscribeToken(userId));
  const given = Buffer.from(token);
  return expected.length === given.length && timingSafeEqual(expected, given);
}

const unsubscribeQuery = (userId: string) => `u=${userId}&t=${unsubscribeToken(userId)}`;
/** The page a person opens from the email footer. */
export const unsubscribeUrl = (userId: string) => `${SITE_URL}/learn/unsubscribe?${unsubscribeQuery(userId)}`;
/** The endpoint mail apps call for one-click unsubscribe (RFC 8058). */
const unsubscribeEndpoint = (userId: string) => `${SITE_URL}/api/learn/unsubscribe?${unsubscribeQuery(userId)}`;

const escape = (text: string) => text.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export type LearnerMessage = {
  to: string;
  userId: string;
  subject: string;
  /** Paragraphs of plain text. A line starting with "- " becomes a list item. */
  paragraphs: string[];
  action?: { label: string; href: string };
};

export async function sendLearnerMail(message: LearnerMessage) {
  const unsubscribe = unsubscribeUrl(message.userId);
  const action = message.action ? { ...message.action, href: message.action.href.startsWith('http') ? message.action.href : `${SITE_URL}${message.action.href}` } : undefined;
  const text = [
    ...message.paragraphs,
    ...(action ? [`${action.label}: ${action.href}`] : []),
    '',
    'SuleZeen Studio, Lagos, Nigeria',
    `You get these emails because you have a SuleZeen course account. Stop them: ${unsubscribe}`,
  ].join('\n\n');
  const html = `<!doctype html><html><body style="margin:0;background:#f4f3eb;font-family:Arial,sans-serif;color:#192820">
<div style="max-width:560px;margin:0 auto;padding:32px 20px">
<p style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#526b32;margin:0 0 20px">SuleZeen Studio</p>
${message.paragraphs.map(p => p.split('\n').every(line => line.startsWith('- '))
    ? `<ul style="font-size:15px;line-height:1.6;padding-left:20px">${p.split('\n').map(line => `<li>${escape(line.slice(2))}</li>`).join('')}</ul>`
    : `<p style="font-size:15px;line-height:1.6;margin:0 0 16px">${escape(p).replace(/\n/g, '<br>')}</p>`).join('\n')}
${action ? `<p style="margin:24px 0"><a href="${escape(action.href)}" style="background:#192820;color:#bdf35c;padding:12px 18px;text-decoration:none;font-weight:bold;display:inline-block">${escape(action.label)}</a></p>` : ''}
<p style="font-size:12px;line-height:1.6;color:#526054;border-top:1px solid #c3cec5;padding-top:16px;margin-top:32px">SuleZeen Studio, Lagos, Nigeria. You get these emails because you have a SuleZeen course account. <a href="${escape(unsubscribe)}" style="color:#526054">Stop these emails</a>.</p>
</div></body></html>`;

  await transporter().sendMail({
    from: process.env.LEARN_MAIL_FROM || `SuleZeen Studio <${process.env.SMTP_USER}>`,
    to: message.to,
    subject: message.subject,
    text,
    html,
    headers: { 'List-Unsubscribe': `<${unsubscribeEndpoint(message.userId)}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
  });
}
