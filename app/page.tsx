import type { Metadata } from "next";
import { About } from "@/components/home/About";
import { Booking } from "@/components/home/Booking";
import { ForWhom } from "@/components/home/ForWhom";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Location } from "@/components/home/Location";
import { Pricing } from "@/components/home/Pricing";
import { Reviews } from "@/components/home/Reviews";
import { ReviewsCta } from "@/components/home/ReviewsCta";
import { Transit } from "@/components/home/Transit";
import { Header } from "@/components/layout/Header";
import { RelatedArticles } from "@/components/article/RelatedArticles";
import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TabStrip } from "@/components/ui/TabStrip";
import { homeFaq, riffs } from "@/lib/content";
import { EN_PATH } from "@/lib/en";
import { courseSchema, faqSchema, localBusinessSchema, organizationSchema } from "@/lib/schema";
import { transitFaq } from "@/lib/transit";
import { h2 } from "@/lib/ui";

export const metadata: Metadata = {
  alternates: { canonical: "/", languages: { pl: "/", en: EN_PATH, "x-default": "/" } },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationSchema()} />
      <JsonLd data={localBusinessSchema()} />
      <JsonLd data={faqSchema([...homeFaq, ...transitFaq])} />
      <JsonLd data={courseSchema()} />
      <Header />
      <main>
        <Hero />
        <ForWhom />
        <HowItWorks />
        <Pricing />
        <div className="container-page section-gap">
          <TabStrip lines={riffs.pricing} />
        </div>
        <About />
        <Reviews />
        <ReviewsCta />
        <Location />
        <Transit />
        <section id="faq" data-reveal className="container-page section-gap flex flex-wrap gap-[clamp(24px,4vw,72px)]">
          <div className="flex flex-[1_1_300px] flex-col gap-4">
            <SectionLabel num="08">FAQ</SectionLabel>
            <h2 className={h2}>Częste pytania</h2>
            <RelatedArticles heading="Więcej w poradniku" />
          </div>
          <FaqList items={homeFaq} openFirst />
        </section>
        <Booking />
      </main>
    </>
  );
}
