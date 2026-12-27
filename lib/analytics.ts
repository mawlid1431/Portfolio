/**
 * Browser analytics and error reporting (LogBrew). Loaded after the page is
 * interactive, and off when NEXT_PUBLIC_LOGBREW_BROWSER_KEY is not set.
 */

/** Browser keys are public by design: they can only send events. */
const clientKey = process.env.NEXT_PUBLIC_LOGBREW_BROWSER_KEY?.trim();
const environment =
  // The host's name first (next.config.ts), so a copied .env.local can't mislabel the live site.
  process.env.NEXT_PUBLIC_DEPLOY_ENV ||
  process.env.NEXT_PUBLIC_LOGBREW_ENVIRONMENT ||
  process.env.NODE_ENV;
const release = process.env.NEXT_PUBLIC_DEPLOY_RELEASE;

async function install() {
  try {
    const sdk = await import("@logbrew/browser");
    const context = sdk.installLogBrewBrowser({
      clientKey,
      // Sent by trackPageView, so in-app navigation counts and the admin doesn't.
      capturePageViews: false,
      context: {
        schemaVersion: 1,
        resource: {
          service: { name: "devmalitos-web" },
          deployment: { environment, ...(release ? { release } : {}) },
        },
      },
    });
    return { sdk, context };
  } catch {
    return null;
  }
}

let installed: ReturnType<typeof install> | undefined;

/** Start error reporting. Safe to call more than once. */
export function startAnalytics() {
  if (!clientKey || typeof window === "undefined") return Promise.resolve(null);
  installed ??= install();
  return installed;
}

export async function trackPageView() {
  const logbrew = await startAnalytics();
  await logbrew?.sdk.capturePageView(logbrew.context).catch(() => undefined);
}

/** Visitor steps worth counting. Never put personal data in a name. */
type AnalyticsAction = "contact_submitted" | "cv_opened" | "cv_downloaded";

export async function trackAction(name: AnalyticsAction) {
  const logbrew = await startAnalytics();
  await logbrew?.sdk
    .captureBrowserAction({ name, status: "success" }, logbrew.context)
    .catch(() => undefined);
}

export async function reportError(error: unknown) {
  const logbrew = await startAnalytics();
  await logbrew?.sdk
    .captureBrowserError(error, logbrew.context)
    .catch(() => undefined);
}
