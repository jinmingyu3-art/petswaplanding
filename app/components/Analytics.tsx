"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { stopAnalytics, trackPageView } from "./siteAnalytics";
import { OPT_OUT_KEY } from "./privacyChoice";

/*
  One page view per page (petswap-community#200). Next.js changes page without
  loading a new one, so this follows the path rather than the load. The query
  is not watched: it is mostly dropped, and it is not another page.
*/
export default function Analytics() {
  const pathname = usePathname();
  useEffect(() => trackPageView(), [pathname]);

  // Opting out in one tab stops the others too.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== OPT_OUT_KEY || e.newValue !== "1") return;
      stopAnalytics();
      window.location.reload();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);
  return null;
}
