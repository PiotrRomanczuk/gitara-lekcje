"use client";

import Link from "next/link";
import { useState } from "react";
import { nav } from "@/lib/site";

const bar = "h-[2.5px] w-6 bg-ink";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <div className="desk:hidden">
      <button
        type="button"
        aria-label="Menu"
        aria-expanded={isOpen}
        aria-controls="menu-mobilne"
        onClick={() => setIsOpen((open) => !open)}
        className="-mr-2 flex size-12 cursor-pointer flex-col items-center justify-center gap-[5px] border-0 bg-transparent"
      >
        <span className={bar} />
        <span className={bar} />
        <span className={bar} />
      </button>
      {isOpen && (
        <nav
          id="menu-mobilne"
          aria-label="Menu mobilne"
          className="absolute inset-x-0 top-full flex flex-col border-y-2 border-ink bg-paper px-4 pt-2 pb-4"
        >
          {nav.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={close}
              className={`flex h-[52px] items-center font-display text-[26px] font-black uppercase no-underline ${i < nav.length - 1 ? "border-b border-line" : ""}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
