import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = "image/png";

type OgCard = { eyebrow: string; headline: string; subline: string };

/** Teksty kart OG — ze `site` albo z danych artykułu (tytuł dosłownie); bez cen, godzin i obietnic. */
export const OG_CARDS = {
  pl: {
    alt: `Lekcje gitary — ${site.city} ${site.district}`,
    eyebrow: site.teacherName,
    headline: `Lekcje gitary — ${site.city}`,
    subline: `${site.district} · ${site.address.transit}`,
  },
  en: {
    alt: `Guitar lessons in Warsaw — ${site.district}`,
    eyebrow: site.teacherName,
    headline: "Guitar lessons — Warsaw",
    subline: `${site.district} · ${site.address.transitEn}`,
  },
} as const;

/** Karta artykułu: tytuł dosłownie z danych artykułu, reszta jak na stronie głównej danego języka. */
export function articleOgCard(lang: "pl" | "en", title: string): OgCard {
  const { subline } = OG_CARDS[lang];
  return { eyebrow: lang === "pl" ? "Poradnik" : "Guide", headline: title, subline };
}

/** Alt karty artykułu (`og:image:alt`): tytuł artykułu, a bez niego alt strony głównej danego języka. */
export function articleOgAlt(lang: "pl" | "en", title?: string) {
  return title || OG_CARDS[lang].alt;
}

/** Rozmiar nagłówka (px) dobrany do długości tekstu — długi tytuł się zmniejsza, nie jest skracany. */
export function headlineSize(headline: string) {
  if (headline.length <= 30) return 132;
  if (headline.length <= 60) return 84;
  return 64;
}

/**
 * Wspólny układ kart Open Graph: papier, atrament i akcent ze strony (tokeny z globals.css jako wartości arbitralne),
 * nagłówek Big Shoulders Black. Satori nie czyta woff2, stąd statyczny plik ttf z tej samej instancji fontu.
 */
export async function renderOgCard({ eyebrow, headline, subline }: OgCard) {
  const font = await readFile(join(process.cwd(), "app/fonts/BigShoulders-Black.ttf"));
  return new ImageResponse(
    (
      <div tw="flex h-full w-full flex-col justify-between bg-[#efe9dc] p-[72px] text-[#17322a]">
        <div tw="flex text-[34px] uppercase tracking-widest text-[#2b4a40]">{eyebrow}</div>
        <div tw="flex flex-col">
          <div tw={`flex text-[${headlineSize(headline)}px] uppercase leading-[1] text-[#17322a]`}>{headline}</div>
          <div tw="mt-8 flex text-[44px] uppercase tracking-wide text-[#c42f17]">{subline}</div>
        </div>
        <div tw="flex h-[14px] w-full bg-[#c42f17]" />
      </div>
    ),
    { ...OG_SIZE, fonts: [{ name: "Big Shoulders", data: font, weight: 900, style: "normal" }] },
  );
}
