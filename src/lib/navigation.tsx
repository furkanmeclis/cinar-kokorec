"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/**
 * The only place that touches the framework router. In the Laravel app this
 * file is rewritten on top of @inertiajs/react with the same exports.
 */
export { default as Link } from "next/link";
export { usePathname } from "next/navigation";

/** Change the address without loading a page; usePathname() must follow it. */
export function pushPath(path: string) {
  window.history.pushState(null, "", path);
}

export function goBack() {
  window.history.back();
}

/** Replace the current page with `path` as soon as it is known. */
export function useRedirect(path: string | null) {
  const router = useRouter();
  useEffect(() => {
    if (path) router.replace(path);
  }, [path, router]);
}
