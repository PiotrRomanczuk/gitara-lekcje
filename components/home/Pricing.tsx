import Link from "next/link";
import { guarantee, startCost } from "@/lib/content";
import { BOOKING_HREF, site } from "@/lib/site";
import { btn, h2 } from "@/lib/ui";
import { SectionLabel } from "@/components/ui/SectionLabel";

const { prices } = site;

/** Bonusy pakietu — tylko to, co uczeń faktycznie dostaje już dziś. Każdy gasi jeden zarzut dorosłego. */
const bonuses = [
  "Stały termin co tydzień — ten sam dzień i godzina",
  "Osobista notatka po każdej lekcji w aplikacji Strummy",
  `Plan ćwiczeń na ${site.practiceMinutes} minut dziennie`,
  "Pomoc w wyborze i zakupie gitary w Twoim budżecie",
];

const plans = [
  {
    name: "Pierwsze piosenki w 3 miesiące",
    badge: "Z gwarancją",
    price: `${prices.monthly} zł`,
    unit: "/ miesiąc · 4 lekcje",
    text: "Program dla dorosłych. Płatność z góry na początku miesiąca.",
    bonuses,
    guarantee: guarantee.short,
    cta: "Umów pierwszą lekcję",
    isFeatured: true,
  },
  {
    name: "Pojedyncza lekcja",
    price: `${prices.single} zł`,
    unit: `/ ${prices.lessonMinutes} min`,
    text: "Pełna godzina zegarowa. Dla osób z nieregularnym grafikiem — płacisz za każdą lekcję osobno. Bez gwarancji wyniku.",
    cta: "Umów lekcję",
  },
];

export function Pricing() {
  return (
    <section id="cennik" className="container-page section-gap flex flex-col gap-[clamp(24px,3vw,40px)]">
      <div data-reveal className="flex flex-col gap-4">
        <SectionLabel num="04">Cennik</SectionLabel>
        <h2 className={h2}>Ceny bez ukrytych kosztów, wynik z gwarancją</h2>
        <p className="m-0 max-w-[720px] text-[clamp(17px,1.5vw,20px)] leading-[1.5] text-ink-muted">{startCost}</p>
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
            {plan.bonuses && (
              <ul className="m-0 flex list-none flex-col gap-2 p-0 text-base">
                {plan.bonuses.map((bonus) => (
                  <li key={bonus} className="grid grid-cols-[20px_1fr] gap-2">
                    <span aria-hidden="true" className="text-highlight">✓</span>
                    {bonus}
                  </li>
                ))}
              </ul>
            )}
            {plan.guarantee && (
              <p className="m-0 border-2 border-highlight p-4 text-base leading-relaxed">
                <strong className="text-highlight">Gwarancja:</strong> {plan.guarantee}{" "}
                <a href="#faq" className="text-paper underline underline-offset-2 hover:text-highlight">
                  Warunki
                </a>
              </p>
            )}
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
        <span>
          <strong className="text-ink">Gitara:</strong> na pierwszą lekcję nie musisz mieć własnej.
        </span>
        {site.phoneHref && (
          <span>
            <strong className="text-ink">Masz pytanie?</strong>{" "}
            <a href={site.phoneHref.replace(/^tel:/, "sms:")} className="text-ink underline underline-offset-2">
              Napisz SMS
            </a>{" "}
            lub zadzwoń:{" "}
            <a href={site.phoneHref} className="whitespace-nowrap text-ink underline underline-offset-2">
              {site.phoneDisplay}
            </a>
          </span>
        )}
      </div>
    </section>
  );
}
