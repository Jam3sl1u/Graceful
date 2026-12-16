"use client";

import dynamic from "next/dynamic";

// three.js can't render on the server; load the scene client-side only and
// let the CSS sun behind it stand in while the chunk arrives.
const GlassScene = dynamic(() => import("./GlassScene"), { ssr: false });

export function GlassSceneLazy() {
  return <GlassScene />;
}
