import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import { ConvexError } from "convex/values";
import { logRouteError } from "./log-error";

const original = { warn: console.warn, error: console.error };
let warnings: unknown[][] = [];
let errors: unknown[][] = [];

beforeEach(() => {
  warnings = [];
  errors = [];
  console.warn = (...args: unknown[]) => void warnings.push(args);
  console.error = (...args: unknown[]) => void errors.push(args);
});

afterEach(() => {
  Object.assign(console, original);
});

/** What the Convex client throws: the reason is in `data`, not in `message`. */
function refusal(reason: string) {
  const error = new ConvexError<string>("[Request ID: test] Server Error");
  error.data = reason;
  return error;
}

test("a refused request is a warning that gives the reason", () => {
  logRouteError("Contact form error", refusal("Too many messages sent."));

  assert.deepEqual(warnings, [["Contact form error: Too many messages sent."]]);
  assert.deepEqual(errors, []);
});

test("an unexpected failure stays an error and keeps the original", () => {
  const failure = new Error("[Request ID: test] Server Error");
  logRouteError("Login error", failure);

  assert.deepEqual(errors, [["Login error:", failure]]);
  assert.deepEqual(warnings, []);
});

test("a ConvexError without a readable reason stays an error", () => {
  const failure = new ConvexError({ code: 1 });
  logRouteError("Login error", failure);

  assert.deepEqual(errors, [["Login error:", failure]]);
  assert.deepEqual(warnings, []);
});
