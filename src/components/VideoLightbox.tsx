"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize,
  Minimize,
  Pause,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useNavigation } from "@/components/NavigationContext";
import type { ServiceOption, VideoAsset } from "@/types/video";

interface VideoLightboxProps {
  video: VideoAsset | null;
  videos: VideoAsset[];
  onClose: () => void;
  onSelect: (video: VideoAsset) => void;
}

function formatTimecode(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

interface VideoLightboxPanelProps {
  video: VideoAsset;
  videos: VideoAsset[];
  onClose: () => void;
  onSelect: (video: VideoAsset) => void;
}

function VideoLightboxPanel({
  video,
  videos,
  onClose,
  onSelect,
}: VideoLightboxPanelProps) {
  const { scrollToSection, selectService } = useNavigation();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.85);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(video.durationSeconds ?? 0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hasError, setHasError] = useState(false);

  const currentIndex = videos.findIndex((item) => item.id === video.id);
  const hasMultiple = videos.length > 1;

  const goPrev = useCallback(() => {
    if (!hasMultiple || currentIndex === -1) return;
    const prevIdx = (currentIndex - 1 + videos.length) % videos.length;
    onSelect(videos[prevIdx]);
  }, [currentIndex, hasMultiple, onSelect, videos]);

  const goNext = useCallback(() => {
    if (!hasMultiple || currentIndex === -1) return;
    const nextIdx = (currentIndex + 1) % videos.length;
    onSelect(videos[nextIdx]);
  }, [currentIndex, hasMultiple, onSelect, videos]);

  // Start playback when panel mounts for the intentionally clicked video
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    el.volume = 0.85;
    el.muted = false;
    el.currentTime = 0;

    const playPromise = el.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise.catch(() => {
        // Browser auto-block handled gracefully; user can click Play directly
      });
    }
  }, [video.id]);

  const togglePlay = useCallback(async () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      try {
        await el.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      el.pause();
      setIsPlaying(false);
    }
  }, []);

  const toggleMute = useCallback(() => {
    const el = videoRef.current;
    if (!el) return;
    const nextMuted = !el.muted;
    el.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && el.volume === 0) {
      el.volume = 0.7;
      setVolume(0.7);
    }
  }, []);

  const handleVolumeChange = (nextVal: number) => {
    const el = videoRef.current;
    setVolume(nextVal);
    if (el) {
      el.volume = nextVal;
      el.muted = nextVal === 0;
    }
    setIsMuted(nextVal === 0);
  };

  const handleSeek = (nextTime: number) => {
    const el = videoRef.current;
    setCurrentTime(nextTime);
    if (el) {
      el.currentTime = nextTime;
    }
  };

  const toggleFullscreen = useCallback(async () => {
    const container = stageRef.current;
    const el = videoRef.current;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (container?.requestFullscreen) {
        await container.requestFullscreen();
      } else if (el?.requestFullscreen) {
        await el.requestFullscreen();
      }
    } catch {
      // Ignore fullscreen denial
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === " ") {
        e.preventDefault();
        togglePlay();
      } else if (e.key === "m" || e.key === "M") {
        toggleMute();
      } else if (e.key === "f" || e.key === "F") {
        toggleFullscreen();
      } else if (e.key === "ArrowLeft") {
        goPrev();
      } else if (e.key === "ArrowRight") {
        goNext();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose, togglePlay, toggleMute, toggleFullscreen, goPrev, goNext]);

  const serviceParam: ServiceOption =
    video.category === "Product Ad"
      ? "Product Advertisement Videos"
      : video.category === "Social Media Reel"
        ? "Social Media Videos"
        : video.category === "Brand Promotional"
          ? "Brand Promotional Videos"
          : "AI Video Generation";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 12 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      onClick={(e) => e.stopPropagation()}
      className="relative flex max-h-[94dvh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0c0d12] shadow-[0_32px_100px_rgba(0,0,0,0.85)] lg:grid lg:grid-cols-12"
    >
      {/* Close Button */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close video modal"
        className="absolute right-4 top-4 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/70 text-zinc-200 backdrop-blur-md transition-colors hover:border-orange-400 hover:bg-orange-500 hover:text-white"
      >
        <X className="h-5 w-5" />
      </button>

      {/* Video Stage */}
      <div
        ref={stageRef}
        className="relative flex flex-col items-center justify-between bg-[#050507] p-4 sm:p-6 lg:col-span-7"
      >
        <div className="relative flex w-full flex-1 items-center justify-center overflow-hidden rounded-2xl bg-black">
          {!hasError ? (
            <video
              ref={videoRef}
              src={video.url}
              poster={video.posterDataUri}
              playsInline
              preload="auto"
              onClick={togglePlay}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onLoadedMetadata={(e) => {
                const d = e.currentTarget.duration;
                if (Number.isFinite(d)) setDuration(d);
              }}
              onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
              onEnded={() => setIsPlaying(false)}
              onError={() => setHasError(true)}
              className="max-h-[58dvh] w-auto max-w-full cursor-pointer rounded-xl object-contain lg:max-h-[72dvh]"
            />
          ) : (
            <div className="flex h-72 w-full flex-col items-center justify-center p-6 text-center">
              <img
                src={video.posterDataUri}
                alt={video.title}
                className="mb-4 h-40 w-28 rounded-xl object-cover opacity-75"
              />
              <p className="text-sm text-zinc-300">
                This video format could not be played in your current browser.
              </p>
            </div>
          )}

          {/* Play state overlay button when paused */}
          {!isPlaying && !hasError && (
            <button
              type="button"
              onClick={togglePlay}
              aria-label="Play video"
              className="absolute flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white backdrop-blur-md transition-transform hover:scale-110 hover:border-orange-400 hover:bg-orange-500"
            >
              <Play className="ml-0.5 h-7 w-7 fill-current" />
            </button>
          )}
        </div>

        {/* Custom Cinema Controls */}
        <div className="mt-4 w-full space-y-2.5 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 backdrop-blur-md">
          {/* Progress Scrubber */}
          <div className="flex items-center gap-3">
            <span className="w-11 font-mono text-[11px] text-zinc-400">
              {formatTimecode(currentTime)}
            </span>
            <input
              type="range"
              min={0}
              max={duration > 0 ? duration : 100}
              step={0.1}
              value={Math.min(currentTime, duration || 100)}
              onChange={(e) => handleSeek(Number(e.target.value))}
              aria-label="Seek video timeline"
              className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-white/15 accent-orange-500"
            />
            <span className="w-11 text-right font-mono text-[11px] text-zinc-400">
              {formatTimecode(duration)}
            </span>
          </div>

          {/* Transport Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause" : "Play"}
                className="inline-flex h-9 items-center gap-2 rounded-full bg-gradient-to-r from-[#ff5a1f] to-[#f59e0b] px-4 text-xs font-semibold text-white transition-transform hover:scale-[1.03]"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5 fill-current" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>Play</span>
                  </>
                )}
              </button>

              {/* Volume Control */}
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute" : "Mute"}
                  className="text-zinc-300 hover:text-white"
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="h-4 w-4 text-orange-400" />
                  ) : (
                    <Volume2 className="h-4 w-4 text-zinc-200" />
                  )}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={isMuted ? 0 : volume}
                  onChange={(e) => handleVolumeChange(Number(e.target.value))}
                  aria-label="Volume level"
                  className="h-1 w-16 cursor-pointer appearance-none rounded-full bg-white/20 accent-amber-400 sm:w-20"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              {hasMultiple && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous video"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 hover:border-white/30 hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next video"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 hover:border-white/30 hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={
                  isFullscreen ? "Exit fullscreen" : "Enter fullscreen"
                }
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 hover:border-orange-400 hover:text-white"
              >
                {isFullscreen ? (
                  <Minimize className="h-4 w-4" />
                ) : (
                  <Maximize className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Info Panel */}
      <div className="flex flex-col justify-between overflow-y-auto border-t border-white/10 p-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:p-8">
        <div className="space-y-5 pr-8 lg:pr-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-xs font-medium text-orange-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{video.category}</span>
          </div>

          <h2 className="font-display text-2xl font-bold leading-tight text-white sm:text-3xl">
            {video.title}
          </h2>

          <p className="text-sm leading-relaxed text-zinc-300">
            {video.description}
          </p>

          <dl className="grid grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-xs">
            <div>
              <dt className="text-zinc-500">Duration</dt>
              <dd className="mt-1 font-mono font-medium text-zinc-200">
                {video.durationLabel}
              </dd>
            </div>
            <div>
              <dt className="text-zinc-500">Format</dt>
              <dd className="mt-1 font-mono font-medium uppercase text-zinc-200">
                {video.orientation}
                {video.width && video.height
                  ? ` (${video.width}×${video.height})`
                  : ""}
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-8 space-y-3 border-t border-white/10 pt-6">
          <p className="text-xs text-zinc-400">
            Want a similar AI video crafted for your brand or product?
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              selectService(serviceParam);
              onClose();
              requestAnimationFrame(() => scrollToSection("contact"));
            }}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#ff5a1f] to-[#f59e0b] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(255,90,31,0.3)] transition-all hover:scale-[1.02]"
          >
            <span>Start a Similar Project</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export function VideoLightbox({
  video,
  videos,
  onClose,
  onSelect,
}: VideoLightboxProps) {
  return (
    <AnimatePresence>
      {video && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${video.title} video player`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-3 backdrop-blur-xl sm:p-6"
        >
          <VideoLightboxPanel
            key={video.id}
            video={video}
            videos={videos}
            onClose={onClose}
            onSelect={onSelect}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
