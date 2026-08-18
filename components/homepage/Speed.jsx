"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Plocha obrazovky v obrázku macbook-front.jpg (top right bottom left).
const SCREEN_INSET = "3.6% 9.1% 13.8% 9.1%";
const SCREEN_RADIUS = 10;

function SpeedHalf({ variant, label, tech, time, timeColor, uiPill, bar }) {
  return (
    <div className="relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/textures/moss.webp')",
          animation: `tgp-load-${variant} 8s linear infinite`,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.12) 42%, rgba(0,0,0,0.82) 100%)",
        }}
      />
      <div
        className="absolute inset-0 flex items-center justify-center bg-[rgba(4,4,5,0.74)]"
        style={{ animation: `tgp-veil-${variant} 8s linear infinite` }}
      >
        <em
          className="h-[30px] w-[30px] rounded-full border-2 border-fg/14"
          style={{
            borderTopColor: "rgba(242,242,242,0.7)",
            animation: "tgp-rotate 0.85s linear infinite",
          }}
        />
      </div>

      <div className="relative flex h-full flex-col justify-between px-[clamp(10px,2vw,30px)] pt-[clamp(9px,1.8vw,26px)] pb-[clamp(8px,1.6vw,24px)]">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          <span
            className={`text-[clamp(8px,1vw,14px)] font-medium uppercase tracking-[0.1em] sm:tracking-[0.16em] ${label.color}`}
          >
            {label.text}
          </span>
          <span className="text-[clamp(7px,0.85vw,12px)] uppercase tracking-[0.08em] text-fg/38 sm:tracking-[0.12em]">
            {tech}
          </span>
        </div>
        <div
          className="flex flex-col gap-[clamp(4px,0.7vw,9px)]"
          style={{ animation: `tgp-ui-${variant} 8s linear infinite` }}
        >
          <span className="h-[clamp(5px,1vw,14px)] w-[74%] rounded-sm bg-fg/88" />
          <span className="h-[clamp(5px,1vw,14px)] w-[46%] rounded-sm bg-fg/42" />
          <span className={`mt-1 h-[clamp(10px,2vw,28px)] w-[35%] max-w-[104px] rounded-full ${uiPill}`} />
        </div>
        <div>
          <div className="flex items-baseline gap-[clamp(4px,0.8vw,11px)]">
            <span className={`text-[clamp(12px,3.4vw,52px)] font-extralight leading-none tracking-[-0.05em] ${timeColor}`}>
              {time}
            </span>
            <span className="text-[clamp(6px,0.9vw,13px)] leading-tight text-fg/48">
              do zobrazenia obsahu
            </span>
          </div>
          <div className="mt-[clamp(5px,1.2vw,18px)] h-0.5 overflow-hidden bg-fg/12">
            <div
              className={`h-full ${bar}`}
              style={{ animation: `tgp-bar-${variant} 8s linear infinite` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Speed() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const laptopRef = useRef(null);
  const screenRef = useRef(null);
  const verdictRef = useRef(null);
  const glowRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 768px)",
          isMobile: "(max-width: 767px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { isDesktop, reduceMotion } = context.conditions;

          if (reduceMotion) {
            gsap.set(headingRef.current, { autoAlpha: 1, y: 0 });
            gsap.set(laptopRef.current, {
              autoAlpha: 1,
              y: 0,
              scale: isDesktop ? 0.86 : 0.94,
              rotationX: 0,
            });
            gsap.set(screenRef.current, { autoAlpha: 1 });
            gsap.set(verdictRef.current, { autoAlpha: 1, y: 0 });
            gsap.set(glowRef.current, { autoAlpha: 0.5, scale: 1 });
            return;
          }

          gsap.set(headingRef.current, { autoAlpha: 1, y: 0 });
          gsap.set(laptopRef.current, {
            autoAlpha: 0,
            y: isDesktop ? 420 : 300,
            scale: isDesktop ? 0.76 : 0.84,
            rotationX: 11,
            transformOrigin: "50% 100%",
          });
          gsap.set(screenRef.current, { autoAlpha: 0 });
          gsap.set(verdictRef.current, { autoAlpha: 0, y: 34 });
          gsap.set(glowRef.current, { autoAlpha: 0, scale: 0.72 });

          const tl = gsap.timeline({
            defaults: { ease: "power3.inOut" },
            scrollTrigger: {
              id: "speed-showcase",
              trigger: sectionRef.current,
              start: "top top",
              end: () => `+=${Math.round(window.innerHeight * (isDesktop ? 1.8 : 1.45))}`,
              pin: sectionRef.current,
              pinSpacing: true,
              scrub: 0.8,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              snap: {
                snapTo: "labelsDirectional",
                delay: 0.08,
                duration: { min: 0.22, max: 0.58 },
                ease: "power2.inOut",
                inertia: false,
              },
            },
          });

          tl.addLabel("start", 0)
            // MacBook najprv fyzicky vystúpi do záberu a vyrovná perspektívu.
            .to(
              laptopRef.current,
              {
                autoAlpha: 1,
                y: 0,
                scale: 1,
                rotationX: 0,
                duration: 1.2,
                ease: "power3.out",
              },
              0,
            )
            .to(
              glowRef.current,
              { autoAlpha: 0.55, scale: 1.08, duration: 1.1, ease: "power2.out" },
              0.08,
            )
            // Fake speed test sa zapne a prvý waypoint nechá demo čitateľné.
            .to(screenRef.current, { autoAlpha: 1, duration: 0.34, ease: "power1.out" }, 0.72)
            .addLabel("demo", 1.2)
            // Nadpis odovzdá pozornosť výsledku; laptop sa mierne odtiahne.
            .to(
              headingRef.current,
              { autoAlpha: 0, y: -42, duration: 0.48, ease: "power2.in" },
              1.36,
            )
            .to(
              laptopRef.current,
              {
                y: isDesktop ? -82 : -54,
                scale: isDesktop ? 0.83 : 0.89,
                duration: 0.82,
                ease: "power2.inOut",
              },
              1.36,
            )
            .to(
              verdictRef.current,
              { autoAlpha: 1, y: 0, duration: 0.58, ease: "power3.out" },
              1.76,
            )
            .to(glowRef.current, { autoAlpha: 0.34, scale: 0.92, duration: 0.7 }, 1.48)
            .to({}, { duration: 0.46 })
            .addLabel("instant");
        },
      );

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="rychlost"
      className="relative isolate h-[100svh] overflow-hidden bg-black"
    >
      <div
        ref={glowRef}
        className="pointer-events-none absolute left-1/2 top-[55%] h-[min(82vw,1050px)] w-[min(82vw,1050px)] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0"
        style={{
          background:
            "radial-gradient(circle, rgba(0,211,242,0.09) 0%, rgba(0,211,242,0.025) 43%, transparent 72%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto h-full w-full max-w-[1440px] px-6 md:px-14">
        <div
          ref={headingRef}
          className="absolute inset-x-6 top-[11svh] z-20 mx-auto text-center md:inset-x-14 md:top-[10svh]"
        >
          <h2 className="mx-auto whitespace-nowrap text-[clamp(18px,3.2vw,50px)] font-light leading-none tracking-[-0.04em]">
            Každá sekunda vás stojí zákazníka
          </h2>
        </div>

        <div
          className="absolute left-1/2 top-[47%] z-10 w-[min(90vw,1020px)] -translate-x-1/2 -translate-y-1/2 md:top-[55%]"
          style={{ perspective: "1200px" }}
        >
          <div ref={laptopRef} className="relative mx-auto w-full will-change-transform">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/macbook-front.jpg"
              alt="MacBook s porovnaním rýchlosti webov"
              className="block h-auto w-full select-none"
              draggable={false}
            />

            <div
              ref={screenRef}
              className="absolute grid grid-cols-[1fr_1px_1fr] overflow-hidden opacity-0"
              style={{ inset: SCREEN_INSET, borderRadius: SCREEN_RADIUS }}
            >
              <SpeedHalf
                variant="ours"
                label={{ text: "Náš web", color: "text-primary" }}
                tech="Next.js"
                time="0,4 s"
                timeColor="text-primary"
                uiPill="bg-primary/90"
                bar="bg-primary"
              />
              <div className="bg-fg/14" />
              <SpeedHalf
                variant="theirs"
                label={{ text: "Konkurencia", color: "text-fg/60" }}
                tech="Zastaralé"
                time="4,8 s"
                timeColor="text-fg/55"
                uiPill="bg-fg/50"
                bar="bg-fg/50"
              />
            </div>
          </div>
        </div>

        <div
          ref={verdictRef}
          className="absolute inset-x-6 bottom-[7svh] z-20 mx-auto text-center opacity-0 md:inset-x-14 md:bottom-[6svh]"
        >
          <p className="mx-auto text-[clamp(28px,4.2vw,60px)] font-light leading-[1.05] tracking-[-0.04em]">
            Naše weby sú <span className="text-primary">instantné</span>.
          </p>
        </div>
      </div>
    </section>
  );
}
