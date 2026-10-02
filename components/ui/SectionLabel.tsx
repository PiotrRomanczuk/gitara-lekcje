import { label } from "@/lib/ui";

type Props = { num: string; children: React.ReactNode };

/** Numer sekcji jak próg gryfu: czerwony znacznik + etykieta mono. */
export function SectionLabel({ num, children }: Props) {
  return (
    <div className={`flex items-center gap-3 ${label}`}>
      <span className="bg-accent px-2 py-1 text-white">{num}</span>
      <span>{children}</span>
    </div>
  );
}
