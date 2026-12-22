// Server only: reads SMTP and signing secrets. Never import from a client component.
import { createHmac, timingSafeEqual } from 'node:crypto';
import nodemailer from 'nodemailer';

import { SITE_URL } from '@/lib/site';
import { renderEmailHtml, renderEmailText, type EmailContent } from './email-layout';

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

export type LearnerMessage = {
  to: string;
  userId: string;
  subject: string;
  /** Large heading in the email; defaults to the subject. */
  heading?: string;
  /** Inbox preview line; defaults to the first paragraph. */
  preheader?: string;
  /** Paragraphs of plain text. A paragraph whose lines all start with "- " becomes a list. */
  paragraphs: string[];
  action?: { label: string; href: string };
  links?: EmailContent['links'];
  note?: string;
};

export async function sendLearnerMail(message: LearnerMessage) {
  const content: EmailContent = {
    preheader: message.preheader ?? message.paragraphs[0] ?? message.subject,
    heading: message.heading ?? message.subject,
    paragraphs: message.paragraphs,
    action: message.action && { ...message.action, href: message.action.href.startsWith('http') ? message.action.href : `${SITE_URL}${message.action.href}` },
    links: message.links,
    note: message.note,
    footer: 'You get these emails because you have a SuleZeen Academy course account. {link}',
    footerLink: { label: 'Stop course emails', href: unsubscribeUrl(message.userId) },
  };

  await transporter().sendMail({
    from: process.env.LEARN_MAIL_FROM || `SuleZeen Academy <${process.env.SMTP_USER}>`,
    to: message.to,
    subject: message.subject,
    text: renderEmailText(content),
    html: renderEmailHtml(content),
    headers: { 'List-Unsubscribe': `<${unsubscribeEndpoint(message.userId)}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
  });
}
