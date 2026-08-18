"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
  Centrálne nastavenia reveal animácie — meň na JEDNOM mieste a prejaví sa všade.
  Reveal = jemný nábeh zdola (y) + opacity, spustený keď element vojde do viewportu.
*/
export const REVEAL = {
  y: 32,
  duration: 0.9,
  ease: "power3.out",
  start: "top 82%", // kedy sa spustí (top elementu dosiahne 82 % výšky viewportu)
};

/*
  <Reveal> nahrádza samotný element (cez `as`), takže NEpridáva žiadny obal do DOM.
  Vnorené <Reveal> vnútri <Reveal> fungujú nezávisle (žiadny konflikt rodič/dieťa),
  lebo každý má vlastný trigger na seba.

  Použitie:
    <Reveal as="div" className="...">…</Reveal>
    <Reveal as="h2" delay={0.1}>Nadpis</Reveal>
*/
export default function Reveal({
  as: Tag = "div",
  delay = 0,
  y = REVEAL.y,
  className,
  children,
  ...rest
}) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const el = ref.current;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y },
          {
            autoAlpha: 1,
            y: 0,
            duration: REVEAL.duration,
            ease: REVEAL.ease,
            delay,
            scrollTrigger: {
              trigger: el,
              start: REVEAL.start,
              toggleActions: "play none none none",
            },
          },
        );
      });

      // Bez pohybu — rovno viditeľné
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
