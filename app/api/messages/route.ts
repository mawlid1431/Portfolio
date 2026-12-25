import { NextResponse } from "next/server";
import { api, getConvexClient } from "@/lib/server/convex";
import { getSessionTokenHash } from "@/lib/server/session";
import { withTelemetry } from "@/lib/server/logbrew";

async function handleGet() {
  const tokenHash = await getSessionTokenHash();
  if (!tokenHash) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const client = getConvexClient();
  const messages = await client.query(api.messages.list, { tokenHash });
  return NextResponse.json({ messages });
}

export const GET = withTelemetry(handleGet);
