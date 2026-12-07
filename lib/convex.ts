import { ConvexHttpClient } from "convex/browser";
import { api } from "@/convex/_generated/api";

let client: ConvexHttpClient | null = null;

export function getConvexClient(): ConvexHttpClient {
  if (!client) {
    const url = process.env.NEXT_PUBLIC_CONVEX_URL;
    if (!url) throw new Error("NEXT_PUBLIC_CONVEX_URL is not set");
    client = new ConvexHttpClient(url);
  }
  return client;
}

/** Server-only secret proving calls come from this Next.js server. */
export function convexServerSecret(): string {
  const secret = process.env.CONVEX_SERVER_SECRET;
  if (!secret) throw new Error("CONVEX_SERVER_SECRET is not set");
  return secret;
}

export { api };
