import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { TabStrip } from "@/components/ui/TabStrip";
import { riffs } from "@/lib/content";
import { EN_BOOKING_HREF, enFacts } from "@/lib/en";
import { site } from "@/lib/site";
import { btn, label } from "@/lib/ui";

export function EnHero() {
  return (
    <section className="container-page pt-[clamp(24px,4vw,48px)]">
      <div className="flex flex-wrap items-stretch gap-[clamp(24px,4vw,56px)]">
        <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-[clamp(16px,2vw,24px)]">
          <div className={`motion-rise flex items-center gap-3 ${label}`}>
            <span className="bg-accent px-2 py-1 text-white">EN</span>
            <span>In-person lessons for adults in Warsaw</span>
          </div>
          <h1 className="motion-nudge m-0 font-display text-display-1 font-black text-balance uppercase">
            Guitar lessons in Warsaw — <span className="text-accent">in English</span>
          </h1>
          <p className="m-0 max-w-[640px] text-[clamp(20px,2vw,26px)] leading-[1.3] font-semibold text-balance">
            Your first songs in 3 months — even if you have never held a guitar.
          </p>
          <p className="m-0 max-w-[600px] text-[clamp(16px,1.5vw,20px)] leading-[1.55] text-pretty text-ink-muted">
            One-to-one lessons with {site.teacherName} on Szwedzka Street in {site.district} (Praga North, on the east bank
            of the Vistula), a few steps from Metro M2 Szwedzka. For beginners, people coming back after a break, and anyone stuck on YouTube tutorials.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href={EN_BOOKING_HREF} className={`${btn.primary} max-w-[420px] flex-auto`}>
              Book your first lesson
            </Link>
            <Link href="#pricing" className="flex min-h-11 items-center font-semibold underline underline-offset-4">
              Prices and guarantee →
            </Link>
          </div>
          <dl className="m-0 mt-1 grid grid-cols-[repeat(3,minmax(0,max-content))] border-t-2 border-ink">
            {enFacts.map((fact, i) => (
              <div
                key={fact.caption}
                className={`flex flex-col pt-3 pr-[clamp(10px,2vw,28px)] ${i > 0 ? "border-l border-ink pl-[clamp(10px,2vw,28px)]" : ""}`}
              >
                <dt className="order-2 text-[clamp(12px,1vw,14px)] text-ink-muted">{fact.caption}</dt>
                <dd className="m-0 font-display text-[clamp(24px,2.6vw,36px)] font-black">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="flex min-h-[clamp(320px,44vw,600px)] max-w-[560px] flex-[1_1_380px] bg-ink p-[clamp(14px,2.4vw,32px)]">
          <Photo
            src="/images/gitara-hero.jpg"
            alt="Hands on a semi-hollow guitar in dark side light"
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
