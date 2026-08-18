import Link from "next/link";

import SplitReveal from "@/components/SplitReveal";
import Reveal from "@/components/Reveal";

export default function Contact() {
  return (
    <section id="kontakt" className="relative overflow-hidden px-6 pt-[160px] pb-[60px] md:px-14">
      <div
        className="absolute inset-0 bg-cover opacity-40"
        style={{ backgroundImage: "url('/textures/terrain.webp')", backgroundPosition: "center 25%" }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, #000 2%, rgba(0,0,0,0.4) 45%, rgba(0,0,0,0.92))" }}
        aria-hidden="true"
      />

      <div className="relative z-2 mx-auto max-w-[1440px] text-center">
        <SplitReveal
          as="h2"
          className="mx-auto max-w-[16ch] text-[clamp(40px,6vw,96px)] font-light leading-[1.02] tracking-[-0.045em]"
        >
          Poďme sa porozprávať
        </SplitReveal>
        <Reveal as="div" className="mt-[46px] flex flex-wrap justify-center gap-4">
          <Link
            href="tel:+421000000000"
            className="rounded-full bg-fg px-[34px] py-[18px] text-[15px] font-medium text-black transition-colors hover:bg-primary"
          >
            +421 000 000 000
          </Link>
          <Link
            href="mailto:ahoj@thegrandpoints.com"
            className="rounded-full border border-fg/20 px-[34px] py-[18px] text-[15px] font-light transition-colors hover:border-fg"
          >
            ahoj@thegrandpoints.com
          </Link>
        </Reveal>
        <p className="mt-[26px] text-sm text-fg/45">Ozveme sa do 24 hodín. Aj v piatok večer.</p>

        <footer className="mt-[150px] flex flex-wrap items-center justify-between gap-6 border-t border-fg/10 pt-7 text-xs text-fg/40">
          <span>© 2026 TheGrandPoints s.r.o.</span>
          <div className="flex gap-7">
            <Link href="#sluzby" className="transition-colors hover:text-primary">Služby</Link>
            <Link href="#proces" className="transition-colors hover:text-primary">Proces</Link>
            <Link href="#kontakt" className="transition-colors hover:text-primary">Kontakt</Link>
          </div>
          <span>Instagram · LinkedIn · Behance</span>
        </footer>
      </div>
    </section>
  );
}
