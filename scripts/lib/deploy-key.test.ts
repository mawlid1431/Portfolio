import assert from "node:assert/strict";
import { test } from "node:test";
import { deployKeyProblem } from "./deploy-key.mjs";

const LIVE = "https://happy-otter-123.eu-west-1.convex.cloud";

test("a key for the live database is accepted", () => {
  assert.equal(deployKeyProblem("prod:happy-otter-123|secret", LIVE), null);
});

test("a key for another database is refused without printing the secret", () => {
  const problem = deployKeyProblem("prod:empty-newt-456|secret", LIVE);
  assert.match(problem ?? "", /empty-newt-456/);
  assert.doesNotMatch(problem ?? "", /secret/);
});

test("anything that names no database is refused", () => {
  assert.ok(deployKeyProblem("not-a-key", LIVE));
  assert.ok(deployKeyProblem("preview:team:project|secret", LIVE));
});
