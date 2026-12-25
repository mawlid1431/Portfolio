import { NextResponse } from "next/server";
import { api, getConvexClient } from "@/lib/server/convex";
import { getSessionTokenHash } from "@/lib/server/session";
import { logRouteError } from "@/lib/server/log-error";
import { withTelemetry } from "@/lib/server/logbrew";

async function handleGet() {
  const tokenHash = await getSessionTokenHash();
  if (!tokenHash) {
    return NextResponse.json({ admin: null }, { status: 401 });
  }

  try {
    const client = getConvexClient();
    let admin;
    try {
      // Prefer mutation so lastActiveAt advances while the admin uses the UI.
      admin = await client.mutation(api.auth.touchAndMe, { tokenHash });
    } catch {
      // Fallback if Convex hasn't been deployed with touchAndMe yet.
      admin = await client.query(api.auth.me, { tokenHash });
    }

    if (!admin) {
      return NextResponse.json({ admin: null }, { status: 401 });
    }

    return NextResponse.json({ admin, tokenHash });
  } catch (error) {
    logRouteError("auth/me error", error);
    return NextResponse.json({ admin: null }, { status: 401 });
  }
}

export const GET = withTelemetry(handleGet);
