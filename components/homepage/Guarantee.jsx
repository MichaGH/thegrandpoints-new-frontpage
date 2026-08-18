import Reveal from "@/components/Reveal";

const guarantees = [
  { title: "Rok záruky na kód", desc: "Naša chyba, naša oprava. Bezplatne." },
  { title: "Odpoveď do 24 hodín", desc: "Píšete človeku, ktorý web staval — nie tiketu." },
  { title: "Web patrí vám", desc: "Doména, kód aj obsah. Bez povinných poplatkov." },
];

export default function Guarantee() {
  return (
    <section className="relative px-6 pt-0 pb-[160px] md:px-14">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-14 border-t border-fg/10 pt-14 md:grid-cols-3">
        {guarantees.map((g, i) => (
          <Reveal key={g.title} as="div" delay={i * 0.08}>
            <h3 className="mb-3 text-[18px] font-normal">{g.title}</h3>
            <p className="text-[15px] leading-[1.65] text-fg/52">{g.desc}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
