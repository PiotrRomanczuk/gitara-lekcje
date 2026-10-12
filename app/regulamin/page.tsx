import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { termsSections, termsUpdated } from "@/lib/terms";

export const metadata: Metadata = {
  title: "Regulamin zajęć",
  description: "Zasady lekcji gry na gitarze: rezerwacja, płatności, odwoływanie lekcji, gwarancja wyniku i reklamacje.",
  alternates: { canonical: "/regulamin" },
};

const h2 = "mt-10 mb-3 font-display text-3xl font-black uppercase";

export default function TermsPage() {
  return (
    <>
      <Header variant="article" />
      <main className="container-page max-w-[760px] pt-[clamp(24px,4vw,56px)] pb-[clamp(56px,8vw,112px)] text-[17px] leading-[1.7]">
        <h1 className="m-0 font-display text-[clamp(44px,5.6vw,80px)] leading-[0.92] font-black uppercase">
          Regulamin zajęć
        </h1>
        <p className="text-ink-muted">Obowiązuje od {termsUpdated}.</p>
        {termsSections.map((section, index) => (
          <section key={section.title}>
            <h2 className={h2}>
              § {index + 1}. {section.title}
            </h2>
            <ol className="flex list-decimal flex-col gap-2 pl-[22px]">
              {section.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ol>
          </section>
        ))}
        <p className="mt-10">
          Zobacz też: <Link href="/polityka-prywatnosci">Polityka prywatności</Link>.
        </p>
      </main>
    </>
  );
}
