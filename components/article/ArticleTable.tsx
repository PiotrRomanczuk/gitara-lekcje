import { ScrollRegion } from "@/components/ui/ScrollRegion";

const th = "px-3 py-2.5 font-mono text-[13px] font-medium uppercase first:pl-0 last:pr-0";

type Props = { head: string[]; rows: string[][]; caption?: string };

/** Prosta tabela porównawcza w treści artykułu; pierwsza kolumna pogrubiona, na wąskich ekranach przewijana w bok. */
export function ArticleTable({ head, rows, caption }: Props) {
  return (
    <ScrollRegion label={caption ?? head.filter(Boolean).join(", ")}>
      <table className="w-full min-w-[520px] border-collapse text-base leading-[1.5]">
        {caption && <caption className="mb-2 text-left font-mono text-[13px] text-ink-muted">{caption}</caption>}
        <thead>
          <tr className="border-b-2 border-ink text-left">
            {head.map((cell) => (
              <th key={cell} className={th}>{cell}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-b border-line align-top">
              {row.map((cell, i) => (
                <td key={i} className={`px-3 py-3 first:pl-0 last:pr-0 ${i === 0 ? "font-semibold" : ""}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </ScrollRegion>
  );
}
