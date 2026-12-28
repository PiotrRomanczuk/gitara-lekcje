import Link from "next/link";
import { ARTICLES, articlePath } from "@/lib/articles";
import { lessonNotes } from "@/lib/content";
import { site } from "@/lib/site";
import { h2 } from "@/lib/ui";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { StrummyPhone } from "./StrummyPhone";

/** Kroki przypięte do osi czasu — kamienie milowe 3 i 6 mies. to warunki gwarancji wyniku. */
const steps = [
  {
    when: "Lekcja 1",
    title: "Ocena i cel",
    text: "Sprawdzam poziom i predyspozycje muzyczne, pytam, co chcesz grać, i od razu gramy. Ustalamy plan pod Twoje ulubione piosenki.",
  },
  {
    when: "Po każdej lekcji",
    title: "Osobista notatka w aplikacji Strummy",
    text: `${lessonNotes} Do tego plan ćwiczeń na ${site.practiceMinutes} minut dziennie.`,
    isHighlighted: true,
  },
  {
    when: "Po 3 miesiącach",
    title: "Podstawowe akordy i pierwsze piosenki",
    text: "Grasz 8 akordów otwartych i co najmniej 3 piosenki od początku do końca. Jeśli w pakiecie, przy spełnionych warunkach, wynik nie przyjdzie, uczę Cię dalej za darmo.",
  },
  {
    when: "Po pół roku",
    title: "Grasz samodzielnie",
    text: "Bierzesz nową, prostą piosenkę z akordów i uczysz się jej sam. W aplikacji widać, ile utworów już grasz.",
  },
];

export function HowItWorks() {
  return (
    <section className="mt-[clamp(56px,8vw,112px)] bg-ink text-paper">
      <div className="container-page band-pad flex flex-wrap items-center gap-[clamp(40px,5vw,80px)]">
        <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-8">
          <div data-reveal className="flex flex-col gap-4">
            <SectionLabel num="03">Jak wyglądają lekcje</SectionLabel>
            <h2 className={h2}>Od pierwszej lekcji do grania samemu</h2>
          </div>
          <ol data-reveal-stagger className="m-0 flex list-none flex-col border-l-[3px] border-ink-soft p-0">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className={`grid grid-cols-[64px_1fr] gap-4 py-5 ${i < steps.length - 1 ? "border-b-2 border-ink-rule" : ""}`}
              >
                <span
                  className={`text-center font-display text-[40px] leading-none font-black ${step.isHighlighted ? "text-highlight" : "text-ink-soft"}`}
                >
                  {i + 1}
                </span>
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-xs font-medium tracking-[0.1em] text-highlight uppercase">{step.when}</span>
                  <h3 className="m-0 text-xl font-semibold">{step.title}</h3>
                  <p className="m-0 text-base leading-relaxed text-ink-soft">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p data-reveal className="m-0 text-base leading-relaxed text-ink-soft">
            Skąd te terminy? Rozpisałem je w artykule{" "}
            <Link href={articlePath(ARTICLES.duration)} className="text-paper underline underline-offset-4">
              ile trwa nauka gry na gitarze
            </Link>
            .
          </p>
        </div>
        <StrummyPhone />
      </div>
    </section>
  );
}
