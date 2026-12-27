import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  applyApiCorsHeaders,
  apiCorsPreflightResponse,
  getAllowedOrigins,
} from "@/lib/server/api-cors";
import { backendHeaders, backendTarget } from "@/lib/server/backend-proxy";
import { SESSION_COOKIE } from "@/lib/server/session-cookie";
import { ADMIN_PATH, isAdminDashboardPath, isAdminPath } from "@/lib/admin/path";

const isProd = process.env.NODE_ENV === "production";

/**
 * Build a Content-Security-Policy. In production it is strict and nonce-based
 * (`strict-dynamic`); in development it relaxes to `unsafe-inline`/`unsafe-eval`
 * so Turbopack HMR keeps working. Static headers (HSTS, X-Frame-Options, …) are
 * set globally in next.config.ts.
 */
function buildCsp(nonce: string): string {
  const scriptSrc = isProd
    ? `'self' 'nonce-${nonce}' 'strict-dynamic'`
    : `'self' 'unsafe-inline' 'unsafe-eval'`;

  return [
    `default-src 'self'`,
    `script-src ${scriptSrc}`,
    // framer-motion / inline style attributes need unsafe-inline for styles.
    `style-src 'self' 'unsafe-inline'`,
    `img-src 'self' data: blob: https://res.cloudinary.com`,
    `media-src 'self' blob: https://res.cloudinary.com`,
    `font-src 'self'`,
    // Convex realtime (https + wss), HIBP breach check, Cloudinary uploads, LogBrew.
    `connect-src 'self' https://*.convex.cloud wss://*.convex.cloud https://api.pwnedpasswords.com https://api.cloudinary.com https://api.logbrew.co`,
    `frame-src 'self' https://*.convex.cloud`,
    `frame-ancestors 'none'`,
    `base-uri 'self'`,
    `form-action 'self'`,
    `object-src 'none'`,
    ...(isProd ? [`upgrade-insecure-requests`] : []),
  ].join("; ");
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // One address for visitors and search engines: www goes to the bare domain.
  const host = request.headers.get("host") ?? "";
  if (host.startsWith("www.")) {
    return NextResponse.redirect(
      new URL(`${pathname}${search}`, `https://${host.slice(4)}`),
      308,
    );
  }

  // Per-request nonce for the CSP. Web Crypto is available in the edge runtime.
  const nonce = btoa(
    String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16))),
  );
  const csp = buildCsp(nonce);

  // API routes: CORS handling (static security headers come from next.config).
  if (pathname.startsWith("/api")) {
    const allowedOrigins = getAllowedOrigins();
    if (request.method === "OPTIONS") {
      return apiCorsPreflightResponse(request, allowedOrigins);
    }
    const backend = backendTarget(request);
    const response = backend
      ? NextResponse.rewrite(backend, { request: { headers: backendHeaders(request) } })
      : NextResponse.next();
    return applyApiCorsHeaders(response, request, allowedOrigins);
  }

  // The Render backend only serves /api; pages live on the main site.
  if (process.env.API_ONLY === "true") {
    const site = process.env.NEXT_PUBLIC_SITE_URL?.trim();
    return site
      ? NextResponse.redirect(new URL(pathname, site), 307)
      : new NextResponse("Not found", { status: 404 });
  }

  // Some apps percent-encode "@" (%40); send those to the canonical admin URL.
  if (isAdminPath(pathname) && /%40/i.test(pathname)) {
    const canonical = request.nextUrl.clone();
    canonical.pathname = pathname.replace(/%40/gi, "@");
    return NextResponse.redirect(canonical);
  }

  // Admin dashboard: require a session cookie before rendering.
  if (isAdminDashboardPath(pathname)) {
    const session = request.cookies.get(SESSION_COOKIE)?.value;
    if (!session) {
      const login = new URL(ADMIN_PATH, request.url);
      login.searchParams.set("next", pathname);
      return NextResponse.redirect(login);
    }
  }

  // HTML routes: propagate the nonce to Next (via request header, so it nonces
  // its own injected scripts) and emit the CSP on the response.
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", csp);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("Content-Security-Policy", csp);
  return response;
}

export const config = {
  // Run on everything except static assets and image optimizer output.
  matcher: [
    {
      source:
        "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico|mp4|webm)$).*)",
    },
  ],
};
