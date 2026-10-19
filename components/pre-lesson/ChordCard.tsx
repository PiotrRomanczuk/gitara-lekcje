import type { ChordShape } from "@/lib/pre-lessons";
import { label } from "@/lib/ui";

const STRINGS = ["E", "A", "D", "G", "H", "e"];

/** Chwyt jako zapis progów pod nazwami strun + palce — da się odczytać bez rysunku gryfu. */
export function ChordCard({ chord }: { chord: ChordShape }) {
  return (
    <div className="flex flex-col gap-3 border-2 border-ink bg-paper-raised p-5">
      <h3 className="m-0 font-display text-3xl leading-none font-black uppercase">{chord.name}</h3>
      <table className="w-full max-w-[280px] border-collapse text-center font-mono">
        <thead>
          <tr className={`${label} text-xs text-ink-muted`}>
            {STRINGS.map((name) => (
              <th key={name} scope="col" className="pb-1 font-medium">{name}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="text-xl font-medium">
            {chord.frets.split("").map((fret, i) => (
              <td key={STRINGS[i]} className={`border-t-2 border-ink py-1 ${fret === "x" ? "text-ink-muted" : ""}`}>
                {fret}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
      <ul className="m-0 flex list-none flex-col gap-1 p-0 text-base">
        {chord.fingers.map((finger) => (
          <li key={finger}>{finger}</li>
        ))}
      </ul>
    </div>
  );
}
