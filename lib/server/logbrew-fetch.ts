const EMAIL = /[^\s"'<>@\\/:]+@[^\s"'<>@\\/:]+\.[a-z]{2,}/gi;

/**
 * `fetch` for LogBrew that masks email addresses, because server logs can quote
 * a visitor's address (for example in an SMTP error).
 *
 * Imported by instrumentation.ts, so keep it free of Node-only modules.
 */
export const redactingFetch: typeof fetch = (input, init) =>
  fetch(
    input,
    typeof init?.body === "string"
      ? { ...init, body: init.body.replace(EMAIL, "[email]") }
      : init,
  );
