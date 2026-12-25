import { ConvexError } from "convex/values";

/**
 * User-facing message for a caught error.
 *
 * Production Convex deployments replace the message of a plain `Error` with
 * "Server Error", so functions throw `ConvexError("...")` for anything the user
 * should read; that text arrives in `error.data`. Raw Convex transport messages
 * (request ids, stack traces) are never returned.
 */
export function errorMessage(error: unknown, fallback: string): string {
  if (error instanceof ConvexError) {
    return typeof error.data === "string" ? error.data : fallback;
  }
  if (!(error instanceof Error) || !error.message) return fallback;

  if (/^\[(CONVEX|Request ID)/.test(error.message)) {
    // Dev deployments still include the original text of plain errors.
    return error.message.match(/Uncaught Error: (.+)/)?.[1]?.trim() ?? fallback;
  }
  return error.message;
}
