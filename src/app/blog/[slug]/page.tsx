import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import VoxelBackdrop from "@/components/VoxelBackdrop";
import Navbar from "@/components/Navbar";
import BlogPostContent from "@/components/blog/BlogPostContent";
import TableOfContents from "@/components/blog/TableOfContents";
import BlogFooter from "@/components/blog/BlogFooter";
import JsonLd from "@/components/JsonLd";
import {
  estimateReadingTime,
  getAllPosts,
  getPostBySlug,
  type BlogAccent,
} from "@/data/posts";
import { PROFILE } from "@/data/portfolio";
import {
  OG_IMAGE_HEIGHT,
  OG_IMAGE_PATH,
  OG_IMAGE_WIDTH,
  SITE_NAME,
  absoluteUrl,
  getBlogPostJsonLd,
} from "@/lib/seo";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

const ACCENT_BADGE: Record<BlogAccent, { badge: string; dot: string }> = {
  emerald: {
    badge: "border-[#22c55e]/30 bg-[#22c55e]/10 text-[#4ade80]",
    dot: "bg-[#22c55e]",
  },
  diamond: {
    badge: "border-[#38bdf8]/30 bg-[#38bdf8]/10 text-[#38bdf8]",
    dot: "bg-[#38bdf8]",
  },
  redstone: {
    badge: "border-[#ef4444]/30 bg-[#ef4444]/10 text-[#f87171]",
    dot: "bg-[#ef4444]",
  },
};

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return {
      title: "Note Not Found",
      robots: { index: false, follow: false },
    };
  }

  const canonicalPath = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.summary,
    keywords: post.tags,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${post.title} — ${SITE_NAME}`,
      description: post.summary,
      url: absoluteUrl(canonicalPath),
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.publishedAt,
      authors: [PROFILE.name],
      section: post.category,
      tags: post.tags,
      images: [
        {
          url: OG_IMAGE_PATH,
          width: OG_IMAGE_WIDTH,
          height: OG_IMAGE_HEIGHT,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.summary,
      creator: PROFILE.xHandle,
      images: [OG_IMAGE_PATH],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const readTime = estimateReadingTime(post);
  const accent = ACCENT_BADGE[post.accent];
  const tocItems = post.sections.map((section) => ({
    id: section.id,
    index: section.index,
    heading: section.heading,
  }));

  const allPosts = getAllPosts();
  const otherPosts = allPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <JsonLd data={getBlogPostJsonLd(post)} />
      <VoxelBackdrop />
      <Navbar />

      <main className="relative z-10 min-h-screen px-6 pb-8 pt-28 sm:px-8 lg:pt-32">
        <div className="mx-auto max-w-6xl">
          <div className="hero-decoration">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 font-mono text-xs text-[#94a3b8] transition-colors hover:text-[#4ade80]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All notes</span>
            </Link>
          </div>

          {/* Article Header */}
          <header className="mt-6 max-w-3xl">
            <div className="hero-support-1 flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-0.5 font-mono text-[11px] font-medium ${accent.badge}`}
              >
                <span className={`h-1.5 w-1.5 ${accent.dot}`} aria-hidden="true" />
                <span>{post.category}</span>
              </span>

              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#7c8ca3]">
                <User className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{PROFILE.name}</span>
              </span>

              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#7c8ca3]">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <time dateTime={post.publishedAt}>{post.displayDate}</time>
              </span>

              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#7c8ca3]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{readTime} min read</span>
              </span>
            </div>

            <h1 className="hero-lead mt-4 font-display text-3xl font-bold leading-[1.15] tracking-tight text-[#f1f5f9] sm:text-5xl">
              {post.title}
            </h1>

            <p className="hero-support-2 mt-4 text-base leading-relaxed text-[#94a3b8] sm:text-[17px]">
              {post.summary}
            </p>

            <ul className="hero-support-2 mt-5 flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-sm border border-white/[0.09] bg-[#0b0d12]/80 px-2.5 py-0.5 font-mono text-[11px] text-[#cbd5e1]"
                >
                  #{tag}
                </li>
              ))}
            </ul>
          </header>

          {/* Content Grid with Sticky ToC */}
          <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-12 xl:grid-cols-[minmax(0,1fr)_260px]">
            <article id="article-body" className="min-w-0 scroll-mt-24">
              <TableOfContents items={tocItems} variant="mobile" />
              <BlogPostContent post={post} />

              {/* Bottom Navigation */}
              <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-8">
                <Link
                  href="/blog"
                  className="btn-voxel-secondary inline-flex items-center gap-2 rounded-sm border border-white/[0.14] bg-[#10141c]/80 px-4 py-2.5 font-mono text-xs font-medium text-[#e2e8f0]"
                >
                  <ArrowLeft className="h-3.5 w-3.5 text-[#38bdf8]" aria-hidden="true" />
                  <span>Back to all notes</span>
                </Link>

                <Link
                  href="/#contact"
                  className="font-mono text-xs text-[#94a3b8] transition-colors hover:text-[#4ade80]"
                >
                  Spotted a tip or question? Say hi →
                </Link>
              </div>

              {otherPosts.length > 0 && (
                <section className="mt-10">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#7c8ca3]">
                    More notes
                  </p>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {otherPosts.map((other) => (
                      <Link
                        key={other.slug}
                        href={`/blog/${other.slug}`}
                        className="voxel-panel group rounded-sm p-5 transition-colors hover:border-[#38bdf8]/40"
                      >
                        <p className="font-mono text-[11px] text-[#38bdf8]">
                          {other.category}
                        </p>
                        <p className="mt-1.5 font-display text-lg font-semibold leading-snug text-[#f1f5f9] group-hover:text-white">
                          {other.title}
                        </p>
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </article>

            <TableOfContents items={tocItems} variant="desktop" />
          </div>
        </div>
      </main>

      <BlogFooter />
    </>
  );
}
