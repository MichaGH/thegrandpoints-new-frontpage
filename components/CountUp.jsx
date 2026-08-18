"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function CountUp({ to, suffix = "", delay = 0, duration = 1.8 }) {
  const numberRef = useRef(null);

  useGSAP(
    () => {
      const number = numberRef.current;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const counter = { value: 0 };

        number.textContent = `0${suffix}`;

        gsap.to(counter, {
          value: to,
          duration,
          delay,
          ease: "power2.out",
          onUpdate: () => {
            number.textContent = `${Math.round(counter.value)}${suffix}`;
          },
          onComplete: () => {
            number.textContent = `${to}${suffix}`;
          },
          scrollTrigger: {
            trigger: number,
            start: "top 86%",
            once: true,
          },
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        number.textContent = `${to}${suffix}`;
      });

      return () => mm.revert();
    },
    { scope: numberRef },
  );

  return (
    <span ref={numberRef} aria-label={`${to}${suffix}`}>
      {to}
      {suffix}
    </span>
  );
}
