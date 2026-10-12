import Link from "next/link";
import { guarantee, riffs } from "@/lib/content";
import { BOOKING_HREF, site } from "@/lib/site";
import { btn, label, riseDelay } from "@/lib/ui";
import { FreeSlotsNote } from "@/components/booking/FreeSlotsNote";
import { CountUp } from "@/components/ui/CountUp";
import { Photo } from "@/components/ui/Photo";
import { TabStrip } from "@/components/ui/TabStrip";

const { googleRating, prices } = site;
// Ocena z Google zastępuje pierwszy fakt, gdy tylko zostanie uzupełniona w lib/site.ts.
const facts = [
  googleRating.rating
    ? { value: `★ ${googleRating.rating}`, caption: `z Google (${googleRating.reviewCount} opinii)` }
    : { value: `${prices.single} zł`, caption: `za ${prices.lessonMinutes} minut` },
  { value: "3 mies.", caption: "pierwsze piosenki — z gwarancją" },
  { value: "M2", caption: "metro Szwedzka" },
];

export function Hero() {
  return (
    <section className="container-page pt-[clamp(24px,4vw,48px)]">
      <div className="flex flex-wrap items-stretch gap-[clamp(24px,4vw,56px)]">
        <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-[clamp(16px,2vw,24px)]">
          <div className={`motion-rise flex items-center gap-3 ${label}`}>
            <span className="bg-accent px-2 py-1 text-white">01</span>
            <span>Lekcje stacjonarne dla dorosłych na Pradze</span>
          </div>
          <h1 className="motion-nudge m-0 font-display text-display-1 font-black text-balance uppercase">
            Nauka gry na gitarze — <span className="text-accent">{site.district}, {site.city}</span>
          </h1>
          <p className="motion-rise m-0 max-w-[640px] text-[clamp(20px,2vw,26px)] leading-[1.3] font-semibold text-balance text-ink" style={riseDelay(120)}>
            {guarantee.promise}
          </p>
          <p
            className="motion-rise m-0 max-w-[600px] text-[clamp(16px,1.5vw,20px)] leading-[1.55] text-pretty text-ink-muted"
            style={riseDelay(200)}
          >
            Indywidualne lekcje dla dorosłych: od zera, po latach przerwy albo po utknięciu na YouTube. Plan pod Twoje
            ulubione piosenki i {site.practiceMinutes} minut ćwiczeń dziennie — z gwarancją efektu.
          </p>
          <div className="motion-rise flex flex-wrap items-center gap-x-6 gap-y-3" style={riseDelay(320)}>
            <Link href={BOOKING_HREF} className={`${btn.primary} max-w-[420px] flex-auto`}>
              Umów pierwszą lekcję
            </Link>
            <Link href="#cennik" className="flex min-h-11 items-center font-semibold underline underline-offset-4">
              Zobacz cennik i gwarancję →
            </Link>
          </div>
          <FreeSlotsNote className="motion-rise text-ink-muted" />
          <dl
            className="motion-rise m-0 mt-1 grid grid-cols-[repeat(3,minmax(0,max-content))] border-t-2 border-ink"
            style={riseDelay(440)}
          >
            {facts.map((fact, i) => (
              <div
                key={fact.caption}
                className={`flex flex-col pt-3 pr-[clamp(10px,2vw,28px)] ${i > 0 ? "border-l border-ink pl-[clamp(10px,2vw,28px)]" : ""}`}
              >
                <dt className="order-2 text-[clamp(12px,1vw,14px)] text-ink-muted">{fact.caption}</dt>
                <dd className="m-0 font-display text-[clamp(24px,2.6vw,36px)] font-black">
                  <CountUp value={fact.value} delayMs={500 + i * 120} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="flex min-h-[clamp(320px,44vw,600px)] max-w-[560px] flex-[1_1_380px] flex-col gap-4 bg-ink p-[clamp(14px,2.4vw,32px)]">
          <div
            aria-hidden="true"
            className="grid grid-cols-[1.3fr_1.15fr_1fr_.9fr] border-l-[3px] border-ink-soft font-mono text-[13px] font-medium text-ink-soft"
          >
            {["I", "II", "III", "IV"].map((fret) => (
              <span key={fret} className="border-r-2 border-[#8e8a7a] px-2.5 py-0.5">
                {fret}
              </span>
            ))}
          </div>
          <Photo
            src="/images/gitara-hero.jpg"
            alt="Dłonie na gitarze półpudłowej w ciemnym, bocznym świetle"
            sizes="(min-width: 900px) 500px, 100vw"
            position="30% 50%"
            isPriority
            className="motion-curtain min-h-[240px] flex-1"
          />
        </div>
      </div>
      <TabStrip lines={riffs.hero} className="mt-[clamp(28px,4vw,48px)]" />
    </section>
  );
}
