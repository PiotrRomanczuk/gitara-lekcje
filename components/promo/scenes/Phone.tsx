import type { ReactNode } from "react";
import { C, FD, FM, FS, M, cl } from "../motion";

type RowOpts = { dashed?: boolean; border?: string; extra?: ReactNode };

function Row({ title, chip, opts = {} }: { title: string; chip: ReactNode; opts?: RowOpts }) {
  return (
    <div
      style={{
        position: "relative",
        background: "#fff",
        border: `2.5px ${opts.dashed ? "dashed" : "solid"} ${opts.border ?? C.ink}`,
        padding: "14px 14px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        font: `600 20px ${FS}`,
        color: opts.dashed ? C.muted : C.ink,
      }}
    >
      {title}
      {chip}
      {opts.extra}
    </div>
  );
}

function Chip({ text, bg, fg = "#fff", sy = 1 }: { text: string; bg: string; fg?: string; sy?: number }) {
  return (
    <span style={{ font: `500 14px ${FM}`, background: bg, color: fg, padding: "4px 8px", transform: `scaleY(${sy.toFixed(3)})`, display: "inline-block" }}>
      {text}
    </span>
  );
}

const caption = { font: `500 14px ${FM}`, letterSpacing: "0.08em", color: C.muted } as const;

/** Telefon z aplikacją Strummy; na FL (raz taktu) Wonderwall obraca się z ĆWICZĘ na GRAM. */
export function Phone({ T, FL }: { T: number; FL: number }) {
  const fp = M.enter(T, FL, 0.3), roll = M.spring(T, FL, 2, 8), rp = M.enter(T, FL, 0.7);
  const bar = (2 + cl(roll, 0, 1.2)) / 5;
  const practising = fp < 0.5;
  const ring = T >= FL && (
    <span
      style={{
        position: "absolute",
        inset: -4,
        border: `3px solid ${C.accent}`,
        opacity: 1 - rp,
        transform: `scale(${(1 + 0.14 * rp).toFixed(3)}, ${(1 + 0.5 * rp).toFixed(3)})`,
      }}
    />
  );
  return (
    <div style={{ width: 440, height: 900, background: C.deep, borderRadius: 60, padding: 14, boxSizing: "border-box", boxShadow: `14px 14px 0 ${C.accent}`, border: "3px solid #2b4a40" }}>
      <div
        style={{
          height: "100%",
          background: C.raised,
          borderRadius: 46,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          gap: 14,
          padding: "0 20px",
          boxSizing: "border-box",
          color: C.ink,
        }}
      >
        <div style={{ height: 44, display: "flex", justifyContent: "center", alignItems: "center" }}>
          <span style={{ width: 110, height: 28, background: C.deep, borderRadius: 16 }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span style={{ font: `900 40px ${FD}` }}>STRUMMY</span>
          <span style={{ font: `500 15px ${FM}`, color: C.muted }}>Marek · 38 lat</span>
        </div>
        <div style={{ border: `2.5px solid ${C.ink}`, padding: 16, display: "flex", flexDirection: "column", gap: 8 }}>
          <span style={caption}>GRASZ JUŻ</span>
          <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
            <span style={{ display: "inline-block", height: 90, overflow: "hidden", font: `900 100px/90px ${FD}` }}>
              <span style={{ display: "block", transform: `translateY(${(-cl(roll, 0, 1) * 130).toFixed(1)}px)` }}>
                <span style={{ display: "block", height: 130 }}>2</span>
                <span style={{ display: "block", color: C.accent }}>3</span>
              </span>
            </span>
            <span style={{ font: `900 38px ${FD}` }}>PIOSENKI</span>
          </div>
          <div style={{ height: 14, background: C.line }}>
            <div style={{ height: "100%", background: C.ink, transform: `scaleX(${bar.toFixed(4)})`, transformOrigin: "left" }} />
          </div>
        </div>
        <span style={caption}>TWOJE PIOSENKI</span>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <Row title="Riptide" chip={<Chip text="GRAM" bg={C.ink} fg={C.paper} />} />
          <Row title="Seven Nation Army" chip={<Chip text="GRAM" bg={C.ink} fg={C.paper} />} />
          <Row
            title="Wonderwall"
            chip={
              <Chip
                text={practising ? "ĆWICZĘ" : "GRAM"}
                bg={practising ? C.accent : C.ink}
                fg={practising ? "#fff" : C.paper}
                sy={Math.abs(Math.cos(Math.PI * fp))}
              />
            }
            opts={{ border: practising ? C.accent : C.ink, extra: ring }}
          />
          <Row
            title="Smells Like Teen Spirit"
            chip={<span style={{ font: `500 14px ${FM}`, border: `1.5px solid ${C.muted}`, padding: "3px 7px" }}>NASTĘPNA</span>}
            opts={{ dashed: true, border: "#8e8a7a" }}
          />
        </div>
        <div style={{ background: C.ink, color: C.paper, padding: 16, display: "flex", flexDirection: "column", gap: 8 }}>
          <span style={{ font: `500 13px ${FM}`, letterSpacing: "0.08em", color: C.hl }}>NOTATKA Z LEKCJI</span>
          <span style={{ font: `400 17px/1.45 ${FS}` }}>Bicie w Wonderwall już równo. Teraz przejście do refrenu, 80 BPM.</span>
        </div>
      </div>
    </div>
  );
}
