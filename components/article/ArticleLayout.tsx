import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/ui/JsonLd";
import { Photo } from "@/components/ui/Photo";
import { articlePath, type ArticleMeta } from "@/lib/articles";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import { ArticleLocations } from "./ArticleLocations";
import { ArticleToc, type TocEntry } from "./ArticleParts";
import { RelatedArticles } from "./RelatedArticles";

type Props = { article: ArticleMeta; toc: TocEntry[]; children: React.ReactNode };

/** Wspólny układ artykułu: ścieżka, nagłówek, treść + przyklejony spis treści, powiązane artykuły. */
export function ArticleLayout({ article, toc, children }: Props) {
  const path = articlePath(article);
  const breadcrumbs = [
    { name: "Strona główna", path: "/" },
    { name: "Poradnik", path: "/poradnik" },
    { name: article.title, path },
  ];
  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <JsonLd
        data={articleSchema({
          title: article.title,
          description: article.description,
          path,
          dateModified: article.updated,
          image: article.image.src,
        })}
      />
      <Header variant="article" />
      <main className="container-page pt-[clamp(24px,4vw,56px)] pb-[clamp(56px,8vw,112px)]">
        <nav aria-label="Ścieżka" className="mb-5 font-mono text-[13px] font-medium text-ink-muted">
          <Link href="/">Strona główna</Link> / <Link href="/poradnik">Poradnik</Link>
        </nav>
        <header className="motion-nudge flex max-w-[900px] flex-col gap-5 border-b-2 border-ink pb-[clamp(28px,4vw,48px)]">
          <h1 className="m-0 font-display text-[clamp(44px,6vw,88px)] leading-[0.9] font-black text-balance uppercase">
            {article.title}
          </h1>
          <p className="m-0 text-[clamp(17px,1.6vw,21px)] leading-[1.55] text-pretty text-ink-muted">
            {article.description}
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[13px] font-medium text-ink-muted">
            <span>{site.teacherName}</span>
            <span>Aktualizacja: {article.updated}</span>
            <span>{article.readMinutes} min czytania</span>
          </div>
        </header>
        <Photo
          src={article.image.src}
          alt={article.image.alt}
          sizes="(min-width: 1200px) 1100px, 100vw"
          isPriority
          className="motion-nudge mt-[clamp(24px,3vw,40px)] aspect-[16/9] w-full max-w-[1100px] border-2 border-ink sm:aspect-[21/9]"
        />
        <div className="flex flex-col-reverse gap-[clamp(32px,5vw,80px)] pt-[clamp(28px,4vw,48px)] desk:flex-row desk:items-start">
          <div className="min-w-0 max-w-[700px] desk:flex-[1_1_560px]">
            {children}
            <RelatedArticles currentSlug={article.slug} />
            <ArticleLocations />
          </div>
          <ArticleToc entries={toc} />
        </div>
      </main>
    </>
  );
}
