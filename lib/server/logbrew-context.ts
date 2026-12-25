import type { TelemetryContext } from "@logbrew/sdk";

/**
 * On Vercel, label events with Vercel's own environment name. The SDK would
 * otherwise prefer LOGBREW_ENVIRONMENT, which is a label for local development.
 */
export function deploymentContext(): TelemetryContext | undefined {
  const environment = process.env.VERCEL_ENV;
  if (!environment) return undefined;
  return { schemaVersion: 1, resource: { deployment: { environment } } };
}
