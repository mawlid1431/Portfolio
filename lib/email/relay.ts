/**
 * Sends email over HTTPS through a Google Apps Script web app owned by the
 * sending Gmail account. Needed on hosts that block SMTP, such as Render's Free
 * plan. Used only when both MAIL_RELAY_* variables are set.
 */
type RelayEmail = {
  to: string;
  subject: string;
  text?: string;
  html?: string;
  /** Sender name. Without it recipients see the Google account's own name. */
  name?: string;
  replyTo?: string;
};

const relayUrl = () => process.env.MAIL_RELAY_URL?.trim() ?? "";
const relaySecret = () => process.env.MAIL_RELAY_SECRET?.trim() ?? "";

export const relayEnabled = () => Boolean(relayUrl() && relaySecret());

/** Never retried: after a timeout the email may already have been sent. */
export async function sendViaRelay(email: RelayEmail): Promise<void> {
  const res = await fetch(relayUrl(), {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    redirect: "follow",
    body: JSON.stringify({ ...email, secret: relaySecret() }),
    signal: AbortSignal.timeout(20_000),
  });

  const raw = await res.text();
  let reply: { ok?: boolean; error?: string };
  try {
    reply = JSON.parse(raw);
  } catch {
    throw new Error(
      `Mail relay returned HTTP ${res.status} and no JSON; check the /exec URL and "Anyone" access`,
    );
  }
  if (reply.ok !== true) {
    throw new Error(`Mail relay refused the email: ${reply.error ?? "unknown error"}`);
  }
}
