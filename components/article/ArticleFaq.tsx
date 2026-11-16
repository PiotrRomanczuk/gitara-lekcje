import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/ui/JsonLd";
import type { FaqItem } from "@/lib/content";
import { faqSchema } from "@/lib/schema";
import { articleH2 } from "./ArticleParts";

type Props = { id: string; title: string; items: FaqItem[] };

/** Sekcja FAQ w artykule: pytania widoczne na stronie i w JSON-LD (FAQPage). */
export function ArticleFaq({ id, title, items }: Props) {
  return (
    <section aria-labelledby={id}>
      <JsonLd data={faqSchema(items)} />
      <h2 id={id} className={articleH2}>{title}</h2>
      <div className="flex">
        <FaqList items={items} />
      </div>
    </section>
  );
}
