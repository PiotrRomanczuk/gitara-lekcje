import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { Photo } from "@/components/ui/Photo";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { articleList, articlePath } from "@/lib/articles";
import { breadcrumbSchema } from "@/lib/schema";
import { card } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Poradnik: nauka gry na gitarze",
  description:
    "Poradnik dla dorosłych, którzy zaczynają naukę gry na gitarze: jaka gitara na początek, ile ćwiczyć, łatwe piosenki, chwyt F, ceny lekcji w Warszawie.",
  alternates: { canonical: "/poradnik" },
};

export default function GuidePage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Strona główna", path: "/" }, { name: "Poradnik", path: "/poradnik" }])} />
      <Header />
      <main>
        <section className="container-page pt-[clamp(24px,4vw,48px)] pb-[clamp(56px,8vw,112px)]">
          <nav aria-label="Ścieżka" className="mb-5 font-mono text-[13px] font-medium text-ink-muted">
            <Link href="/">Strona główna</Link> / Poradnik
          </nav>
          <div className="motion-nudge flex max-w-[900px] flex-col gap-5">
            <SectionLabel num="✎">Poradnik</SectionLabel>
            <h1 className="m-0 font-display text-display-1 font-black text-balance uppercase">
              Nauka gry na gitarze — poradnik
            </h1>
            <p className="m-0 text-[clamp(17px,1.6vw,21px)] leading-[1.55] text-pretty text-ink-muted">
              Odpowiedzi na pytania, które najczęściej słyszę od uczniów i które najczęściej trafiają do Google.
            </p>
          </div>
          <div
            data-reveal-stagger
            className="mt-[clamp(32px,4vw,56px)] grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-6"
          >
            {articleList.map((article) => (
              <Link key={article.slug} href={articlePath(article)} className={`${card} no-underline hover:text-ink`}>
                <Photo
                  src={article.image.src}
                  alt={article.image.alt}
                  sizes="(min-width: 1100px) 360px, (min-width: 700px) 50vw, 100vw"
                  className="-mx-7 -mt-7 mb-1 aspect-[3/2] border-b-2 border-ink"
                />
                <span className="font-mono text-[13px] font-medium text-ink-muted">{article.readMinutes} min czytania</span>
                <h2 className="m-0 font-display text-[32px] leading-none font-black uppercase">{article.title}</h2>
                <p className="m-0 text-base leading-relaxed text-ink-muted">{article.description}</p>
                <span className="mt-auto font-semibold text-accent">Czytaj →</span>
              </Link>
            ))}
          </div>
        </section>
        <CtaBand />
      </main>
    </>
  );
}
