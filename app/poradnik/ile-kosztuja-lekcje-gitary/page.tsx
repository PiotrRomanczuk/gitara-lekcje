import type { Metadata } from "next";
import { ArticleLayout } from "@/components/article/ArticleLayout";
import { PriceArticleBody } from "@/components/article/PriceArticleBody";
import { ARTICLES, articlePath } from "@/lib/articles";

const article = ARTICLES.prices;

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  alternates: { canonical: articlePath(article) },
};

const toc = [
  { id: "srednie-ceny", title: "Średnie ceny w Warszawie" },
  { id: "od-czego-zalezy", title: "Od czego zależy cena" },
  { id: "online-czy-stacjonarnie", title: "Online czy stacjonarnie?" },
  { id: "jak-nie-przeplacic", title: "Jak nie przepłacić" },
];

export default function PriceArticlePage() {
  return (
    <ArticleLayout article={article} toc={toc}>
      <PriceArticleBody toc={toc} />
    </ArticleLayout>
  );
}
