import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { btn } from "@/lib/ui";

// Strona 404: noindex dodaje sam Next, `robots: null` zdejmuje `index, follow` z layoutu; bez canonicala (layout dawał `/_not-found`) i bez obrazu strony głównej.
export const metadata: Metadata = {
  title: { absolute: `Nie ma takiej strony — Lekcje gitary, ${site.teacherName}` },
  description: "Nie znaleziono strony o tym adresie. Wróć na stronę główną albo do poradnika.",
  robots: null,
  alternates: { canonical: null },
  openGraph: { images: [] },
  twitter: { images: [] },
};

const links = [
  { href: "/", label: "Strona główna" },
  { href: "/poradnik", label: "Poradnik" },
  { href: "/lekcje-gitary", label: "Lekcje gitary" },
] as const;

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-start justify-center gap-5 px-5 py-16">
      <h1 className="m-0 font-display text-4xl font-black uppercase text-balance">Nie ma takiej strony</h1>
      <p className="m-0 text-base leading-relaxed text-ink-muted">Adres jest nieprawidłowy albo strona została przeniesiona.</p>
      <div className="flex flex-wrap gap-3">
        {links.map((link, index) => (
          <Link key={link.href} href={link.href} className={index === 0 ? btn.primary : btn.secondary}>
            {link.label}
          </Link>
        ))}
      </div>
    </main>
  );
}
