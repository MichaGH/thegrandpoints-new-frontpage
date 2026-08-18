"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import MobileStage from "@/components/homepage/MobileStage";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const FINAL_ROTATION_Y = 0.22;

export default function Mobile() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const copyRef = useRef(null);
  const haloRef = useRef(null);

  // GSAP animuje obyčajný objekt; WebGL scéna si z neho preberá polohu.
  // Vďaka tomu telefón a HTML text bežia na jednej presnej timeline.
  const phonePoseRef = useRef({
    x: 0,
    y: 0,
    rotationX: 0,
    rotationY: FINAL_ROTATION_Y,
    rotationZ: 0,
    scale: 1,
  });
  const applyPhonePoseRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 1024px)",
          isMobile: "(max-width: 1023px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { isDesktop, reduceMotion } = context.conditions;
          const pose = phonePoseRef.current;
          const finalPose = isDesktop
            ? {
                x: -1.48,
                y: -0.02,
                rotationX: 0.015,
                rotationY: FINAL_ROTATION_Y,
                rotationZ: -0.015,
                scale: 1.02,
              }
            : {
                x: 0,
                y: 0.52,
                rotationX: 0.015,
                rotationY: FINAL_ROTATION_Y,
                rotationZ: -0.015,
                scale: 0.68,
              };

          const applyPose = () => applyPhonePoseRef.current?.(pose);

          if (reduceMotion) {
            Object.assign(pose, finalPose);
            applyPose();
            gsap.set([headingRef.current, copyRef.current], {
              autoAlpha: 1,
              y: 0,
            });
            gsap.set(haloRef.current, { autoAlpha: 0.72, scale: 1 });
            return;
          }

          const startPose = isDesktop
            ? {
                x: 0.62,
                y: 0.12,
                rotationX: -0.12,
                rotationY: FINAL_ROTATION_Y + Math.PI,
                rotationZ: -0.1,
                scale: 0.7,
              }
            : {
                x: 0.12,
                y: 0.62,
                rotationX: -0.12,
                rotationY: FINAL_ROTATION_Y + Math.PI,
                rotationZ: -0.1,
                scale: 0.5,
              };

          const profilePose = isDesktop
            ? {
                x: -0.62,
                y: -0.08,
                rotationX: 0.05,
                rotationY: FINAL_ROTATION_Y + Math.PI / 2,
                rotationZ: 0.035,
                scale: 0.91,
              }
            : {
                x: -0.04,
                y: 0.6,
                rotationX: 0.05,
                rotationY: FINAL_ROTATION_Y + Math.PI / 2,
                rotationZ: 0.035,
                scale: 0.62,
              };

          Object.assign(pose, startPose);
          applyPose();
          gsap.set([headingRef.current, copyRef.current], { autoAlpha: 0, y: 34 });
          gsap.set(haloRef.current, { autoAlpha: 0.16, scale: 0.72 });

          const tl = gsap.timeline({
            defaults: { ease: "power3.inOut" },
            scrollTrigger: {
              id: "mobile-3d-reveal",
              trigger: sectionRef.current,
              start: "top top",
              end: () => `+=${Math.round(window.innerHeight * (isDesktop ? 2.2 : 1.85))}`,
              pin: sectionRef.current,
              pinSpacing: true,
              scrub: 0.85,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              snap: {
                // Smerové waypointy: telefón nikdy neostane zaseknutý v
                // náhodnom medzistave po tom, čo používateľ pustí scroll.
                snapTo: "labelsDirectional",
                delay: 0.08,
                duration: { min: 0.25, max: 0.65 },
                ease: "power2.inOut",
                inertia: false,
              },
            },
          });

          tl.addLabel("start", 0)
            // Chrbát -> tenký bočný profil. Dlhší prvý záber predá 3D.
            .to(
              pose,
              {
                ...profilePose,
                duration: 1.05,
                onUpdate: applyPose,
              },
              0,
            )
            .to(
              haloRef.current,
              { autoAlpha: 0.62, scale: 1.08, duration: 1.05 },
              0,
            )
            // Profil -> predná strana a finálne usadenie vľavo.
            .to(
              pose,
              {
                ...finalPose,
                duration: 1.15,
                ease: "power2.inOut",
                onUpdate: applyPose,
              },
              1.05,
            )
            .to(
              headingRef.current,
              { autoAlpha: 1, y: 0, duration: 0.62, ease: "power3.out" },
              1.54,
            )
            .to(
              copyRef.current,
              { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out" },
              1.82,
            )
            // Prvý snap smerom nadol dokončí celý reveal telefónu aj textov.
            // Druhý waypoint nechá používateľa sekciu chvíľu vnímať.
            .addLabel("phoneReady", 2.32)
            // Krátke finálne dýchnutie ukáže, že nejde o plochý render.
            .to(
              pose,
              {
                rotationY: FINAL_ROTATION_Y - 0.075,
                rotationX: 0.035,
                y: finalPose.y + 0.035,
                duration: 0.42,
                ease: "sine.inOut",
                onUpdate: applyPose,
              },
              2.2,
            )
            .to({}, { duration: 0.5 })
            .addLabel("complete");
        },
      );

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="mobil"
      className="relative h-[100svh] overflow-hidden bg-black"
    >
      <div className="relative isolate h-[100svh] w-full overflow-hidden bg-black">
        <div
          ref={haloRef}
          className="pointer-events-none absolute left-1/2 top-[34%] z-0 h-[min(70vw,760px)] w-[min(70vw,760px)] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 lg:left-[28%] lg:top-1/2"
          style={{
            background:
              "radial-gradient(circle, rgba(0,211,242,0.16) 0%, rgba(0,211,242,0.045) 38%, transparent 70%)",
          }}
          aria-hidden="true"
        />

        {/* Canvas je cez celú pripnutú obrazovku, takže prílet sa už neoreže
            hranou ľavého stĺpca. HTML ostáva nad ním a plne čitateľné. */}
        <div className="pointer-events-none absolute inset-0 z-10">
          <MobileStage poseRef={phonePoseRef} applyPoseRef={applyPhonePoseRef} />
        </div>

        <div className="relative z-20 mx-auto grid h-full w-full max-w-[1440px] grid-rows-[55%_45%] px-6 md:px-14 lg:grid-cols-[0.92fr_1.08fr] lg:grid-rows-1 lg:gap-[100px]">
          <div aria-hidden="true" />

          <div className="relative self-end pb-[clamp(36px,7svh,84px)] lg:self-center lg:pb-0">
            <h2
              ref={headingRef}
              className="max-w-[18ch] text-[clamp(30px,4vw,62px)] font-light leading-[1.08] tracking-[-0.04em] opacity-0"
            >
              <span className="text-primary">7/10 ľudí</span> vás prvýkrát otvorí na mobile
            </h2>
            <p
              ref={copyRef}
              className="mt-5 max-w-[42ch] text-[clamp(15px,1.7vw,20px)] leading-[1.6] text-fg/55 opacity-0 sm:mt-8 lg:mt-10"
            >
              Naše weby sú responzívne a od prvého náčrtu optimalizované na telefón.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
