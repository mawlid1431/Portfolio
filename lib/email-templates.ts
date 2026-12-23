/**
 * Transactional emails in the Malitos brand: ink background, signal-orange
 * accents, JetBrains Mono headings and the <malitos/> wordmark.
 *
 * Email clients drop SVG, web fonts and <style> blocks, so everything here is
 * inline-styled tables with a PNG logo. Keep this file free of imports:
 * scripts/test-email.mjs loads it directly with Node.
 */
const brand = {
  ink: "#121212",
  orange: "#FF5A1F",
  white: "#FFFFFF",
  cream: "#F4EEE1",
  gray: "#8A847A",
  line: "#2A2A2A",
  panel: "#1C1C1C",
};

const MONO = "'JetBrains Mono',Menlo,Consolas,'Courier New',monospace";
const SANS = "Inter,Arial,Helvetica,sans-serif";

/** Links always go to the live site, even in emails sent from localhost. */
const SITE_URL = "https://malitos.tech";
/** The logo follows the running site so the local preview can load it. */
const ASSET_URL = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || SITE_URL).replace(
  /\/$/,
  "",
);
const SITE_LABEL = "malitos.tech";

/** `title` and `accent` form the headline; `accent` is the one orange word. */
function layout({
  title,
  accent,
  preheader,
  body,
}: {
  title: string;
  accent: string;
  preheader: string;
  body: string;
}): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="color-scheme" content="dark">
  <meta name="supported-color-schemes" content="dark">
</head>
<body style="margin:0;padding:0;background:${brand.ink};">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${preheader}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${brand.ink}" style="background:${brand.ink};">
    <tr><td align="center" style="padding:32px 16px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;border:1px solid ${brand.line};border-top:8px solid ${brand.orange};">
        <tr><td style="padding:32px 28px 0;">
          <a href="${SITE_URL}" style="text-decoration:none;"><img src="${ASSET_URL}/brand/malitos-wordmark-light-text.png" width="165" height="40" alt="&lt;malitos/&gt;" style="display:block;border:0;color:${brand.white};font-family:${MONO};font-size:22px;font-weight:bold;"></a>
        </td></tr>
        <tr><td style="padding:28px 28px 20px;">
          <h1 style="margin:0;font-family:${MONO};font-size:24px;line-height:1.3;font-weight:bold;color:${brand.white};">${title} <span style="color:${brand.orange};">${accent}</span></h1>
        </td></tr>
        <tr><td style="padding:0 28px 32px;font-family:${SANS};font-size:15px;line-height:1.6;color:${brand.cream};">${body}</td></tr>
        <tr><td style="padding:20px 28px 24px;border-top:1px solid ${brand.line};font-family:${MONO};font-size:12px;line-height:1.7;color:${brand.gray};">
          // Mowlid Haibe, software engineer<br>
          <a href="${SITE_URL}" style="color:${brand.orange};text-decoration:none;">${SITE_LABEL}</a>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

function button(href: string, label: string): string {
  return `<a href="${href}" style="display:inline-block;border:2px solid ${brand.orange};border-radius:999px;padding:12px 24px;font-family:${MONO};font-size:14px;font-weight:bold;color:${brand.white};text-decoration:none;">${label}</a>`;
}

function field(label: string, valueHtml: string): string {
  return `<tr><td style="padding:14px 0;border-bottom:1px solid ${brand.line};">
        <div style="font-family:${MONO};font-size:12px;color:${brand.gray};">// ${label}</div>
        <div style="margin-top:4px;color:${brand.white};white-space:pre-wrap;word-break:break-word;">${valueHtml}</div>
      </td></tr>`;
}

export function contactAdminEmail({
  name,
  email,
  budget,
  message,
}: {
  name: string;
  email: string;
  budget: string;
  message: string;
}) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const body = `
    <p style="margin:0 0 12px;">You have a new inquiry from the contact form on malitos.tech.</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
      ${field("name", safeName)}
      ${field("email", `<a href="mailto:${safeEmail}" style="color:${brand.orange};">${safeEmail}</a>`)}
      ${field("budget", escapeHtml(budget))}
      ${field("message", escapeHtml(message))}
    </table>
    <p style="margin:28px 0 0;">${button(`mailto:${safeEmail}`, `Reply to ${safeName}`)}</p>
  `;
  return {
    subject: `New project inquiry from ${name}`,
    html: layout({
      title: "New project",
      accent: "inquiry",
      preheader: `${safeName} sent an inquiry through malitos.tech.`,
      body,
    }),
    text: `New project inquiry from ${name}\nEmail: ${email}\nBudget: ${budget}\n\n${message}`,
  };
}

export function contactUserEmail({ name }: { name: string }) {
  const body = `
    <p style="margin:0 0 16px;">Hi ${escapeHtml(name)},</p>
    <p style="margin:0 0 16px;">Thank you for getting in touch. I've received your message and will get back to you within 24–48 hours.</p>
    <p style="margin:0 0 28px;">In the meantime, feel free to look at my recent projects.</p>
    <p style="margin:0;">${button(SITE_URL, "Visit my portfolio")}</p>
  `;
  return {
    subject: "Thank you for contacting Malitos",
    html: layout({
      title: "Thank you for your",
      accent: "message",
      preheader: "I'll get back to you within 24–48 hours.",
      body,
    }),
    text: `Hi ${name},\n\nThank you for getting in touch. I've received your message and will get back to you within 24–48 hours.\n\nMy portfolio: ${SITE_URL}\n\nMowlid Haibe\n${SITE_LABEL}`,
  };
}

export function passwordResetCodeEmail({ code }: { code: string }) {
  const body = `
    <p style="margin:0 0 20px;">We received a request to reset your Malitos admin password. Enter this 6-digit code on the reset page:</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
      <tr><td align="center" bgcolor="${brand.panel}" style="background:${brand.panel};border:1px solid ${brand.orange};border-radius:12px;padding:22px 12px;font-family:${MONO};font-size:34px;line-height:1.2;font-weight:bold;letter-spacing:8px;color:${brand.white};">${escapeHtml(code)}</td></tr>
    </table>
    <p style="margin:20px 0 0;">The code expires in 15 minutes. Never share it with anyone.</p>
    <p style="margin:12px 0 0;font-size:13px;color:${brand.gray};">Didn't request this? You can ignore this email.</p>
  `;
  return {
    subject: "Your Malitos password reset code",
    html: layout({
      title: "Your password reset",
      accent: "code",
      preheader: "Your code expires in 15 minutes.",
      body,
    }),
    text: `Your Malitos password reset code: ${code}\n\nThis code expires in 15 minutes. Never share it with anyone.`,
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
