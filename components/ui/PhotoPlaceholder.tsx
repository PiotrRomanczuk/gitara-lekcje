type Props = {
  label: string;
  caption: React.ReactNode;
  tone?: "dark" | "light";
  className?: string;
};

/** Miejsce na prawdziwe zdjęcie — opis mówi, jakie ujęcie tu wstawić (potem zamień na next/image). */
export function PhotoPlaceholder({ label, caption, tone = "light", className = "" }: Props) {
  const isDark = tone === "dark";
  return (
    <div
      role="img"
      aria-label={label}
      className={`flex items-end justify-center p-5 ${isDark ? "placeholder-dark" : "placeholder-light border-2 border-ink"} ${className}`}
    >
      <span
        className={`px-3 py-2 text-center font-mono text-[13px] font-medium ${isDark ? "border border-paper text-paper" : "bg-paper"}`}
      >
        {caption}
      </span>
    </div>
  );
}
