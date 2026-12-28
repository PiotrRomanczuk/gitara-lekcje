import { site } from "@/lib/site";
import { h2 } from "@/lib/ui";
import { Photo } from "@/components/ui/Photo";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { MapEmbed } from "./MapEmbed";

const details = [
  { term: "Adres", value: `${site.address.street}, ${site.district}, ${site.city}` },
  { term: "Dojazd", value: site.address.transit },
  { term: "Parking", value: site.address.parking },
].filter((row) => row.value);

export function Location() {
  return (
    <section data-reveal className="container-page section-gap flex flex-col gap-[clamp(24px,3vw,40px)]">
      <div className="flex flex-col gap-4">
        <SectionLabel num="07">Gdzie</SectionLabel>
        <h2 className={h2}>Lekcje gitary {site.districtLocative}, przy metrze Szwedzka</h2>
        <p className="m-0 max-w-[720px] text-[clamp(17px,1.5vw,20px)] leading-[1.5] text-ink-muted">
          Uczę stacjonarnie przy {site.address.streetLocative}, kilka kroków od stacji metra M2. Dojazd z Pragi, Targówka,
          Bródna i Śródmieścia bez przesiadek — w tygodniu lekcje po pracy od 18:30, w weekend według kalendarza.
        </p>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-6">
        <MapEmbed />
        <div className="flex flex-col gap-5">
          <dl className="m-0 flex flex-col border-t-2 border-ink">
            {details.map((row) => (
              <div key={row.term} className="grid grid-cols-[110px_1fr] gap-4 border-b border-line py-3.5">
                <dt className="pt-0.5 font-mono text-[13px] font-medium uppercase">{row.term}</dt>
                <dd className="m-0 text-base leading-normal">{row.value}</dd>
              </div>
            ))}
          </dl>
          <Photo
            src="/images/wzmacniacz.jpg"
            alt="Lampowy wzmacniacz gitarowy"
            sizes="(min-width: 900px) 600px, 100vw"
            position="50% 40%"
            className="min-h-[200px] flex-1 border-2 border-ink"
          />
        </div>
      </div>
    </section>
  );
}
