import { EN_ARTICLES, enArticleList, findEnArticleKey } from "@/lib/en-articles";
import { articleOgCard, OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return enArticleList.map((article) => ({ slug: article.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const key = findEnArticleKey((await params).slug);
  return renderOgCard(articleOgCard("en", key ? EN_ARTICLES[key].title : "Guide"));
}
