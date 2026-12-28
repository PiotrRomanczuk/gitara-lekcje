import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LOCATIONS_PATH, locationPath, type LocationMeta } from "@/lib/locations";
import { locationServiceSchema } from "@/lib/locations/schema";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { BOOKING_HREF, site } from "@/lib/site";
import { btn, h2, label } from "@/lib/ui";
import { LocationLinks } from "./LocationLinks";
import { StationTable } from "./StationTable";

const [weekdays] = site.openingHours;
const facts = [
  { term: "Adres", value: `${site.address.street}, ${site.district} — ${site.address.transit}` },
  { term: "Godziny", value: `Pon.–pt. ${weekdays.opens}–${weekdays.closes}, weekend według kalendarza` },
  { term: "Cena", value: `${site.prices.single} zł / ${site.prices.lessonMinutes} min, indywidualnie` },
];

/** Strona dojazdowa dla dzielnicy, miejscowości albo linii metra. */
export function LocationPage({ location }: { location: LocationMeta }) {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Strona główna", path: "/" },
          { name: "Dojazd", path: LOCATIONS_PATH },
          { name: location.name, path: locationPath(location) },
        ])}
      />
      <JsonLd data={faqSchema(location.faq)} />
      <JsonLd data={locationServiceSchema(location, locationPath(location))} />
      <Header />
      <main>
        <section className="container-page flex flex-col gap-[22px] pt-[clamp(24px,4vw,48px)] pb-[clamp(32px,5vw,64px)]">
          <nav aria-label="Ścieżka" className="font-mono text-[13px] font-medium text-ink-muted">
            <Link href="/">Strona główna</Link> / <Link href={LOCATIONS_PATH}>Dojazd</Link> / {location.name}
          </nav>
          <h1 className="motion-nudge m-0 max-w-[1000px] font-display text-[clamp(44px,6vw,88px)] leading-[0.9] font-black text-balance uppercase">
            {location.h1}
          </h1>
          <p className="m-0 max-w-[720px] text-[clamp(17px,1.6vw,21px)] leading-[1.55] text-pretty text-ink-muted">
            {location.lead}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href={BOOKING_HREF} className={btn.primary}>Umów pierwszą lekcję</Link>
            <Link href="/#cennik" className={btn.secondary}>Zobacz cennik</Link>
          </div>
          <dl className="m-0 flex max-w-[720px] flex-col border-t-2 border-ink">
            {facts.map((row) => (
              <div key={row.term} className="grid grid-cols-[100px_1fr] gap-4 border-b border-line py-3">
                <dt className="pt-0.5 font-mono text-[13px] font-medium uppercase">{row.term}</dt>
                <dd className="m-0 text-base leading-normal">{row.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {location.about ? (
          <section className="container-page section-gap flex flex-col gap-4">
            <h2 className={h2}>Lekcje {site.districtLocative}</h2>
            {location.about.map((paragraph) => (
              <p key={paragraph} className="m-0 max-w-[720px] text-[clamp(17px,1.5vw,20px)] leading-[1.6] text-ink-muted">
                {paragraph}
              </p>
            ))}
          </section>
        ) : null}

        <section className="container-page section-gap flex flex-col gap-[clamp(24px,3vw,40px)]">
          <div className="flex flex-col gap-4">
            <SectionLabel num="01">Trasa</SectionLabel>
            <h2 className={h2}>Jak dojechać</h2>
          </div>
          <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-6 p-0">
            {location.route.map((step, i) => (
              <li key={step.title} className="flex flex-col gap-2 border-t-2 border-ink pt-4">
                <span className={`${label} text-accent`}>Krok {i + 1}</span>
                <h3 className="m-0 text-xl font-semibold">{step.title}</h3>
                <p className="m-0 text-base leading-[1.6] text-ink-muted">{step.text}</p>
              </li>
            ))}
          </ol>
          {location.line ? <StationTable line={location.line} /> : null}
          <p className="m-0 text-base text-ink-muted">
            <span className={label}>Obejmuje: </span>
            {location.areas.join(" · ")}
          </p>
        </section>

        <section className="container-page section-gap flex flex-wrap gap-[clamp(24px,4vw,72px)]">
          <div className="flex flex-[1_1_300px] flex-col gap-4">
            <SectionLabel num="02">FAQ</SectionLabel>
            <h2 className={h2}>Pytania o dojazd</h2>
          </div>
          <FaqList items={location.faq} openFirst />
        </section>

        <section className="container-page section-gap flex flex-col gap-[clamp(24px,3vw,40px)]">
          <div className="flex flex-col gap-4">
            <SectionLabel num="03">Inne trasy</SectionLabel>
            <h2 className={h2}>Dojazd z innych miejsc</h2>
          </div>
          <LocationLinks currentSlug={location.slug} />
        </section>
        <CtaBand />
      </main>
    </>
  );
}
