const songs = [
  { title: "Seven Nation Army", status: "GRAM", tone: "done" },
  { title: "Knockin' on Heaven's Door", status: "GRAM", tone: "done" },
  { title: "Wonderwall", status: "ĆWICZĘ", tone: "current" },
  { title: "Smells Like Teen Spirit", status: "NASTĘPNA", tone: "next" },
] as const;

const rowTone = {
  done: { row: "border-ink", badge: "bg-ink text-paper px-1.5 py-0.5" },
  current: { row: "motion-pulse border-accent", badge: "bg-accent text-white px-1.5 py-0.5" },
  next: { row: "border-dashed border-[#8e8a7a] text-ink-muted", badge: "border border-ink-muted px-[5px] py-px" },
};

const chordG = "e|---3---3---|\nB|---0---0---|\nG|---0---0---|\nD|---0---0---|\nA|---2-------|\nE|---3-------|";

/** Mockup aplikacji Strummy — wyróżnik: notatki i postępy po każdej lekcji. */
export function StrummyPhone() {
  return (
    <figure className="m-0 mx-auto flex flex-[0_1_300px] flex-col items-center gap-4">
      <div
        role="img"
        aria-label="Aplikacja Strummy: lista piosenek i notatka z lekcji"
        className="motion-float h-[590px] w-[290px] rounded-[44px] bg-[#0b1c17] p-3 shadow-phone"
      >
        <div className="flex h-full flex-col overflow-hidden rounded-[34px] bg-paper-raised text-ink">
          <div className="flex h-9 items-center justify-center">
            <span className="h-[22px] w-[84px] rounded-xl bg-[#0b1c17]" />
          </div>
          <div className="flex items-baseline justify-between px-[18px] pt-2 pb-3">
            <span className="font-display text-2xl font-black uppercase">Strummy</span>
            <span className="font-mono text-[11px] font-medium text-ink-muted">Marek · 38 lat</span>
          </div>
          <div className="px-[18px] font-mono text-[11px] font-medium tracking-[0.08em] text-ink-muted uppercase">
            Twoje piosenki
          </div>
          <div data-reveal-stagger className="flex flex-col gap-1.5 px-3.5 py-2">
            {songs.map((song) => (
              <div
                key={song.title}
                className={`flex items-center justify-between border-[1.5px] bg-white px-2.5 py-[9px] text-[13px] font-semibold ${rowTone[song.tone].row}`}
              >
                <span>{song.title}</span>
                <span className={`font-mono text-[10px] font-medium ${rowTone[song.tone].badge}`}>{song.status}</span>
              </div>
            ))}
          </div>
          <div className="mx-3.5 mt-1.5 flex flex-col gap-1.5 bg-ink p-3 text-paper">
            <span className="font-mono text-[10px] font-medium tracking-[0.08em] text-highlight uppercase">
              Notatka z lekcji · 24.09
            </span>
            <span className="text-[12.5px] leading-normal">
              Zmiany G → C → D już płynniej. Ćwicz 5 min dziennie z metronomem na 70 BPM. Następnym razem: bicie z
              akcentem.
            </span>
          </div>
          <pre className="mx-3.5 mt-2.5 mb-0 font-mono text-[10px] leading-3 text-ink-muted">{chordG}</pre>
        </div>
      </div>
      <figcaption className="text-center font-mono text-[13px] font-medium text-ink-soft">
        Strummy — aplikacja, w której prowadzę uczniów
      </figcaption>
    </figure>
  );
}
