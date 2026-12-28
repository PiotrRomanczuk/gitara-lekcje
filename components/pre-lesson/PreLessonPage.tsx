import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { PRE_LESSONS_PATH, type PreLesson } from "@/lib/pre-lessons";
import { site } from "@/lib/site";
import { h2, label } from "@/lib/ui";
import { ChordCard } from "./ChordCard";

const p = "m-0 text-[clamp(17px,1.3vw,19px)] leading-[1.7] text-pretty";

/** Lekcja wstępna: sekcje z treścią, plan 15 minut dziennie i lista „przynieś na lekcję”. */
export function PreLessonPage({ lesson }: { lesson: PreLesson }) {
  return (
    <>
      <Header variant="article" />
      <main className="container-page flex max-w-[860px] flex-col gap-[clamp(32px,4vw,56px)] pt-[clamp(24px,4vw,56px)] pb-[clamp(56px,8vw,112px)]">
        <header className="flex flex-col gap-4 border-b-2 border-ink pb-[clamp(24px,3vw,40px)]">
          <nav aria-label="Ścieżka" className="font-mono text-[13px] font-medium text-ink-muted">
            <Link href={PRE_LESSONS_PATH}>Przed pierwszą lekcją</Link> / {lesson.levelName}
          </nav>
          <SectionLabel num="00">Lekcja wstępna · {lesson.levelName}</SectionLabel>
          <h1 className="m-0 font-display text-[clamp(44px,6vw,80px)] leading-[0.92] font-black text-balance uppercase">
            {lesson.title}
          </h1>
          <p className={`${p} text-ink-muted`}>{lesson.intro}</p>
        </header>

        {lesson.sections.map((section, i) => (
          <section key={section.id} id={section.id} className="flex scroll-mt-24 flex-col gap-4">
            <h2 className={h2}>
              <span className="text-accent">{i + 1}.</span> {section.title}
            </h2>
            {section.paragraphs?.map((text) => (
              <p key={text} className={p}>{text}</p>
            ))}
            {section.list && (
              <ul className={`${p} flex list-disc flex-col gap-2 pl-[22px]`}>
                {section.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {section.chords && (
              <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-4">
                {section.chords.map((chord) => (
                  <ChordCard key={chord.name} chord={chord} />
                ))}
              </div>
            )}
            {section.tab && (
              <pre className="m-0 overflow-x-auto border-2 border-ink bg-paper-raised p-4 font-mono text-[15px] leading-6">
                {section.tab.join("\n")}
              </pre>
            )}
          </section>
        ))}

        <section className="flex flex-col gap-4 bg-ink p-[clamp(20px,3vw,36px)] text-paper">
          <span className={`${label} text-xs text-ink-soft`}>Plan na każdy dzień do lekcji</span>
          <h2 className="m-0 font-display text-display-2 font-black uppercase">15 minut dziennie</h2>
          <ol className="m-0 flex list-none flex-col p-0">
            {lesson.practice.map((step) => (
              <li key={step.task} className="grid grid-cols-[72px_1fr] gap-4 border-b border-ink-rule py-3">
                <span className="font-mono text-[15px] font-medium text-highlight">{step.minutes} min</span>
                <span className="text-base leading-normal">{step.task}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className={h2}>Na pierwszą lekcję przynieś</h2>
          <ul className={`${p} flex list-disc flex-col gap-2 pl-[22px]`}>
            {lesson.bringToLesson.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className={`${p} text-ink-muted`}>
            Coś jest niejasne albo chcesz przełożyć termin? Zadzwoń lub napisz SMS:{" "}
            <a href={site.phoneHref}>{site.phoneDisplay}</a>. Do zobaczenia przy {site.address.streetLocative}!
          </p>
        </section>
      </main>
    </>
  );
}
