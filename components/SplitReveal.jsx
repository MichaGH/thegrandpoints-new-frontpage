"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

// Centrálne nastavenia — meň na jednom mieste.
export const SPLIT = {
  duration: 0.9,
  ease: "expo.out",
  stagger: 0.08,
  yPercent: 115,
  start: "top 85%",
};

/*
  <SplitReveal> — nadpis, ktorý sa odkryje slovo po slove zdola cez masku.
  Zachováva vnorené <span class="text-primary"> (zvýraznené slová ostanú accent).
  Nahrádza samotný element cez `as` (žiadne extra DOM).

  Použitie:
    <SplitReveal as="h1" className="...">Text s <span className="text-primary">accentom</span></SplitReveal>
*/
export default function SplitReveal({
  as: Tag = "h2",
  className,
  children,
  stagger = SPLIT.stagger,
  start = SPLIT.start,
  ...rest
}) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const el = ref.current;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        SplitText.create(el, {
          type: "lines,words",
          mask: "lines",
          autoSplit: true, // re-split po načítaní fontu / resize
          onSplit: (self) =>
            gsap.from(self.words, {
              yPercent: SPLIT.yPercent,
              opacity: 0,
              duration: SPLIT.duration,
              ease: SPLIT.ease,
              stagger,
              scrollTrigger: { trigger: el, start, once: true },
            }),
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(el, { autoAlpha: 1 });
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
