import { NextResponse } from "next/server";
import { errorMessage } from "@/lib/errors";
import { createIdempotencyKey } from "@/lib/idempotency";
import { api, getConvexClient } from "@/lib/server/convex";
import { getSessionTokenHash } from "@/lib/server/session";
import { logRouteError } from "@/lib/server/log-error";
import { withTelemetry } from "@/lib/server/logbrew";

async function handleGet() {
  const tokenHash = await getSessionTokenHash();
  if (!tokenHash) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  try {
    const client = getConvexClient();
    const projects = await client.query(api.projects.list, { tokenHash });
    return NextResponse.json({ projects });
  } catch (error) {
    if (errorMessage(error, "") === "Unauthorized") {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }
    logRouteError("List-projects error", error);
    return NextResponse.json(
      { error: "Failed to load projects." },
      { status: 500 },
    );
  }
}

async function handlePost(request: Request) {
  try {
    const tokenHash = await getSessionTokenHash();
    if (!tokenHash) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const body = (await request.json()) as {
      title?: string;
      pitch?: string;
      year?: number;
      imagePath?: string;
      liveUrl?: string;
      idempotencyKey?: string;
    };

    if (!body.title?.trim() || !body.pitch?.trim() || !body.imagePath?.trim()) {
      return NextResponse.json(
        { error: "Title, description, and image are required." },
        { status: 400 },
      );
    }

    const client = getConvexClient();
    const projectId = await client.mutation(api.projects.create, {
      tokenHash,
      title: body.title,
      pitch: body.pitch,
      year: body.year ?? new Date().getFullYear(),
      imagePath: body.imagePath.trim(),
      liveUrl: body.liveUrl?.trim() || undefined,
      idempotencyKey: body.idempotencyKey ?? createIdempotencyKey("project"),
    });

    return NextResponse.json({ ok: true, projectId });
  } catch (error) {
    logRouteError("Create-project error", error);
    const raw = errorMessage(error, "");
    // Surface validation feedback (e.g. URL scheme), hide internal errors.
    const safe = /required|URL|http|Unauthorized/i.test(raw)
      ? raw
      : "Failed to create project.";
    return NextResponse.json({ error: safe }, { status: 400 });
  }
}

export const GET = withTelemetry(handleGet);
export const POST = withTelemetry(handlePost);
