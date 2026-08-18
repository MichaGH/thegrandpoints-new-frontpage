"use client";

import dynamic from "next/dynamic";

// r3f/WebGL len na klientovi (nesmie bežať pri SSR). Klientský boundary pre
// server komponent Mobile.jsx.
const MobileScene = dynamic(() => import("./MobileScene"), { ssr: false });

export default function MobileStage(props) {
  return <MobileScene {...props} />;
}
