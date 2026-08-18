"use client";

import { useState } from "react";
import Link from "next/link";

const navLinks = [
  { label: "Webstránky", href: "#webstranky" },
  { label: "Ďalšie služby", href: "#sluzby" },
  { label: "Proces", href: "#proces" },
  { label: "Kontakt", href: "#kontakt" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-60 bg-linear-to-b from-black/70 to-transparent">
      <div className="flex items-center justify-between px-6 py-[22px] md:px-14 md:py-[30px]">
        {/* Brand — logo doriešime neskôr, zatiaľ text podľa predlohy */}
        <Link
          href="#top"
          className="text-sm font-medium uppercase tracking-[0.16em] text-fg transition-colors hover:text-primary"
        >
          TheGrandPoints
        </Link>

        <nav className="hidden items-center gap-11 text-sm font-light text-fg/70 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="#navrh"
          className="hidden rounded-full border border-fg/14 bg-fg/[0.06] px-[26px] py-[13px] text-[13px] font-normal text-fg transition-colors hover:border-fg hover:bg-fg hover:text-black md:inline-flex"
        >
          Návrh zadarmo
        </Link>

        {/* Mobilný prepínač */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Zavrieť menu" : "Otvoriť menu"}
          aria-expanded={open}
          className="flex h-8 w-8 flex-col items-center justify-center gap-[5px] md:hidden"
        >
          <span
            className={`block h-px w-5 bg-fg transition-transform duration-300 ${open ? "translate-y-[6px] rotate-45" : ""}`}
          />
          <span
            className={`block h-px w-5 bg-fg transition-opacity duration-300 ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-px w-5 bg-fg transition-transform duration-300 ${open ? "-translate-y-[6px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      {/* Mobilné menu */}
      {open && (
        <nav className="border-t border-fg/10 bg-black/95 px-6 py-4 md:hidden">
          <div className="flex flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-fg/8 py-4 text-base font-light text-fg/80 transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="#navrh"
              onClick={() => setOpen(false)}
              className="mt-5 inline-flex justify-center rounded-full bg-fg px-[26px] py-[14px] text-sm font-medium text-black"
            >
              Návrh zadarmo
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
