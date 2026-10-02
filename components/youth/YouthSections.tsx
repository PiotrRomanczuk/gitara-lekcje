import { card, h2 } from "@/lib/ui";
import { SectionLabel } from "@/components/ui/SectionLabel";

const forParents = [
  { title: "Notatka po każdej lekcji", text: "W aplikacji Strummy widzisz, co było na lekcji i co nastolatek ma ćwiczyć w tym tygodniu." },
  { title: "Bez stresu i presji", text: "Cierpliwe, wspierające podejście i kreatywne metody — nauka ma być przyjemnością, a nie kolejnym sprawdzianem." },
  { title: "Plan pod ucznia", text: "Program dopasowuję do celów i gustu: od pierwszych akordów po teorię, tabulatury i nagrania." },
];

const motivation = [
  "Utwory, których nastolatek naprawdę słucha — gramy je od pierwszych tygodni.",
  "Krótkie zadania na 10–15 minut dziennie zamiast godzinnego ćwiczenia raz w tygodniu.",
  "Lista zagranych piosenek w aplikacji — widać, ile już umie.",
  "Akustyczna albo elektryczna: różne techniki i style, dobrane do muzyki, którą lubi.",
];

const firstLesson = [
  { time: "0–10 min", title: "Poznajemy się", text: "Pytam, jakiej muzyki nastolatek słucha i co chciałby zagrać." },
  { time: "10–50 min", title: "Ocena i pierwsze dźwięki", text: "Sprawdzam poziom i predyspozycje muzyczne, a potem od razu gramy: chwyty, rytm, pierwszy fragment utworu." },
  { time: "50–60 min", title: "Plan na kolejne tygodnie", text: "Mówię, od czego zaczniemy, co ćwiczyć w domu i jaki instrument się sprawdzi." },
];

const frets = ["próg I", "próg II", "próg III"];

export function ForParents() {
  return (
    <section className="container-page section-gap flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <SectionLabel num="02">Dla rodziców</SectionLabel>
        <h2 className={h2}>Wiesz, jak idą postępy</h2>
      </div>
      <div data-reveal-stagger className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-6">
        {forParents.map((item, i) => (
          <article key={item.title} className={`${card} gap-3`}>
            <span className="font-mono text-[13px] font-medium text-ink-muted">{frets[i]}</span>
            <h3 className="m-0 font-display text-[32px] leading-none font-black uppercase">{item.title}</h3>
            <p className="m-0 text-base leading-relaxed text-ink-muted">{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Motivation() {
  return (
    <section className="mt-[clamp(56px,8vw,112px)] bg-ink text-paper">
      <div className="container-page band-pad flex flex-wrap gap-[clamp(32px,5vw,80px)]">
        <div className="flex flex-[1_1_400px] flex-col gap-4">
          <SectionLabel num="03">Motywacja</SectionLabel>
          <h2 className={h2}>Żeby zapał nie minął po miesiącu</h2>
        </div>
        <ol data-reveal-stagger className="m-0 flex-[1_1_480px] list-none border-l-[3px] border-ink-soft p-0">
          {motivation.map((text, i) => (
            <li key={text} className={`grid grid-cols-[56px_1fr] gap-3 py-[18px] ${i < motivation.length - 1 ? "border-b-2 border-ink-rule" : ""}`}>
              <span className="text-center font-display text-4xl leading-none font-black text-ink-soft">{i + 1}</span>
              <p className="m-0 text-[17px] leading-relaxed">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function FirstLesson() {
  return (
    <section className="container-page section-gap flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <SectionLabel num="04">Pierwsza lekcja</SectionLabel>
        <h2 className={h2}>60 minut, od razu z gitarą</h2>
      </div>
      <ol data-reveal-stagger className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] border-t-2 border-ink p-0">
        {firstLesson.map((step) => (
          <li key={step.time} className="flex flex-col gap-2 py-5 pr-5">
            <span className="font-mono text-[13px] font-medium text-accent">{step.time}</span>
            <h3 className="m-0 text-[19px] font-semibold">{step.title}</h3>
            <p className="m-0 text-base leading-relaxed text-ink-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
