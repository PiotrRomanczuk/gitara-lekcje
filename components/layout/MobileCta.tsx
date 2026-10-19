"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { EN_PATH } from "@/lib/en";
import { BOOKING_HREF, site } from "@/lib/site";

const price = `${site.prices.single} zł / ${site.prices.lessonMinutes} min`;

/** Przyklejony pasek rezerwacji na telefonie (ukryty od 900 px, gdzie przycisk jest w nawigacji). Na /en i /en/* po angielsku. */
export function MobileCta() {
  const pathname = usePathname();
  const isEnglish = pathname === EN_PATH || pathname.startsWith(`${EN_PATH}/`);
  return (
    <div className="motion-slide-up fixed inset-x-0 bottom-0 z-60 border-t-2 border-ink bg-paper px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] desk:hidden">
      <Link
        href={isEnglish ? `${EN_PATH}#booking` : BOOKING_HREF}
        lang={isEnglish ? "en" : undefined}
        className="flex h-[52px] items-center justify-center bg-accent text-base font-semibold tracking-[0.04em] text-white uppercase no-underline hover:bg-accent-hover hover:text-white"
      >
        {isEnglish ? `Book a lesson · ${price}` : `Umów lekcję · ${price}`}
      </Link>
    </div>
  );
}
