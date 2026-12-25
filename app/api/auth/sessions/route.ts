import { NextResponse } from "next/server";
import type { Id } from "@/convex/_generated/dataModel";
import { api, getConvexClient } from "@/lib/server/convex";
import { getSessionTokenHash } from "@/lib/server/session";
import { logRouteError } from "@/lib/server/log-error";
import { withTelemetry } from "@/lib/server/logbrew";

async function handleGet() {
  const tokenHash = await getSessionTokenHash();
  if (!tokenHash) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const client = getConvexClient();
  const sessions = await client.query(api.auth.listSessions, { tokenHash });
  return NextResponse.json({ sessions });
}

async function handleDelete(request: Request) {
  try {
    const tokenHash = await getSessionTokenHash();
    if (!tokenHash) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const body = (await request.json()) as { sessionId?: string };
    if (!body.sessionId) {
      return NextResponse.json({ error: "Session ID required" }, { status: 400 });
    }

    const client = getConvexClient();
    const result = await client.mutation(api.auth.revokeSession, {
      tokenHash,
      sessionId: body.sessionId as Id<"sessions">,
    });

    // `?.`: a Convex deployment older than this route returns null here.
    return NextResponse.json({ ok: true, loggedOut: result?.loggedOut ?? false });
  } catch (error) {
    logRouteError("Revoke-session error", error);
    return NextResponse.json(
      { error: "Failed to revoke session." },
      { status: 400 },
    );
  }
}

export const GET = withTelemetry(handleGet);
export const DELETE = withTelemetry(handleDelete);
