import { NextResponse } from "next/server";
import { errorMessage } from "@/lib/errors";
import { rateLimitKey, resetTokenHash } from "@/lib/server/auth";
import { api, getConvexClient, convexServerSecret } from "@/lib/server/convex";
import { logRouteError } from "@/lib/server/log-error";
import { withTelemetry } from "@/lib/server/logbrew";

export const runtime = "nodejs";

async function handlePost(request: Request) {
  try {
    const body = (await request.json()) as { email?: string; code?: string };
    const email = body.email?.trim().toLowerCase();
    const code = body.code?.trim();

    if (!email || !code) {
      return NextResponse.json(
        { error: "Email and reset code are required." },
        { status: 400 },
      );
    }

    if (!/^\d{6}$/.test(code)) {
      return NextResponse.json(
        { error: "Reset code must be 6 digits." },
        { status: 400 },
      );
    }

    const client = getConvexClient();
    const valid = await client.mutation(api.auth.verifyPasswordResetCode, {
      tokenHash: resetTokenHash(email, code),
      email,
      rateLimitKey: rateLimitKey("reset-verify", email),
      serverSecret: convexServerSecret(),
    });

    if (valid === "locked") {
      return NextResponse.json(
        { error: "Too many attempts. Please request a new reset code." },
        { status: 429, headers: { "Retry-After": "900" } },
      );
    }

    if (!valid) {
      return NextResponse.json(
        { error: "Invalid or expired reset code." },
        { status: 400 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    logRouteError("Verify-reset-code error", error);
    const message = errorMessage(error, "Failed to verify reset code.");
    if (message.includes("Too many")) {
      return NextResponse.json(
        { error: message },
        { status: 429, headers: { "Retry-After": "900" } },
      );
    }
    return NextResponse.json(
      { error: "Failed to verify reset code." },
      { status: 400 },
    );
  }
}

export const POST = withTelemetry(handlePost);
