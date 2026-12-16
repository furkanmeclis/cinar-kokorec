"use client";

import React from "react";
import { usePathname } from "next/navigation";

/**
 * Re-mounts its subtree on every route change (keyed by pathname) so the
 * `page-enter` CSS animation replays — a short fade-and-rise on each
 * navigation. Honours prefers-reduced-motion via the CSS media query.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="page-enter">
      {children}
    </div>
  );
}
