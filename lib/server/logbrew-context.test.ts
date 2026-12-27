import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { createLogBrewNextClient } from "@logbrew/next";
import { deploymentContext } from "./logbrew-context";

const original = { ...process.env };

afterEach(() => {
  process.env = { ...original };
});

test("the live site is labelled production even with a copied local label", async () => {
  process.env.LOGBREW_ENVIRONMENT = "development";
  process.env.VERCEL_ENV = "production";

  const client = createLogBrewNextClient({
    serverApiKey: "test-key",
    context: deploymentContext(),
  });
  client.log("evt_test", new Date().toISOString(), {
    message: "test",
    level: "info",
  });

  const [event] = JSON.parse(client.previewJson()).events;
  assert.equal(
    event.attributes.context.resource.deployment.environment,
    "production",
  );
});

test("Render is labelled production with its commit", () => {
  process.env.RENDER = "true";
  process.env.RENDER_GIT_COMMIT = "abc";
  assert.deepEqual(deploymentContext()?.resource?.deployment, {
    environment: "production",
    release: "abc",
  });
});

test("when not hosted the local label is left to the SDK", () => {
  delete process.env.VERCEL_ENV;
  assert.equal(deploymentContext(), undefined);
});
