import Link from "next/link";

import ServicesRail from "./ServicesRail";
import SplitReveal from "@/components/SplitReveal";
import Reveal from "@/components/Reveal";

/* Zdieľané triedy karty webstránky */
const cardClass =
  "group/card relative flex h-full min-h-[590px] flex-col overflow-hidden rounded-[30px] border border-fg/8 bg-[linear-gradient(180deg,#15151A_0%,#08080A_58%)] px-[38px] pt-[42px] transition-[translate,border-color] duration-[600ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:-translate-y-2 hover:border-fg/20";
const screenClass =
  "w-[84%] overflow-hidden rounded-t-[13px] border border-b-0 border-fg/12 bg-[#0B0B0D] shadow-[0_-26px_70px_rgba(0,0,0,0.7)]";

function CardShell({ href, title, desc, children }) {
  return (
    <Link href={href} className={cardClass}>
      <h3 className="relative m-0 max-w-[85%] text-[clamp(26px,2.4vw,38px)] font-normal leading-[1.05] tracking-[-0.035em]">
        {title}
      </h3>
      <p className="relative mt-[18px] max-w-[26ch] text-[17px] leading-[1.5] text-fg/55">
        {desc}
      </p>
      <span
        className="relative ml-auto mt-1 block text-[clamp(46px,4.6vw,70px)] font-extralight leading-none text-fg/20 transition-[translate,color] duration-500 group-hover/card:translate-x-2 group-hover/card:text-fg/62"
        aria-hidden="true"
      >
        &gt;
      </span>
      <div className="relative mx-[-38px] mt-auto flex justify-center pt-8">
        {children}
      </div>
    </Link>
  );
}

/* 01 — Firemný web */
function FiremnyWebMock() {
  return (
    <div className={screenClass}>
      <div className="flex items-center gap-1.5 border-b border-fg/7 px-[14px] py-[11px]">
        <em className="h-1.5 w-1.5 rounded-full bg-fg/15" />
        <em className="h-1.5 w-1.5 rounded-full bg-fg/15" />
        <em className="h-1.5 w-1.5 rounded-full bg-fg/15" />
        <span className="ml-2.5 h-[15px] flex-1 rounded-full bg-fg/5" />
      </div>
      <div className="relative flex h-[210px] flex-col overflow-hidden px-6 py-[22px]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('/textures/moss.webp')" }}
        />
        <div className="relative mb-[26px] flex items-center justify-between">
          <span className="h-[7px] w-[54px] rounded bg-fg/50" />
          <span className="flex gap-2.5">
            <span className="h-[5px] w-[26px] rounded bg-fg/20" />
            <span className="h-[5px] w-[26px] rounded bg-fg/20" />
            <span className="h-[5px] w-[26px] rounded bg-fg/20" />
          </span>
        </div>
        <div className="relative flex flex-col gap-2">
          <span className="h-[15px] w-[72%] rounded bg-fg/42" />
          <span className="h-[15px] w-[48%] rounded bg-fg/24" />
          <span className="mt-2.5 h-6 w-[92px] rounded-full bg-primary/85" />
        </div>
        <div className="relative mt-[26px] grid grid-cols-3 gap-[9px]">
          <span className="h-[52px] rounded-[5px] border border-fg/7 bg-fg/6" />
          <span className="h-[52px] rounded-[5px] border border-fg/7 bg-fg/6" />
          <span className="h-[52px] rounded-[5px] border border-fg/7 bg-fg/6" />
        </div>
      </div>
    </div>
  );
}

/* 02 — E-shop */
function EshopMock() {
  const products = ["moss.webp", "terrain.webp", "stones_noir.png"];
  return (
    <div className={screenClass}>
      <div className="flex items-center justify-between border-b border-fg/7 px-4 py-[13px]">
        <span className="h-[7px] w-[42px] rounded bg-fg/45" />
        <span className="flex items-center gap-[9px]">
          <span className="h-[5px] w-[30px] rounded bg-fg/18" />
          <span className="relative h-5 w-5 rounded-md bg-fg/8">
            <em className="absolute -right-[3px] -top-[3px] h-3 w-3 rounded-full bg-primary" />
          </span>
        </span>
      </div>
      <div className="flex h-[210px] flex-col gap-[18px] px-4 py-[18px]">
        <div className="grid grid-cols-3 gap-2.5">
          {products.map((img) => (
            <span key={img} className="flex flex-col gap-[7px]">
              <span
                className="h-[74px] rounded-[7px] border border-fg/8 bg-cover bg-center saturate-[0.45]"
                style={{ backgroundImage: `url('/textures/${img}')` }}
              />
              <span className="h-1.5 w-[66%] rounded bg-fg/28" />
              <span className="h-1.5 w-[34%] rounded bg-fg/50" />
            </span>
          ))}
        </div>
        <span className="block h-[30px] rounded-full bg-primary/90" />
      </div>
    </div>
  );
}

/* 03 — Systém na mieru */
function SystemMock() {
  const rows = ["62px", "46px", "72px", "52px"];
  return (
    <div className={`${screenClass} grid grid-cols-[54px_1fr]`}>
      <div className="flex flex-col items-center gap-[13px] border-r border-fg/7 py-[15px]">
        <em className="h-4 w-4 rounded-[5px] bg-primary/85" />
        <em className="h-4 w-4 rounded-[5px] bg-fg/10" />
        <em className="h-4 w-4 rounded-[5px] bg-fg/10" />
        <em className="h-4 w-4 rounded-[5px] bg-fg/10" />
      </div>
      <div className="flex h-[244px] flex-col gap-4 px-[18px] py-4">
        <div className="flex items-center justify-between">
          <span className="h-[7px] w-[58px] rounded bg-fg/45" />
          <span className="h-[18px] w-[46px] rounded-full bg-fg/8" />
        </div>
        <div className="flex gap-2">
          <span className="h-11 flex-1 rounded-md border border-primary/16 bg-primary/[0.07]" />
          <span className="h-11 flex-1 rounded-md border border-fg/7 bg-fg/5" />
          <span className="h-11 flex-1 rounded-md border border-fg/7 bg-fg/5" />
        </div>
        <div className="flex flex-col">
          {rows.map((w, i) => (
            <span
              key={i}
              className="flex items-center gap-3 border-t border-fg/6 py-[9px]"
            >
              <em
                className={`h-1.5 w-1.5 rounded-full ${i === 0 ? "bg-primary" : "bg-fg/25"}`}
              />
              <span className="h-1.5 rounded bg-fg/30" style={{ width: w }} />
              <em className="flex-1" />
              <span className="h-1.5 w-[30px] rounded bg-fg/16" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function WebCreation() {
  return (
    <section id="webstranky" className="relative px-6 pt-[30px] pb-[120px] md:px-14">
      <div className="mx-auto max-w-[1440px]">
        {/* Intro */}
        <div className="mx-auto mb-[52px] max-w-[1080px] text-center">
          <SplitReveal
            as="h2"
            className="mx-auto max-w-[19ch] text-[clamp(34px,4.6vw,68px)] font-light leading-[1.06] tracking-[-0.04em]"
          >
            Web, o ktorom Vaša konkurencia sníva
          </SplitReveal>
          <p className="mx-auto mt-6 max-w-[48ch] text-[16px] leading-[1.6] text-fg/50">
            Moderný Next.js základ. Rýchly dnes, pripravený rásť zajtra.
          </p>
        </div>

        {/* Tri karty */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <Reveal className="h-full will-change-transform" y={46}>
            <CardShell
              href="/sk/tvorba-webstranok"
              title="Webstránka"
              desc="Vaša firma, konečne dobre vysvetlená."
            >
              <FiremnyWebMock />
            </CardShell>
          </Reveal>
          <Reveal className="h-full will-change-transform" y={46} delay={0.12}>
            <CardShell
              href="/sk/eshopy"
              title="E-shop"
              desc="Od výberu po zaplatenie za tri kliky."
            >
              <EshopMock />
            </CardShell>
          </Reveal>
          <Reveal className="h-full will-change-transform" y={46} delay={0.24}>
            <CardShell
              href="/sk/webove-systemy"
              title="Systém na mieru"
              desc="Nástroj, aký si nikde nekúpite."
            >
              <SystemMock />
            </CardShell>
          </Reveal>
        </div>

        {/* Rail so šípkami */}
        <ServicesRail />
      </div>
    </section>
  );
}
