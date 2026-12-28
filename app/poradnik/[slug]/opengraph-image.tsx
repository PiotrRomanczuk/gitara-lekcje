import { ARTICLES, articleList, findArticleKey } from "@/lib/articles";
import { articleOgCard, OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return articleList.map((article) => ({ slug: article.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const key = findArticleKey((await params).slug);
  return renderOgCard(articleOgCard("pl", key ? ARTICLES[key].title : "Poradnik"));
}
