import { after } from "next/server";
import { withLogBrewRouteHandler } from "@logbrew/next";
import { createNodeFetchTransport } from "@logbrew/node";
import { deploymentContext } from "./logbrew-context";
import { redactingFetch } from "./logbrew-fetch";

type RouteHandler = (request: Request) => Promise<Response>;

const transport = createNodeFetchTransport({ fetchImpl: redactingFetch });

/**
 * Record a trace span and duration for an API route in LogBrew.
 *
 * Events are sent after the response, so a slow or unreachable LogBrew never
 * delays a visitor. Without a key the handler runs untouched.
 */
export function withTelemetry(handler: RouteHandler): RouteHandler {
  if (!process.env.LOGBREW_SERVER_API_KEY?.trim()) return handler;

  return withLogBrewRouteHandler(handler, {
    context: deploymentContext(),
    captureRequestMetrics: true,
    // instrumentation.ts reports thrown errors; capturing here would duplicate them.
    captureErrors: false,
    transport: {
      send(apiKey, body) {
        after(async () => {
          try {
            await transport.send(apiKey, body);
          } catch {
            // Telemetry is best-effort.
          }
        });
        return { statusCode: 202, attempts: 1 };
      },
    },
  });
}
