"use client";

import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import { joinWaitlist } from "@/app/actions/waitlist";
import { track } from "@/lib/analytics";
import { getAttribution } from "@/lib/attribution";
import { site } from "@/lib/site";
import { btn } from "@/lib/ui";
import { WHO_OPTIONS, type WaitlistState } from "@/lib/waitlist-types";

const field = "h-[52px] border-2 bg-white px-3.5 text-base font-normal text-ink";
const fieldLabel = "flex flex-col gap-1.5 text-[15px] font-semibold";
const errorText = "text-sm font-medium text-error";

export function WaitlistForm() {
  const [state, action, isPending] = useActionState<WaitlistState, FormData>(joinWaitlist, { status: "idle" });
  const [who, setWho] = useState("");
  const errors = state.status === "invalid" ? state.errors : {};
  const values = state.status === "invalid" || state.status === "failed" ? state.values : undefined;

  // Źródło wizyty (lib/attribution) dokładane przy wysyłce — sessionStorage jest tylko w przeglądarce.
  const submit = (formData: FormData) => {
    formData.set("source", JSON.stringify(getAttribution()));
    action(formData);
  };

  useEffect(() => {
    if (state.status === "sent") track("waitlist_signup");
  }, [state.status]);

  if (state.status === "sent") {
    return (
      <div role="status" className="flex flex-col gap-3 py-6">
        <span className="flex size-14 items-center justify-center bg-ink text-[28px] text-paper">✓</span>
        <h3 className="m-0 font-display text-4xl font-black uppercase">Jesteś na liście</h3>
        <p className="m-0 text-base leading-relaxed text-ink-muted">
          Dziękuję, {state.name}. Odezwę się, gdy zwolni się termin.
        </p>
      </div>
    );
  }

  return (
    <form action={submit} noValidate className="flex flex-col gap-[18px]">
      <label className={fieldLabel}>
        Imię
        <input name="name" defaultValue={values?.name} autoComplete="given-name" aria-invalid={Boolean(errors.name)}
          className={`${field} ${errors.name ? "border-error" : "border-ink"}`} />
        {errors.name && <span className={errorText}>{errors.name}</span>}
      </label>
      <label className={fieldLabel}>
        Telefon lub e-mail
        <input name="contact" defaultValue={values?.contact} autoComplete="tel" aria-invalid={Boolean(errors.contact)}
          className={`${field} ${errors.contact ? "border-error" : "border-ink"}`} />
        {errors.contact && <span className={errorText}>{errors.contact}</span>}
      </label>
      <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
        <legend className="mb-2 p-0 text-[15px] font-semibold">Dla kogo lekcje?</legend>
        <input type="hidden" name="who" value={who} />
        <div className="flex flex-wrap gap-2">
          {WHO_OPTIONS.map((option) => (
            <button key={option} type="button" aria-pressed={who === option} onClick={() => setWho(option)}
              className={`min-h-11 cursor-pointer border-2 border-ink px-4 text-[15px] font-semibold ${who === option ? "bg-ink text-paper" : "bg-white text-ink"}`}>
              {option}
            </button>
          ))}
        </div>
      </fieldset>
      <label className={fieldLabel}>
        Preferowane dni i godziny
        <input name="when" defaultValue={values?.when} placeholder="np. wtorki po 17:00, sobota rano" className={`${field} border-ink`} />
      </label>
      <label className="grid cursor-pointer grid-cols-[28px_1fr] items-start gap-2.5 text-sm leading-normal text-ink-muted">
        <input type="checkbox" name="rodo" defaultChecked={values?.rodo} className="m-0 size-6 accent-ink" aria-invalid={Boolean(errors.rodo)} />
        <span>
          Zgadzam się na przetwarzanie moich danych w celu kontaktu w sprawie lekcji. Administratorem danych jest{" "}
          {site.teacherName}. <Link href="/polityka-prywatnosci" className="underline">Polityka prywatności</Link>
        </span>
      </label>
      {errors.rodo && <span className={`${errorText} -mt-2.5`}>{errors.rodo}</span>}
      {state.status === "failed" && (
        <p role="alert" className={`${errorText} m-0`}>
          Nie udało się zapisać. Spróbuj ponownie za chwilę
          {site.phoneHref && (
            <>
              {" "}albo zadzwoń: <a href={site.phoneHref} className="underline">{site.phoneDisplay}</a>
            </>
          )}
          .
        </p>
      )}
      <button type="submit" disabled={isPending} className={`${btn.primary} cursor-pointer border-0 disabled:opacity-60`}>
        {isPending ? "Zapisuję…" : "Zapisz mnie na listę"}
      </button>
    </form>
  );
}
