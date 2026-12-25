import { NextResponse } from "next/server";
import { sendEmail } from "@/lib/email/send";
import {
  getEmailTemplatePreview,
  type EmailTemplateId,
} from "@/lib/email/preview-data";
import { api, getConvexClient } from "@/lib/server/convex";
import { getSessionTokenHash } from "@/lib/server/session";
import { logRouteError } from "@/lib/server/log-error";
import { withTelemetry } from "@/lib/server/logbrew";

export const runtime = "nodejs";
export const maxDuration = 30;

const TEMPLATE_IDS: EmailTemplateId[] = [
  "password-reset",
  "contact-admin",
  "contact-user",
];

async function handlePost(request: Request) {
  try {
    const tokenHash = await getSessionTokenHash();
    if (!tokenHash) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const client = getConvexClient();
    const admin = await client.query(api.auth.me, { tokenHash });
    if (!admin) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const body = (await request.json()) as { template?: string };
    const templateId = body.template as EmailTemplateId;

    if (!templateId || !TEMPLATE_IDS.includes(templateId)) {
      return NextResponse.json(
        { error: "Invalid template. Use password-reset, contact-admin, or contact-user." },
        { status: 400 },
      );
    }

    const preview = getEmailTemplatePreview(templateId);
    const to = admin.email;

    await sendEmail({
      to,
      subject: `[TEST] ${preview.subject}`,
      text: preview.text,
      html: preview.html,
      replyTo:
        templateId === "contact-admin"
          ? "alex@example.com"
          : undefined,
    });

    return NextResponse.json({ ok: true, to, template: templateId });
  } catch (error) {
    logRouteError("Test-email error", error);
    return NextResponse.json(
      { error: "Failed to send test email." },
      { status: 400 },
    );
  }
}

export const POST = withTelemetry(handlePost);
