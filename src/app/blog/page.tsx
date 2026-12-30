import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import VoxelBackdrop from "@/components/VoxelBackdrop";
import ScrollChoreography from "@/components/ScrollChoreography";
import Navbar from "@/components/Navbar";
import BlogIndexClient from "@/components/blog/BlogIndexClient";
import BlogFooter from "@/components/blog/BlogFooter";
import JsonLd from "@/components/JsonLd";
import { getAllCategories, getAllPosts } from "@/data/posts";
import {
  OG_IMAGE_HEIGHT,
  OG_IMAGE_PATH,
  OG_IMAGE_WIDTH,
  SITE_NAME,
  absoluteUrl,
  getBlogIndexJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: "Blog & Security Notes",
  description:
    "Practical engineering notes, Next.js guides, and web security cheat sheets by Subhajit Paramanik.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: `Blog & Security Notes — ${SITE_NAME}`,
    description:
      "Practical engineering notes, Next.js guides, and web security cheat sheets by Subhajit Paramanik.",
    url: absoluteUrl("/blog"),
    type: "website",
    images: [
      {
        url: OG_IMAGE_PATH,
        width: OG_IMAGE_WIDTH,
        height: OG_IMAGE_HEIGHT,
        alt: `Blog & Security Notes — ${SITE_NAME}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Blog & Security Notes — ${SITE_NAME}`,
    description:
      "Practical engineering notes, Next.js guides, and web security cheat sheets by Subhajit Paramanik.",
    images: [OG_IMAGE_PATH],
  },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();
  const categories = getAllCategories();

  return (
    <>
      <JsonLd data={getBlogIndexJsonLd()} />
      <VoxelBackdrop />
      <ScrollChoreography />
      <Navbar />

      <main className="relative z-10 min-h-screen px-6 pb-12 pt-28 sm:px-8 lg:pt-32">
        <div className="mx-auto max-w-6xl">
          <div className="hero-decoration">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-xs text-[#94a3b8] transition-colors hover:text-[#4ade80]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to portfolio</span>
            </Link>
          </div>

          <header className="mt-6 max-w-2xl">
            <p className="hero-support-1 flex items-center gap-2 font-mono text-xs text-[#22c55e]">
              <span
                className="inline-block h-1.5 w-1.5 bg-[#22c55e]"
                aria-hidden="true"
              />
              <span>Notes / Field Log</span>
            </p>
            <h1 className="hero-lead mt-3 font-display text-4xl font-bold tracking-tight text-[#f1f5f9] sm:text-6xl">
              Technical notes &amp; cheat sheets.
            </h1>
            <p className="hero-support-2 mt-4 text-base leading-relaxed text-[#94a3b8] sm:text-[17px]">
              Short, practical references I write for myself and share publicly—covering
              Next.js, web security headers, backend gotchas, and production checklists.
            </p>
          </header>

          <section id="blog-list" className="mt-12 scroll-mt-24">
            <BlogIndexClient posts={posts} categories={categories} />
          </section>
        </div>
      </main>

      <BlogFooter />
    </>
  );
}
