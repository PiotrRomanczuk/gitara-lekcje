import type { Metadata } from "next";
import Link from "next/link";
import { ArticleToc } from "@/components/article/ArticleParts";
import { PriceArticleBody } from "@/components/article/PriceArticleBody";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/ui/JsonLd";
import { articleSchema } from "@/lib/schema";
import { ARTICLE_PATH, site } from "@/lib/site";

const UPDATED = "2026-10-02";
const title = `Ile kosztują lekcje gitary w ${site.cityLocative}?`;
const description = `Aktualne ceny lekcji gitary w ${site.cityLocative} (2026): nauczyciele prywatni, korepetytorzy i kursy online — i na co zwrócić uwagę poza ceną.`;

export const metadata: Metadata = { title, description, alternates: { canonical: ARTICLE_PATH } };

const toc = [
  { id: "srednie-ceny", title: `Średnie ceny w ${site.cityLocative}` },
  { id: "od-czego-zalezy", title: "Od czego zależy cena" },
  { id: "online-czy-stacjonarnie", title: "Online czy stacjonarnie?" },
  { id: "jak-nie-przeplacic", title: "Jak nie przepłacić" },
];

export default function PriceArticlePage() {
  return (
    <>
      <JsonLd data={articleSchema({ title, description, path: ARTICLE_PATH, dateModified: UPDATED })} />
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
            <span>4 min czytania</span>
          </div>
        </header>
        <div className="flex flex-col-reverse gap-[clamp(32px,5vw,80px)] pt-[clamp(28px,4vw,48px)] desk:flex-row desk:items-start">
          <PriceArticleBody toc={toc} />
          <ArticleToc entries={toc} />
        </div>
      </main>
    </>
  );
}
