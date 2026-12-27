import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import { NextRequest } from "next/server";
import { getClientIp } from "./auth";
import { backendHeaders, backendTarget } from "./backend-proxy";

const original = { ...process.env };

beforeEach(() => {
  process.env.BACKEND_URL = "https://backend.example.com";
  process.env.BACKEND_PROXY_SECRET = "shared-secret";
  delete process.env.RENDER;
});

afterEach(() => {
  process.env = { ...original };
});

function request(headers: Record<string, string>) {
  return new NextRequest("https://site.example.com/api/contact?a=1", { headers });
}

test("/api is forwarded to the backend with its path and query", () => {
  assert.equal(
    backendTarget(request({}))?.href,
    "https://backend.example.com/api/contact?a=1",
  );
  delete process.env.BACKEND_URL;
  assert.equal(backendTarget(request({})), null);
});

test("the backend sees the visitor's IP, not the proxy's", () => {
  const headers = backendHeaders(request({ "cf-connecting-ip": "203.0.113.7" }));
  headers.set("x-forwarded-for", "10.0.0.1");
  assert.equal(getClientIp(new Request("https://b.example", { headers })), "203.0.113.7");
});

test("Cloudflare's visitor IP counts only when running on Cloudflare", () => {
  const call = () =>
    getClientIp(
      new Request("https://site.example.com", {
        headers: { "cf-connecting-ip": "203.0.113.7", "x-forwarded-for": "198.51.100.9" },
      }),
    );
  assert.equal(call(), "198.51.100.9");

  const real = Object.getOwnPropertyDescriptor(globalThis, "navigator");
  Object.defineProperty(globalThis, "navigator", {
    configurable: true,
    value: { userAgent: "Cloudflare-Workers" },
  });
  try {
    assert.equal(call(), "203.0.113.7");
  } finally {
    if (real) Object.defineProperty(globalThis, "navigator", real);
  }
});

test("a visitor cannot choose their own IP", () => {
  const spoofed = {
    "x-malitos-client-ip": "1.2.3.4",
    "x-malitos-proxy-secret": "guess",
    "x-forwarded-for": "198.51.100.9",
  };
  assert.equal(
    getClientIp(new Request("https://b.example", { headers: spoofed })),
    "198.51.100.9",
  );
  const forwarded = backendHeaders(
    request({ ...spoofed, "cf-connecting-ip": "203.0.113.7" }),
  );
  assert.equal(forwarded.get("x-malitos-client-ip"), "203.0.113.7");
});
