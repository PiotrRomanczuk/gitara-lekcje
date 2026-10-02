import type { Metadata } from "next";
import { KidsHero } from "@/components/kids/KidsHero";
import { KidsPricing } from "@/components/kids/KidsPricing";
import { FirstLesson, Motivation, Safety } from "@/components/kids/KidsSections";
import { Header } from "@/components/layout/Header";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { kidsFaq } from "@/lib/content";
import { faqSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import { h2 } from "@/lib/ui";

export const metadata: Metadata = {
  title: `Lekcje gitary dla dzieci — ${site.district}, ${site.city}`,
  description: `Lekcje gitary dla dzieci od ${site.minAge} lat w ${site.district}. Rodzic może zostać na lekcji, notatka po każdych zajęciach, darmowa lekcja próbna.`,
  alternates: { canonical: "/lekcje-gitary-dla-dzieci" },
};

export default function KidsPage() {
  return (
    <>
      <JsonLd data={faqSchema(kidsFaq)} />
      <Header />
      <main>
        <KidsHero />
        <Safety />
        <Motivation />
        <FirstLesson />
        <KidsPricing />
        <section id="faq" className="container-page band-pad flex flex-wrap gap-[clamp(24px,4vw,72px)]">
          <div className="flex flex-[1_1_300px] flex-col gap-4">
            <SectionLabel num="06">FAQ dla rodziców</SectionLabel>
            <h2 className={h2}>Pytania rodziców</h2>
          </div>
          <FaqList items={kidsFaq} />
        </section>
        <CtaBand />
      </main>
    </>
  );
}
