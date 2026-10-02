import type { Metadata } from "next";
import { ArticleLayout } from "@/components/article/ArticleLayout";
import { DurationArticleBody } from "@/components/article/DurationArticleBody";
import { ARTICLES, articlePath } from "@/lib/articles";

const article = ARTICLES.duration;

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  alternates: { canonical: articlePath(article) },
};

const toc = [
  { id: "plan-nauki", title: "Plan nauki: od zera do roku" },
  { id: "co-przyspiesza", title: "Co przyspiesza naukę" },
  { id: "co-spowalnia", title: "Co ją spowalnia" },
  { id: "jaka-gitara", title: "Czy rodzaj gitary ma znaczenie?" },
];

export default function DurationArticlePage() {
  return (
    <ArticleLayout article={article} toc={toc}>
      <DurationArticleBody toc={toc} />
    </ArticleLayout>
  );
}
