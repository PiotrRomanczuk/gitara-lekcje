import Link from "next/link";
import { ARTICLES, articlePath } from "@/lib/articles";
import { site, YOUTH_PATH } from "@/lib/site";
import { card, h2, h3Display } from "@/lib/ui";
import { SectionLabel } from "@/components/ui/SectionLabel";

const body = "m-0 text-base leading-relaxed text-pretty text-ink-muted";
const fret = "font-mono text-[13px] font-medium text-ink-muted";

export function ForWhom() {
  return (
    <section id="lekcje" className="container-page section-gap flex flex-col gap-[clamp(24px,3vw,40px)]">
      <div data-reveal className="flex flex-col gap-4">
        <SectionLabel num="02">Dla kogo</SectionLabel>
        <h2 className={`${h2} max-w-[900px]`}>Każdy zaczyna od innego miejsca</h2>
      </div>
      <div data-reveal-stagger className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-6">
        <article className={card}>
          <span className={fret}>próg I</span>
          <h3 className={h3Display}>
            Młodzież <span className="text-accent">od {site.minAge} lat</span>
          </h3>
          <p className={body}>
            Utwory, których nastolatek słucha, i krótkie zadania na każdy tydzień. Po lekcji w aplikacji jest notatka, co ćwiczyć w domu.
          </p>
          <Link
            href={YOUTH_PATH}
            className="mt-auto flex min-h-11 items-center font-semibold underline underline-offset-4"
          >
            Lekcje dla młodzieży →
          </Link>
        </article>
        <article className={card}>
          <span className={fret}>próg II</span>
          <h3 className={h3Display}>Dorośli od zera</h3>
          <p className="m-0 text-lg font-semibold text-accent">Nigdy nie jest za późno.</p>
          <p className={body}>
            Zaczynamy od kilku prostych akordów i piosenki, którą lubisz. Na początek oceniam predyspozycje,
            a tempo i ilość ćwiczeń dopasowujemy do Twojego grafiku.
          </p>
          <Link
            href={articlePath(ARTICLES.adults)}
            className="mt-auto flex min-h-11 items-center font-semibold underline underline-offset-4"
          >
            Gitara dla dorosłych →
          </Link>
        </article>
        <article className={card}>
          <span className={fret}>próg III</span>
          <h3 className={h3Display}>Akustyczna, elektryczna, klasyczna</h3>
          <p className={body}>
            Różne techniki i style — od podstaw po teorię, tabulatury i nagrania. Jeśli uczysz się z YouTube i
            utknąłeś, poprawimy technikę i ułożymy plan na kolejne miesiące.
          </p>
        </article>
      </div>
    </section>
  );
}
