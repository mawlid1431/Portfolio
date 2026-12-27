import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

const config = defineCloudflareConfig({
  // Pages render per request (they carry a CSP nonce), so only build output is cached.
  incrementalCache: staticAssetsIncrementalCache,
});

// `bun run build` also deploys Convex; Cloudflare only needs the Next.js build.
config.buildCommand = "bun run build:app";

export default config;
