"use client";

import { Suspense, useLayoutEffect, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Environment } from "@react-three/drei";

import { IphoneModel } from "@/components/models/Iphone";

function Rig({ poseRef, applyPoseRef }) {
  const rigRef = useRef(null);
  const invalidate = useThree((state) => state.invalidate);

  useLayoutEffect(() => {
    const rig = rigRef.current;
    if (!rig) return;

    const applyPose = (pose = poseRef.current) => {
      rig.position.set(pose.x, pose.y, 0);
      rig.rotation.set(pose.rotationX, pose.rotationY, pose.rotationZ);
      rig.scale.setScalar(pose.scale);
      invalidate();
    };

    applyPoseRef.current = applyPose;
    applyPose();

    return () => {
      if (applyPoseRef.current === applyPose) applyPoseRef.current = null;
    };
  }, [applyPoseRef, invalidate, poseRef]);

  return (
    <group ref={rigRef}>
      <IphoneModel />
    </group>
  );
}

export default function MobileScene({ poseRef, applyPoseRef }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 30 }}
      dpr={[1, 1.75]}
      frameloop="demand"
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.42} />
      <directionalLight position={[4, 5, 6]} intensity={1.7} />
      <directionalLight position={[-4, 1, -4]} intensity={1.05} color="#00d3f2" />
      <pointLight position={[0, -3, 2]} intensity={0.45} color="#7eeeff" />

      <Suspense fallback={null}>
        <Rig poseRef={poseRef} applyPoseRef={applyPoseRef} />
      </Suspense>

      {/* HDRI iba dopĺňa materiálové odlesky; model ostane viditeľný aj bez neho. */}
      <Suspense fallback={null}>
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  );
}
