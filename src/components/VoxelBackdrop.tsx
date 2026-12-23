"use client";

import dynamic from "next/dynamic";

const VoxelCanvas = dynamic(() => import("./VoxelCanvas"), {
  ssr: false,
});

export default function VoxelBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <div className="absolute inset-0 bg-[#0b0d12]" />
      <VoxelCanvas />
      <div className="deepslate-grid absolute inset-0 opacity-75" />
    </div>
  );
}
