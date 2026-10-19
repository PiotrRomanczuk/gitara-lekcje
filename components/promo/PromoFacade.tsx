"use client";

import dynamic from "next/dynamic";
import { useState, type ReactNode } from "react";

// Kod animacji ładuje się dopiero po kliknięciu — strona główna zostaje lekka.
const PromoInline = dynamic(() => import("./PromoInline").then((m) => m.PromoInline), { ssr: false });

/** Okładka filmu promo; po kliknięciu w tym samym miejscu odtwarza się animacja. Nazwa przycisku = widoczny tekst okładki. */
export function PromoFacade({ className = "", children }: { className?: string; children: ReactNode }) {
  const [isStarted, setIsStarted] = useState(false);

  if (isStarted) {
    return (
      <div className={`relative ${className}`}>
        <PromoInline />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setIsStarted(true)}
      className={`cursor-pointer border-0 hover:brightness-90 ${className}`}
    >
      {children}
    </button>
  );
}
