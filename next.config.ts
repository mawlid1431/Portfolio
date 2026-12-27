import type { NextConfig } from "next";

/**
 * Static security headers applied to EVERY route (the CSP is set per-request in
 * proxy.ts because it needs a nonce). HSTS/COOP/etc. don't vary per request, so
 * they live here to cover the whole site, not just the middleware-matched paths.
 */
const securityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Origin-Agent-Cluster", value: "?1" },
  { key: "X-DNS-Prefetch-Control", value: "off" },
];

/** What the build host says it is building, for labelling analytics and errors. */
const deployEnv =
  process.env.VERCEL_ENV ??
  (process.env.WORKERS_CI
    ? process.env.WORKERS_CI_BRANCH === "main"
      ? "production"
      : "preview"
    : "");
const deployRelease =
  process.env.VERCEL_GIT_COMMIT_SHA ?? process.env.WORKERS_CI_COMMIT_SHA ?? "";

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_DEPLOY_ENV: deployEnv,
    NEXT_PUBLIC_DEPLOY_RELEASE: deployRelease,
  },
  turbopack: {
    root: __dirname,
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  images: {
    remotePatterns: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
      ? [
          {
            protocol: "https",
            hostname: "res.cloudinary.com",
            pathname: `/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/**`,
          },
        ]
      : [],
  },
};

export default nextConfig;
