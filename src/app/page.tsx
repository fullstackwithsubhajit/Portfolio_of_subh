import SplashIntro from "@/components/SplashIntro";
import VoxelBackdrop from "@/components/VoxelBackdrop";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import StackSection from "@/components/StackSection";
import ProjectsSection from "@/components/ProjectsSection";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import ScrollChoreography from "@/components/ScrollChoreography";
import JsonLd from "@/components/JsonLd";
import { getHomeJsonLd } from "@/lib/seo";

export default function HomePage() {
  return (
    <>
      <JsonLd data={getHomeJsonLd()} />

      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-[#22c55e] focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:font-semibold focus:text-[#06120a]"
      >
        Skip to content
      </a>

      <SplashIntro />
      <VoxelBackdrop />
      <ScrollChoreography />
      <Navbar />

      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <StackSection />
        <ProjectsSection />
        <FaqSection />
      </main>

      <ContactSection />
    </>
  );
}
