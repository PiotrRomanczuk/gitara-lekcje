import { card, h2 } from "@/lib/ui";
import { SectionLabel } from "@/components/ui/SectionLabel";

const safety = [
  { title: "Możesz zostać na lekcji", text: "Rodzic może siedzieć w sali albo w poczekalni. Drzwi sali [są przeszklone / pozostają uchylone]." },
  { title: "Zaświadczenie o niekaralności", text: "[Aktualne zaświadczenie z KRK i wpis w rejestrze — pokażę na życzenie.]" },
  { title: "Notatka po każdej lekcji", text: "W aplikacji Strummy widzisz, co było na lekcji i co dziecko ma ćwiczyć w tym tygodniu." },
];

const motivation = [
  "Pierwsza piosenka, którą dziecko wybiera samo — gramy ją od pierwszych tygodni.",
  "Krótkie zadania na 10 minut dziennie zamiast godzinnego ćwiczenia raz w tygodniu.",
  "Lista zagranych piosenek w aplikacji — dziecko widzi, ile już umie.",
  "[Mini-koncert dla rodziny / nagranie na koniec semestru.]",
];

const firstLesson = [
  { time: "0–5 min", title: "Poznajemy się", text: "Pytam, jakiej muzyki dziecko słucha i dlaczego chce grać." },
  { time: "5–20 min", title: "Pierwsze dźwięki", text: "Trzymanie gitary, pierwszy chwyt i prosty rytm. Dziecko wychodzi, umiejąc coś zagrać." },
  { time: "20–30 min", title: "Rozmowa z rodzicem", text: "Mówię, od czego zaczniemy, jaka gitara pasuje do wzrostu dziecka i jak często się spotykać." },
];

const frets = ["próg I", "próg II", "próg III"];

export function Safety() {
  return (
    <section className="container-page section-gap flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <SectionLabel num="02">Bezpieczeństwo</SectionLabel>
        <h2 className={h2}>Wiesz, gdzie i z kim jest dziecko</h2>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-6">
        {safety.map((item, i) => (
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
        <ol className="m-0 flex-[1_1_480px] list-none border-l-[3px] border-ink-soft p-0">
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
        <h2 className={h2}>30 minut, za darmo</h2>
      </div>
      <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] border-t-2 border-ink p-0">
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
