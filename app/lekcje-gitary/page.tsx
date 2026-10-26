import type { Metadata } from "next";
import Link from "next/link";
import { LessonsOverview } from "@/components/location/LessonsOverview";
import { LocationLinks } from "@/components/location/LocationLinks";
import { Header } from "@/components/layout/Header";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LOCATIONS_PATH } from "@/lib/locations";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Nauka gry na gitarze — dojazd z dzielnic, okolic i metra" },
  description: `Jak dojechać na lekcje gitary przy metrze Szwedzka: z Targówka, Białołęki, Pragi-Południe, Marek, Ząbek, Zielonki i z każdej stacji M1 i M2.`,
  alternates: { canonical: LOCATIONS_PATH },
};

export default function LocationsIndexPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Strona główna", path: "/" }, { name: "Dojazd", path: LOCATIONS_PATH }])} />
      <Header />
      <main>
        <section className="container-page flex flex-col gap-[clamp(32px,4vw,56px)] pt-[clamp(24px,4vw,48px)] pb-[clamp(56px,8vw,112px)]">
          <div className="motion-nudge flex max-w-[900px] flex-col gap-5">
            <nav aria-label="Ścieżka" className="font-mono text-[13px] font-medium text-ink-muted">
              <Link href="/">Strona główna</Link> / Dojazd
            </nav>
            <SectionLabel num="M2">Dojazd</SectionLabel>
            <h1 className="m-0 font-display text-display-1 font-black text-balance uppercase">
              Dojazd na lekcje gitary
            </h1>
            <p className="m-0 text-[clamp(17px,1.6vw,21px)] leading-[1.55] text-pretty text-ink-muted">
              Uczę w jednym miejscu: {site.address.street}, {site.district}, przy stacji metra Szwedzka. Wybierz, skąd
              jedziesz, a pokażę trasę, orientacyjny czas i odpowiem na pytania o dojazd.
            </p>
          </div>
          <LessonsOverview />
          <LocationLinks headingLevel="h2" />
        </section>
        <CtaBand />
      </main>
    </>
  );
}
