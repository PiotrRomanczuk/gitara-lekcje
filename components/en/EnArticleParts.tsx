import Link from "next/link";
import { EN_PATH } from "@/lib/en";
import { site } from "@/lib/site";
import { btn, label } from "@/lib/ui";

const BOOKING = `${EN_PATH}#booking`;

/** Angielski odpowiednik InlineBookingCta. */
export function EnInlineCta() {
  return (
    <aside aria-label="Booking" className="my-10 flex flex-col gap-3.5 bg-ink p-[clamp(20px,3vw,32px)] text-paper shadow-featured">
      <span className={`${label} text-xs text-ink-soft`}>Lessons in English · {site.district}</span>
      <p className="m-0 font-display text-[clamp(28px,3vw,38px)] leading-none font-black uppercase">
        With me: {site.prices.single} PLN for a full hour
      </p>
      <p className="m-0 text-base leading-relaxed text-ink-soft">
        A 60-minute lesson at {site.address.street}, next to Metro M2 Szwedzka. Monthly plan with a fixed weekly slot:{" "}
        {site.prices.monthly} PLN for 4 lessons.
      </p>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link href={BOOKING} className={`${btn.primary} min-h-[52px] px-6 text-base`}>
          Book your first lesson
        </Link>
        <Link href={`${EN_PATH}#pricing`} className="flex min-h-11 items-center font-semibold text-paper underline underline-offset-4">
          Prices and guarantee →
        </Link>
      </div>
    </aside>
  );
}

export function EnEndCta() {
  return (
    <section aria-label="Booking" className="flex flex-col gap-4 border-t-2 border-ink pt-8">
      <h2 className="m-0 font-display text-[clamp(40px,5vw,64px)] leading-[0.92] font-black uppercase">
        Let&apos;s play your first song
      </h2>
      <p className="m-0 text-[17px] text-ink-muted">
        First lesson: {site.prices.lessonMinutes} minutes, {site.prices.single} PLN, {site.address.street} ({site.district}),
        in English.
      </p>
      <Link href={BOOKING} className={`${btn.primary} self-start`}>
        Book your first lesson
      </Link>
    </section>
  );
}
