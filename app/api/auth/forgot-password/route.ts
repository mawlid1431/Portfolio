import { NextResponse, after } from "next/server";
import { errorMessage } from "@/lib/errors";
import {
  generateResetCode,
  getClientIp,
  rateLimitKey,
  resetTokenHash,
} from "@/lib/server/auth";
import { api, getConvexClient, convexServerSecret } from "@/lib/server/convex";
import { sendEmail } from "@/lib/email/send";
import { passwordResetCodeEmail } from "@/lib/email/templates";
import { maskEmail } from "@/lib/email/mask-email";
import { logRouteError } from "@/lib/server/log-error";
import { withTelemetry } from "@/lib/server/logbrew";

export const runtime = "nodejs";
export const maxDuration = 30;

async function handlePost(request: Request) {
  try {
    const body = (await request.json()) as { email?: string };
    const email = body.email?.trim().toLowerCase();

    if (!email) {
      return NextResponse.json({ error: "Email is required." }, { status: 400 });
    }

    const code = generateResetCode();
    const tokenHash = resetTokenHash(email, code);
    const ip = getClientIp(request);

    const client = getConvexClient();
    const result = await client.mutation(api.auth.requestPasswordReset, {
      email,
      tokenHash,
      rateLimitKey: rateLimitKey("forgot", `${ip}:${email}`),
      serverSecret: convexServerSecret(),
    });

    // Send the code only when the account exists, but always return the same
    // generic 200 response so the endpoint can't reveal which emails are admins.
    // Sent after the response so neither timing nor an SMTP failure gives it away.
    const to = result?.email;
    if (to) {
      after(async () => {
        try {
          const template = passwordResetCodeEmail({ code });
          await sendEmail({
            to,
            subject: template.subject,
            text: template.text,
            html: template.html,
          });
        } catch (error) {
          console.error("Forgot-password: reset email failed to send:", error);
        }
      });
    }

    return NextResponse.json({
      ok: true,
      maskedEmail: maskEmail(result?.email ?? email),
    });
  } catch (error) {
    logRouteError("Forgot-password error", error);
    const message = errorMessage(error, "Failed to send reset email");
    if (message.includes("Too many")) {
      return NextResponse.json(
        { error: message },
        { status: 429, headers: { "Retry-After": "3600" } },
      );
    }
    return NextResponse.json(
      { error: "Failed to send reset email." },
      { status: 400 },
    );
  }
}

export const POST = withTelemetry(handlePost);
