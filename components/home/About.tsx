import { site } from "@/lib/site";
import { h2 } from "@/lib/ui";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { PlayIcon, VideoFacade } from "@/components/ui/VideoFacade";

const facts = [
  `${site.stats.yearsTeaching} lat uczenia, ${site.stats.students} uczniów w każdym wieku`,
  "[Wykształcenie muzyczne / szkoła]",
  "[Zespoły, koncerty, nagrania]",
  "Autor aplikacji Strummy do nauki gitary",
];
const numerals = ["I", "II", "III", "IV"];

export function About() {
  return (
    <section id="o-mnie" data-reveal className="container-page flex flex-wrap gap-[clamp(32px,5vw,72px)] pt-[clamp(48px,6vw,80px)]">
      <PhotoPlaceholder
        className="aspect-[4/5] max-w-[520px] flex-[1_1_360px]"
        label="Zdjęcie nauczyciela"
        caption={<>ZDJĘCIE: portret w sali, gitara na kolanach,<br />patrzy w obiektyw</>}
      />
      <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-6">
        <SectionLabel num="05">O mnie</SectionLabel>
        <h2 className={h2}>Cześć, jestem {site.firstName}</h2>
        <p className="m-0 max-w-[620px] text-lg leading-[1.65] text-pretty text-ink-muted">
          Gram na gitarze od [X] lat, a od {site.stats.yearsTeaching} lat uczę w {site.district}. Na lekcjach chcę,
          żebyś jak najszybciej zagrał coś, co lubisz. Technikę budujemy przy okazji, krok po kroku.
        </p>
        <ul className="m-0 flex max-w-[620px] list-none flex-col border-t-2 border-ink p-0">
          {facts.map((fact, i) => (
            <li key={fact} className="grid grid-cols-[40px_1fr] border-b border-line py-3.5 text-base">
              <span className="pt-[3px] font-mono text-[13px] font-medium text-accent">{numerals[i]}</span>
              {fact}
            </li>
          ))}
        </ul>
        <VideoFacade
          videoUrl={site.introVideoUrl}
          title="Poznaj mnie w 60 sekund"
          className="flex aspect-video w-full max-w-[620px] flex-col items-center justify-center gap-3.5 bg-ink p-0 text-paper"
        >
          <PlayIcon />
          <span className="font-display text-[28px] font-black uppercase">Poznaj mnie w 60 sekund</span>
          <span className="font-mono text-xs font-medium text-ink-soft">WIDEO: ładowane dopiero po kliknięciu</span>
        </VideoFacade>
      </div>
    </section>
  );
}
