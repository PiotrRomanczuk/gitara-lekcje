import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { YouthHero } from "@/components/youth/YouthHero";
import { YouthPricing } from "@/components/youth/YouthPricing";
import { FirstLesson, ForParents, Motivation } from "@/components/youth/YouthSections";
import { youthFaq } from "@/lib/content";
import { faqSchema } from "@/lib/schema";
import { site, YOUTH_PATH } from "@/lib/site";
import { h2 } from "@/lib/ui";

export const metadata: Metadata = {
  title: `Nauka gry na gitarze dla młodzieży — ${site.district}, ${site.city}`,
  description: `Lekcje gitary dla nastolatków od ${site.minAge} lat ${site.districtLocative}. ${site.prices.single} zł za 60 minut, notatka po każdej lekcji, bez stresu i presji.`,
  alternates: { canonical: YOUTH_PATH },
};

export default function YouthPage() {
  return (
    <>
      <JsonLd data={faqSchema(youthFaq)} />
      <Header />
      <main>
        <YouthHero />
        <ForParents />
        <Motivation />
        <FirstLesson />
        <YouthPricing />
        <section id="faq" className="container-page band-pad flex flex-wrap gap-[clamp(24px,4vw,72px)]">
          <div className="flex flex-[1_1_300px] flex-col gap-4">
            <SectionLabel num="06">FAQ dla rodziców</SectionLabel>
            <h2 className={h2}>Pytania rodziców</h2>
          </div>
          <FaqList items={youthFaq} />
        </section>
        <CtaBand />
      </main>
    </>
  );
}
