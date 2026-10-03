import { site } from "@/lib/site";
import { h2 } from "@/lib/ui";
import { Photo } from "@/components/ui/Photo";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { PlayIcon, VideoFacade } from "@/components/ui/VideoFacade";

const facts = [
  "Wieloletnie doświadczenie w nauczaniu gry na gitarze — młodzież i dorośli",
  site.credentials.education,
  site.credentials.stage,
  "Autor aplikacji Strummy do prowadzenia uczniów",
];
const numerals = ["I", "II", "III", "IV"];

export function About() {
  return (
    <section id="o-mnie" data-reveal className="container-page flex flex-wrap gap-[clamp(32px,5vw,72px)] pt-[clamp(48px,6vw,80px)]">
      <Photo
        src="/images/piotr-romanczuk-gitara.jpg"
        alt={`${site.teacherName} gra na gitarze akustycznej w parku`}
        sizes="(min-width: 900px) 520px, 100vw"
        position="50% 35%"
        className="aspect-[4/5] max-w-[520px] flex-[1_1_360px] self-start border-2 border-ink"
      />
      <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-6">
        <SectionLabel num="05">O mnie</SectionLabel>
        <h2 className={h2}>Cześć, jestem {site.firstName}</h2>
        <p className="m-0 max-w-[620px] text-lg leading-[1.65] text-pretty text-ink-muted">
          Uczę gry na gitarze {site.districtLocative}, przy ul. Szwedzkiej. Na lekcjach chcę, żebyś jak najszybciej
          zagrał coś, co lubisz — w twórczej, bezstresowej atmosferze. Technikę, teorię i tabulatury budujemy przy
          okazji, krok po kroku, pod Twoje cele.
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
