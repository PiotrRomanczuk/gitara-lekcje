import Link from "next/link";
import { MapEmbed } from "@/components/home/MapEmbed";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { EN_BOOKING_HREF, enGuarantee, enHours, enPlans, enTransit } from "@/lib/en";
import { site } from "@/lib/site";
import { btn, h2 } from "@/lib/ui";

export function EnPricing() {
  return (
    <section id="pricing" className="container-page section-gap flex flex-col gap-[clamp(24px,3vw,40px)]">
      <div className="flex flex-col gap-4">
        <SectionLabel num="01">Pricing</SectionLabel>
        <h2 className={h2}>Simple prices, guaranteed results</h2>
      </div>
      <div className="grid max-w-[900px] grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] items-stretch gap-6">
        {enPlans.map((plan) => (
          <article
            key={plan.name}
            className={`relative flex flex-col gap-4 border-2 border-ink p-7 ${plan.isFeatured ? "bg-ink text-paper shadow-featured" : "bg-paper-raised"}`}
          >
            {plan.badge && (
              <span className="absolute -top-4 left-6 bg-accent px-2.5 py-1.5 font-mono text-xs font-medium tracking-[0.08em] text-white uppercase">
                {plan.badge}
              </span>
            )}
            <h3 className="m-0 text-lg font-semibold tracking-[0.04em] uppercase">{plan.name}</h3>
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="font-display text-7xl leading-[0.9] font-black">{plan.price}</span>
              <span className={plan.isFeatured ? "text-ink-soft" : "text-ink-muted"}>{plan.unit}</span>
            </div>
            <p className={`m-0 text-base leading-relaxed ${plan.isFeatured ? "text-ink-soft" : "text-ink-muted"}`}>{plan.text}</p>
            {plan.isFeatured && (
              <p className="m-0 border-2 border-highlight p-4 text-base leading-relaxed">
                <strong className="text-highlight">Guarantee:</strong> {enGuarantee}{" "}
                <a href="#faq" className="text-paper underline underline-offset-2 hover:text-highlight">Terms</a>
              </p>
            )}
            <Link href={EN_BOOKING_HREF} className={`${plan.isFeatured ? btn.primary : btn.secondary} mt-auto min-h-[52px] text-base`}>
              Book a lesson
            </Link>
          </article>
        ))}
      </div>
      <p className="m-0 border-t border-ink pt-4 text-[15px] text-ink-muted">
        <strong className="text-ink">Payment:</strong> cash, bank transfer or BLIK (Polish mobile payment). <strong className="text-ink">Cancellation:</strong>{" "}
        free up to {site.cancelHours} hours before the lesson.
      </p>
    </section>
  );
}

export function EnLocation() {
  return (
    <section id="location" className="container-page section-gap flex flex-col gap-[clamp(24px,3vw,40px)]">
      <div className="flex flex-col gap-4">
        <SectionLabel num="02">Location</SectionLabel>
        <h2 className={h2}>Praga-Północ (Praga North), next to Metro M2 Szwedzka</h2>
        <p className="m-0 max-w-[720px] text-[clamp(17px,1.5vw,20px)] leading-[1.5] text-ink-muted">
          Lessons take place on Szwedzka Street ({site.address.street}, {site.address.postalCode} Warsaw), a short walk from
          the Szwedzka metro exit. Lesson hours: {enHours}; weekends as shown in the booking calendar. Travel times are estimates (about 2 minutes per metro stop).
        </p>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-6">
        <MapEmbed isEnglish />
        <ul className="m-0 flex list-none flex-col border-t-2 border-ink p-0">
          {enTransit.map((row) => (
            <li key={row.from} className="flex flex-col gap-0.5 border-b border-line py-3">
              <span className="font-semibold">From {row.from}</span>
              <span className="text-ink-muted">{row.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
