import Link from "next/link";

import SplitReveal from "@/components/SplitReveal";
import Reveal from "@/components/Reveal";

const steps = [
  { n: "1", text: "Poviete nám, čo potrebujete", time: "5 minút" },
  { n: "2", text: "Pripravíme a pošleme návrh", time: "zadarmo" },
  { n: "3", text: "Vy sa rozhodnete, či pokračujeme", time: "nezáväzne" },
];

export default function FreeProposal() {
  return (
    <section
      id="navrh"
      className="relative overflow-hidden px-6 pt-[130px] pb-[150px] md:px-14"
    >
      <div
        className="absolute inset-0 bg-cover opacity-[0.16]"
        style={{
          backgroundImage: "url('/textures/moss.webp')",
          backgroundPosition: "center 30%",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(100% 70% at 50% 0%, rgba(0,0,0,0.3), #000 70%)" }}
        aria-hidden="true"
      />

      <div className="relative z-2 mx-auto max-w-[1440px]">
        {/* Hlavička */}
        <div className="mx-auto mb-[68px] max-w-[900px] text-center">
          <SplitReveal
            as="h2"
            className="mx-auto max-w-[19ch] text-[clamp(34px,4.8vw,72px)] font-light leading-[1.06] tracking-[-0.045em]"
          >
            Najprv uvidíte návrh. Až potom sa rozhodnete.
          </SplitReveal>
          <Reveal
            as="p"
            className="mx-auto mt-6 max-w-[54ch] text-[16px] leading-[1.65] text-fg/52"
            y={20}
          >
            Pošleme vám návrh úvodnej stránky zdarma a nezáväzne. Pokračujeme,
            iba ak vás presvedčí.
          </Reveal>
        </div>

        <div className="mx-auto grid max-w-[1260px] grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(390px,0.8fr)] lg:gap-16">
          {/* Browser mockup s animovaným kurzorom (placeholder) */}
          <Reveal className="flex justify-center will-change-transform" y={46}>
            <div className="relative w-full max-w-[700px] overflow-hidden rounded-[20px] border border-fg/14 bg-[#070708] shadow-[0_30px_90px_rgba(0,0,0,0.42)]">
              <div className="flex items-center gap-3 border-b border-fg/9 bg-fg/[0.025] px-4 py-3.5 sm:px-[18px]">
                <span className="flex shrink-0 gap-[6px]">
                  <em className="h-[7px] w-[7px] rounded-full bg-fg/18" />
                  <em className="h-[7px] w-[7px] rounded-full bg-fg/18" />
                  <em className="h-[7px] w-[7px] rounded-full bg-fg/18" />
                </span>
                <span className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-fg/6 bg-black/35 px-3 py-2 text-[10px] text-fg/42 sm:text-[11px]">
                  <em className="shrink-0 not-italic text-primary">●</em>
                  <span className="truncate">nahlad.thegrandpoints.com/vasa-firma</span>
                </span>
                <span className="hidden text-[9px] uppercase tracking-[0.16em] text-fg/32 sm:block">
                  náhľad
                </span>
              </div>

              <div className="relative flex min-h-[360px] flex-col overflow-hidden px-5 py-6 sm:px-8 sm:py-[30px]">
                <div className="flex items-center justify-between">
                  <span className="h-[8px] w-[82px] rounded-sm bg-fg/52" />
                  <span className="flex items-center gap-3 sm:gap-4">
                    <em className="h-1.5 w-8 rounded-sm bg-fg/18" />
                    <em className="h-1.5 w-8 rounded-sm bg-fg/18" />
                    <em className="h-[20px] w-[58px] rounded-full bg-fg/12" />
                  </span>
                </div>

                <div className="mt-8 grid flex-1 grid-cols-1 gap-5 sm:grid-cols-[1.12fr_0.88fr]">
                  <div
                    className="flex flex-col justify-center gap-2.5"
                    style={{ animation: "tgp-rise 6s ease-in-out infinite" }}
                  >
                    <span className="h-[20px] w-[92%] rounded-sm bg-fg/46" />
                    <span className="h-[20px] w-[68%] rounded-sm bg-fg/28" />
                    <span className="mt-1 h-[8px] w-[76%] rounded-sm bg-fg/13" />
                    <span className="h-[8px] w-[52%] rounded-sm bg-fg/10" />
                    <span className="mt-3 h-[32px] w-[116px] rounded-full bg-primary/88" />
                  </div>
                  <div className="relative hidden overflow-hidden rounded-[12px] border border-fg/8 sm:block">
                    <div
                      className="absolute inset-0 bg-cover bg-center opacity-45"
                      style={{ backgroundImage: "url('/textures/moss.webp')" }}
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/75 to-transparent" />
                    <div className="absolute inset-x-4 bottom-4 flex flex-col gap-2">
                      <span className="h-2 w-[72%] rounded bg-fg/46" />
                      <span className="h-2 w-[48%] rounded bg-fg/22" />
                    </div>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-3">
                  <span className="h-[54px] rounded-[8px] border border-fg/7 bg-fg/[0.045]" />
                  <span className="h-[54px] rounded-[8px] border border-fg/7 bg-fg/[0.045]" />
                  <span className="h-[54px] rounded-[8px] border border-fg/7 bg-fg/[0.045]" />
                </div>
                <span
                  className="absolute left-0 top-0 h-4 w-4 rounded-full border-[1.5px] border-fg bg-black/40"
                  style={{ animation: "tgp-cursor 6s cubic-bezier(0.5,0,0.2,1) infinite" }}
                />
              </div>
            </div>
          </Reveal>

          {/* Pravý stĺpec — cena + kroky */}
          <div className="flex flex-col">
            <Reveal
              className="flex items-end gap-5 border-y border-fg/10 py-[30px]"
              y={28}
            >
              <span className="text-[clamp(52px,6vw,92px)] font-extralight leading-[0.9] tracking-[-0.05em]">
                0 €
              </span>
              <span className="pb-1 text-[13px] leading-[1.5] text-fg/48">
                za návrh
                <br />bez záväzkov
              </span>
            </Reveal>
            <div className="flex flex-col">
              {steps.map((step, i) => (
                <Reveal
                  key={step.n}
                  className="grid grid-cols-[56px_1fr_auto] items-center gap-3 border-b border-fg/8 py-6 sm:grid-cols-[68px_1fr_auto]"
                  y={26}
                  delay={i * 0.1}
                >
                  <span className="text-[clamp(44px,5vw,68px)] font-extralight leading-none tracking-[-0.05em] text-fg/42">
                    {step.n}
                  </span>
                  <span className="text-[15px] font-normal leading-[1.45] sm:text-base">
                    {step.text}
                  </span>
                  <span className={`text-[11px] ${i === 0 ? "text-primary" : "text-fg/36"}`}>
                    {step.time}
                  </span>
                </Reveal>
              ))}
            </div>
            <Reveal y={22} delay={0.28}>
              <Link
                href="#kontakt"
                className="mt-9 inline-flex w-fit rounded-full bg-fg px-[34px] py-[18px] text-[15px] font-medium text-black transition-colors hover:bg-primary"
              >
                Chcem vidieť návrh
              </Link>
              <p className="mt-[16px] text-[13px] text-fg/38">
                Ak vás nepresvedčí, nič neplatíte.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
