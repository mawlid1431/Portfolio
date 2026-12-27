import type { NextRequest } from "next/server";
import { timingSafeEqualString } from "@/convex/lib/serverSecret";

/**
 * In production the site runs on Cloudflare and /api runs on Render. Cloudflare
 * forwards /api to Render, so browsers only ever talk to the site's own domain
 * and the session cookie stays first-party.
 *
 * Render then sees Cloudflare as the caller. The visitor's IP, which rate
 * limits depend on, travels in a header that counts only with the shared secret.
 */
const CLIENT_IP_HEADER = "x-malitos-client-ip";
const PROXY_SECRET_HEADER = "x-malitos-proxy-secret";

function proxySecret(): string | undefined {
  return process.env.BACKEND_PROXY_SECRET?.trim() || undefined;
}

/** Where to forward this /api request, or null when this server handles it. */
export function backendTarget(request: NextRequest): URL | null {
  const backend = process.env.BACKEND_URL?.trim();
  if (!backend) return null;
  const { pathname, search } = request.nextUrl;
  return new URL(`${pathname}${search}`, backend);
}

/** Request headers for the backend, carrying the visitor's real IP. */
export function backendHeaders(request: NextRequest): Headers {
  const headers = new Headers(request.headers);
  headers.delete(CLIENT_IP_HEADER);
  headers.delete(PROXY_SECRET_HEADER);
  // Cloudflare compresses for the browser itself; a compressed reply from Render
  // would pass through without the header that says so.
  headers.set("accept-encoding", "identity");

  const secret = proxySecret();
  const ip = request.headers.get("cf-connecting-ip");
  if (secret && ip) {
    headers.set(CLIENT_IP_HEADER, ip);
    headers.set(PROXY_SECRET_HEADER, secret);
  }
  return headers;
}

/** The visitor's IP as vouched for by our own frontend, or null. */
export function forwardedClientIp(request: Request): string | null {
  const secret = proxySecret();
  const provided = request.headers.get(PROXY_SECRET_HEADER);
  if (!secret || !provided || !timingSafeEqualString(provided, secret)) return null;
  return request.headers.get(CLIENT_IP_HEADER);
}
