import Link from "next/link";
import { riffs } from "@/lib/content";
import { BOOKING_HREF, site } from "@/lib/site";
import { btn, label } from "@/lib/ui";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { TabStrip } from "@/components/ui/TabStrip";

export function KidsHero() {
  return (
    <section className="container-page pt-[clamp(24px,4vw,48px)]">
      <nav aria-label="Ścieżka" className="mb-5 font-mono text-[13px] font-medium text-ink-muted">
        <Link href="/">Strona główna</Link> / Lekcje dla dzieci
      </nav>
      <div className="flex flex-wrap gap-[clamp(24px,4vw,56px)]">
        <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-[22px]">
          <div className={`flex items-center gap-3 ${label}`}>
            <span className="bg-accent px-2 py-1 text-white">7–15</span>
            <span>Dla rodziców</span>
          </div>
          <h1 className="m-0 font-display text-[clamp(56px,7vw,100px)] leading-[0.88] font-black text-balance uppercase">
            Lekcje gitary dla dzieci — <span className="text-accent">{site.district}, {site.city}</span>
          </h1>
          <p className="m-0 max-w-[600px] text-[clamp(16px,1.5vw,20px)] leading-[1.55] text-pretty text-ink-muted">
            Indywidualne lekcje dla dzieci od {site.minAge} lat. Piosenki, które dziecko zna, krótkie zadania na każdy
            tydzień i notatka dla rodzica po każdej lekcji.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href={BOOKING_HREF} className={`${btn.primary} max-w-[420px] flex-auto`}>
              Umów darmową lekcję próbną
            </Link>
            <Link href="#cennik" className={btn.secondary}>
              Zobacz cennik
            </Link>
          </div>
        </div>
        <div className="flex min-h-[clamp(300px,36vw,500px)] max-w-[520px] flex-[1_1_360px] bg-ink p-[clamp(14px,2vw,28px)]">
          <PhotoPlaceholder
            tone="dark"
            className="flex-1"
            label="Zdjęcie dziecka na lekcji"
            caption={<>ZDJĘCIE: dziecko z gitarą 3/4,<br />nauczyciel pokazuje chwyt (za zgodą rodzica)</>}
          />
        </div>
      </div>
      <TabStrip lines={riffs.kids} repeat={8} className="mt-[clamp(28px,4vw,48px)]" />
    </section>
  );
}
