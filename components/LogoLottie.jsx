"use client";

import { useEffect, useRef } from "react";
import Lottie from "lottie-react";

import animationData from "@/public/logoLottie.json";

export default function LogoLottie({ width = 50, height = 50, className = "" }) {
  const lottieRef = useRef(null);
  const isPlaying = useRef(false);

  function playLottie() {
    isPlaying.current = true;
    lottieRef.current?.play();
  }

  useEffect(() => {
    playLottie();
  }, []);

  function handleMouseEnter() {
    lottieRef.current?.setDirection(-1);
    if (!isPlaying.current) playLottie();
  }

  function handleMouseLeave() {
    lottieRef.current?.setDirection(1);
    if (!isPlaying.current) playLottie();
  }

  return (
    <Lottie
      lottieRef={lottieRef}
      animationData={animationData}
      loop={false}
      className={className}
      style={{ width, height }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onComplete={() => {
        isPlaying.current = false;
      }}
    />
  );
}
