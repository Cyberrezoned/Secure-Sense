/**
 * The one email design for SuleZeen Academy courses, in the Academy's colours:
 * ink #192820, lime #bdf35c, paper #f4f3eb. Used for follow-up emails sent by
 * the site and, through scripts/build-email-templates.mts, for the sign-in
 * emails Supabase sends. Tables and inline styles keep it working in Gmail,
 * Outlook and phone mail apps.
 */
export type EmailContent = {
  /** Hidden preview line shown after the subject in most inboxes. */
  preheader: string;
  heading: string;
  /** Plain-text paragraphs. A paragraph whose lines all start with "- " becomes a list. */
  paragraphs: string[];
  /** A titled list of links, for example the latest headlines. Shown after the button. */
  links?: { heading: string; items: Array<{ title: string; href: string; meta?: string }> };
  /** A one-time code shown large, for example the 6-digit sign-up code. */
  code?: { label: string; value: string };
  action?: { label: string; href: string };
  /** Small print under the button, for example how long a link lasts. */
  note?: string;
  /** Footer text; may contain one {link} placeholder filled by footerLink. */
  footer: string;
  footerLink?: { label: string; href: string };
};

const ink = '#192820';
const lime = '#bdf35c';
const paper = '#f4f3eb';
const line = '#c3cec5';
const muted = '#526054';
const font = "Arial, 'Helvetica Neue', Helvetica, sans-serif";

export const escapeHtml = (text: string) =>
  text.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

function paragraph(text: string) {
  const lines = text.split('\n');
  if (lines.every(item => item.startsWith('- '))) {
    return `<ul style="margin:0 0 18px;padding-left:20px;font-family:${font};font-size:15px;line-height:1.6;color:${ink}">${lines
      .map(item => `<li style="margin:0 0 6px">${escapeHtml(item.slice(2))}</li>`).join('')}</ul>`;
  }
  return `<p style="margin:0 0 18px;font-family:${font};font-size:15px;line-height:1.6;color:${ink}">${escapeHtml(text).replace(/\n/g, '<br>')}</p>`;
}

export function renderEmailHtml(content: EmailContent) {
  const { action } = content;
  const footer = escapeHtml(content.footer).replace('{link}', content.footerLink
    ? `<a href="${escapeHtml(content.footerLink.href)}" style="color:${muted};text-decoration:underline">${escapeHtml(content.footerLink.label)}</a>`
    : '');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light only">
<meta name="supported-color-schemes" content="light">
<title>${escapeHtml(content.heading)}</title>
</head>
<body style="margin:0;padding:0;background:${paper}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">${escapeHtml(content.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${paper}">
<tr><td align="center" style="padding:28px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;background:#ffffff;border:1px solid ${line}">
<tr><td style="background:${ink};padding:18px 28px;font-family:${font};font-size:12px;letter-spacing:2px;text-transform:uppercase">
<span style="color:${lime};font-weight:bold">SuleZeen Academy</span><span style="color:${line}"> / Courses</span>
</td></tr>
<tr><td style="height:4px;background:${lime};font-size:0;line-height:0">&nbsp;</td></tr>
<tr><td style="padding:32px 28px 12px">
<h1 style="margin:0 0 20px;font-family:${font};font-size:24px;line-height:1.25;color:${ink}">${escapeHtml(content.heading)}</h1>
${content.paragraphs.map(paragraph).join('\n')}
${content.code ? `<p style="margin:4px 0 8px;font-family:${font};font-size:12px;letter-spacing:1px;text-transform:uppercase;color:${muted}">${escapeHtml(content.code.label)}</p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 22px"><tr><td style="background:${ink};border-bottom:4px solid ${lime};padding:16px 26px;font-family:'Courier New', Courier, monospace;font-size:32px;font-weight:bold;letter-spacing:10px;color:${lime}">${escapeHtml(content.code.value)}</td></tr></table>` : ''}
${action ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 20px"><tr><td style="background:${lime}">
<a href="${escapeHtml(action.href)}" style="display:inline-block;padding:14px 24px;font-family:${font};font-size:15px;font-weight:bold;color:${ink};text-decoration:none">${escapeHtml(action.label)} &rarr;</a>
</td></tr></table>
<p style="margin:0 0 18px;font-family:${font};font-size:12px;line-height:1.6;color:${muted}">If the button does not work, copy this link into your browser:<br><a href="${escapeHtml(action.href)}" style="color:${muted};word-break:break-all">${escapeHtml(action.href)}</a></p>` : ''}
${content.links?.items.length ? `<p style="margin:8px 0 10px;font-family:${font};font-size:12px;letter-spacing:1px;text-transform:uppercase;font-weight:bold;color:${ink}">${escapeHtml(content.links.heading)}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 20px">${content.links.items.map(item => `<tr><td style="padding:10px 0 10px 12px;border-left:3px solid ${lime};border-bottom:1px solid #e3e7df">
<a href="${escapeHtml(item.href)}" style="font-family:${font};font-size:15px;line-height:1.4;font-weight:bold;color:${ink};text-decoration:none">${escapeHtml(item.title)}</a>${item.meta ? `<br><span style="font-family:${font};font-size:12px;color:${muted}">${escapeHtml(item.meta)}</span>` : ''}
</td></tr>`).join('')}</table>` : ''}
${content.note ? `<p style="margin:0 0 18px;font-family:${font};font-size:13px;line-height:1.6;color:${muted}">${escapeHtml(content.note)}</p>` : ''}
</td></tr>
<tr><td style="padding:20px 28px 28px;border-top:1px solid #e3e7df;font-family:${font};font-size:12px;line-height:1.6;color:${muted}">
${footer}<br>SuleZeen Academy, Lagos, Nigeria &middot; <a href="https://www.zeenthecyber.online/learn" style="color:${muted}">zeenthecyber.online/learn</a>
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
}

export function renderEmailText(content: EmailContent) {
  return [
    content.heading,
    ...content.paragraphs,
    ...(content.code ? [`${content.code.label}: ${content.code.value}`] : []),
    ...(content.action ? [`${content.action.label}: ${content.action.href}`] : []),
    ...(content.links?.items.length ? [`${content.links.heading}:\n${content.links.items.map(item => `- ${item.title}${item.meta ? ` (${item.meta})` : ''}: ${item.href}`).join('\n')}`] : []),
    ...(content.note ? [content.note] : []),
    '--',
    content.footer.replace('{link}', content.footerLink ? `${content.footerLink.label}: ${content.footerLink.href}` : ''),
    'SuleZeen Academy, Lagos, Nigeria',
  ].join('\n\n');
}
