/**
 * Gate for public Convex functions that must only be called by the Next.js
 * server (login, password reset, contact form). NEXT_PUBLIC_CONVEX_URL is in
 * the client bundle, so without this anyone could call them directly with a
 * chosen reset code or rotating rate-limit keys.
 *
 * Set CONVEX_SERVER_SECRET to the same long random value in the Convex
 * deployment env and in the Next.js server env. Fails closed when unset.
 */

/**
 * Length-independent constant-time string comparison. The Convex default
 * runtime has no `crypto.timingSafeEqual`, so accumulate differences over the
 * longer of the two lengths and never early-return.
 */
export function timingSafeEqualString(a: string, b: string): boolean {
  const len = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < len; i++) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  return diff === 0;
}

export function assertServerSecret(provided: string): void {
  const expected = process.env.CONVEX_SERVER_SECRET;
  if (!expected || expected.length < 32 || !timingSafeEqualString(provided, expected)) {
    throw new Error("Forbidden");
  }
}
