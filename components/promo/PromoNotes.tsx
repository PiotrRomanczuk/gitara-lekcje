import { BOARD, CUE_ROWS, STRONG, cueSeekTime } from "./storyboard";
import { SeekButton } from "./SeekButton";

const h2 = "m-0 border-b-2 border-ink pb-2.5 font-display text-5xl font-black uppercase";
const th = "p-3 font-mono text-xs font-medium uppercase";

/** Storyboard, cue sheet i najmocniejsze rozwiązania — opis filmu pod odtwarzaczem. */
export function PromoNotes() {
  return (
    <div className="bg-paper">
      <div className="container-page flex flex-col gap-20 pt-[72px] pb-24">
        <header className="flex flex-col gap-3.5">
          <span className="font-mono text-[13px] font-medium tracking-[0.1em] uppercase">
            Promo YouTube · 30 s · 1920×1080 / 1080×1920 · 60 fps · 96 BPM
          </span>
          <h1 className="m-0 font-display text-[clamp(52px,7vw,104px)] leading-[0.88] font-black uppercase">
            Twoja gitara kurzy się w kącie?
          </h1>
          <p className="m-0 max-w-[760px] text-[17px] leading-[1.6] text-ink-muted">
            Spacja: odtwórz / pauza. Strzałki ← →: 0,1 s (z Shift: 1 s). Przecinek i kropka: jedna klatka (1/60 s). 0 lub
            Home: początek. Format 9:16 przełączysz na pasku pod filmem.
          </p>
        </header>

        <section className="flex flex-col gap-6">
          <h2 className={h2}>Storyboard</h2>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,380px),1fr))] gap-6">
            {BOARD.map(([n, time, frame, bg, fg, title, desc, t]) => (
              <article key={n} className="flex flex-col border-2 border-ink bg-paper-raised shadow-card">
                <div style={{ background: bg, color: fg }} className="box-border flex aspect-video flex-col justify-between p-5">
                  <span className="font-mono text-[13px] font-medium tracking-[0.1em]">
                    {n} · {time}
                  </span>
                  <span className="font-display text-[40px] leading-[0.95] font-black text-balance uppercase">{frame}</span>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <h3 className="m-0 text-lg font-semibold">{title}</h3>
                  <p className="m-0 text-[15px] leading-[1.6] text-ink-muted">{desc}</p>
                  <SeekButton
                    time={t}
                    className="mt-auto min-h-11 self-start border-2 border-ink bg-ink px-4 font-mono text-[13px] font-medium tracking-[0.06em] text-paper uppercase"
                  >
                    Pokaż klatkę {time}
                  </SeekButton>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-6">
          <h2 className={h2}>Cue sheet</h2>
          <p className="m-0 max-w-[760px] text-[15px] leading-[1.6] text-ink-muted">
            Siatka: ćwierćnuta 0,625 s, ósemka 0,3125 s, takt 2,5 s (4/4). Sceny zmieniają się na raz co drugiego taktu.
            Czasy w sekundach od początku filmu.
          </p>
          <div className="overflow-x-auto border-2 border-ink bg-paper-raised">
            <table className="w-full min-w-[860px] border-collapse text-[15px] leading-[1.45]">
              <thead>
                <tr className="bg-ink text-left text-paper">
                  {["Czas", "Takt.miara", "Scena", "Na ekranie", "Akcent muzyczny"].map((h) => (
                    <th key={h} className={th}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {CUE_ROWS.map(([t, bb, scene, what, music]) => (
                  <tr key={t} className="border-t border-line align-top">
                    <td className="px-3 py-2.5 whitespace-nowrap">
                      <SeekButton time={cueSeekTime(t)} className="font-mono text-sm font-medium text-accent underline">
                        {t}
                      </SeekButton>
                    </td>
                    <td className="px-3 py-2.5 font-mono text-[13px] whitespace-nowrap text-tab">{bb}</td>
                    <td className="px-3 py-2.5 whitespace-nowrap">{scene}</td>
                    <td className="px-3 py-2.5">{what}</td>
                    <td className="px-3 py-2.5 text-ink-muted">{music}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="flex flex-col gap-6">
          <h2 className={h2}>Najmocniejsze rozwiązania</h2>
          <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-6 p-0">
            {STRONG.map(([n, t, d]) => (
              <li key={n} className="flex flex-col gap-2 border-t-[3px] border-ink pt-4">
                <span className="font-display text-[56px] leading-[0.9] font-black text-accent">{n}</span>
                <strong className="text-lg">{t}</strong>
                <span className="text-[15px] leading-[1.6] text-ink-muted">{d}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
