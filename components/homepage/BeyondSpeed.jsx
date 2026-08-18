"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const capabilities = [
  {
    heading: "SEO ready",
    sub: "Google vás nájde skôr než konkurenciu.",
    side: "left",
  },
  {
    heading: "Viditeľní v AI",
    sub: "Odporučí vás aj umelá inteligencia.",
    pills: ["ChatGPT", "Perplexity", "Gemini", "Grok", "Claude"],
    side: "right",
  },
  {
    heading: "Cloudflare Protected",
    sub: "Online aj vtedy, keď to inde padá.",
    side: "left",
  },
];

export default function BeyondSpeed() {
  const sectionRef = useRef(null);
  const introRef = useRef(null);
  const questionRef = useRef(null);
  const answerRef = useRef(null);
  const timelineRef = useRef(null);
  const lineRef = useRef(null);
  const mobileReadyRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          all: "(min-width: 0px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const items = gsap.utils.toArray(".capability-item");

          if (context.conditions.reduceMotion) {
            gsap.set([questionRef.current, answerRef.current, mobileReadyRef.current], {
              autoAlpha: 1,
              y: 0,
              scale: 1,
            });
            gsap.set(lineRef.current, { scaleY: 1 });
            gsap.set(items, { autoAlpha: 1, x: 0, y: 0 });
            return;
          }

          gsap.set(questionRef.current, { autoAlpha: 1, y: 42 });
          gsap.set(answerRef.current, { autoAlpha: 0, y: 30 });

          const introTl = gsap.timeline({
            defaults: { ease: "power3.inOut" },
            scrollTrigger: {
              id: "beyond-speed-intro",
              trigger: introRef.current,
              start: "top top",
              end: () => `+=${Math.round(window.innerHeight * 0.95)}`,
              pin: introRef.current,
              pinSpacing: true,
              scrub: 0.75,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              snap: {
                snapTo: "labelsDirectional",
                delay: 0.08,
                duration: { min: 0.2, max: 0.52 },
                ease: "power2.inOut",
                inertia: false,
              },
            },
          });

          introTl
            .addLabel("question", 0)
            .to(
              questionRef.current,
              { y: 0, duration: 0.72, ease: "power3.out" },
              0,
            )
            .to({}, { duration: 0.28 })
            .to(
              questionRef.current,
              { y: -54, autoAlpha: 0.36, scale: 0.92, duration: 0.66 },
              1,
            )
            .to(
              answerRef.current,
              { autoAlpha: 1, y: 0, duration: 0.62, ease: "power3.out" },
              1.12,
            )
            .addLabel("with-us", 1.74)
            .to({}, { duration: 0.42 })
            .addLabel("timeline");

          gsap.fromTo(
            lineRef.current,
            { scaleY: 0, transformOrigin: "top" },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: timelineRef.current,
                start: "top 68%",
                end: "bottom 58%",
                scrub: 0.55,
              },
            },
          );

          items.forEach((item) => {
            const comesFromLeft = item.dataset.side === "left";

            gsap.fromTo(
              item,
              {
                autoAlpha: 0,
                x: comesFromLeft ? -42 : 42,
                y: 24,
              },
              {
                autoAlpha: 1,
                x: 0,
                y: 0,
                duration: 0.9,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: item,
                  start: "top 76%",
                  toggleActions: "play none none none",
                },
              },
            );
          });

          gsap.fromTo(
            mobileReadyRef.current,
            { autoAlpha: 0, y: 42, scale: 0.9 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: mobileReadyRef.current,
                start: "top 74%",
                toggleActions: "play none none none",
              },
            },
          );
        },
      );

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} id="viac-ako-rychlost" className="relative bg-black">
      {/* Samostatný filmový most medzi verdictom MacBooku a zoznamom vlastností. */}
      <div ref={introRef} className="relative h-[100svh] overflow-hidden bg-black px-6 md:px-14">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="mx-auto w-full max-w-[1120px] text-center">
            <h2
              ref={questionRef}
              className="mx-auto max-w-[19ch] text-[clamp(38px,5.6vw,82px)] font-light leading-[1.04] tracking-[-0.045em]"
            >
              Nestačí však byť len rýchly.
            </h2>
            <p
              ref={answerRef}
              className="mt-10 text-[clamp(28px,3.6vw,52px)] font-light leading-none tracking-[-0.035em] text-primary"
            >
              S nami ste
            </p>
          </div>
        </div>
      </div>

      <div
        ref={timelineRef}
        className="relative mx-auto max-w-[1180px] px-6 pt-[8svh] pb-[6svh] md:px-14 md:pt-[12svh]"
      >
        <div
          className="absolute bottom-[28svh] left-[31px] top-[8svh] w-px bg-fg/10 md:bottom-[34svh] md:left-1/2 md:top-[12svh]"
          aria-hidden="true"
        >
          <span ref={lineRef} className="block h-full w-full bg-primary" />
        </div>

        <div className="relative">
          {capabilities.map((item) => {
            const isLeft = item.side === "left";

            return (
              <div
                key={item.heading}
                className="grid min-h-[42svh] grid-cols-[15px_1fr] items-center gap-8 md:min-h-[46svh] md:grid-cols-[1fr_72px_1fr] md:gap-0"
              >
                <div
                  className={`capability-item col-start-2 max-w-[470px] ${
                    isLeft
                      ? "md:col-start-1 md:justify-self-end md:pr-12 md:text-right"
                      : "md:col-start-3 md:pl-12"
                  }`}
                  data-side={item.side}
                >
                  <h3 className="text-[clamp(34px,4.6vw,68px)] font-light leading-[1.04] tracking-[-0.045em]">
                    {item.heading}
                  </h3>
                  <p className="mt-5 text-[clamp(16px,1.5vw,19px)] leading-[1.6] text-fg/50">
                    {item.sub}
                  </p>

                  {item.pills && (
                    <div className="mt-7 flex flex-wrap gap-2.5 md:justify-start">
                      {item.pills.map((pill) => (
                        <span
                          key={pill}
                          className="rounded-full border border-fg/12 bg-fg/[0.035] px-3.5 py-2 text-[12px] text-fg/62"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <span
                  className="relative col-start-1 row-start-1 h-[15px] w-[15px] rounded-full border border-primary/60 bg-black md:col-start-2 md:justify-self-center"
                  aria-hidden="true"
                >
                  <span className="absolute inset-[4px] rounded-full bg-primary" />
                </span>
              </div>
            );
          })}

          <div className="relative flex min-h-[58svh] items-center justify-center pt-[7svh] text-center md:min-h-[68svh] md:pt-[10svh]">
            <span
              className="absolute left-0 top-[22%] h-[15px] w-[15px] rounded-full border border-primary/60 bg-black md:left-1/2 md:-translate-x-1/2"
              aria-hidden="true"
            >
              <span className="absolute inset-[4px] rounded-full bg-primary" />
            </span>

            <p
              ref={mobileReadyRef}
              className="relative z-10 bg-black px-5 text-[clamp(46px,8vw,112px)] font-light leading-none tracking-[-0.055em]"
            >
              Mobile <span className="text-primary">ready</span>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
