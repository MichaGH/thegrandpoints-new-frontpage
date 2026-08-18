import Link from "next/link";

import Reveal from "@/components/Reveal";
import SplitReveal from "@/components/SplitReveal";

const services = [
  {
    name: "SEO a GEO",
    desc: "Aby vás našli ľudia v Google aj zákazníci, ktorí sa dnes pýtajú AI.",
    chips: ["SEO audit", "GEO — AI SEO", "Lokálne SEO"],
    href: "/sk/seo",
  },
  {
    name: "Marketing a PPC",
    desc: "Kampane, ktoré vedia, koľko stojí jeden zákazník.",
    chips: ["Google Ads", "Meta Ads", "Reporty"],
    href: "/sk/marketing",
  },
  {
    name: "Sociálne siete",
    desc: "Správa profilov a obsah, ktorý nevyzerá ako výplň.",
    chips: ["Stratégia", "Grafika", "Komunita"],
    href: "/sk/socialne-siete",
  },
  {
    name: "Grafický dizajn",
    desc: "Tlač, bannery, prezentácie, obaly — jeden vizuálny jazyk.",
    chips: ["Tlačoviny", "Bannery", "Prezentácie"],
    href: "/sk/graficky-dizajn",
  },
  {
    name: "Rebranding",
    desc: "Nové meno, logo a pravidlá. Od stratégie po manuál značky.",
    chips: ["Naming", "Logo", "Manuál značky"],
    href: "/sk/rebranding",
  },
  {
    name: "Správa a rast",
    desc: "Web nezostane stáť. Meriame, dopĺňame, zlepšujeme.",
    chips: ["Údržba", "Obsah", "A/B testy"],
    href: "/sk/sprava-webu",
  },
];

export default function OtherServices() {
  return (
    <section id="sluzby" className="relative px-6 pt-0 pb-[170px] md:px-14">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-16 border-b border-fg/10 pb-8">
          <SplitReveal
            as="h2"
            className="max-w-[24ch] text-[clamp(30px,3.4vw,56px)] font-light leading-[1.08] tracking-[-0.04em]"
          >
            Kompletné riešenia
          </SplitReveal>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal
              key={s.name}
              as="div"
              delay={(i % 3) * 0.08}
            >
              <Link
                href={s.href}
                className="group relative flex h-full min-h-[380px] flex-col overflow-hidden rounded-[28px] border border-fg/10 bg-[linear-gradient(180deg,#141416_0%,#0A0A0C_100%)] p-10 transition-[translate,border-color] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:-translate-y-2 hover:border-fg/25"
              >
                {/* Hover glow */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: "radial-gradient(70% 55% at 50% 0%, rgba(0,211,242,0.12), transparent 72%)" }}
                  aria-hidden="true"
                />

                <span className="relative text-[13px] font-medium tracking-[0.22em] text-fg/25">
                  0{i + 1}
                </span>
                <h3 className="relative mt-9 text-[clamp(22px,2vw,30px)] font-normal tracking-[-0.025em]">
                  {s.name}
                </h3>
                <p className="relative mt-3.5 max-w-[34ch] text-[15px] leading-[1.6] text-fg/50">
                  {s.desc}
                </p>

                <div className="relative mt-auto pt-9">
                  <div className="mb-7 flex flex-wrap gap-2">
                    {s.chips.map((c) => (
                      <span
                        key={c}
                        className="rounded-full border border-fg/10 px-3 py-1.5 text-[12px] text-fg/55 transition-colors group-hover:border-fg/20"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-2 text-[14px] text-fg/80">
                    Detail služby
                    <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
