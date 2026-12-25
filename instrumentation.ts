import {
  createLogBrewNextRegister,
  createLogBrewNextRequestErrorHandler,
} from "@logbrew/next/instrumentation";
import { redactingFetch } from "@/lib/server/logbrew-fetch";

/** Sends server warnings, errors and crashes to LogBrew. Off without a key. */
export const register = createLogBrewNextRegister({ fetchImpl: redactingFetch });

/** Sends errors thrown by pages, API routes and the proxy to LogBrew. */
export const onRequestError = createLogBrewNextRequestErrorHandler({
  fetchImpl: redactingFetch,
});
