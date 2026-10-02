type Props = { lines: readonly string[]; repeat?: number; className?: string };

/**
 * Dekoracyjna tabulatura przewijana w pętli jak w odtwarzaczu tabów, z czerwoną kreską „tu gramy”.
 * Nazwy strun (e|, B|…) stoją w miejscu; riff jest powtórzony, a pętla przesuwa go o jedną długość
 * (w jednostkach ch — font monospace), więc przejście jest niewidoczne. Ukryta przed czytnikami ekranu.
 */
export function TabStrip({ lines, repeat = 6, className = "" }: Props) {
  const unitLength = lines[0].length - 2;
  const style = { "--unit": `${unitLength}ch`, "--tab-duration": `${unitLength / 3}s` } as React.CSSProperties;

  return (
    <div
      aria-hidden="true"
      className={`motion-tab-wrap relative flex overflow-hidden font-mono text-[13px] leading-4 whitespace-pre text-tab ${className}`}
    >
      <div className="relative z-10 flex-none bg-paper">
        {lines.map((line) => (
          <div key={line}>{line.slice(0, 2)}</div>
        ))}
      </div>
      <div className="min-w-0 flex-1 overflow-hidden">
        <div className="motion-tab" style={style}>
          {lines.map((line) => (
            <div key={line}>{line.slice(2).repeat(repeat + 1)}</div>
          ))}
        </div>
      </div>
      <span className="pointer-events-none absolute inset-y-0 left-[28%] w-0.5 bg-accent/70" />
    </div>
  );
}
