import Link from "next/link";
import { FreeSlotsNote } from "@/components/booking/FreeSlotsNote";
import { BOOKING_HREF, site } from "@/lib/site";
import { btn } from "@/lib/ui";

/** Wezwanie zaraz po opiniach — moment, w którym czytelnik jest najbardziej przekonany. */
export function ReviewsCta() {
  return (
    <div data-reveal className="container-page flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-y-2 border-ink py-6">
      <div className="flex flex-col gap-2">
        <p className="m-0 text-[clamp(20px,2vw,26px)] leading-[1.3] font-semibold">
          Pierwsza lekcja: {site.prices.lessonMinutes} min, {site.prices.single} zł, przy metrze Szwedzka.
        </p>
        <FreeSlotsNote className="text-ink-muted" />
      </div>
      <Link href={BOOKING_HREF} className={btn.primary}>
        Umów się teraz
      </Link>
    </div>
  );
}
