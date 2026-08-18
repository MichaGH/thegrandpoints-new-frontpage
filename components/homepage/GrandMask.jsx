"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Počiatočná škála masky — cez stredovú dieru vidno celý obraz. Laditeľné.
const MASK_START_SCALE = 80;

// Bod, do ktorého sa zoomuje (transform-origin). "50% 50%" = presný stred.
// Trošku hore = menšie Y. POZOR: pri object-cover je 100 %-ne konzistentné
// len "50% 50%" (stred SVG je vždy v strede obrazovky). Iná hodnota môže na
// netypických pomeroch strán (napr. 16:10) mierne driftovať — finálne radšej
// vycentruj cieľový ťah priamo v SVG a nechaj "50% 50%".
const MASK_ORIGIN = "50% 50%";

export default function GrandMask() {
  const sectionRef = useRef(null);
  const maskRef = useRef(null);
  const textRef = useRef(null);
  const videoRef = useRef(null);

  // Prehrávanie videa riadené viditeľnosťou sekcie (IntersectionObserver).
  // Pin-agnostické: počas pinu je sekcia viditeľná → video hrá CELÝ ČAS, kým je
  // na ňom maska. rootMargin spustí načítanie/hranie skôr, nech je pripravené.
  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { rootMargin: "60% 0px 60% 0px", threshold: 0 },
    );
    io.observe(section);
    return () => io.disconnect();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 1025px)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { isDesktop, reduce } = ctx.conditions;

          gsap.set(maskRef.current, { transformOrigin: MASK_ORIGIN });

          // Mobil/tablet + reduced-motion: rovno usadená maska
          if (!isDesktop || reduce) {
            gsap.set(maskRef.current, { scale: 1 });
            gsap.set(textRef.current, { opacity: 0 });
            return;
          }

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              // +150% = animácia, +30% navyše = podržanie usadenej masky (štvrť scrollu)
              end: "+=180%",
              scrub: true,
              pin: true,
            },
          });

          // 1) text sa objaví
          tl.fromTo(
            textRef.current,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.3, ease: "power1.out" },
            0,
          )
            // 2) text zmizne
            .to(
              textRef.current,
              { opacity: 0, y: -30, duration: 0.3, ease: "power1.in" },
              0.55,
            )
            // 3) maska padne zo Z-osi (scale 80 → 1) a usadí ELITE
            .fromTo(
              maskRef.current,
              { scale: MASK_START_SCALE },
              { scale: 1, duration: 1.1, ease: "none" },
              0.4,
            )
            // 4) podrž usadenú masku ešte kúsok, nech sa dá zachytiť (laditeľné)
            .to({}, { duration: 0.3 });
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="showcase"
      className="relative h-screen overflow-hidden bg-black"
    >
      {/* Video na celú obrazovku — earth na čiernom vesmíre (vrch čierny = plynulý prechod). */}
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
      >
        <source src="/videos/earth.mp4" type="video/mp4" />
      </video>
      {/* Veľmi jemný scrim len pre čitateľnosť textu (text má aj text-shadow) */}
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(120% 90% at 50% 50%, rgba(0,0,0,0), rgba(0,0,0,0.22))" }}
        aria-hidden="true"
      />

      {/* Text — objaví sa a zmizne pred pádom masky */}
      <div
        ref={textRef}
        className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-6 text-center"
        style={{ opacity: 0 }}
      >
        <h2 className="text-[clamp(40px,7vw,104px)] font-light leading-[1.02] tracking-[-0.045em] [text-shadow:0_2px_34px_rgba(0,0,0,0.7)]">
          Staňte sa rozpoznateľnými
        </h2>
      </div>

      {/*
        Maska = čierny SVG s vyrezaným slovom. object-cover object-center =>
        pokryje KAŽDÚ obrazovku, slovo ostáva v strede. Scale 80 → 1.
        Iba transform (GPU) — žiadny clip-path/filter, takže žiadny jank.
      */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={maskRef}
        src="/images/mask-logo.svg"
        alt="GRAND"
        className="absolute inset-0 z-20 h-full w-full object-cover object-center"
        style={{ transform: `scale(${MASK_START_SCALE})`, transformOrigin: MASK_ORIGIN }}
      />
    </section>
  );
}
