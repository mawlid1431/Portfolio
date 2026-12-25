import assert from "node:assert/strict";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { after, before, test } from "node:test";

/** Stands in for Convex, so the test never touches a real database. */
let convex: Server;
let reply: { errorData?: string } = {};
let login: (request: Request) => Promise<Response>;
const original = { warn: console.warn, error: console.error };

before(async () => {
  convex = createServer((_request, response) => {
    response.setHeader("content-type", "application/json");
    response.end(
      JSON.stringify({
        status: "error",
        errorMessage: "[Request ID: test] Server Error",
        logLines: [],
        ...reply,
      }),
    );
  });
  await new Promise<void>((resolve) => convex.listen(0, "127.0.0.1", resolve));

  const { port } = convex.address() as AddressInfo;
  process.env.NEXT_PUBLIC_CONVEX_URL = `http://127.0.0.1:${port}`;
  process.env.CONVEX_SERVER_SECRET = "test-secret";
  process.env.LOGBREW_SERVER_API_KEY = ""; // never send test events
  console.warn = console.error = () => undefined;

  login = (await import("./route")).POST;
});

after(() => {
  Object.assign(console, original);
  convex.closeAllConnections();
  convex.close();
});

function attempt() {
  return login(
    new Request("http://localhost/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email: "admin@example.com", password: "x" }),
    }),
  );
}

test("a wrong password is a 401 with the reason", async () => {
  reply = { errorData: "Invalid email or password" };
  const response = await attempt();
  assert.equal(response.status, 401);
  assert.deepEqual(await response.json(), { error: "Invalid email or password" });
});

test("too many attempts is a 429", async () => {
  reply = { errorData: "Too many login attempts. Try again in 15 minutes." };
  assert.equal((await attempt()).status, 429);
});

test("a backend failure is a 500 that leaks no internals", async () => {
  reply = {};
  const response = await attempt();
  assert.equal(response.status, 500);
  assert.deepEqual(await response.json(), {
    error: "Login failed. Check your email and password, then try again.",
  });
});
