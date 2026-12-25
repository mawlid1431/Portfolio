/**
 * Name of the Convex deployment a deploy key belongs to, or null when the key
 * doesn't carry one. Keys look like `prod:happy-otter-123|<secret>`.
 */
export function deployKeyTarget(key) {
  return key.match(/^(?:(?:prod|dev):)?([a-z]+-[a-z]+-\d+)\|/)?.[1] ?? null;
}

/**
 * Why this key must not build the live site, or null when it may. `convex
 * deploy` points the site at the key's own database, so a key for another
 * deployment would silently swap the live content for that database's.
 */
export function deployKeyProblem(key, prodUrl) {
  const live = new URL(prodUrl).hostname.split(".")[0];
  const target = deployKeyTarget(key);
  if (target === live) return null;
  return target
    ? `CONVEX_DEPLOY_KEY is for "${target}", but the live database is "${live}".`
    : `CONVEX_DEPLOY_KEY is not a deploy key for the live database "${live}".`;
}
