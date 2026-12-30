import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import VoxelBackdrop from "@/components/VoxelBackdrop";
import Navbar from "@/components/Navbar";

export default function NotFound() {
  return (
    <>
      <VoxelBackdrop />
      <Navbar />
      <main className="relative z-10 flex min-h-screen items-center justify-center px-6 py-24 sm:px-8">
        <div className="voxel-panel relative max-w-lg rounded-sm p-8 text-center sm:p-10">
          <span
            aria-hidden="true"
            className="voxel-corner left-0 top-0 border-l-2 border-t-2 border-[#ef4444]"
          />
          <span
            aria-hidden="true"
            className="voxel-corner right-0 top-0 border-r-2 border-t-2 border-[#38bdf8]"
          />
          <span
            aria-hidden="true"
            className="voxel-corner bottom-0 left-0 border-b-2 border-l-2 border-[#38bdf8]"
          />
          <span
            aria-hidden="true"
            className="voxel-corner bottom-0 right-0 border-b-2 border-r-2 border-[#22c55e]"
          />

          <p className="font-mono text-xs text-[#f87171]">404 · Chunk not found</p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#f1f5f9] sm:text-5xl">
            Page missing.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#94a3b8]">
            The page you requested doesn&apos;t exist or may have moved. Head back to the
            portfolio or browse the technical notes.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="btn-voxel-primary inline-flex items-center gap-2 rounded-sm bg-[#22c55e] px-4 py-2.5 font-mono text-xs font-semibold text-[#06120a]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back home</span>
            </Link>
            <Link
              href="/blog"
              className="btn-voxel-secondary inline-flex items-center gap-2 rounded-sm border border-white/[0.14] bg-[#10141c]/80 px-4 py-2.5 font-mono text-xs font-medium text-[#e2e8f0]"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#38bdf8]" aria-hidden="true" />
              <span>Read blog</span>
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
