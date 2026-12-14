"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Clapperboard,
  Film,
  Layers,
  Play,
  Sliders,
  Sparkles,
  Target,
  Wand2,
} from "lucide-react";
import { useNavigation } from "@/components/NavigationContext";
import { VideoLightbox } from "@/components/VideoLightbox";
import type { VideoAsset } from "@/types/video";

interface HomeShowcaseProps {
  videos: VideoAsset[];
}

const INTRO_CARDS = [
  {
    title: "AI Video Creation",
    description: "Transform ideas into visually stunning videos.",
    icon: Wand2,
    accent: "from-orange-500/20 to-amber-500/5 border-orange-500/25",
    iconColor: "text-orange-400",
  },
  {
    title: "Creative Storytelling",
    description: "Create engaging visual stories that capture attention.",
    icon: Clapperboard,
    accent: "from-amber-500/20 to-orange-500/5 border-amber-500/25",
    iconColor: "text-amber-400",
  },
  {
    title: "Brand-Focused Content",
    description:
      "Produce content designed around brand identity and marketing goals.",
    icon: Target,
    accent: "from-rose-500/20 to-orange-500/5 border-rose-500/25",
    iconColor: "text-rose-400",
  },
] as const;

const WHY_CHOOSE_ITEMS = [
  {
    title: "AI-powered creativity",
    detail:
      "We combine generative video tools with thoughtful art direction so every frame feels intentional and brand-true.",
    icon: Sparkles,
  },
  {
    title: "Engaging visual content",
    detail:
      "Designed from the opening hook to the final frame to hold viewer attention across modern digital feeds.",
    icon: Film,
  },
  {
    title: "Custom creative concepts",
    detail:
      "Every visual script, atmosphere, and product staging is tailored around your brand personality—never one-size-fits-all.",
    icon: Layers,
  },
  {
    title: "Modern video production",
    detail:
      "Studio-inspired lighting, dynamic motion design, and clean sound pacing crafted for today’s visual platforms.",
    icon: Clapperboard,
  },
  {
    title: "Flexible creative solutions",
    detail:
      "From product commercials and AI UGC stories to social media reels and brand promos, adapted to your needs.",
    icon: Sliders,
  },
] as const;

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Share Your Idea",
    description: "Tell us about your vision and requirements.",
  },
  {
    number: "02",
    title: "Creative Production",
    description:
      "We transform your concept into engaging AI-generated visuals.",
  },
  {
    number: "03",
    title: "Final Delivery",
    description: "Receive your creative video content.",
  },
] as const;

export function HomeShowcase({ videos }: HomeShowcaseProps) {
  const { scrollToSection } = useNavigation();
  const [activeVideo, setActiveVideo] = useState<VideoAsset | null>(null);
  const heroLead = videos[0] ?? null;
  const heroSecondary = videos[1] ?? null;

  return (
    <section id="home" className="relative scroll-mt-20 overflow-x-clip">
      {/* A. CINEMATIC HERO SECTION */}
      <div className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden py-14 sm:py-20 lg:py-24">
        {/* Ambient Animated Studio Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 studio-grain opacity-70"
        />
        <motion.div
          aria-hidden="true"
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.32, 0.46, 0.32],
          }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -left-32 top-10 h-[440px] w-[440px] rounded-full bg-orange-600/25 blur-[130px]"
        />
        <motion.div
          aria-hidden="true"
          animate={{
            scale: [1.05, 0.95, 1.05],
            opacity: [0.22, 0.36, 0.22],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -right-24 bottom-0 h-[480px] w-[480px] rounded-full bg-amber-500/20 blur-[140px]"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
          {/* Left Hero Copy */}
          <div className="space-y-8 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-xs font-medium tracking-wide text-orange-200 backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-orange-400" />
              <span>Curry Canva • AI Video Generation &amp; Production</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-display text-[clamp(1.7rem,7.2vw,4.25rem)] font-extrabold leading-[1.08] tracking-tight text-white"
            >
              Turn Your Ideas Into{" "}
              <span className="block text-gradient-fire">
                Extraordinary AI Videos.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg"
            >
              Bring your imagination to life with powerful AI-generated videos,
              creative storytelling and next-generation visual experiences.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <a
                href="#our-work"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("our-work");
                }}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#ff5a1f] via-[#ff7426] to-[#f59e0b] px-7 py-4 text-sm font-semibold text-white shadow-[0_14px_40px_rgba(255,90,31,0.38)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_18px_50px_rgba(255,90,31,0.52)]"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("contact");
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-orange-400/50 hover:bg-white/[0.08]"
              >
                <span>Let&apos;s Create Together</span>
                <ArrowUpRight className="h-4 w-4 text-orange-400" />
              </a>
            </motion.div>

            {/* Capability Pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-medium text-zinc-400"
            >
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                AI UGC &amp; Brand Promos
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                Product Commercials
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                Social Video Storytelling
              </span>
            </motion.div>
          </div>

          {/* Right Hero Visual Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
          >
            <div className="relative flex items-center justify-center py-6">
              {/* Glow Ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-8 rounded-full bg-gradient-to-tr from-orange-500/25 via-amber-400/10 to-transparent blur-3xl"
              />

              {/* Secondary Offset Reel Card */}
              {heroSecondary && (
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    duration: 6.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  onClick={() => setActiveVideo(heroSecondary)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Watch ${heroSecondary.title}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveVideo(heroSecondary);
                    }
                  }}
                  className="hidden sm:block absolute -right-2 top-8 z-0 w-48 cursor-pointer overflow-hidden rounded-3xl border border-white/15 bg-[#111218] shadow-2xl transition-transform duration-300 hover:scale-[1.03] lg:-right-4"
                >
                  <div className="relative aspect-[9/15]">
                    <video
                      src={`${heroSecondary.url}#t=1.2`}
                      poster={heroSecondary.posterDataUri}
                      preload="metadata"
                      muted
                      playsInline
                      className="h-full w-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-amber-300">
                        {heroSecondary.category}
                      </span>
                      <p className="mt-0.5 truncate text-xs font-semibold text-white">
                        {heroSecondary.title}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Primary Hero Cinema Frame */}
              {heroLead ? (
                <div
                  onClick={() => setActiveVideo(heroLead)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Watch ${heroLead.title}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveVideo(heroLead);
                    }
                  }}
                  className="group relative z-10 w-64 cursor-pointer overflow-hidden rounded-[2rem] border border-white/20 bg-[#0d0e14] shadow-[0_30px_90px_rgba(0,0,0,0.85)] transition-all duration-500 hover:-translate-y-1 hover:border-orange-400/60 sm:w-72"
                >
                  <div className="relative aspect-[9/16]">
                    <img
                      src={heroLead.posterDataUri}
                      alt={heroLead.title}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <video
                      src={`${heroLead.url}#t=1.2`}
                      poster={heroLead.posterDataUri}
                      preload="metadata"
                      muted
                      playsInline
                      className="relative z-10 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-black/90 via-black/15 to-black/35" />

                    {/* Top Pill */}
                    <div className="absolute inset-x-4 top-4 z-30 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-3 py-1 text-[10px] font-medium text-orange-300 backdrop-blur-md">
                        <span className="h-1.5 w-1.5 rounded-full bg-orange-500 animate-pulse" />
                        Featured Reel
                      </span>
                      <span className="rounded-full border border-white/15 bg-black/60 px-2.5 py-1 font-mono text-[10px] text-zinc-200 backdrop-blur-md">
                        {heroLead.durationLabel}
                      </span>
                    </div>

                    {/* Center Play Trigger */}
                    <div className="absolute inset-0 z-30 flex items-center justify-center">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-black/55 text-white shadow-[0_0_40px_rgba(255,90,31,0.45)] backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-orange-400 group-hover:bg-gradient-to-br group-hover:from-[#ff5a1f] group-hover:to-[#f59e0b]">
                        <Play className="ml-0.5 h-7 w-7 fill-current" />
                      </span>
                    </div>

                    {/* Bottom Label */}
                    <div className="absolute inset-x-4 bottom-4 z-30">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-amber-300">
                        {heroLead.category}
                      </p>
                      <p className="mt-1 font-display text-base font-bold text-white">
                        {heroLead.title}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="glass-panel relative z-10 flex aspect-[9/15] w-72 flex-col items-center justify-center rounded-[2rem] p-8 text-center">
                  <Film className="mb-4 h-12 w-12 text-orange-400" />
                  <p className="font-display text-lg font-bold text-white">
                    Curry Canva Studio
                  </p>
                  <p className="mt-2 text-xs text-zinc-400">
                    Next-generation AI video craftsmanship.
                  </p>
                </div>
              )}

              {/* Floating Studio Badge */}
              <motion.div
                animate={{ y: [0, 7, 0] }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="glass-panel absolute -bottom-2 left-2 z-20 rounded-2xl px-4 py-3 shadow-xl sm:-left-6"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500/25 to-amber-500/20 text-orange-400">
                    <Wand2 className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">
                      AI Cinema Engine
                    </p>
                    <p className="text-[11px] text-zinc-400">
                      Click reel to watch
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* B. INTRODUCTION SECTION */}
      <div className="relative border-t border-white/8 bg-[#0a0b10] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-orange-400">
              Studio Philosophy
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Creativity Meets Artificial Intelligence.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
              Curry Canva blends artistic direction with AI-powered creativity
              to transform raw concepts into expressive visual content—giving
              modern brands cinematic storytelling built for how audiences watch
              today.
            </p>
          </motion.div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {INTRO_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass-panel glass-panel-hover group relative overflow-hidden rounded-3xl p-8"
                >
                  <div
                    className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl border bg-gradient-to-br ${card.accent}`}
                  >
                    <Icon className={`h-6 w-6 ${card.iconColor}`} />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white transition-colors group-hover:text-amber-200">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {card.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

    
      {/* D. WHY CHOOSE CURRY CANVA */}
      <div className="relative border-t border-white/8 bg-[#0b0c12] py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-orange-600/10 blur-[140px]"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-5 lg:sticky lg:top-28"
            >
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-orange-400">
                Why Choose Curry Canva?
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Built for Brands That Want to Stand Out Visually.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-400">
                We focus on craft, storytelling clarity, and visual polish—helping
                businesses present ideas and products through modern AI-driven
                production.
              </p>
              <div className="mt-8">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("contact");
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-orange-400/50 hover:bg-white/[0.08]"
                >
                  <span>Discuss Your Concept</span>
                  <ArrowUpRight className="h-4 w-4 text-orange-400" />
                </a>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {WHY_CHOOSE_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                const isWide = idx === WHY_CHOOSE_ITEMS.length - 1;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.07 }}
                    className={`glass-panel glass-panel-hover rounded-3xl p-6 sm:p-7 ${
                      isWide ? "sm:col-span-2" : ""
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-orange-500/25 bg-orange-500/10 text-orange-400">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-bold capitalize text-white">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* E. HOW IT WORKS */}
      <div className="relative border-t border-white/8 bg-[#070709] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="mx-auto max-w-2xl text-center"
          >
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-amber-400">
              How It Works
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              From Concept to Visual Reality
            </h2>
          </motion.div>

          <div className="relative mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Connector beam on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-12 right-12 top-14 hidden h-px bg-gradient-to-r from-orange-500/15 via-amber-400/50 to-orange-500/15 md:block"
            />

            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className="glass-panel glass-panel-hover relative rounded-3xl p-8"
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-orange-500/35 bg-[#12131b] font-mono text-base font-bold text-orange-400 shadow-[0_0_24px_rgba(255,90,31,0.2)]">
                    {step.number}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                    Step {step.number}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  {step.number} — {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* F. FINAL CTA SECTION */}
      <div className="relative border-t border-white/8 bg-[#090a0f] py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-[2.5rem] border border-orange-500/30 bg-gradient-to-br from-[#191210] via-[#111218] to-[#0a0b0f] p-8 text-center shadow-[0_30px_100px_rgba(255,90,31,0.16)] sm:p-14 lg:p-16"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-orange-500/25 blur-[100px]"
            />

            <div className="relative z-10 mx-auto max-w-2xl space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-amber-300">
                Start Creating
              </p>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Have an Idea? Let&apos;s Make It Visual.
              </h2>
              <p className="text-base leading-relaxed text-zinc-300 sm:text-lg">
                Let&apos;s turn your next creative idea into something
                extraordinary.
              </p>
              <div className="pt-2">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("contact");
                  }}
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#ff5a1f] via-[#ff7426] to-[#f59e0b] px-8 py-4 text-base font-semibold text-white shadow-[0_14px_40px_rgba(255,90,31,0.4)] transition-all duration-300 hover:scale-[1.04] hover:shadow-[0_18px_50px_rgba(255,90,31,0.55)]"
                >
                  <span>Start Your Project</span>
                  <ArrowUpRight className="h-5 w-5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Video Lightbox Player */}
      <VideoLightbox
        video={activeVideo}
        videos={videos}
        onClose={() => setActiveVideo(null)}
        onSelect={(next) => setActiveVideo(next)}
      />
    </section>
  );
}
