import { ConvexError } from "convex/values";

/**
 * Log an error caught by an API route at the severity it deserves.
 *
 * Convex functions throw `ConvexError("reason")` to refuse a request (wrong
 * password, rate limit, invalid input). That is the app working as intended, so
 * it is a warning, logged with its reason: `error.message` only says "Server
 * Error" there. Anything else is a real failure and stays an error.
 */
export function logRouteError(label: string, error: unknown): void {
  if (error instanceof ConvexError && typeof error.data === "string") {
    console.warn(`${label}: ${error.data}`);
    return;
  }
  console.error(`${label}:`, error);
}
