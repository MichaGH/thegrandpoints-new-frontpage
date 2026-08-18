"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

const URL = "/models/iphone.glb";

/*
  iPhone model = čistá geometria (textúry .ktx z downloadu chýbali a aj tak sú
  vo webe nepodporované). Materiály sú ale prevažne tmavé (čierne/sivé) → sadne
  do black+cyan identity. Odrazy dodá <Environment> v scéne.

  Normalizácia: model vycentrujeme do originu a naškálujeme tak, aby najväčší
  rozmer == `target` (world units). Deterministické, nezávisí od jednotiek glb.
  Vonkajší <group> sa animuje (prílet/rotácia/zoom) v MobileScene.
*/
export function IphoneModel({ target = 2.6, ...props }) {
  const { scene } = useGLTF(URL);
  // clone kvôli React StrictMode (dvojitý mount by inak reparentoval originál)
  const model = useMemo(() => scene.clone(true), [scene]);
  const fit = useRef(null);

  useLayoutEffect(() => {
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const s = target / Math.max(size.x, size.y, size.z);
    fit.current.scale.setScalar(s);
    fit.current.position.set(-center.x * s, -center.y * s, -center.z * s);
  }, [model, target]);

  return (
    <group {...props}>
      <group ref={fit}>
        <primitive object={model} />
      </group>
    </group>
  );
}

useGLTF.preload(URL);
