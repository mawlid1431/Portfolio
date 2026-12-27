import { NextResponse } from "next/server";

/** Render's health check: is the server up? Deliberately does no database work. */
export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json({ ok: true });
}
