"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function RevealOnScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const reveals = () =>
      document.querySelectorAll<HTMLElement>(".reveal:not(.is-visible)");

    // Respect reduced motion — just show everything.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      reveals().forEach((el) => el.classList.add("is-visible"));
      return;
    }

    // Immediately reveal anything already in view (prevents "blank until scroll" flashes).
    const inView = (el: Element) => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      return r.top < vh - 60 && r.bottom > 0;
    };
    reveals().forEach((el) => {
      if (inView(el)) el.classList.add("is-visible");
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );

    reveals().forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
