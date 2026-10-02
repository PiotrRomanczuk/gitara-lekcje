"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Delikatne wejście sekcji [data-reveal] poniżej ekranu; wyłączone przy prefers-reduced-motion. */
export function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.animate(
            [{ opacity: 0, transform: "translateY(20px)" }, { opacity: 1, transform: "none" }],
            { duration: 550, easing: "cubic-bezier(.2,.7,.2,1)" },
          );
          observer.unobserve(entry.target);
        }),
      { threshold: 0.12 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
