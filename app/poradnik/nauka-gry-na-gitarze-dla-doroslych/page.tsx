import type { Metadata } from "next";
import { AdultsArticleBody } from "@/components/article/AdultsArticleBody";
import { ArticleLayout } from "@/components/article/ArticleLayout";
import { ARTICLES, articlePath } from "@/lib/articles";

const article = ARTICLES.adults;

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  alternates: { canonical: articlePath(article) },
};

/** Śródtytuły brzmią jak pytania z sekcji „Więcej pytań” w Google. */
const toc = [
  { id: "czy-po-40", title: "Czy w wieku 40 lat można nauczyć się grać na gitarze?" },
  { id: "przewagi", title: "Przewagi dorosłych" },
  { id: "trudnosci", title: "Typowe trudności" },
  { id: "pierwszy-miesiac", title: "Jak zacząć: plan na pierwszy miesiąc" },
];

export default function AdultsArticlePage() {
  return (
    <ArticleLayout article={article} toc={toc}>
      <AdultsArticleBody toc={toc} />
    </ArticleLayout>
  );
}
