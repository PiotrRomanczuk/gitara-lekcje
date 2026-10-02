type Props = { lines: readonly string[]; repeat?: number; className?: string };

/** Dekoracyjna tabulatura — powtarza riff, żeby wypełnić szerokość; ukryta przed czytnikami ekranu. */
export function TabStrip({ lines, repeat = 6, className = "" }: Props) {
  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden font-mono text-[13px] leading-4 whitespace-pre text-tab ${className}`}
    >
      {lines.map((line) => (
        <div key={line}>{line.slice(0, 2) + line.slice(2).repeat(repeat)}</div>
      ))}
    </div>
  );
}
