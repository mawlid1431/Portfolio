"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { startAnalytics, trackPageView } from "@/lib/analytics";
import { isAdminPath } from "@/lib/admin/path";

/** Reports browser errors everywhere, and page views on the public site only. */
export default function Analytics() {
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    if (isAdminPath(pathname)) void startAnalytics();
    else void trackPageView();
  }, [pathname]);

  return null;
}
