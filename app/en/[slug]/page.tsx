import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EnArticleLayout } from "@/components/en/EnArticleLayout";
import { enArticleContent } from "@/components/en/articles/registry";
import {
  articleLanguages,
  EN_ARTICLES,
  type EnArticleMeta,
  enArticleList,
  enArticlePath,
  findEnArticleKey,
} from "@/lib/en-articles";

/** Tylko artykuły z rejestru — inne adresy pod /en/ dają 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return enArticleList.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps<"/en/[slug]">): Promise<Metadata> {
  const key = findEnArticleKey((await params).slug);
  if (!key) return {};
  const article: EnArticleMeta = EN_ARTICLES[key];
  return {
    title: { absolute: article.seoTitle ?? article.title },
    description: article.description,
    alternates: { canonical: enArticlePath(article), languages: articleLanguages(article) },
    openGraph: {
      type: "article",
      locale: "en_GB",
      title: article.title,
      description: article.description,
      url: enArticlePath(article),
      modifiedTime: article.updated,
      images: [{ url: article.image.src, width: 960, height: 640, alt: article.image.alt }],
    },
  };
}

export default async function EnArticlePage({ params }: PageProps<"/en/[slug]">) {
  const key = findEnArticleKey((await params).slug);
  if (!key) notFound();
  const { toc, Body } = enArticleContent[key];
  return (
    <EnArticleLayout article={EN_ARTICLES[key]} toc={toc}>
      <Body toc={toc} />
    </EnArticleLayout>
  );
}
