import nodemailer from "nodemailer";
import { relayEnabled, sendViaRelay } from "./relay";

function getTransporter() {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!user || !pass) {
    throw new Error("SMTP credentials are not configured");
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: false,
    auth: { user, pass },
    // Fail well inside the routes' 30s limit (nodemailer waits minutes by default).
    connectionTimeout: 15_000,
    greetingTimeout: 15_000,
    socketTimeout: 15_000,
  });
}

export async function sendEmail({
  to,
  subject,
  text,
  html,
  replyTo,
}: {
  to: string;
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
}) {
  const from = process.env.SMTP_FROM ?? process.env.SMTP_USER;

  if (!from) {
    throw new Error("SMTP_FROM is not configured");
  }

  if (relayEnabled()) {
    // Callers log failures, with the reason the relay gave.
    await sendViaRelay({
      to,
      subject,
      text,
      html,
      name: "Malitos",
      replyTo: replyTo ?? from,
    });
    console.info("[email] sent via relay");
    return;
  }

  const transporter = getTransporter();

  await transporter.sendMail({
    from: `Malitos <${from}>`,
    to,
    replyTo,
    subject,
    text,
    html,
  });
  console.info("[email] sent via smtp");
}
