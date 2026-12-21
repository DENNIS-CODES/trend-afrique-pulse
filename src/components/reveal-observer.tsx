"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Fades in every [data-reveal] element as it scrolls into view.
 *
 * One observer for the whole page means sections stay server components:
 * they mark elements with an attribute instead of wrapping them in a
 * client component. The CSS in globals.css only hides elements when the
 * user has not asked for reduced motion.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed])");
    const reveal = (el: Element) => el.setAttribute("data-revealed", "");

    if (!("IntersectionObserver" in window)) {
      elements.forEach(reveal);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          reveal(entry.target);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
