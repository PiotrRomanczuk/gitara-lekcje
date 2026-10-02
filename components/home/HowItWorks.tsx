import { h2 } from "@/lib/ui";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { StrummyPhone } from "./StrummyPhone";

const steps = [
  { title: "Pierwsza lekcja: ocena i cel", text: "Sprawdzam poziom i predyspozycje muzyczne, pytam, co chcesz grać, i od razu gramy." },
  { title: "Plan dopasowany do ulubionych piosenek", text: "Ćwiczenia techniczne dobieram do utworów, które chcesz zagrać." },
  {
    title: "Notatki i materiały w aplikacji Strummy",
    text: "Po każdej lekcji dostajesz notatkę, chwyty i nagrania w mojej aplikacji. Nic nie ginie w zeszycie.",
    isHighlighted: true,
  },
  { title: "Widoczne postępy", text: "W aplikacji widać, ile piosenek już grasz i nad czym pracujemy dalej." },
];

export function HowItWorks() {
  return (
    <section className="mt-[clamp(56px,8vw,112px)] bg-ink text-paper">
      <div className="container-page band-pad flex flex-wrap items-center gap-[clamp(40px,5vw,80px)]">
        <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-8">
          <div data-reveal className="flex flex-col gap-4">
            <SectionLabel num="03">Jak wyglądają lekcje</SectionLabel>
            <h2 className={h2}>Od próby do pierwszej piosenki</h2>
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
                  <h3 className="m-0 text-xl font-semibold">{step.title}</h3>
                  <p className="m-0 text-base leading-relaxed text-ink-soft">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <StrummyPhone />
      </div>
    </section>
  );
}
