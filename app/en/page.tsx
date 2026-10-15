import type { Metadata } from "next";
import Link from "next/link";
import { BookingCalendar } from "@/components/booking/BookingCalendar";
import { EnHero } from "@/components/en/EnHero";
import { EnLocation, EnPricing } from "@/components/en/EnSections";
import { Header } from "@/components/layout/Header";
import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { EN_PATH, enFaq, enMeta } from "@/lib/en";
import { enArticleList, enArticlePath } from "@/lib/en-articles";
import { faqSchema, localBusinessSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import { h2, label } from "@/lib/ui";

export const metadata: Metadata = {
  title: { absolute: enMeta.title },
  description: enMeta.description,
  alternates: { canonical: EN_PATH, languages: { pl: "/", en: EN_PATH, "x-default": "/" } },
  openGraph: { locale: "en_GB", title: enMeta.title, description: enMeta.description, url: EN_PATH },
  twitter: { title: enMeta.title, description: enMeta.description },
};

/** Strona dla obcokrajowców: <html lang> jest w layoucie (pl), więc treść ma własne lang="en". */
export default function EnglishPage() {
  return (
    <div lang="en">
      <JsonLd data={localBusinessSchema()} />
      <JsonLd data={faqSchema(enFaq)} />
      <Header variant="en" />
      <main>
        <EnHero />
        <EnPricing />
        <EnLocation />
        <section id="faq" className="container-page section-gap flex flex-wrap gap-[clamp(24px,4vw,72px)]">
          <div className="flex flex-[1_1_300px] flex-col gap-4">
            <SectionLabel num="03">FAQ</SectionLabel>
            <h2 className={h2}>Questions</h2>
            <p className="m-0 text-base text-ink-muted">
              Full lesson terms (Polish): <Link href="/regulamin">regulamin</Link>.
            </p>
          </div>
          <FaqList items={enFaq} openFirst />
        </section>
        <section id="guides" className="container-page section-gap flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <SectionLabel num="✎">Guides</SectionLabel>
            <h2 className={h2}>Guides in English</h2>
          </div>
          <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-6 p-0">
            {enArticleList.map((article) => (
              <li key={article.slug} className="flex flex-col gap-2 border-t-2 border-ink pt-4">
                <Link href={enArticlePath(article)} className="text-xl font-semibold">{article.title}</Link>
                <p className="m-0 text-base text-ink-muted">{article.description}</p>
              </li>
            ))}
          </ul>
        </section>
        <section id="booking" className="mt-[clamp(56px,8vw,112px)] bg-ink text-paper">
          <div className="container-page band-pad flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <SectionLabel num="04">Booking</SectionLabel>
              <h2 className="m-0 font-display text-display-cta font-black uppercase">Let&apos;s play your first song</h2>
              <p className="m-0 max-w-[620px] text-lg leading-[1.55] text-ink-soft">
                Pick a time for your first lesson ({site.prices.lessonMinutes} min, {site.prices.single} PLN,{" "}
                {site.address.street}). Mention in the form that you&apos;d like the lesson in English.
              </p>
            </div>
            <BookingCalendar />
            {site.phoneHref && (
              <p className={`m-0 ${label} text-xs text-ink-soft`}>
                Prefer to call or text?{" "}
                <a href={site.phoneHref} className="text-paper underline">+48 {site.phoneDisplay}</a>
              </p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
