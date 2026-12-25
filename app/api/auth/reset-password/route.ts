import { NextResponse } from "next/server";
import { errorMessage } from "@/lib/errors";
import { rateLimitKey, resetTokenHash } from "@/lib/server/auth";
import { api, getConvexClient, convexServerSecret } from "@/lib/server/convex";
import { validatePasswordStrength } from "@/lib/password";
import { logRouteError } from "@/lib/server/log-error";
import { withTelemetry } from "@/lib/server/logbrew";

export const runtime = "nodejs";
export const maxDuration = 30;

async function handlePost(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: string;
      code?: string;
      newPassword?: string;
      confirmPassword?: string;
    };

    const email = body.email?.trim().toLowerCase();
    const code = body.code?.trim();
    const newPassword = body.newPassword;
    const confirmPassword = body.confirmPassword;

    if (!email || !code || !newPassword || !confirmPassword) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 },
      );
    }

    if (!/^\d{6}$/.test(code)) {
      return NextResponse.json(
        { error: "Reset code must be 6 digits." },
        { status: 400 },
      );
    }

    if (newPassword !== confirmPassword) {
      return NextResponse.json(
        { error: "Passwords do not match." },
        { status: 400 },
      );
    }

    const strengthError = validatePasswordStrength(newPassword);
    if (strengthError) {
      return NextResponse.json({ error: strengthError }, { status: 400 });
    }

    const client = getConvexClient();
    await client.action(api.authActions.resetPassword, {
      tokenHash: resetTokenHash(email, code),
      newPassword,
      rateLimitKey: rateLimitKey("reset-verify", email),
      serverSecret: convexServerSecret(),
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    logRouteError("Reset-password error", error);
    const message = errorMessage(error, "Failed to reset password");
    if (/Too many/i.test(message)) {
      return NextResponse.json(
        { error: message },
        { status: 429, headers: { "Retry-After": "900" } },
      );
    }
    // Surface breach / expiry / policy messages; keep anything else generic.
    const safe =
      /data breach|expired|verify password safety|8 characters|200 characters/i.test(
        message,
      )
        ? message
        : "Failed to reset password.";
    return NextResponse.json({ error: safe }, { status: 400 });
  }
}

export const POST = withTelemetry(handlePost);
