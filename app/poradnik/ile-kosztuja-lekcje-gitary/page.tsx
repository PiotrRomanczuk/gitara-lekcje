import type { Metadata } from "next";
import Link from "next/link";
import { ArticleEndCta, ArticleToc, InlineBookingCta, articleH2 } from "@/components/article/ArticleParts";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/ui/JsonLd";
import { TabStrip } from "@/components/ui/TabStrip";
import { riffs } from "@/lib/content";
import { articleSchema } from "@/lib/schema";
import { site } from "@/lib/site";

const PATH = "/poradnik/ile-kosztuja-lekcje-gitary";
const UPDATED = "2026-10-02";
const title = `Ile kosztują lekcje gitary w ${site.cityLocative}?`;
const description = `Porównanie cen lekcji indywidualnych, szkół muzycznych i lekcji online w ${site.cityLocative} w 2026 roku — i na co zwrócić uwagę poza ceną.`;

export const metadata: Metadata = { title, description, alternates: { canonical: PATH } };

const toc = [
  { id: "srednie-ceny", title: `Średnie ceny w ${site.cityLocative}` },
  { id: "od-czego-zalezy", title: "Od czego zależy cena" },
  { id: "online-czy-stacjonarnie", title: "Online czy stacjonarnie?" },
  { id: "jak-nie-przeplacic", title: "Jak nie przepłacić" },
];

const priceRows = [
  ["Nauczyciel prywatny", "[X–Y] zł", "45–60 min"],
  ["Szkoła muzyczna (prywatna)", "[X–Y] zł", "30–45 min"],
  ["Lekcje online", "[X–Y] zł", "45–60 min"],
  ["Zajęcia grupowe", "[X–Y] zł", "60 min"],
];
const th = "px-3 py-2.5 font-mono text-[13px] font-medium uppercase";

export default function PriceArticlePage() {
  return (
    <>
      <JsonLd data={articleSchema({ title, description, path: PATH, dateModified: UPDATED })} />
      <Header variant="article" />
      <main className="container-page pt-[clamp(24px,4vw,56px)] pb-[clamp(56px,8vw,112px)]">
        <nav aria-label="Ścieżka" className="mb-5 font-mono text-[13px] font-medium text-ink-muted">
          <Link href="/">Strona główna</Link> / Poradnik
        </nav>
        <header className="flex max-w-[900px] flex-col gap-5 border-b-2 border-ink pb-[clamp(28px,4vw,48px)]">
          <h1 className="m-0 font-display text-[clamp(48px,6.4vw,92px)] leading-[0.9] font-black text-balance uppercase">
            {title}
          </h1>
          <p className="m-0 text-[clamp(17px,1.6vw,21px)] leading-[1.55] text-pretty text-ink-muted">{description}</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[13px] font-medium text-ink-muted">
            <span>{site.teacherName}</span>
            <span>Aktualizacja: {UPDATED}</span>
            <span>6 min czytania</span>
          </div>
        </header>
        <div className="flex flex-col-reverse gap-[clamp(32px,5vw,80px)] pt-[clamp(28px,4vw,48px)] desk:flex-row desk:items-start">
          <article className="min-w-0 max-w-[700px] desk:flex-[1_1_560px] text-[clamp(17px,1.3vw,19px)] leading-[1.75]">
            <p className="mt-0 mb-6 text-pretty">
              Ceny lekcji gitary w {site.cityLocative} różnią się nawet dwukrotnie. Zależą od formy zajęć, doświadczenia
              nauczyciela i tego, co dostajesz poza samą godziną lekcji.
            </p>
            <h2 id="srednie-ceny" className={articleH2}>{toc[0].title}</h2>
            <div className="mb-6 overflow-x-auto">
              <table className="w-full min-w-[420px] border-collapse text-base leading-[1.4]">
                <thead>
                  <tr className="border-b-2 border-ink text-left">
                    <th className={`${th} pl-0`}>Forma</th>
                    <th className={th}>Cena / lekcja</th>
                    <th className={`${th} pr-0`}>Czas</th>
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map(([form, price, time]) => (
                    <tr key={form} className="border-b border-line">
                      <td className="py-3 pr-3">{form}</td>
                      <td className="p-3">{price}</td>
                      <td className="py-3 pl-3">{time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h2 id="od-czego-zalezy" className={articleH2}>{toc[1].title}</h2>
            <p className="mt-0 mb-4">[Akapit: doświadczenie nauczyciela, dzielnica, długość lekcji, dojazd do ucznia.]</p>
            <ul className="mt-0 mb-6 flex list-disc flex-col gap-2 pl-[22px]">
              <li>Długość lekcji: 30, 45 czy 60 minut.</li>
              <li>Pakiet miesięczny zamiast pojedynczych lekcji.</li>
              <li>Materiały i kontakt między lekcjami.</li>
            </ul>
            <InlineBookingCta />
            <h2 id="online-czy-stacjonarnie" className={articleH2}>Lekcje online czy stacjonarne?</h2>
            <p className="mt-0 mb-6">
              [Akapit: dla początkujących stacjonarnie łatwiej poprawić ułożenie dłoni i postawę; online sprawdza się
              przy bardziej zaawansowanych.]
            </p>
            <blockquote className="my-8 border-l-4 border-accent pl-5 text-[clamp(19px,1.6vw,22px)] leading-[1.55]">
              „[Cytat ucznia lub własna obserwacja, 1–2 zdania.]”
            </blockquote>
            <h2 id="jak-nie-przeplacic" className={articleH2}>{toc[3].title}</h2>
            <ol className="mt-0 mb-6 flex list-decimal flex-col gap-2 pl-[22px]">
              <li>Sprawdź, czy cena jest podana na stronie.</li>
              <li>Umów lekcję próbną, zanim kupisz pakiet.</li>
              <li>Zapytaj o zasady odwoływania lekcji.</li>
            </ol>
            <TabStrip lines={riffs.pricing} repeat={3} className="my-12 text-xs leading-[15px]" />
            <ArticleEndCta />
          </article>
          <ArticleToc entries={toc} />
        </div>
      </main>
    </>
  );
}
