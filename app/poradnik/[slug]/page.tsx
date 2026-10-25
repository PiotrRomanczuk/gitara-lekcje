import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleLayout } from "@/components/article/ArticleLayout";
import { articleContent } from "@/components/article/registry";
import { ARTICLES, articleList, articlePath, findArticleKey, type ArticleMeta } from "@/lib/articles";
import { articleLanguages, enTranslationOf } from "@/lib/en-articles";

/** Tylko artykuły z rejestru — inne adresy pod /poradnik/ dają 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return articleList.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps<"/poradnik/[slug]">): Promise<Metadata> {
  const key = findArticleKey((await params).slug);
  if (!key) return {};
  const article: ArticleMeta = ARTICLES[key];
  const translation = enTranslationOf(key);
  return {
    title: article.seoTitle ? { absolute: article.seoTitle } : article.title,
    description: article.description,
    alternates: {
      canonical: articlePath(article),
      ...(translation ? { languages: articleLanguages(translation) } : {}),
    },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.description,
      url: articlePath(article),
      modifiedTime: article.updated,
      images: [{ url: article.image.src, width: 960, height: 640, alt: article.image.alt }],
    },
  };
}

export default async function ArticlePage({ params }: PageProps<"/poradnik/[slug]">) {
  const key = findArticleKey((await params).slug);
  if (!key) notFound();
  const { toc, Body } = articleContent[key];
  return (
    <ArticleLayout article={ARTICLES[key]} toc={toc}>
      <Body toc={toc} />
    </ArticleLayout>
  );
}
