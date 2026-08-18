import SplitReveal from "@/components/SplitReveal";
import Reveal from "@/components/Reveal";

const steps = [
  { title: "Rozhovor", desc: "Zistíme, komu predávate a prečo si vyberú vás." },
  { title: "Návrh a texty", desc: "Štruktúra stránok a obsah — ešte pred prvým pixelom." },
  { title: "Dizajn", desc: "Kreslíme od nuly. Dve kolá pripomienok, mobil vrátane." },
  { title: "Vývoj", desc: "Ručne písaný kód. Obsah si potom meníte sami." },
  { title: "Spustenie a rast", desc: "Meriame, ladíme, staráme sa. SEO aj kampane." },
];

export default function Process() {
  return (
    <section id="proces" className="relative px-6 pt-0 pb-[170px] md:px-14">
      <div className="mx-auto max-w-[1440px]">
        <SplitReveal
          as="h2"
          className="mb-[72px] text-[clamp(28px,3vw,46px)] font-light tracking-[-0.035em]"
        >
          Ako to prebieha
        </SplitReveal>
        <div className="relative grid grid-cols-2 gap-x-7 gap-y-12 sm:grid-cols-3 md:grid-cols-5 md:gap-y-0">
          {/* Časová os — GSAP ju neskôr necháva rásť so scrollom */}
          <div className="absolute inset-x-0 top-[5px] hidden h-px bg-fg/12 md:block" />
          <div className="absolute left-0 top-[5px] hidden h-px w-1/5 bg-primary md:block" />
          {steps.map((step, i) => (
            <Reveal key={step.title} as="div" delay={i * 0.08}>
              <span
                className={`relative z-2 block h-[11px] w-[11px] rounded-full ${i === 0 ? "bg-primary" : "bg-fg/25"}`}
              />
              <h3 className="mb-2.5 mt-8 text-[17px] font-normal tracking-[-0.01em]">
                {step.title}
              </h3>
              <p className="text-sm leading-[1.6] text-fg/50">{step.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
