"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const ENTER: Keyframe[] = [
  { opacity: 0, transform: "translateY(20px)" },
  { opacity: 1, transform: "none" },
];
const EASE = "cubic-bezier(.2,.7,.2,1)";
const STAGGER_MS = 90;

/**
 * Wejście elementów poniżej ekranu: [data-reveal] wjeżdża w całości, a dzieci [data-reveal-stagger]
 * kolejno (karty, opinie, kroki). Elementy widoczne od razu nie są animowane; treść nigdy nie jest
 * ukrywana na stałe, więc strona działa bez JS. Wyłączone przy prefers-reduced-motion.
 */
export function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          if (el.hasAttribute("data-reveal-stagger")) {
            Array.from(el.children).forEach((child, i) =>
              child.animate(ENTER, { duration: 550, easing: EASE, delay: i * STAGGER_MS, fill: "backwards" }),
            );
          } else {
            el.animate(ENTER, { duration: 550, easing: EASE });
          }
          observer.unobserve(el);
        }),
      { threshold: 0.12 },
    );
    document.querySelectorAll("[data-reveal], [data-reveal-stagger]").forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
