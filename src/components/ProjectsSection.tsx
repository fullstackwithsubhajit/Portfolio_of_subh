import { PROJECTS } from "@/data/portfolio";
import FloatingVoxelCube from "./FloatingVoxelCube";
import ProjectCard from "./ProjectCard";

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative scroll-mt-20 border-t border-white/[0.06] px-6 py-24 sm:px-8 lg:py-32"
    >
      {/* Floating low-poly wireframe voxel cubes rotating on scroll */}
      <div
        data-parallax-speed="-0.14"
        className="pointer-events-none absolute -right-4 top-20 hidden opacity-65 lg:block"
      >
        <FloatingVoxelCube size={88} color="diamond" />
      </div>
      <div
        data-parallax-speed="0.1"
        className="pointer-events-none absolute -left-6 bottom-24 hidden opacity-55 lg:block"
      >
        <FloatingVoxelCube size={68} color="redstone" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <div data-reveal="up" className="max-w-xl">
          <p className="flex items-center gap-2 font-mono text-xs text-[#22c55e]">
            <span className="inline-block h-1.5 w-1.5 bg-[#22c55e]" aria-hidden="true" />
            <span>03 / Crafted builds</span>
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#f1f5f9] sm:text-5xl">
            Projects built and shipped.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#94a3b8]">
            Client web delivery, LarpCheck on GitHub, an IoT desk buddy, computer vision work, and
            frontend architecture.
          </p>
        </div>

        <div data-stagger-group className="mt-12 grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.index}
              project={project}
              className={idx === PROJECTS.length - 1 ? "md:col-span-2" : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
