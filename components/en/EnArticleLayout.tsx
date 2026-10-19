import Link from "next/link";
import { ArticleToc, type TocEntry } from "@/components/article/ArticleParts";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/ui/JsonLd";
import { Photo } from "@/components/ui/Photo";
import { ARTICLES, articlePath } from "@/lib/articles";
import { EN_PATH } from "@/lib/en";
import { enArticleList, enArticlePath, type EnArticleMeta } from "@/lib/en-articles";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import { label } from "@/lib/ui";

type Props = { article: EnArticleMeta; toc: TocEntry[]; children: React.ReactNode };

/** Angielski układ artykułu: jak ArticleLayout, ale z angielskimi etykietami i linkiem do wersji polskiej. */
export function EnArticleLayout({ article, toc, children }: Props) {
  const path = enArticlePath(article);
  const others = enArticleList.filter((other) => other.slug !== article.slug);
  return (
    <div lang="en">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Guitar lessons in English", path: EN_PATH },
          { name: article.title, path },
        ])}
      />
      <JsonLd
        data={articleSchema({ title: article.title, description: article.description, path, dateModified: article.updated, image: article.image.src })}
      />
      <Header variant="en" plHref={articlePath(ARTICLES[article.plKey])} bookingHref={`${EN_PATH}#booking`} />
      <main className="container-page pt-[clamp(24px,4vw,56px)] pb-[clamp(56px,8vw,112px)]">
        <nav aria-label="Breadcrumb" className="mb-5 font-mono text-[13px] font-medium text-ink-muted">
          <Link href={EN_PATH}>Guitar lessons in English</Link> / Guides
        </nav>
        <header className="motion-nudge flex max-w-[900px] flex-col gap-5 border-b-2 border-ink pb-[clamp(28px,4vw,48px)]">
          <h1 className="m-0 font-display text-[clamp(44px,6vw,88px)] leading-[0.9] font-black text-balance uppercase">
            {article.title}
          </h1>
          <p className="m-0 text-[clamp(17px,1.6vw,21px)] leading-[1.55] text-pretty text-ink-muted">{article.description}</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[13px] font-medium text-ink-muted">
            <span>{site.teacherName}</span>
            <span>Updated: {article.updated}</span>
            <span>{article.readMinutes} min read</span>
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
            <nav aria-label="More guides" className="mt-12 flex flex-col gap-2">
              <span className={`${label} text-xs`}>More guides in English</span>
              {others.map((other) => (
                <Link key={other.slug} href={enArticlePath(other)} className="flex min-h-11 items-center font-semibold">
                  {other.title} →
                </Link>
              ))}
            </nav>
          </div>
          <ArticleToc entries={toc} heading="Contents" />
        </div>
      </main>
    </div>
  );
}
