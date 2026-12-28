"use client";

import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import { btn } from "@/lib/ui";

const copy = {
  pl: { title: "Coś poszło nie tak", body: "Strona nie zadziałała tak, jak powinna.", retry: "Spróbuj ponownie", call: "Zadzwoń" },
  en: { title: "Something went wrong", body: "The page did not work as it should.", retry: "Try again", call: "Call" },
};

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const pathname = usePathname();
  const t = pathname === "/en" || pathname.startsWith("/en/") ? copy.en : copy.pl;
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-start justify-center gap-5 px-5 py-16">
      <h1 className="m-0 font-display text-4xl font-black uppercase text-balance">{t.title}</h1>
      <p className="m-0 text-base leading-relaxed text-ink-muted">{t.body}</p>
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={reset} className={`${btn.primary} cursor-pointer border-0`}>{t.retry}</button>
        {site.phoneHref && (
          <a href={site.phoneHref} className={btn.secondary}>{t.call} {site.phoneDisplay}</a>
        )}
      </div>
    </main>
  );
}
