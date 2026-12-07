"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { initSite } from "../lib/site";

let booted = false;

// Runs the site's animations and interactions for the current page, and tears them down
// when the page changes so client-side navigation (next/link) works.
export default function SiteEffects() {
  const pathname = usePathname();
  useEffect(() => {
    const cleanup = initSite({ first: !booted });
    booted = true;
    return cleanup;
  }, [pathname]);
  return null;
}
