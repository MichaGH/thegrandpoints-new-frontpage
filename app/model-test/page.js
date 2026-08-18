"use client";

import dynamic from "next/dynamic";

// 3D scéna len na klientovi (r3f/useGLTF nesmie bežať pri SSR).
const Scene = dynamic(() => import("./Scene"), { ssr: false });

// Dočasný sandbox na posúdenie 3D modelu MacBooku (kvalita, stav veka, materiály).
// Otvor http://localhost:3000/model-test a otoč si ho myšou.
export default function ModelTest() {
  return (
    <div className="fixed inset-0 bg-black">
      <div className="pointer-events-none absolute left-1/2 top-4 z-10 -translate-x-1/2 text-xs text-white/50">
        Ťahaj myšou · koliesko = zoom · test modelu
      </div>
      <Scene />
    </div>
  );
}
