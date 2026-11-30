import { OG_CARDS, OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og";

const { alt: ALT, ...card } = OG_CARDS.en;

export const alt = ALT;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgCard(card);
}
