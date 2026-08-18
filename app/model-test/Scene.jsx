"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stage, Environment } from "@react-three/drei";

import { Model } from "@/components/models/Macbook";

export default function Scene() {
  return (
    <Canvas
      camera={{ position: [3, 1.5, 4], fov: 35 }}
      dpr={[1, 2]}
      gl={{ antialias: true }}
    >
      <color attach="background" args={["#050505"]} />
      <Suspense fallback={null}>
        <Stage environment={null} intensity={0.5} shadows="contact" adjustCamera={1.1}>
          <Model />
        </Stage>
      </Suspense>
      {/* Reflexie v samostatnom Suspense — keby HDRI z CDN zlyhalo, model ostane viditeľný */}
      <Suspense fallback={null}>
        <Environment preset="city" />
      </Suspense>
      <OrbitControls makeDefault autoRotate autoRotateSpeed={0.6} />
    </Canvas>
  );
}
