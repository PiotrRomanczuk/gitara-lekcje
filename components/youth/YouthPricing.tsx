import { site } from "@/lib/site";
import { h2 } from "@/lib/ui";
import { SectionLabel } from "@/components/ui/SectionLabel";

const { prices } = site;
const unit = "font-sans text-base font-normal";

export function YouthPricing() {
  return (
    <section id="cennik" className="container-page section-gap flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <SectionLabel num="05">Cennik</SectionLabel>
        <h2 className={h2}>Ta sama cena dla młodzieży i dorosłych</h2>
      </div>
      <div data-reveal-stagger className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-6">
        <div className="flex flex-col gap-2 bg-ink p-6 text-paper shadow-featured">
          <span className="text-base font-semibold uppercase">
            Pakiet · 4 lekcje
            <span className="ml-1.5 bg-accent px-1.5 py-[3px] font-mono text-[11px] font-medium text-white">stały termin</span>
          </span>
          <span className="font-display text-[56px] leading-[0.9] font-black">
            {prices.monthly} zł <span className={`${unit} text-ink-soft`}>/ miesiąc</span>
          </span>
        </div>
        <div className="flex flex-col gap-2 border-2 border-ink p-6">
          <span className="text-base font-semibold uppercase">Pojedyncza lekcja</span>
          <span className="font-display text-[56px] leading-[0.9] font-black">
            {prices.single} zł <span className={`${unit} text-ink-muted`}>/ {prices.lessonMinutes} min</span>
          </span>
        </div>
      </div>
      <p className="m-0 border-t border-ink pt-4 text-[15px] text-ink-muted">
        Pełna godzina zegarowa. Odwołanie bezpłatnie do {site.cancelHours} h przed lekcją. Płatność: {site.payment}.
      </p>
    </section>
  );
}
