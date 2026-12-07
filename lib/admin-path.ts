/** Base path of the private admin panel. Change it here only. */
export const ADMIN_PATH = "/Haib@malitos";
export const ADMIN_DASHBOARD_PATH = `${ADMIN_PATH}/dashboard`;
export const ADMIN_RESET_PATH = `${ADMIN_PATH}/reset-password`;

/** Browsers may send "@" percent-encoded (%40); normalise before comparing. */
function normalise(pathname: string): string {
  try {
    return decodeURIComponent(pathname);
  } catch {
    return pathname;
  }
}

function isUnder(pathname: string | null | undefined, base: string): boolean {
  if (!pathname) return false;
  const path = normalise(pathname);
  return path === base || path.startsWith(`${base}/`);
}

/** True for the admin panel and anything under it. */
export function isAdminPath(pathname: string | null | undefined): boolean {
  return isUnder(pathname, ADMIN_PATH);
}

/** True for the signed-in dashboard and anything under it. */
export function isAdminDashboardPath(pathname: string | null | undefined): boolean {
  return isUnder(pathname, ADMIN_DASHBOARD_PATH);
}
