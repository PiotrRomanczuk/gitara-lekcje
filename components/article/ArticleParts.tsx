import Link from "next/link";
import { BOOKING_HREF, site } from "@/lib/site";
import { btn, label } from "@/lib/ui";

export type TocEntry = { id: string; title: string };

const numerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

export const articleH2 =
  "mt-12 mb-4 scroll-mt-24 font-display text-[clamp(32px,3.4vw,44px)] leading-none font-black uppercase";

export function ArticleToc({ entries, heading = "Spis treści" }: { entries: TocEntry[]; heading?: string }) {
  return (
    <nav
      aria-label={heading}
      className="flex min-w-60 flex-col desk:flex-[0_1_300px] gap-1 border-2 border-ink bg-paper-raised p-5 desk:sticky desk:top-[100px]"
    >
      <span className={`${label} mb-2 text-xs`}>{heading}</span>
      {entries.map((entry, i) => (
        <a
          key={entry.id}
          href={`#${entry.id}`}
          className={`grid min-h-11 grid-cols-[32px_1fr] items-center text-[15px] font-medium no-underline ${i < entries.length - 1 ? "border-b border-line" : ""}`}
        >
          <span className="font-mono text-[13px] font-medium text-accent">{numerals[i]}</span>
          {entry.title}
        </a>
      ))}
    </nav>
  );
}

/** Wyróżniona rezerwacja w treści artykułu. */
export function InlineBookingCta() {
  return (
    <aside aria-label="Rezerwacja" className="my-10 flex flex-col gap-3.5 bg-ink p-[clamp(20px,3vw,32px)] text-paper shadow-featured">
      <span className={`${label} text-xs text-ink-soft`}>Lekcje {site.districtLocative}</span>
      <p className="m-0 font-display text-[clamp(28px,3vw,38px)] leading-none font-black uppercase">
        U mnie: {site.prices.single} zł za pełną godzinę
      </p>
      <p className="m-0 text-base leading-relaxed text-ink-soft">
        Godzina zegarowa ({site.prices.lessonMinutes} min), {site.address.street}. Pakiet 4 lekcji ze stałym terminem:{" "}
        {site.prices.monthly} zł miesięcznie.
      </p>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link href={BOOKING_HREF} className={`${btn.primary} min-h-[52px] px-6 text-base`}>
          Umów pierwszą lekcję
        </Link>
        <Link href="/#cennik" className="flex min-h-11 items-center font-semibold text-paper underline underline-offset-4">
          Zobacz cennik i gwarancję →
        </Link>
      </div>
    </aside>
  );
}

export function ArticleEndCta() {
  return (
    <section aria-label="Rezerwacja" className="flex flex-col gap-4 border-t-2 border-ink pt-8">
      <h2 className="m-0 font-display text-[clamp(40px,5vw,64px)] leading-[0.92] font-black uppercase">
        Zagrajmy pierwszą piosenkę
      </h2>
      <p className="m-0 text-[17px] text-ink-muted">
        Pierwsza lekcja: {site.prices.lessonMinutes} minut, {site.prices.single} zł, {site.address.street} ({site.district}).
      </p>
      <Link href={BOOKING_HREF} className={`${btn.primary} self-start`}>
        Umów pierwszą lekcję
      </Link>
    </section>
  );
}

/** Typografia treści artykułów (wspólna dla wszystkich tekstów poradnika). */
export const prose = {
  article: "text-[clamp(17px,1.3vw,19px)] leading-[1.75]",
  p: "mt-0 mb-4 text-pretty",
  ul: "mt-0 mb-6 flex list-disc flex-col gap-2 pl-[22px]",
  ol: "mt-0 mb-6 flex list-decimal flex-col gap-2 pl-[22px]",
  h3: "mt-8 mb-3 text-xl font-semibold",
  quote: "my-8 border-l-4 border-accent pl-5 text-[clamp(19px,1.6vw,22px)] leading-[1.55]",
};
