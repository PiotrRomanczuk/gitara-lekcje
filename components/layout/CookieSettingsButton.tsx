"use client";

import { openConsentBanner } from "@/lib/consent";

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={openConsentBanner}
      className="flex min-h-9 cursor-pointer items-center border-0 bg-transparent p-0 text-left text-[15px] text-paper underline hover:text-accent"
    >
      Ustawienia cookies
    </button>
  );
}
