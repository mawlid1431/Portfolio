#!/usr/bin/env node
/**
 * Build the settings file for the Render backend from .env.local.
 * Run: bun run prepare:render
 * Then paste .env.render.import into Render → Environment → Add from .env.
 */
import { randomBytes } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseEnv } from "node:util";
import { PROD_CONVEX_URL } from "./lib/convex-url.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = (name) => {
  const path = resolve(root, name);
  return existsSync(path) ? parseEnv(readFileSync(path, "utf8")) : {};
};

const local = read(".env.local");
const outputPath = resolve(root, ".env.render.import");
const previous = read(".env.render.import");

const REQUIRED = [
  "CONVEX_SERVER_SECRET",
  "ADMIN_SETUP_KEY",
  "NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME",
  "CLOUDINARY_API_KEY",
  "CLOUDINARY_API_SECRET",
  "SMTP_USER",
  "SMTP_PASS",
  "CONTACT_TO",
];
const OPTIONAL = [
  "SMTP_FROM",
  "SMTP_HOST",
  "SMTP_PORT",
  "LOGBREW_SERVER_API_KEY",
  "MAIL_RELAY_URL",
  "MAIL_RELAY_SECRET",
];

const missing = REQUIRED.filter((key) => !local[key]?.trim());
if (missing.length) {
  console.error(`Missing in .env.local: ${missing.join(", ")}`);
  process.exit(1);
}

const out = {
  NODE_VERSION: "24",
  NEXT_PUBLIC_SITE_URL: "https://malitos.tech",
  NEXT_PUBLIC_CONVEX_URL: PROD_CONVEX_URL,
  // Must match on Render and Cloudflare, so re-running keeps the same value.
  BACKEND_PROXY_SECRET:
    previous.BACKEND_PROXY_SECRET || randomBytes(32).toString("base64url"),
};
for (const key of [...REQUIRED, ...OPTIONAL]) {
  const value = local[key]?.trim();
  if (value) out[key] = value;
}

writeFileSync(
  outputPath,
  `${Object.entries(out)
    .map(([key, value]) => `${key}="${value}"`)
    .join("\n")}\n`,
);
console.log(`Wrote .env.render.import with: ${Object.keys(out).join(", ")}`);
