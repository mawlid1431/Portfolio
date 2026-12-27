import assert from "node:assert/strict";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { after, before, beforeEach, test } from "node:test";
import { relayEnabled } from "./relay";
import { sendEmail } from "./send";

/** Stands in for the Apps Script relay, so no real email is ever sent. */
let relay: Server;
let received: Record<string, string>[] = [];
let reply = '{"ok":true}';
const original = { ...process.env };
const info = console.info;

before(async () => {
  relay = createServer((request, response) => {
    let body = "";
    request.on("data", (chunk) => (body += chunk));
    request.on("end", () => {
      received.push(JSON.parse(body));
      response.end(reply);
    });
  });
  await new Promise<void>((resolve) => relay.listen(0, "127.0.0.1", resolve));
  console.info = () => undefined;
});

beforeEach(() => {
  received = [];
  reply = '{"ok":true}';
  const { port } = relay.address() as AddressInfo;
  process.env.MAIL_RELAY_URL = `http://127.0.0.1:${port}/exec`;
  process.env.MAIL_RELAY_SECRET = "test-secret";
  process.env.SMTP_FROM = "site@example.com";
});

after(() => {
  process.env = original;
  console.info = info;
  relay.closeAllConnections();
  relay.close();
});

const email = { to: "a@example.com", subject: "Hi", text: "t", html: "<p>t</p>" };

test("email goes through the relay with the brand name and a reply address", async () => {
  await sendEmail(email);
  await sendEmail({ ...email, replyTo: "visitor@example.com" });
  assert.deepEqual(received[0], {
    ...email,
    name: "Malitos",
    replyTo: "site@example.com",
    secret: "test-secret",
  });
  assert.equal(received[1].replyTo, "visitor@example.com");
});

test("a refusal is an error with its reason, and is not retried", async () => {
  reply = '{"ok":false,"error":"unauthorized"}';
  await assert.rejects(sendEmail(email), /refused the email: unauthorized/);
  assert.equal(received.length, 1);
});

test("without both relay settings, SMTP is used", () => {
  process.env.MAIL_RELAY_SECRET = "";
  assert.equal(relayEnabled(), false);
});
