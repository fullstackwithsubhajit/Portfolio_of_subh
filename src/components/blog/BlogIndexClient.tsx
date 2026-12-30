"use client";

import { useMemo, useState } from "react";
import { RotateCcw, Search, X } from "lucide-react";
import type { BlogPost } from "@/data/posts";
import BlogCard from "./BlogCard";

interface BlogIndexClientProps {
  posts: BlogPost[];
  categories: string[];
}

export default function BlogIndexClient({
  posts,
  categories,
}: BlogIndexClientProps) {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<string>("All");

  // Combine post categories and key tags into a clean, deduplicated filter bar
  const filterOptions = useMemo(() => {
    const set = new Set<string>(["All", ...categories]);
    for (const post of posts) {
      for (const tag of post.tags) {
        if (
          tag === "Web Security" ||
          tag === "Next.js" ||
          tag === "cybersecurity"
        ) {
          set.add(tag);
        }
      }
    }
    return Array.from(set);
  }, [posts, categories]);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesFilter =
        activeFilter === "All" ||
        post.category === activeFilter ||
        post.tags.includes(activeFilter);

      if (!matchesFilter) return false;
      if (!q) return true;

      return (
        post.title.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [posts, query, activeFilter]);

  function handleReset() {
    setQuery("");
    setActiveFilter("All");
  }

  return (
    <div>
      {/* Search & Category Filter Controls */}
      <div className="voxel-panel rounded-sm p-4 sm:p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 md:max-w-md">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7c8ca3]"
              aria-hidden="true"
            />
            <label htmlFor="blog-search" className="sr-only">
              Search articles
            </label>
            <input
              id="blog-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search notes, headers, Next.js..."
              className="w-full rounded-sm border border-white/[0.11] bg-[#0b0d12]/85 py-2 pl-9 pr-9 font-mono text-xs text-[#f1f5f9] placeholder:text-[#64748b] focus:border-[#22c55e]/60 focus:outline-none sm:text-[13px]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-sm p-0.5 text-[#7c8ca3] transition-colors hover:text-[#f1f5f9]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Filter posts by category or topic"
            className="flex flex-wrap items-center gap-2"
          >
            {filterOptions.map((option) => {
              const isSelected = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setActiveFilter(option)}
                  aria-pressed={isSelected}
                  className={`rounded-sm border px-3 py-1.5 font-mono text-xs transition-colors duration-150 ${
                    isSelected
                      ? "border-[#22c55e]/50 bg-[#22c55e]/15 text-[#4ade80]"
                      : "border-white/[0.1] bg-[#0b0d12]/70 text-[#94a3b8] hover:border-white/[0.22] hover:text-[#f1f5f9]"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-3 font-mono text-[11px] text-[#7c8ca3]">
          <span>
            Showing <span className="text-[#e2e8f0]">{filteredPosts.length}</span>{" "}
            of {posts.length} {posts.length === 1 ? "note" : "notes"}
          </span>
          {(query || activeFilter !== "All") && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 text-[#38bdf8] transition-colors hover:text-[#7dd3fc]"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Reset filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Posts Grid */}
      {filteredPosts.length > 0 ? (
        <div
          data-stagger-group
          className={`mt-8 grid gap-5 ${
            filteredPosts.length === 1 ? "grid-cols-1" : "md:grid-cols-2"
          }`}
        >
          {filteredPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <div className="voxel-panel mt-8 rounded-sm px-6 py-14 text-center">
          <p className="font-display text-2xl font-semibold text-[#f1f5f9]">
            No matching notes found.
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#94a3b8]">
            Try clearing your search term or switching back to all categories.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="btn-voxel-secondary mt-6 inline-flex items-center gap-2 rounded-sm border border-white/[0.14] bg-white/[0.04] px-4 py-2 font-mono text-xs text-[#f1f5f9]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#38bdf8]" aria-hidden="true" />
            <span>Show all notes</span>
          </button>
        </div>
      )}
    </div>
  );
}
