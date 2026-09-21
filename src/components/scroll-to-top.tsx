"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Forces every route change — Link clicks, and browser back/forward — to
    land at the top of the page. `history.scrollRestoration = 'manual'`
    (set in layout.tsx) opts out of the browser's native scroll restoration,
    but nothing replaced it, so back/forward left the viewport wherever it
    happened to be instead of resetting it. usePathname() re-fires this
    effect on every navigation, popstate included, unlike a beforeInteractive
    inline script that only runs once on the initial document load. */
export function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    // A hash target (e.g. the nav's "cases" link, href="/#cases") means
    // Next's own navigation is scrolling to that element instead — forcing
    // (0,0) here would fight it and win, since this effect commits after
    // the hash scroll already ran.
    if (window.location.hash) return;
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
