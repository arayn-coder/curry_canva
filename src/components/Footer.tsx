"use client";

import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { useNavigation } from "@/components/NavigationContext";
import { InstagramIcon, YoutubeIcon } from "@/components/SocialIcons";
import { NAV_LINKS, SITE_CONFIG, type SectionId } from "@/lib/constants";


const SOCIAL_LINKS = [
  {
    name: "Instagram",
    icon: InstagramIcon,
    href: SITE_CONFIG.instHref,
  },
  {
    name: "YouTube",
    icon: YoutubeIcon,
    href: null,
  },
] as const;

export function Footer() {
  const { scrollToSection } = useNavigation();

  const handleNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: SectionId
  ) => {
    e.preventDefault();
    scrollToSection(sectionId);
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#050507]">
      {/* Top gradient hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-500/60 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-5">
            <a
              href="#home"
              onClick={(e) => handleNav(e, "home")}
              className="inline-block rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            >
              <BrandLogo size="lg" />
            </a>
            <p className="max-w-md text-sm leading-relaxed text-zinc-400">
              {SITE_CONFIG.brandName} is an AI video generation and creative
              production studio crafting expressive brand films, product
              commercials, and next-generation visual storytelling.
            </p>

            {/* Social channels */}
            <div className="flex items-center gap-3 pt-1">
              {SOCIAL_LINKS.map(({ name, icon: Icon, href }) =>
                href ? (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Follow Curry Canva on ${name}`}
                    aria-label={`Follow Curry Canva on ${name}`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10 text-orange-300 transition-all hover:scale-105 hover:border-orange-400 hover:bg-orange-500/20 hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ) : (
                  <span
                    key={name}
                    title={`${name} showcase link coming soon`}
                    aria-label={`${name} (coming soon)`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-400 transition-colors hover:border-orange-500/40 hover:text-orange-300"
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                )
              )}
              <a
                href={SITE_CONFIG.instHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-zinc-400 transition-colors hover:text-orange-300"
              >
                Follow @curry.canva
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
              Explore
            </h2>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNav(e, link.id)}
                    className="group inline-flex items-center gap-1.5 text-sm text-zinc-300 transition-colors hover:text-orange-400"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-4 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
              Start a Conversation
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-3 text-zinc-300 transition-colors hover:text-white"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-orange-400">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.emailHref}
                  className="inline-flex items-center gap-3 text-zinc-300 transition-colors hover:text-white"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-amber-400">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span className="break-all">{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-zinc-300 transition-colors hover:text-emerald-300"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <span>Chat on WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>{SITE_CONFIG.copyright}</p>
          <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-600">
            Crafted for Next-Gen Visual Storytelling
          </p>
        </div>
      </div>
    </footer>
  );
}
