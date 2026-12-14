"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { InstagramIcon } from "@/components/SocialIcons";
import { SITE_CONFIG } from "@/lib/constants";

const CONTACT_CHANNELS = [
  {
    label: "Call Studio",
    value: SITE_CONFIG.phoneDisplay,
    sublabel: "Direct telephone line",
    href: SITE_CONFIG.phoneHref,
    icon: Phone,
    external: false,
    accent:
      "border-orange-500/25 bg-orange-500/10 text-orange-400 group-hover:border-orange-400/60",
  },
  {
    label: "WhatsApp Inquiry",
    value: `wa.me/${SITE_CONFIG.whatsappNumber}`,
    sublabel: "Instant chat & creative brief sharing",
    href: SITE_CONFIG.whatsappHref,
    icon: MessageCircle,
    external: true,
    accent:
      "border-emerald-500/25 bg-emerald-500/10 text-emerald-400 group-hover:border-emerald-400/60",
  },
  {
    label: "Email Studio",
    value: SITE_CONFIG.email,
    sublabel: "Send scripts, brand kits & proposals",
    href: SITE_CONFIG.emailHref,
    icon: Mail,
    external: false,
    accent:
      "border-amber-500/25 bg-amber-500/10 text-amber-400 group-hover:border-amber-400/60",
  },
  {
    label: "Instagram",
    value: "@curry.canva",
    sublabel: "Watch reels & DM us directly",
    href: SITE_CONFIG.instHref,
    icon: InstagramIcon,
    external: true,
    accent:
      "border-pink-500/25 bg-pink-500/10 text-pink-400 group-hover:border-pink-400/60",
  },
] as const;

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-20 overflow-x-clip border-t border-white/8 bg-[#090a0f] py-20 sm:py-28"
    >
      {/* Ambient Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 studio-grain opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-24 h-96 w-96 rounded-full bg-orange-600/20 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-20 h-96 w-96 rounded-full bg-amber-500/15 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl space-y-5"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-xs font-medium text-orange-200">
            <Sparkles className="h-3.5 w-3.5 text-orange-400" />
            <span>Start Your Project</span>
          </div>

          <h2 className="font-display text-[clamp(1.7rem,7.2vw,3.75rem)] font-extrabold tracking-tight text-white">
            Let&apos;s Create Something{" "}
            <span className="text-gradient-fire">Extraordinary.</span>
          </h2>

          <p className="text-base leading-relaxed text-zinc-400 sm:text-lg">
            Have a project in mind? Tell us what you&apos;re imagining. We&apos;d
            love to hear from you.
          </p>
        </motion.div>

        {/* Main Contact Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Direct Contact Channels */}
          <div className="space-y-4 lg:col-span-5">
            {CONTACT_CHANNELS.map((channel) => {
              const Icon = channel.icon;
              return (
                <a
                  key={channel.label}
                  href={channel.href}
                  target={channel.external ? "_blank" : undefined}
                  rel={channel.external ? "noopener noreferrer" : undefined}
                  className="glass-panel glass-panel-hover group flex items-center justify-between gap-4 rounded-3xl p-6"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border transition-colors ${channel.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                        {channel.label}
                      </p>
                      <p className="mt-0.5 break-words font-sans text-sm font-semibold text-white sm:text-base">
                        {channel.value}
                      </p>
                      <p className="mt-0.5 text-xs text-zinc-500">
                        {channel.sublabel}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-zinc-500 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-orange-400" />
                </a>
              );
            })}

            {/* Studio Note */}
            <div className="rounded-3xl border border-white/8 bg-[#0b0c12]/80 p-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400">
                What to Include
              </p>
              <ul className="mt-3 space-y-2 text-sm text-zinc-400">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
                  <span>Your brand name or product focus</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                  <span>Video style (AI UGC, product commercial, reel)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                  <span>Key message or reference mood you love</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
