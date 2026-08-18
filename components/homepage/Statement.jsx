import SplitReveal from "@/components/SplitReveal";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";

const stats = [
  { to: 8, label: "Rokov skúseností" },
  { to: 140, suffix: "+", label: "Projektov" },
  { to: 98, label: "Priemerné PageSpeed" },
  { to: 24, suffix: " h", label: "Odpoveď na dopyt" },
];

export default function Statement() {
  return (
    <section className="relative overflow-hidden px-6 pt-[170px] pb-[140px] text-center md:px-14">
      {/* Textúra hore (placeholder) */}
      <div
        className="absolute inset-x-0 top-0 h-[560px] bg-cover opacity-40"
        style={{
          backgroundImage: "url('/textures/stones_noir.png')",
          backgroundPosition: "center top",
          maskImage: "linear-gradient(180deg, #000 5%, transparent 92%)",
          WebkitMaskImage: "linear-gradient(180deg, #000 5%, transparent 92%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-2 mx-auto max-w-[1180px]">
        <SplitReveal
          as="h2"
          className="mx-auto max-w-[24ch] text-[clamp(32px,4.4vw,68px)] font-light leading-[1.14] tracking-[-0.035em]"
        >
          Prečo sa uspokojiť s dobrým, keď môžete mať{" "}
          <span className="text-primary">najlepšie</span>?
        </SplitReveal>
        <p className="mx-auto mt-8 max-w-[46ch] text-[17px] leading-[1.65] text-fg/55">
          Žiadne zastarané technológie ani tuctové šablóny. Všetko kreslíme a
          programujeme od nuly.
        </p>

        <div className="mt-[110px] grid grid-cols-2 gap-6 border-t border-fg/10 pt-[46px] md:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} as="div" delay={i * 0.1}>
              <div className="text-[clamp(34px,3.4vw,54px)] font-extralight leading-none tracking-[-0.04em]">
                <CountUp
                  to={stat.to}
                  suffix={stat.suffix}
                  delay={i * 0.08}
                />
              </div>
              <span className="mt-[14px] block text-[11px] uppercase tracking-[0.16em] text-fg/42">
                {stat.label}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
