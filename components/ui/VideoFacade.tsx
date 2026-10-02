"use client";

import { useState } from "react";

type Props = {
  videoUrl: string;
  title: string;
  className?: string;
  children: React.ReactNode;
};

/** Wideo ładowane dopiero po kliknięciu (szybka strona, brak cookies YouTube przed interakcją). */
export function VideoFacade({ videoUrl, title, className = "", children }: Props) {
  const [isPlaying, setIsPlaying] = useState(false);

  if (isPlaying && videoUrl) {
    return (
      <iframe
        src={`${videoUrl}${videoUrl.includes("?") ? "&" : "?"}autoplay=1`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
        className={`border-0 ${className}`}
      />
    );
  }

  return (
    <button
      type="button"
      aria-label={videoUrl ? `Odtwórz wideo: ${title}` : `${title} — wideo wkrótce`}
      disabled={!videoUrl}
      onClick={() => setIsPlaying(true)}
      className={`cursor-pointer border-0 enabled:hover:brightness-90 disabled:cursor-default ${className}`}
    >
      {children}
    </button>
  );
}

export function PlayIcon({ size = "lg" }: { size?: "lg" | "sm" }) {
  const isLarge = size === "lg";
  return (
    <span
      aria-hidden="true"
      className={`flex items-center justify-center rounded-full bg-accent ${isLarge ? "size-[72px]" : "size-12"}`}
    >
      <span
        className={`h-0 w-0 border-y-transparent border-l-white ${isLarge ? "ml-1.5 border-y-[13px] border-l-[22px]" : "ml-1 border-y-[9px] border-l-[15px]"}`}
      />
    </span>
  );
}
