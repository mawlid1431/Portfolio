import { NextResponse } from "next/server";
import { api, getConvexClient } from "@/lib/server/convex";
import { getSessionTokenHash } from "@/lib/server/session";
import { listCloudinaryAssets } from "@/lib/server/cloudinary";
import { logRouteError } from "@/lib/server/log-error";
import { withTelemetry } from "@/lib/server/logbrew";

export const runtime = "nodejs";

async function handleGet(request: Request) {
  try {
    const tokenHash = await getSessionTokenHash();
    if (!tokenHash) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const client = getConvexClient();
    const session = await client.query(api.auth.me, { tokenHash });
    if (!session) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type") === "video" ? "video" : "image";

    const assets = await listCloudinaryAssets(type);
    return NextResponse.json({ assets });
  } catch (error) {
    logRouteError("Media library error", error);
    return NextResponse.json(
      { error: "Failed to load media library" },
      { status: 500 },
    );
  }
}

export const GET = withTelemetry(handleGet);
