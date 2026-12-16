"use client";

import React from "react";
import { usePathname } from "@/lib/navigation";

/**
 * Re-mounts its subtree on every route change so the `page-enter` fade
 * replays. Products open on top of their branch menu, so a branch and its
 * products share one key: the cart and scroll position must survive.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const key = pathname.split("/").filter(Boolean).slice(0, 2).join("/");
  return (
    <div key={key} className="page-enter">
      {children}
    </div>
  );
}
