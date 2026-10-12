import Link from "next/link";
import { ARTICLES, articlePath, type ArticleMeta } from "@/lib/articles";
import { card, h2, h3Display } from "@/lib/ui";
import { SectionLabel } from "@/components/ui/SectionLabel";

const body = "m-0 text-base leading-relaxed text-pretty text-ink-muted";
const fret = "font-mono text-[13px] font-medium text-ink-muted";

/** Trzy sytuacje dorosłego ucznia: ból → obietnica (strona główna mówi tylko do dorosłych). */
const segments: { fret: string; title: string; hook: string; text: string; article: ArticleMeta; linkLabel: string }[] = [
  {
    fret: "próg I",
    title: "Zaczynam od zera",
    hook: "Nigdy nie jest za późno.",
    text: "Nie trzeba talentu ani „słuchu od urodzenia”. Zaczynamy od kilku prostych akordów i piosenki, którą lubisz — po 3 miesiącach grasz pierwsze utwory, z gwarancją.",
    article: ARTICLES.adults,
    linkLabel: "Gitara dla dorosłych →",
  },
  {
    fret: "próg II",
    title: "Wracam po latach",
    hook: "Gitara kurzy się w kącie?",
    text: "Kiedyś coś grałeś, ale wszystko uleciało. Odświeżamy podstawy w kilka lekcji i od razu przechodzimy do piosenek, które chcesz grać teraz.",
    article: ARTICLES.songs,
    linkLabel: "Łatwe piosenki na start →",
  },
  {
    fret: "próg III",
    title: "Utknąłem na YouTube",
    hook: "Plan zamiast chaosu.",
    text: "Akustyczna, elektryczna czy klasyczna — poprawimy technikę i nawyki, których nie widać w tutorialach, i ułożymy plan na kolejne miesiące.",
    article: ARTICLES.selfStudy,
    linkLabel: "Samemu czy z nauczycielem? →",
  },
];

export function ForWhom() {
  return (
    <section id="lekcje" className="container-page section-gap flex flex-col gap-[clamp(24px,3vw,40px)]">
      <div data-reveal className="flex flex-col gap-4">
        <SectionLabel num="02">Dla kogo</SectionLabel>
        <h2 className={`${h2} max-w-[900px]`}>Każdy zaczyna od innego miejsca</h2>
      </div>
      <div data-reveal-stagger className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-6">
        {segments.map((segment) => (
          <article key={segment.title} className={card}>
            <span className={fret}>{segment.fret}</span>
            <h3 className={h3Display}>{segment.title}</h3>
            <p className="m-0 text-lg font-semibold text-accent">{segment.hook}</p>
            <p className={body}>{segment.text}</p>
            <Link
              href={articlePath(segment.article)}
              className="mt-auto flex min-h-11 items-center font-semibold underline underline-offset-4"
            >
              {segment.linkLabel}
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
