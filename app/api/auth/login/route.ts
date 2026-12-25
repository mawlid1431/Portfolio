import { NextResponse } from "next/server";
import { errorMessage } from "@/lib/errors";
import { cookies } from "next/headers";
import {
  SESSION_COOKIE,
  generateToken,
  getClientIp,
  hashValue,
  rateLimitKey,
} from "@/lib/server/auth";
import { api, getConvexClient, convexServerSecret } from "@/lib/server/convex";
import { logRouteError } from "@/lib/server/log-error";
import { withTelemetry } from "@/lib/server/logbrew";

async function handlePost(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
    };

    const email = body.email?.trim().toLowerCase();
    const password = body.password;

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 },
      );
    }

    const rawToken = generateToken();
    const tokenHash = hashValue(rawToken);
    const ip = getClientIp(request);
    const userAgent = request.headers.get("user-agent") ?? "unknown";

    const client = getConvexClient();
    const admin = await client.action(api.authActions.login, {
      email,
      password,
      tokenHash,
      userAgent,
      ipHash: hashValue(ip),
      rateLimitKey: rateLimitKey("login", ip),
      serverSecret: convexServerSecret(),
    });

    const cookieStore = await cookies();
    // Session cookie: no maxAge/expires — cleared when the browser closes.
    cookieStore.set(SESSION_COOKIE, rawToken, {
      httpOnly: true,
      // Always Secure in production (required by the __Host- prefix); off in
      // dev so http://localhost login still works.
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    return NextResponse.json({ ok: true, admin });
  } catch (error) {
    logRouteError("Login error", error);
    const raw = errorMessage(error, "");
    if (/Too many/i.test(raw)) {
      return NextResponse.json(
        { error: raw },
        { status: 429, headers: { "Retry-After": "900" } },
      );
    }
    if (/Invalid email or password/i.test(raw)) {
      return NextResponse.json({ error: raw }, { status: 401 });
    }
    // Our failure, not the visitor's: a 401 would hide outages in monitoring.
    return NextResponse.json(
      { error: "Login failed. Check your email and password, then try again." },
      { status: 500 },
    );
  }
}

export const POST = withTelemetry(handlePost);
