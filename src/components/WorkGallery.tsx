"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Film, Layers, Plus, Sparkles } from "lucide-react";
import { useNavigation } from "@/components/NavigationContext";
import { VideoCard } from "@/components/VideoCard";
import { VideoLightbox } from "@/components/VideoLightbox";
import { PORTFOLIO_PAGE_SIZE } from "@/lib/constants";
import type { VideoAsset, VideoCategory } from "@/types/video";

interface WorkGalleryProps {
  videos: VideoAsset[];
}

export function WorkGallery({ videos }: WorkGalleryProps) {
  const { scrollToSection } = useNavigation();
  const [selectedCategory, setSelectedCategory] = useState<VideoCategory>("All");
  const [visibleCount, setVisibleCount] = useState(PORTFOLIO_PAGE_SIZE);
  const [activeVideo, setActiveVideo] = useState<VideoAsset | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(videos.map((v) => v.category)));
    return ["All", ...unique] as VideoCategory[];
  }, [videos]);

  const filteredVideos = useMemo(() => {
    if (selectedCategory === "All") return videos;
    return videos.filter((video) => video.category === selectedCategory);
  }, [selectedCategory, videos]);

  const displayedVideos = filteredVideos.slice(0, visibleCount);
  const hasMore = visibleCount < filteredVideos.length;

  const handleCategoryChange = (category: VideoCategory) => {
    setSelectedCategory(category);
    setVisibleCount(PORTFOLIO_PAGE_SIZE);
  };

  return (
    <section
      id="our-work"
      className="relative scroll-mt-20 overflow-x-clip border-t border-white/8 bg-[#070709] py-20 sm:py-28"
    >
      {/* Ambient Background Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 studio-grain opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-[380px] w-[620px] -translate-x-1/2 rounded-full bg-orange-600/18 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl space-y-5"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-xs font-medium text-orange-200">
            <Sparkles className="h-3.5 w-3.5 text-orange-400" />
            <span>Curry Canva Video Portfolio</span>
          </div>

          <h2 className="font-display text-[clamp(1.75rem,7.5vw,3.75rem)] font-extrabold tracking-tight text-white">
            Our Creative{" "}
            <span className="text-gradient-fire">AI Productions.</span>
          </h2>

          <p className="text-base leading-relaxed text-zinc-400 sm:text-lg">
            Browse our full collection of AI-generated product commercials,
            UGC storytelling, and social reels. Select any video to watch in
            full-screen theater mode with audio controls.
          </p>
        </motion.div>

        {/* Filter Bar + Counter */}
        {videos.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-10 flex flex-col justify-between gap-4 border-y border-white/10 py-5 sm:flex-row sm:items-center"
          >
            <div
              role="tablist"
              aria-label="Filter videos by category"
              className="flex flex-wrap items-center gap-2"
            >
              {categories.map((category) => {
                const isSelected = selectedCategory === category;
                const count =
                  category === "All"
                    ? videos.length
                    : videos.filter((v) => v.category === category).length;

                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleCategoryChange(category)}
                    className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      isSelected
                        ? "text-white"
                        : "border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-zinc-200"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="work-filter-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#ff5a1f] to-[#f59e0b] shadow-[0_8px_24px_rgba(255,90,31,0.35)]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                    <span
                      className={`relative z-10 rounded-full px-2 py-0.5 font-mono text-[10px] ${
                        isSelected
                          ? "bg-black/25 text-white"
                          : "bg-white/5 text-zinc-500"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
              <Layers className="h-4 w-4 text-orange-400" />
              <span>
                Showing {displayedVideos.length} of {filteredVideos.length}{" "}
                {filteredVideos.length === 1 ? "video" : "videos"}
              </span>
            </div>
          </motion.div>
        )}

        {/* Portfolio Grid OR Empty State */}
        {displayedVideos.length > 0 ? (
          <>
            <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {displayedVideos.map((video, idx) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  index={idx}
                  variant="gallery"
                  onOpen={(selected) => setActiveVideo(selected)}
                />
              ))}
            </div>

            {hasMore && (
              <div className="mt-12 flex justify-center">
                <button
                  type="button"
                  onClick={() =>
                    setVisibleCount((prev) => prev + PORTFOLIO_PAGE_SIZE)
                  }
                  className="inline-flex items-center gap-2.5 rounded-full border border-orange-500/40 bg-orange-500/10 px-7 py-3.5 text-sm font-semibold text-orange-200 transition-all hover:border-orange-400 hover:bg-orange-500 hover:text-white"
                >
                  <Plus className="h-4 w-4" />
                  <span>Load More Videos</span>
                </button>
              </div>
            )}
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel mt-14 flex flex-col items-center justify-center rounded-[2rem] px-6 py-20 text-center"
          >
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-orange-500/30 bg-orange-500/10 text-orange-400">
              <Film className="h-8 w-8" />
            </div>
            <h2 className="font-display text-2xl font-bold text-white">
              No Sample Videos Available Yet
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-400">
              {selectedCategory !== "All"
                ? `No productions match "${selectedCategory}". Switch back to All videos or reach out for custom examples.`
                : "Our video showcase library is currently being refreshed. Reach out directly and we will share tailored samples for your brand."}
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              {selectedCategory !== "All" && (
                <button
                  type="button"
                  onClick={() => handleCategoryChange("All")}
                  className="rounded-full border border-white/15 bg-white/[0.05] px-6 py-3 text-sm font-semibold text-white hover:bg-white/[0.1]"
                >
                  View All Categories
                </button>
              )}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("contact");
                }}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ff5a1f] to-[#f59e0b] px-6 py-3 text-sm font-semibold text-white"
              >
                <span>Request Custom Samples</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}

        {/* Portfolio Bottom Inquiry Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="glass-panel mt-20 flex flex-col items-start justify-between gap-6 rounded-3xl p-8 sm:flex-row sm:items-center sm:p-10"
        >
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400">
              Custom Production
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Ready to create your own brand reel?
            </h3>
            <p className="mt-2 text-sm text-zinc-400">
              Share your product, script idea, or campaign goal and let Curry
              Canva bring it to life.
            </p>
          </div>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("contact");
            }}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#ff5a1f] to-[#f59e0b] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_32px_rgba(255,90,31,0.35)] transition-transform hover:scale-[1.03]"
          >
            <span>Start Your Project</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <VideoLightbox
        video={activeVideo}
        videos={filteredVideos}
        onClose={() => setActiveVideo(null)}
        onSelect={(next) => setActiveVideo(next)}
      />
    </section>
  );
}
