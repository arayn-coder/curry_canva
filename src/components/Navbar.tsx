"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Mail, MessageCircle, Phone, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { useNavigation } from "@/components/NavigationContext";
import { NAV_LINKS, SITE_CONFIG, type SectionId } from "@/lib/constants";

const emptySubscribe = () => () => {};

export function Navbar() {
  const { activeSection, scrollToSection } = useNavigation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const savedScrollY = window.scrollY;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    const prevBodyPosition = document.body.style.position;
    const prevBodyTop = document.body.style.top;
    const prevBodyLeft = document.body.style.left;
    const prevBodyRight = document.body.style.right;
    const prevBodyWidth = document.body.style.width;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.body.dataset.scrollLocked = "true";
    document.body.style.position = "fixed";
    document.body.style.top = `-${savedScrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      const prevScrollBehavior = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = "auto";
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.position = prevBodyPosition;
      document.body.style.top = prevBodyTop;
      document.body.style.left = prevBodyLeft;
      document.body.style.right = prevBodyRight;
      document.body.style.width = prevBodyWidth;
      delete document.body.dataset.scrollLocked;
      window.scrollTo(0, savedScrollY);
      requestAnimationFrame(() => {
        document.documentElement.style.scrollBehavior = prevScrollBehavior;
      });
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [mobileOpen]);

  const handleNavigate = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: SectionId
  ) => {
    e.preventDefault();
    const wasMobileOpen = mobileOpen;
    setMobileOpen(false);
    if (wasMobileOpen) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          scrollToSection(sectionId);
        });
      });
    } else {
      scrollToSection(sectionId);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-white/10 bg-[#070709]/88 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
            : "border-b border-white/5 bg-[#070709]/65 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#home"
            onClick={(e) => handleNavigate(e, "home")}
            aria-label="Curry Canva Home"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-xl"
          >
            <BrandLogo size="md" />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-2 py-1.5 backdrop-blur-md"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;

              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavigate(e, link.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative px-5 py-2 text-sm font-medium transition-colors rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${
                    isActive
                      ? "text-white"
                      : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white/[0.08] border border-white/10"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute bottom-1 left-5 right-5 h-[2px] rounded-full bg-gradient-to-r from-orange-500 to-amber-400"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => handleNavigate(e, "contact")}
              className="hidden md:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ff5a1f] via-[#ff7426] to-[#f59e0b] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(255,90,31,0.35)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_12px_34px_rgba(255,90,31,0.5)] active:scale-[0.98]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition-colors hover:border-orange-500/40 hover:bg-white/[0.08] md:hidden"
            >
              <div className="flex w-5 flex-col items-center justify-center gap-1.5">
                <motion.span
                  animate={
                    mobileOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }
                  }
                  transition={{ duration: 0.25 }}
                  className="block h-[2px] w-5 rounded-full bg-white origin-center"
                />
                <motion.span
                  animate={
                    mobileOpen
                      ? { opacity: 0, scaleX: 0 }
                      : { opacity: 1, scaleX: 1 }
                  }
                  transition={{ duration: 0.2 }}
                  className="block h-[2px] w-5 rounded-full bg-orange-400"
                />
                <motion.span
                  animate={
                    mobileOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }
                  }
                  transition={{ duration: 0.25 }}
                  className="block h-[2px] w-5 rounded-full bg-white origin-center"
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Viewport-Fixed Mobile Navigation Portal (always renders inside current screen area) */}
      {isClient &&
        createPortal(
          <AnimatePresence>
            {mobileOpen && (
              <>
                {/* Click-outside Backdrop */}
                <motion.div
                  key="mobile-nav-backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.24 }}
                  onClick={() => setMobileOpen(false)}
                  aria-hidden="true"
                  className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-sm md:hidden"
                />

                {/* Viewport-Fixed Scrollable Menu Sheet */}
                <motion.aside
                  key="mobile-nav-drawer"
                  id="mobile-navigation-drawer"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Mobile Navigation"
                  initial={{ opacity: 0, y: -16, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -14, scale: 0.98 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="fixed top-3 left-3 right-3 z-[70] flex max-h-[calc(100dvh-1.5rem)] flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#090a0f]/98 shadow-[0_24px_90px_rgba(0,0,0,0.92)] backdrop-blur-2xl md:hidden"
                >
                  {/* Sticky Menu Header inside Drawer */}
                  <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-5 py-4">
                    <a
                      href="#home"
                      onClick={(e) => handleNavigate(e, "home")}
                      aria-label="Curry Canva Home"
                      className="rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                    >
                      <BrandLogo size="sm" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setMobileOpen(false)}
                      aria-label="Close navigation menu"
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] text-zinc-200 transition-colors hover:border-orange-500/50 hover:bg-orange-500/20 hover:text-white"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Independently Scrollable Menu Content */}
                  <div className="flex flex-1 flex-col justify-between overflow-y-auto overscroll-contain px-5 py-6">
                    <div>
                      <nav
                        aria-label="Mobile Navigation"
                        className="flex flex-col gap-3"
                      >
                        {NAV_LINKS.map((link, index) => {
                          const isActive = activeSection === link.id;

                          return (
                            <motion.div
                              key={link.id}
                              initial={{ opacity: 0, x: -12 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.05 * index + 0.04 }}
                            >
                              <a
                                href={link.href}
                                onClick={(e) => handleNavigate(e, link.id)}
                                aria-current={isActive ? "location" : undefined}
                                className={`relative flex items-center justify-between rounded-2xl border px-5 py-4 text-lg font-display font-semibold transition-all ${
                                  isActive
                                    ? "border-orange-500/45 bg-gradient-to-r from-orange-500/15 to-amber-500/5 text-white"
                                    : "border-white/8 bg-white/[0.02] text-zinc-300 hover:border-white/20 hover:text-white"
                                }`}
                              >
                                <span className="relative inline-block pb-1">
                                  {link.label}
                                  {isActive && (
                                    <motion.span
                                      layoutId="mobile-nav-active-underline"
                                      transition={{
                                        type: "spring",
                                        stiffness: 380,
                                        damping: 32,
                                      }}
                                      className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-gradient-to-r from-orange-500 to-amber-400"
                                    />
                                  )}
                                </span>
                                <ArrowUpRight
                                  className={`h-5 w-5 ${
                                    isActive
                                      ? "text-orange-400"
                                      : "text-zinc-500"
                                  }`}
                                />
                              </a>
                            </motion.div>
                          );
                        })}
                      </nav>

                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.18, delay: 0.06 }}
                        className="mt-5"
                      >
                        <a
                          href="#contact"
                          onClick={(e) => handleNavigate(e, "contact")}
                          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#ff5a1f] to-[#f59e0b] px-6 py-4 text-base font-semibold text-white shadow-[0_10px_30px_rgba(255,90,31,0.35)]"
                        >
                          <span>Let&apos;s Talk</span>
                          <ArrowUpRight className="h-5 w-5" />
                        </a>
                      </motion.div>
                    </div>

                    <div className="mt-8 space-y-3 border-t border-white/10 pt-5">
                      <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
                        Direct Studio Line
                      </p>
                      <div className="grid grid-cols-1 gap-2.5 text-sm">
                        <a
                          href={SITE_CONFIG.phoneHref}
                          className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-zinc-200 hover:border-orange-500/40"
                        >
                          <Phone className="h-4 w-4 text-orange-400" />
                          <span>+91 {SITE_CONFIG.phoneDisplay}</span>
                        </a>
                        <a
                          href={SITE_CONFIG.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-zinc-200 hover:border-emerald-500/40"
                        >
                          <MessageCircle className="h-4 w-4 text-emerald-400" />
                          <span>WhatsApp Studio</span>
                        </a>
                        <a
                          href={SITE_CONFIG.emailHref}
                          className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-zinc-200 hover:border-amber-500/40"
                        >
                          <Mail className="h-4 w-4 text-amber-400" />
                          <span className="truncate">{SITE_CONFIG.email}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.aside>
              </>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
