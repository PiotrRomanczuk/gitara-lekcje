import type { TocEntry } from "@/components/article/ArticleParts";
import type { EnArticleKey } from "@/lib/en-articles";
import { EnAdultsBody, enAdultsToc } from "./EnAdultsBody";
import { EnFirstGuitarBody, enFirstGuitarToc } from "./EnFirstGuitarBody";
import { EnPriceBody, enPricesToc } from "./EnPriceBody";

type EnArticleContent = { toc: TocEntry[]; Body: (props: { toc: TocEntry[] }) => React.ReactNode };

export const enArticleContent: Record<EnArticleKey, EnArticleContent> = {
  prices: { toc: enPricesToc, Body: EnPriceBody },
  firstGuitar: { toc: enFirstGuitarToc, Body: EnFirstGuitarBody },
  adults: { toc: enAdultsToc, Body: EnAdultsBody },
};
