"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";

const loading = () => <p className="m-0 p-6 font-mono text-sm text-ink-muted">Ładuję kalendarz…</p>;
const CalEmbed = dynamic(() => import("./CalEmbed"), { ssr: false, loading });

/**
 * Kalendarz Cal.com (~2 MB skryptów, fontów i iframe) ładuje się dopiero, gdy sekcja rezerwacji zbliża się
 * do ekranu. Wcześniej startował razem ze stroną i blokował render nagłówka (LCP 14 s w PageSpeed na telefonie).
 */
export function BookingCalendar() {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const locale = pathname === "/en" || pathname.startsWith("/en/") ? "en" : "pl";
  const [isNear, setIsNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setIsNear(true);
        observer.disconnect();
      },
      { rootMargin: "800px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Górny krok lejka (lib/cal-funnel): kalendarz faktycznie na ekranie, a nie tylko załadowany.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        track("calendar_view", { placement: "inline" });
        observer.disconnect();
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} role="region" aria-label="Kalendarz rezerwacji" className="min-h-[600px] border-2 border-paper bg-paper-raised text-ink">
      {isNear ? <CalEmbed locale={locale} /> : loading()}
    </div>
  );
}
