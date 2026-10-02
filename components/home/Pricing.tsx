import Link from "next/link";
import { BOOKING_HREF, site } from "@/lib/site";
import { btn, h2 } from "@/lib/ui";
import { SectionLabel } from "@/components/ui/SectionLabel";

const { prices } = site;

const plans = [
  {
    name: "Pakiet miesięczny · 4 lekcje",
    badge: "Stały termin",
    price: `${prices.monthly} zł`,
    unit: "/ miesiąc",
    text: "Ten sam dzień i godzina co tydzień — Twój termin jest zarezerwowany. Płatność z góry na początku miesiąca.",
    cta: "Umów pierwszą lekcję",
    isFeatured: true,
  },
  {
    name: "Pojedyncza lekcja",
    price: `${prices.single} zł`,
    unit: `/ ${prices.lessonMinutes} min`,
    text: "Pełna godzina zegarowa. Dla osób z nieregularnym grafikiem — płacisz za każdą lekcję osobno.",
    cta: "Umów lekcję",
  },
];

export function Pricing() {
  return (
    <section id="cennik" className="container-page section-gap flex flex-col gap-[clamp(24px,3vw,40px)]">
      <div data-reveal className="flex flex-col gap-4">
        <SectionLabel num="04">Cennik</SectionLabel>
        <h2 className={h2}>Ceny bez ukrytych kosztów</h2>
      </div>
      <div data-reveal-stagger className="grid max-w-[900px] grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] items-stretch gap-6">
        {plans.map((plan) => (
          <article
            key={plan.name}
            className={`relative flex flex-col gap-4 border-2 border-ink p-7 ${plan.isFeatured ? "bg-ink text-paper shadow-featured" : "bg-paper-raised"}`}
          >
            {plan.isFeatured && (
              <span className="absolute -top-4 left-6 bg-accent px-2.5 py-1.5 font-mono text-xs font-medium tracking-[0.08em] text-white uppercase">
                {plan.badge}
              </span>
            )}
            <h3 className="m-0 text-lg font-semibold tracking-[0.04em] uppercase">{plan.name}</h3>
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="font-display text-7xl leading-[0.9] font-black">{plan.price}</span>
              <span className={`text-base ${plan.isFeatured ? "text-ink-soft" : "text-ink-muted"}`}>{plan.unit}</span>
            </div>
            <p className={`m-0 text-base leading-relaxed ${plan.isFeatured ? "text-ink-soft" : "text-ink-muted"}`}>
              {plan.text}
            </p>
            <Link
              href={BOOKING_HREF}
              className={`${plan.isFeatured ? btn.primary : btn.secondary} mt-auto min-h-[52px] text-base`}
            >
              {plan.cta}
            </Link>
          </article>
        ))}
      </div>
      <div className="flex flex-wrap gap-x-10 gap-y-3 border-t border-ink pt-4 text-[15px] leading-normal text-ink-muted">
        <span>
          <strong className="text-ink">Odwołanie:</strong> bezpłatnie do {site.cancelHours} h przed lekcją.
        </span>
        <span>
          <strong className="text-ink">Płatność:</strong> {site.payment}.
        </span>
      </div>
    </section>
  );
}
