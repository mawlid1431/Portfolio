import {
  createLogBrewNextRegister,
  createLogBrewNextRequestErrorHandler,
} from "@logbrew/next/instrumentation";
import { deploymentContext } from "@/lib/server/logbrew-context";
import { redactingFetch } from "@/lib/server/logbrew-fetch";

const registerLogBrew = createLogBrewNextRegister({
  context: deploymentContext(),
  fetchImpl: redactingFetch,
});

/** Sends server warnings, errors and crashes to LogBrew. Off without a key. */
export async function register() {
  await registerLogBrew();
  if (process.env.NODE_ENV === "production") {
    const { relayEnabled } = await import("@/lib/email/relay");
    console.info(`[email] mode: ${relayEnabled() ? "relay" : "smtp"}`);
  }
}

/** Sends errors thrown by pages, API routes and the proxy to LogBrew. */
export const onRequestError = createLogBrewNextRequestErrorHandler({
  context: deploymentContext(),
  fetchImpl: redactingFetch,
});
