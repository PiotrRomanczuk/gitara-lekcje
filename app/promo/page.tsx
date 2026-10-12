import type { Metadata } from "next";
import { PromoNotes } from "@/components/promo/PromoNotes";
import { PromoPlayer } from "@/components/promo/PromoPlayer";

/** Wewnętrzny podgląd filmu promo na YouTube (30 s) — nie dla wyszukiwarek, nie w sitemapie. */
export const metadata: Metadata = {
  title: "Promo 30 s",
  robots: { index: false, follow: false },
};

export default function PromoPage() {
  return (
    <main>
      <PromoPlayer />
      <PromoNotes />
    </main>
  );
}
