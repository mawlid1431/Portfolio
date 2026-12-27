import type { TelemetryContext } from "@logbrew/sdk";

/**
 * When hosted, label events from what the host says about itself. The SDK would
 * otherwise prefer LOGBREW_ENVIRONMENT, which is a label for local development.
 */
export function deploymentContext(): TelemetryContext | undefined {
  if (process.env.RENDER) {
    const environment =
      process.env.IS_PULL_REQUEST === "true" ? "preview" : "production";
    const release = process.env.RENDER_GIT_COMMIT;
    return {
      schemaVersion: 1,
      resource: { deployment: { environment, ...(release ? { release } : {}) } },
    };
  }

  // Vercel says so at run time; for Cloudflare next.config.ts records it at build.
  const environment =
    process.env.VERCEL_ENV || process.env.NEXT_PUBLIC_DEPLOY_ENV;
  if (!environment) return undefined;
  const release = process.env.NEXT_PUBLIC_DEPLOY_RELEASE;
  return {
    schemaVersion: 1,
    resource: { deployment: { environment, ...(release ? { release } : {}) } },
  };
}
