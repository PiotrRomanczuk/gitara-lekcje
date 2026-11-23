import type { ReactNode } from "react";

type Props = { label: string; className?: string; children: ReactNode };

/** Poziomo przewijany kontener tabeli: dostępny z klawiatury i nazwany dla czytnika ekranu. */
export function ScrollRegion({ label, className = "mb-6", children }: Props) {
  return (
    <div role="region" aria-label={label} tabIndex={0} className={`${className} overflow-x-auto`}>
      {children}
    </div>
  );
}
