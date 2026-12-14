"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Maximize2,
  Pause,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { VideoAsset } from "@/types/video";

interface VideoCardProps {
  video: VideoAsset;
  onOpen: (video: VideoAsset) => void;
  index?: number;
  variant?: "featured" | "gallery";
}

export function VideoCard({
  video,
  onOpen,
  index = 0,
  variant = "gallery",
}: VideoCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [shouldLoad, setShouldLoad] = useState(false);
  const [frameReady, setFrameReady] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isPlayingInline, setIsPlayingInline] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  // Lazy load video metadata only when card nears the viewport
  useEffect(() => {
    const node = cardRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      const raf = requestAnimationFrame(() => setShouldLoad(true));
      return () => cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handleLoadedMetadata = () => {
    const el = videoRef.current;
    if (!el) return;
    // Seek slightly past frame 0 so dark fade-ins still show a vibrant frame
    if (el.currentTime < 0.2 && Number.isFinite(el.duration) && el.duration > 0.5) {
      try {
        el.currentTime = Math.min(1.2, el.duration * 0.2);
      } catch {
        // Ignore seek errors on streaming initialization
      }
    }
  };

  const toggleInlinePlayback = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el || hasError) {
      onOpen(video);
      return;
    }

    if (isPlayingInline) {
      el.pause();
      setIsPlayingInline(false);
      return;
    }

    try {
      el.muted = isMuted;
      await el.play();
      setIsPlayingInline(true);
    } catch {
      onOpen(video);
    }
  };

  const toggleInlineMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = videoRef.current;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (el) {
      el.muted = nextMuted;
    }
  };

  const handleOpenModal = () => {
    const el = videoRef.current;
    if (el && !el.paused) {
      el.pause();
      setIsPlayingInline(false);
    }
    onOpen(video);
  };

  const aspectClass =
    variant === "featured" ? "aspect-[9/15]" : "aspect-[9/14.5]";

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.08, 0.32),
        ease: [0.22, 1, 0.36, 1],
      }}
      onClick={handleOpenModal}
      role="button"
      tabIndex={0}
      aria-label={`Play ${video.title}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleOpenModal();
        }
      }}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0d0e14] transition-all duration-500 hover:-translate-y-1.5 hover:border-orange-500/45 hover:shadow-[0_24px_60px_-15px_rgba(255,90,31,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
    >
      {/* Video Frame Stage */}
      <div
        className={`relative w-full overflow-hidden bg-[#08080c] ${aspectClass}`}
      >
        {/* Guaranteed Non-Broken Fallback Backdrop / Poster */}
        <img
          src={video.posterDataUri}
          alt={`${video.title} preview poster`}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            frameReady && !hasError ? "opacity-0" : "opacity-100"
          }`}
        />

        {/* Lazy-loaded Metadata Video Element */}
        {shouldLoad && !hasError && (
          <video
            ref={videoRef}
            src={`${video.url}#t=1.2`}
            poster={video.posterDataUri}
            preload="metadata"
            muted={isMuted}
            playsInline
            loop={isPlayingInline}
            onLoadedMetadata={handleLoadedMetadata}
            onLoadedData={() => setFrameReady(true)}
            onSeeked={() => setFrameReady(true)}
            onEnded={() => setIsPlayingInline(false)}
            onError={() => setHasError(true)}
            className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
              video.orientation === "landscape"
                ? "object-contain bg-black"
                : "object-cover"
            } ${frameReady ? "opacity-100" : "opacity-0"}`}
          />
        )}

        {/* Cinematic Gradient Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/25 to-black/35 opacity-90 transition-opacity duration-300 group-hover:opacity-80"
        />

        {/* Top Badges */}
        <div className="absolute inset-x-4 top-4 z-10 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-3 py-1 text-[11px] font-medium tracking-wide text-amber-200 backdrop-blur-md">
            <Sparkles className="h-3 w-3 text-orange-400" />
            {video.category}
          </span>
          <span className="rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[11px] text-zinc-200 backdrop-blur-md">
            {video.durationLabel}
          </span>
        </div>

        {/* Center Play Trigger */}
        <div
          className={`pointer-events-none absolute inset-0 z-10 flex items-center justify-center transition-all duration-300 ${
            isPlayingInline
              ? "opacity-0 group-hover:opacity-100"
              : "opacity-100"
          }`}
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white shadow-[0_0_35px_rgba(255,90,31,0.35)] backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-orange-400 group-hover:bg-gradient-to-br group-hover:from-[#ff5a1f] group-hover:to-[#f59e0b]">
            {isPlayingInline ? (
              <Pause className="h-6 w-6 fill-current" />
            ) : (
              <Play className="ml-0.5 h-6 w-6 fill-current" />
            )}
          </div>
        </div>

        {/* Quick Playback Controls Overlay */}
        <div className="absolute inset-x-4 bottom-4 z-20 flex items-end justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h3 className="truncate font-display text-lg font-bold text-white transition-colors group-hover:text-amber-200">
              {video.title}
            </h3>
            {variant === "gallery" && (
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-300/90">
                {video.description}
              </p>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={toggleInlinePlayback}
              aria-label={isPlayingInline ? `Pause ${video.title}` : `Preview ${video.title}`}
              title={isPlayingInline ? "Pause inline preview" : "Quick preview"}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white backdrop-blur-md transition-colors hover:border-orange-400 hover:bg-orange-500/80"
            >
              {isPlayingInline ? (
                <Pause className="h-3.5 w-3.5 fill-current" />
              ) : (
                <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
              )}
            </button>

            {isPlayingInline && (
              <button
                type="button"
                onClick={toggleInlineMute}
                aria-label={isMuted ? "Unmute preview" : "Mute preview"}
                title={isMuted ? "Unmute" : "Mute"}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white backdrop-blur-md transition-colors hover:border-amber-400 hover:bg-amber-500/80"
              >
                {isMuted ? (
                  <VolumeX className="h-3.5 w-3.5" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5" />
                )}
              </button>
            )}

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleOpenModal();
              }}
              aria-label={`Open ${video.title} in lightbox player`}
              title="Open theater player"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white backdrop-blur-md transition-colors hover:border-orange-400 hover:bg-white/20"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
