#!/usr/bin/env node
/**
 * Send all email templates to CONTACT_TO (or SMTP_USER) to verify SMTP works.
 *   node scripts/test-email.mjs
 */

import { readFileSync } from "fs";
import { resolve } from "path";
import nodemailer from "nodemailer";

function loadEnvLocal() {
  try {
    const raw = readFileSync(resolve(process.cwd(), ".env.local"), "utf8");
    for (const line of raw.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq === -1) continue;
      const key = trimmed.slice(0, eq).trim();
      const value = trimmed.slice(eq + 1).trim();
      if (!process.env[key]) process.env[key] = value;
    }
  } catch {
    console.warn("No .env.local found — using existing environment variables.");
  }
}

loadEnvLocal();

const user = process.env.SMTP_USER;
const pass = process.env.SMTP_PASS;
const from = process.env.SMTP_FROM ?? user;
const to = process.env.CONTACT_TO ?? user;

if (!user || !pass || !to) {
  console.error("Missing SMTP_USER, SMTP_PASS, or CONTACT_TO in .env.local");
  process.exit(1);
}

// Load the real templates so this test always matches what the site sends. The
// logo must point at the live site: inboxes can't load images from localhost.
process.env.NEXT_PUBLIC_SITE_URL = "https://malitos.tech";
const { contactAdminEmail, contactUserEmail, passwordResetCodeEmail } =
  await import("../lib/email/templates.ts");

const templates = [
  { id: "password-reset", ...passwordResetCodeEmail({ code: "482910" }) },
  {
    id: "contact-admin",
    ...contactAdminEmail({
      name: "Alex Rivera",
      email: "alex@example.com",
      budget: "$600 – $1000",
      message: "Hi Mowlid,\n\nThis is a test of the contact notification.",
    }),
  },
  { id: "contact-user", ...contactUserEmail({ name: "Alex" }) },
].map((t) => ({ ...t, subject: `[TEST] ${t.subject}` }));

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST ?? "smtp.gmail.com",
  port: Number(process.env.SMTP_PORT ?? 587),
  secure: false,
  auth: { user, pass },
});

console.log("Verifying SMTP connection…");
await transporter.verify();
console.log("SMTP OK\n");

for (const template of templates) {
  console.log(`Sending ${template.id} → ${to}`);
  const info = await transporter.sendMail({
    from: `Malitos <${from}>`,
    to,
    subject: template.subject,
    text: template.text,
    html: template.html,
  });
  console.log(`  ✓ ${info.messageId}`);
}

console.log("\nAll 3 test emails sent. Check your inbox.");
console.log("Preview in browser: http://localhost:3000/dev/email-preview");
