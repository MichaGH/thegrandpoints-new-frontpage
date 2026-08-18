"use client";

import { useState } from "react";

const faq = [
  {
    q: "Ako to, že je návrh zadarmo?",
    a: "Pretože si veríme. Postavíme vám skutočnú úvodnú stránku a pošleme odkaz — kliknite si, ukážte kolegom, pýtajte sa. Ak vás nepresvedčí, rozlúčime sa a nič neplatíte. Ak áno, dokončíme celý web.",
  },
  {
    q: "Koľko stojí web?",
    a: "Jednoduchá prezentácia začína okolo 1 200 €, väčší firemný web sa pohybuje medzi 3 000 a 8 000 €, e-shopy a systémy vyššie. Presnú sumu poviem po rozhovore.",
  },
  {
    q: "Ako dlho to trvá?",
    a: "Menší web tri až štyri týždne, väčší projekt dva až tri mesiace. Termín dostanete písomne na začiatku.",
  },
  {
    q: "Budem si vedieť meniť obsah sám?",
    a: "Áno. Dostanete jednoduchý editor na texty, fotky aj články. Naučíme vás to na jednom hovore.",
  },
  {
    q: "Prečo nie WordPress?",
    a: "WordPress vie všetko, ale platíte za to pomalosťou, aktualizáciami a bezpečnostnými dierami. My používame novšiu technológiu, na ktorej bežia aj svetové značky.",
  },
  {
    q: "Upravíte aj môj existujúci web?",
    a: "Ak je postavený rozumne, áno. Ak stojí na zastaranej technológii alebo šablóne zlepenej z pluginov, povieme na rovinu, že sa to neoplatí.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="relative px-6 pt-0 pb-[170px] md:px-14">
      <div className="mx-auto max-w-[1000px]">
        <h2 className="mb-14 text-center text-[clamp(28px,3vw,46px)] font-light tracking-[-0.035em]">
          Časté otázky
        </h2>
        {faq.map((item, i) => {
          const isOpen = open === i;
          return (
            <button
              key={item.q}
              type="button"
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              className="block w-full cursor-pointer border-t border-fg/10 py-7 text-left"
            >
              <div className="flex items-center justify-between gap-8">
                <h3 className="text-[18px] font-normal tracking-[-0.015em] text-fg/92">
                  {item.q}
                </h3>
                <span className="text-[22px] font-extralight text-fg/40">
                  {isOpen ? "−" : "+"}
                </span>
              </div>
              {isOpen && (
                <p className="mt-4 max-w-[68ch] text-[15px] leading-[1.75] text-fg/55">
                  {item.a}
                </p>
              )}
            </button>
          );
        })}
        <div className="border-t border-fg/10" />
      </div>
    </section>
  );
}
