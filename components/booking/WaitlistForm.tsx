"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";
import { joinWaitlist } from "@/app/actions/waitlist";
import { track } from "@/lib/analytics";
import { getAttribution } from "@/lib/attribution";
import { site } from "@/lib/site";
import { waitlistMailHref, waitlistSmsHref } from "@/lib/waitlist-contact";
import { btn } from "@/lib/ui";
import { WHO_OPTIONS, type WaitlistState, type WaitlistValues } from "@/lib/waitlist-types";

const field = "h-[52px] border-2 bg-white px-3.5 text-base font-normal text-ink";
const fieldLabel = "flex flex-col gap-1.5 text-[15px] font-semibold";
const errorText = "text-sm font-medium text-error";

export function WaitlistForm() {
  const [state, action, isPending] = useActionState<WaitlistState, FormData>(joinWaitlist, { status: "idle" });
  const [who, setWho] = useState("");
  const errors = state.status === "invalid" ? state.errors : {};
  const values = state.status === "invalid" || state.status === "failed" ? state.values : undefined;
  const nameRef = useRef<HTMLInputElement>(null);
  const contactRef = useRef<HTMLInputElement>(null);
  const rodoRef = useRef<HTMLInputElement>(null);

  // Źródło wizyty (lib/attribution) dokładane przy wysyłce — sessionStorage jest tylko w przeglądarce.
  const submit = (formData: FormData) => {
    formData.set("source", JSON.stringify(getAttribution()));
    action(formData);
  };

  useEffect(() => {
    if (state.status === "sent") track("waitlist_signup");
    if (state.status === "failed") track("waitlist_failed");
  }, [state.status]);

  // Po nieudanej walidacji fokus na pierwszym błędnym polu (czytnik ekranu czyta wtedy jego błąd z aria-describedby).
  useEffect(() => {
    if (state.status !== "invalid") return;
    const refs = { name: nameRef, contact: contactRef, rodo: rodoRef };
    const firstInvalid = (["name", "contact", "rodo"] as const).find((fieldName) => state.errors[fieldName]);
    if (firstInvalid) refs[firstInvalid].current?.focus();
  }, [state]);

  return (
    <>
      {/* Stały kontener komunikatu: obecny w DOM od początku, żeby czytnik ekranu ogłosił sukces. */}
      <div role="status">
        {state.status === "sent" && (
          <div className="flex flex-col gap-3 py-6">
            <span className="flex size-14 items-center justify-center bg-ink text-[28px] text-paper">✓</span>
            <h3 className="m-0 font-display text-4xl font-black uppercase">Jesteś na liście</h3>
            <p className="m-0 text-base leading-relaxed text-ink-muted">
              Dziękuję, {state.name}. Odezwę się, gdy zwolni się termin.
            </p>
          </div>
        )}
      </div>
      {state.status !== "sent" && (
        <form action={submit} noValidate className="flex flex-col gap-[18px]">
          <label className={fieldLabel}>
            Imię
            <input ref={nameRef} name="name" defaultValue={values?.name} autoComplete="given-name"
              aria-invalid={errors.name ? "true" : undefined} aria-describedby={errors.name ? "waitlist-name-error" : undefined}
              className={`${field} ${errors.name ? "border-error" : "border-ink"}`} />
            {errors.name && <span id="waitlist-name-error" className={errorText}>{errors.name}</span>}
          </label>
          <label className={fieldLabel}>
            Telefon lub e-mail
            <input ref={contactRef} name="contact" defaultValue={values?.contact} autoComplete="tel"
              aria-invalid={errors.contact ? "true" : undefined} aria-describedby={errors.contact ? "waitlist-contact-error" : undefined}
              className={`${field} ${errors.contact ? "border-error" : "border-ink"}`} />
            {errors.contact && <span id="waitlist-contact-error" className={errorText}>{errors.contact}</span>}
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
            <input ref={rodoRef} type="checkbox" name="rodo" defaultChecked={values?.rodo} className="m-0 size-6 accent-ink"
              aria-invalid={errors.rodo ? "true" : undefined} aria-describedby={errors.rodo ? "waitlist-rodo-error" : undefined} />
            <span>
              Zgadzam się na przetwarzanie moich danych w celu kontaktu w sprawie lekcji. Administratorem danych jest{" "}
              {site.teacherName}. <Link href="/polityka-prywatnosci" className="underline">Polityka prywatności</Link>
            </span>
          </label>
          {errors.rodo && <span id="waitlist-rodo-error" className={`${errorText} -mt-2.5`}>{errors.rodo}</span>}
          {state.status === "failed" && <FailedNotice values={state.values} />}
          <button type="submit" disabled={isPending} className={`${btn.primary} cursor-pointer border-0 disabled:opacity-60`}>
            {isPending ? "Zapisuję…" : "Zapisz mnie na listę"}
          </button>
        </form>
      )}
    </>
  );
}

function FailedNotice({ values }: { values: WaitlistValues }) {
  const sms = waitlistSmsHref(values);
  const mail = waitlistMailHref(values);
  return (
    <div role="alert" className="m-0 flex flex-col gap-2">
      <p className={`${errorText} m-0`}>
        Nie udało się zapisać. Spróbuj ponownie za chwilę
        {site.phoneHref && (
          <>
            {" "}albo zadzwoń: <a href={site.phoneHref} className="underline">{site.phoneDisplay}</a>
          </>
        )}
        .
      </p>
      {(sms || mail) && (
        <p className="m-0 text-sm leading-normal text-ink-muted">
          Albo wyślij gotową wiadomość z Twoimi danymi:{" "}
          {sms && <a href={sms} className="font-semibold underline">SMS</a>}
          {sms && mail && " · "}
          {mail && <a href={mail} className="font-semibold underline">e-mail</a>}
        </p>
      )}
    </div>
  );
}
