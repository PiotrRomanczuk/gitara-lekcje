import Link from "next/link";
import { BOOKING_HREF, site } from "@/lib/site";

/** Przyklejony pasek rezerwacji na telefonie (ukryty od 900 px, gdzie przycisk jest w nawigacji). */
export function MobileCta() {
  return (
    <div className="motion-slide-up fixed inset-x-0 bottom-0 z-60 border-t-2 border-ink bg-paper px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] desk:hidden">
      <Link
        href={BOOKING_HREF}
        className="flex h-[52px] items-center justify-center bg-accent text-base font-semibold tracking-[0.04em] text-white uppercase no-underline hover:bg-accent-hover hover:text-white"
      >
        Umów lekcję · {site.prices.single} zł / {site.prices.lessonMinutes} min
      </Link>
    </div>
  );
}
