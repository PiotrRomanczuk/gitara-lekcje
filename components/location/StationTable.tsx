import { m1Times, m2Times, MINUTES_PER_STOP, TRANSFER_MINUTES } from "@/lib/locations/metro";
import { label } from "@/lib/ui";

type Props = { line: "M1" | "M2" };

/** Pełna lista stacji linii z orientacyjnym czasem dojazdu do Szwedzkiej. */
export function StationTable({ line }: Props) {
  const stations = line === "M2" ? m2Times() : m1Times();
  const rule =
    line === "M2"
      ? `Ok. ${MINUTES_PER_STOP} min na stację, bez przesiadki.`
      : `Ok. ${MINUTES_PER_STOP} min na stację + ok. ${TRANSFER_MINUTES} min na przesiadkę na Świętokrzyskiej.`;
  return (
    <div className="flex flex-col gap-3">
      <table className="w-full border-collapse border-t-2 border-ink text-left">
        <thead>
          <tr className={`border-b-2 border-ink ${label}`}>
            <th scope="col" className="py-3 pr-4 font-medium">Stacja {line}</th>
            <th scope="col" className="py-3 pr-4 font-medium">Okolica</th>
            <th scope="col" className="py-3 text-right font-medium">Do Szwedzkiej</th>
          </tr>
        </thead>
        <tbody>
          {stations.map((station) => (
            <tr key={station.name} className="border-b border-line">
              <th scope="row" className="py-3 pr-4 text-base font-normal leading-normal">{station.name}</th>
              <td className="py-3 pr-4 text-[15px] text-ink-muted">{station.area}</td>
              <td className="py-3 text-right font-mono text-[13px] font-medium whitespace-nowrap uppercase">
                ok. {station.minutes} min
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="m-0 text-sm text-ink-muted">Czasy orientacyjne, nie z rozkładu jazdy. {rule}</p>
    </div>
  );
}
