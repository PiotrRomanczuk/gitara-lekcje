import Link from "next/link";
import { site } from "@/lib/site";
import { card, h2, h3Display } from "@/lib/ui";
import { SectionLabel } from "@/components/ui/SectionLabel";

const body = "m-0 text-base leading-relaxed text-pretty text-ink-muted";
const fret = "font-mono text-[13px] font-medium text-ink-muted";

export function ForWhom() {
  return (
    <section id="lekcje" data-reveal className="container-page section-gap flex flex-col gap-[clamp(24px,3vw,40px)]">
      <div className="flex flex-col gap-4">
        <SectionLabel num="02">Dla kogo</SectionLabel>
        <h2 className={`${h2} max-w-[900px]`}>Każdy zaczyna od innego miejsca</h2>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-6">
        <article className={card}>
          <span className={fret}>próg I</span>
          <h3 className={h3Display}>
            Dzieci <span className="text-accent">od {site.minAge} lat</span>
          </h3>
          <p className={body}>
            Krótkie zadania i piosenki, które dziecko zna. Po każdej lekcji rodzic dostaje notatkę, co ćwiczyć w domu.
          </p>
          <Link
            href="/lekcje-gitary-dla-dzieci"
            className="mt-auto flex min-h-11 items-center font-semibold underline underline-offset-4"
          >
            Lekcje dla dzieci →
          </Link>
        </article>
        <article className={card}>
          <span className={fret}>próg II</span>
          <h3 className={h3Display}>Dorośli od zera</h3>
          <p className="m-0 text-lg font-semibold text-accent">Nigdy nie jest za późno.</p>
          <p className={body}>
            Zaczynamy od kilku prostych akordów i piosenki, którą lubisz. Tempo i ilość ćwiczeń dopasowujemy do
            Twojego grafiku.
          </p>
        </article>
        <article className={card}>
          <span className={fret}>próg III</span>
          <h3 className={h3Display}>Elektryczna, akustyczna, klasyczna</h3>
          <p className={body}>
            Uczę na każdym typie gitary. Jeśli uczysz się z YouTube i utknąłeś, poprawimy technikę i ułożymy plan na
            kolejne miesiące.
          </p>
        </article>
      </div>
    </section>
  );
}
