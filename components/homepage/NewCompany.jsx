import Link from "next/link";

import SplitReveal from "@/components/SplitReveal";
import Reveal from "@/components/Reveal";

const deliverables = [
  "Naming",
  "Logo a vizuál",
  "Web alebo e-shop",
  "Tlačoviny",
  "Sociálne siete",
  "Manuál značky",
];

export default function NewCompany() {
  return (
    <section className="relative px-6 pt-0 pb-[170px] md:px-14">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[4px] border border-fg/12 px-8 py-[90px] md:px-16">
        {/* Textúra v ráme (placeholder) */}
        <div
          className="absolute inset-0 bg-cover opacity-30 [transform:scaleY(-1)]"
          style={{ backgroundImage: "url('/textures/stones_noir.png')", backgroundPosition: "center 55%" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(95deg, #000 32%, rgba(0,0,0,0.45))" }}
          aria-hidden="true"
        />

        <div className="relative grid grid-cols-1 items-center gap-16 md:grid-cols-2 md:gap-[72px]">
          <div>
            <span className="text-[11px] uppercase tracking-[0.2em] text-primary">
              Začínate od nuly
            </span>
            <SplitReveal
              as="h2"
              className="mt-6 mb-[18px] max-w-[18ch] text-[clamp(28px,3.2vw,50px)] font-light leading-[1.08] tracking-[-0.04em]"
            >
              Celá značka na jeden podpis
            </SplitReveal>
            <p className="mb-[34px] max-w-[40ch] text-base leading-[1.7] text-fg/58">
              Meno, logo, web aj sociálne siete navrhneme ako jeden celok a
              spustíme naraz.
            </p>
            <Link
              href="#kontakt"
              className="inline-flex rounded-full bg-fg px-[30px] py-[15px] text-sm font-medium text-black transition-colors hover:bg-primary"
            >
              Chcem cenovú ponuku
            </Link>
          </div>
          <Reveal as="div" className="grid grid-cols-2 gap-3.5">
            {deliverables.map((d) => (
              <span
                key={d}
                className="rounded-[3px] border border-fg/9 bg-fg/[0.045] px-[22px] py-5 text-sm text-fg/75"
              >
                {d}
              </span>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
