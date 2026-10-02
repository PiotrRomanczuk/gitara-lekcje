import type { FaqItem } from "@/lib/content";

type Props = { items: FaqItem[]; openFirst?: boolean };

/** Natywne <details>: działa bez JS, a odpowiedzi są w HTML dla Google. */
export function FaqList({ items, openFirst = false }: Props) {
  return (
    <div className="min-w-0 flex-[2_1_560px] border-t-2 border-ink">
      {items.map((item, i) => (
        <details key={item.q} open={openFirst && i === 0} className="group border-b-2 border-ink">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-[clamp(17px,1.5vw,20px)] font-semibold hover:text-accent group-open:text-accent">
            <h3 className="m-0 text-[length:inherit] font-semibold">{item.q}</h3>
            <span
              aria-hidden="true"
              className="flex size-9 flex-none items-center justify-center border-2 border-ink font-mono text-[22px] text-ink"
            >
              <span className="group-open:hidden">+</span>
              <span className="hidden group-open:inline">−</span>
            </span>
          </summary>
          <p className="m-0 pr-14 pb-5 text-base leading-[1.65] text-pretty text-ink-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
