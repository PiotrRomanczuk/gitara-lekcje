import Link from "next/link";
import { riffs } from "@/lib/content";
import { BOOKING_HREF, site } from "@/lib/site";
import { btn, label } from "@/lib/ui";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { TabStrip } from "@/components/ui/TabStrip";

export function YouthHero() {
  return (
    <section className="container-page pt-[clamp(24px,4vw,48px)]">
      <nav aria-label="Ścieżka" className="mb-5 font-mono text-[13px] font-medium text-ink-muted">
        <Link href="/">Strona główna</Link> / Lekcje dla młodzieży
      </nav>
      <div className="flex flex-wrap gap-[clamp(24px,4vw,56px)]">
        <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-[22px]">
          <div className={`flex items-center gap-3 ${label}`}>
            <span className="bg-accent px-2 py-1 text-white">{site.minAge}+</span>
            <span>Dla rodziców nastolatków</span>
          </div>
          <h1 className="m-0 font-display text-[clamp(56px,7vw,100px)] leading-[0.88] font-black text-balance uppercase">
            Lekcje gitary dla młodzieży — <span className="text-accent">{site.district}, {site.city}</span>
          </h1>
          <p className="m-0 max-w-[600px] text-[clamp(16px,1.5vw,20px)] leading-[1.55] text-pretty text-ink-muted">
            Indywidualne lekcje dla nastolatków od {site.minAge} lat. Utwory, których słuchają, krótkie zadania na każdy
            tydzień i notatka po każdej lekcji — cierpliwie i bez stresującej presji.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href={BOOKING_HREF} className={`${btn.primary} max-w-[420px] flex-auto`}>
              Umów pierwszą lekcję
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
            label="Zdjęcie nastolatka na lekcji"
            caption={<>ZDJĘCIE: nastolatek z gitarą elektryczną,<br />nauczyciel pokazuje chwyt (za zgodą rodzica)</>}
          />
        </div>
      </div>
      <TabStrip lines={riffs.youth} repeat={8} className="mt-[clamp(28px,4vw,48px)]" />
    </section>
  );
}
