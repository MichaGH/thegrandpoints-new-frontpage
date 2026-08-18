import Link from "next/link";

import SplitReveal from "@/components/SplitReveal";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-[150px] pb-[120px] text-center md:px-14"
    >
      {/* Pozadie — v produkcii video, zatiaľ statická textúra (placeholder) */}
      <div
        className="absolute inset-0 bg-cover opacity-45"
        style={{
          backgroundImage: "url('/textures/terrain.webp')",
          backgroundPosition: "center 65%",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(110% 80% at 50% 42%, rgba(0,0,0,0.15), rgba(0,0,0,0.85) 58%, #000 100%)",
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 bottom-0 h-60 bg-linear-to-b from-transparent to-black/90" aria-hidden="true" />

      <div className="relative z-2 flex flex-col items-center">
        <SplitReveal
          as="h1"
          className="max-w-[15ch] text-[clamp(48px,7.4vw,116px)] font-light leading-none tracking-[-0.045em]"
        >
          Pozdvihnite svoje podnikanie
        </SplitReveal>
        <p className="mt-[34px] max-w-[44ch] text-[17px] font-light leading-relaxed text-fg/60">
          Weby, e-shopy a systémy, ktoré nielen dobre vyzerajú — predávajú.
        </p>
        <div className="mt-[46px] flex flex-wrap items-center justify-center gap-[18px]">
          <Link
            href="#navrh"
            className="rounded-full bg-fg px-[34px] py-[17px] text-sm font-medium text-black transition-colors hover:bg-primary"
          >
            Chcem vidieť návrh
          </Link>
          <Link
            href="tel:+421000000000"
            className="rounded-full border border-fg/18 px-[30px] py-[17px] text-sm font-light text-fg/85 transition-colors hover:border-fg"
          >
            +421 000 000 000
          </Link>
        </div>
        <span className="mt-[22px] text-[13px] text-fg/42">
          Uvidíte hotový návrh svojho webu ešte pred tým, než niečo zaplatíte.
        </span>
      </div>

      {/* Scroll indikátor */}
      <div className="absolute inset-x-0 bottom-[42px] z-2 flex justify-center" aria-hidden="true">
        <span
          className="h-[54px] w-px bg-linear-to-b from-fg/45 to-transparent"
          style={{ animation: "tgp-pulse 2.8s ease-in-out infinite" }}
        />
      </div>
    </section>
  );
}
