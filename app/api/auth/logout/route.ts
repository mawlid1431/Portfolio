import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { SESSION_COOKIE } from "@/lib/server/auth";
import { api, getConvexClient } from "@/lib/server/convex";
import { getSessionTokenHash } from "@/lib/server/session";
import { logRouteError } from "@/lib/server/log-error";
import { withTelemetry } from "@/lib/server/logbrew";

async function handlePost() {
  const tokenHash = await getSessionTokenHash();
  if (tokenHash) {
    try {
      const client = getConvexClient();
      await client.mutation(api.auth.logout, { tokenHash });
    } catch (error) {
      // Still clear the cookie below; the server session expires on its own.
      logRouteError("Logout error", error);
    }
  }

  // Overwrite with an expired, matching-attribute cookie so the __Host- cookie
  // is reliably cleared (a bare delete may omit Secure/Path and be ignored).
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return NextResponse.json({ ok: true });
}

export const POST = withTelemetry(handlePost);
