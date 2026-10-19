import Link from "next/link";
import { FaqList } from "@/components/ui/FaqList";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LOCATIONS_PATH, locationList, locationPath } from "@/lib/locations";
import { eastStops, transitFaq, westStops, type TransitStop } from "@/lib/transit";
import { h2, label } from "@/lib/ui";

function StopList({ title, stops }: { title: string; stops: TransitStop[] }) {
  return (
    <div className="flex flex-col">
      <h3 className={`m-0 border-b-2 border-ink pb-3 ${label}`}>{title}</h3>
      <ol className="m-0 flex list-none flex-col p-0">
        {stops.map((stop) => (
          <li key={stop.station} className="flex items-baseline justify-between gap-4 border-b border-line py-3">
            <span className="text-base leading-normal">
              {stop.station}
              {stop.note ? <span className="text-ink-muted"> — {stop.note}</span> : null}
            </span>
            <span className="flex-none font-mono text-[13px] font-medium uppercase">ok. {stop.minutes} min</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Dojazd metrem M2 z dzielnic prawobrzeżnych i centrum — własne FAQ (pytania trafiają do JSON-LD strony głównej). */
export function Transit() {
  return (
    <section id="dojazd" data-reveal className="container-page section-gap flex flex-col gap-[clamp(24px,3vw,40px)]">
      <div className="flex flex-col gap-4">
        <SectionLabel num="M2">Dojazd</SectionLabel>
        <h2 className={h2}>Dojazd metrem M2 — Szwedzka, kilka kroków od wyjścia</h2>
        <p className="m-0 max-w-[720px] text-[clamp(17px,1.5vw,20px)] leading-[1.5] text-ink-muted">
          Lekcje gitary prowadzę przy stacji Szwedzka, więc z Targówka, Bródna i Zacisza dojeżdżasz jedną linią, a z
          Pragi-Południe i Gocławia przez Dworzec Wileński. Czasy są orientacyjne: ok. 2 min na stację.
        </p>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-8">
        <StopList title="Ze wschodu: Targówek, Zacisze, Bródno" stops={eastStops} />
        <StopList title="Z zachodu: Praga, Śródmieście, Wola" stops={westStops} />
      </div>
      <nav aria-label="Dojazd z dzielnic i okolic" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-base">
        <Link href={LOCATIONS_PATH} className="font-semibold">Dojazd z Twojej okolicy →</Link>
        {locationList.map((location) => (
          <Link key={location.slug} href={locationPath(location)} className="flex min-h-11 items-center">
            {location.name}
          </Link>
        ))}
      </nav>
      <div className="flex">
        <FaqList items={transitFaq} />
      </div>
    </section>
  );
}
