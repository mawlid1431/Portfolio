#!/usr/bin/env node
/**
 * Seed the first admin account into Convex.
 *
 *   bun run seed:admin
 *
 * Reads from .env.local (or the shell environment):
 *   NEXT_PUBLIC_CONVEX_URL  Convex deployment to seed
 *   ADMIN_SETUP_KEY         must match ADMIN_SETUP_KEY set on the Convex deployment
 *   SEED_ADMIN_EMAIL        admin login email
 *   SEED_ADMIN_PASSWORD     optional; when missing a strong one is generated
 *                           and written back to .env.local (gitignored)
 *   SEED_ADMIN_NAME         optional display name (default "Admin")
 *
 * Only works while the deployment has no admin yet (enforced server-side).
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { randomBytes } from "node:crypto";
import { ConvexHttpClient } from "convex/browser";

const __dirname = dirname(fileURLToPath(import.meta.url));
const envPath = resolve(__dirname, "../.env.local");

function readEnvFile() {
  if (!existsSync(envPath)) return {};
  return Object.fromEntries(
    readFileSync(envPath, "utf8")
      .split(/\r?\n/)
      .filter((l) => l && !l.startsWith("#") && l.includes("="))
      .map((l) => {
        const i = l.indexOf("=");
        return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^"|"$/g, "")];
      }),
  );
}

const fileEnv = readEnvFile();
const get = (key) => process.env[key]?.trim() || fileEnv[key] || "";

const convexUrl = get("NEXT_PUBLIC_CONVEX_URL");
const setupKey = get("ADMIN_SETUP_KEY");
const email = get("SEED_ADMIN_EMAIL").toLowerCase();
const name = get("SEED_ADMIN_NAME") || "Admin";
let password = get("SEED_ADMIN_PASSWORD");

const missing = [
  ["NEXT_PUBLIC_CONVEX_URL", convexUrl],
  ["ADMIN_SETUP_KEY", setupKey],
  ["SEED_ADMIN_EMAIL", email],
].filter(([, value]) => !value);

if (missing.length > 0) {
  console.error(`Missing in .env.local: ${missing.map(([k]) => k).join(", ")}`);
  process.exit(1);
}

let generated = false;
if (!password) {
  password = randomBytes(18).toString("base64url");
  generated = true;
}

const client = new ConvexHttpClient(convexUrl);

try {
  await client.action("authActions:initializeAdmin", {
    email,
    password,
    name,
    setupKey,
  });
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error("Admin seed failed.");
  if (/already exists/i.test(message)) {
    console.error("An admin already exists on this deployment; sign in with it or use Forgot password.");
  } else if (/setup key|not configured/i.test(message)) {
    console.error("ADMIN_SETUP_KEY must also be set on the Convex deployment (Convex dashboard → Settings → Environment Variables) with the same value.");
  } else {
    console.error(message);
  }
  process.exit(1);
}

if (generated) {
  // Print first so the password is never lost if the file write fails.
  console.log(`Generated password: ${password}`);
  const original = existsSync(envPath) ? readFileSync(envPath, "utf8") : "";
  const eol = original.includes("\r\n") ? "\r\n" : "\n";
  const line = `SEED_ADMIN_PASSWORD=${password}`;
  const next = /^SEED_ADMIN_PASSWORD=.*$/m.test(original)
    ? original.replace(/^SEED_ADMIN_PASSWORD=.*$/m, line)
    : `${original.replace(/\s*$/, "")}${eol}${line}${eol}`;
  writeFileSync(envPath, next);
  console.log("Generated a password and saved it as SEED_ADMIN_PASSWORD in .env.local.");
}

console.log(`Admin created for ${email}. Change the password in Admin → Settings after first login.`);
