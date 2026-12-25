import { NextResponse } from "next/server";
import { errorMessage } from "@/lib/errors";
import { getClientIp, rateLimitKey } from "@/lib/server/auth";
import { api, getConvexClient, convexServerSecret } from "@/lib/server/convex";
import { sendEmail } from "@/lib/email/send";
import { contactAdminEmail, contactUserEmail } from "@/lib/email/templates";
import { createIdempotencyKey } from "@/lib/idempotency";
import { logRouteError } from "@/lib/server/log-error";
import { withTelemetry } from "@/lib/server/logbrew";

export const runtime = "nodejs";
export const maxDuration = 30;

async function handlePost(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      email?: string;
      budget?: string;
      message?: string;
      idempotencyKey?: string;
    };

    const name = body.name?.trim();
    const email = body.email?.trim().toLowerCase();
    const budget = body.budget?.trim() ?? "Not specified";
    const message = body.message?.trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 },
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 },
      );
    }

    if (
      name.length > 120 ||
      email.length > 254 ||
      budget.length > 60 ||
      message.length > 5000
    ) {
      return NextResponse.json(
        { error: "One or more fields are too long." },
        { status: 400 },
      );
    }

    const ip = getClientIp(request);
    const client = getConvexClient();

    await client.mutation(api.messages.create, {
      name,
      email,
      budget,
      message,
      rateLimitKey: rateLimitKey("contact", ip),
      serverSecret: convexServerSecret(),
      idempotencyKey: body.idempotencyKey ?? createIdempotencyKey("contact"),
    });

    // The message is already saved (and visible in the admin panel), so an email
    // failure must not be reported to the visitor as a failed submission.
    const to = process.env.CONTACT_TO ?? process.env.SMTP_USER;
    const adminTemplate = contactAdminEmail({ name, email, budget, message });
    const userTemplate = contactUserEmail({ name });

    const results = await Promise.allSettled([
      to
        ? sendEmail({
            to,
            replyTo: email,
            subject: adminTemplate.subject,
            text: adminTemplate.text,
            html: adminTemplate.html,
          })
        : Promise.reject(new Error("CONTACT_TO is not configured")),
      sendEmail({
        to: email,
        subject: userTemplate.subject,
        text: userTemplate.text,
        html: userTemplate.html,
      }),
    ]);

    for (const [i, result] of results.entries()) {
      if (result.status === "rejected") {
        console.error(
          `Contact form: message saved, but the ${i === 0 ? "admin notification" : "visitor confirmation"} email failed:`,
          result.reason,
        );
      }
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    logRouteError("Contact form error", error);
    const raw = errorMessage(error, "");
    if (/Too many/i.test(raw)) {
      return NextResponse.json(
        { error: raw },
        { status: 429, headers: { "Retry-After": "3600" } },
      );
    }
    // Surface only safe validation messages; hide internal errors.
    const safe = /valid email|required|too long|exceed/i.test(raw)
      ? raw
      : "Failed to send message. Please try again.";
    return NextResponse.json({ error: safe }, { status: 400 });
  }
}

export const POST = withTelemetry(handlePost);
