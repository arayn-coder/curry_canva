"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { SECTION_IDS, type SectionId } from "@/lib/constants";
import type { ServiceOption } from "@/types/video";

interface NavigationContextValue {
  activeSection: SectionId;
  scrollToSection: (
    sectionId: SectionId,
    options?: { updateHash?: boolean; instant?: boolean }
  ) => void;
  selectedService: ServiceOption;
  selectService: (service: ServiceOption) => void;
}

const NavigationContext = createContext<NavigationContextValue | null>(null);

const NAVBAR_OFFSET_PX = 80;

function parseHashToSection(hash: string): SectionId | null {
  const clean = hash.replace(/^#/, "").trim();
  return SECTION_IDS.includes(clean as SectionId)
    ? (clean as SectionId)
    : null;
}

export function NavigationProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [selectedService, setSelectedService] =
    useState<ServiceOption>("AI Video Generation");

  // Prevents transient active-underline flicker while programmatic smooth scrolling runs
  const scrollLockRef = useRef<{ target: SectionId; until: number } | null>(
    null
  );
  const visibilityMapRef = useRef<Map<SectionId, IntersectionObserverEntry>>(
    new Map()
  );

  const performScroll = useCallback(
    (
      sectionId: SectionId,
      options?: { updateHash?: boolean; instant?: boolean }
    ) => {
      const targetEl = document.getElementById(sectionId);
      if (!targetEl) {
        router.push(`/#${sectionId}`);
        return;
      }

      const updateHash = options?.updateHash ?? true;
      const instant = options?.instant ?? false;
      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      scrollLockRef.current = {
        target: sectionId,
        until: Date.now() + (instant || prefersReduced ? 120 : 850),
      };
      setActiveSection(sectionId);

      if (updateHash) {
        const nextHash = `#${sectionId}`;
        if (window.location.hash !== nextHash) {
          window.history.pushState(null, "", nextHash);
        }
      }

      if (sectionId === "home") {
        window.scrollTo({
          top: 0,
          behavior: instant || prefersReduced ? "auto" : "smooth",
        });
      } else {
        const elementTop =
          targetEl.getBoundingClientRect().top + window.scrollY;
        const targetTop = Math.max(0, elementTop - NAVBAR_OFFSET_PX);
        window.scrollTo({
          top: targetTop,
          behavior: instant || prefersReduced ? "auto" : "smooth",
        });
      }
    },
    [router]
  );

  // Sync initial URL hash on load/refresh + browser Back/Forward (popstate / hashchange)
  useEffect(() => {
    const syncFromLocation = (instant: boolean) => {
      const sectionFromHash = parseHashToSection(window.location.hash);
      if (sectionFromHash) {
        performScroll(sectionFromHash, { updateHash: false, instant });
      }
    };

    const rafId = requestAnimationFrame(() => {
      syncFromLocation(true);
    });

    const onHashOrPop = () => {
      const sectionFromHash = parseHashToSection(window.location.hash);
      if (sectionFromHash) {
        performScroll(sectionFromHash, { updateHash: false });
      } else {
        performScroll("home", { updateHash: false });
      }
    };

    window.addEventListener("hashchange", onHashOrPop);
    window.addEventListener("popstate", onHashOrPop);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("hashchange", onHashOrPop);
      window.removeEventListener("popstate", onHashOrPop);
    };
  }, [performScroll]);

  // Dynamic IntersectionObserver scroll-spy accounting for fixed navbar height
  useEffect(() => {
    const elements = SECTION_IDS.map((id) => ({
      id,
      el: document.getElementById(id),
    })).filter((item): item is { id: SectionId; el: HTMLElement } =>
      Boolean(item.el)
    );

    if (elements.length === 0) return;

    const resolveActiveSection = () => {
      if (document.body.dataset.scrollLocked === "true") {
        return;
      }

      const lock = scrollLockRef.current;
      if (lock && Date.now() < lock.until) {
        return;
      }
      scrollLockRef.current = null;

      // Edge check: very top of page -> Home
      if (window.scrollY <= 40) {
        setActiveSection("home");
        return;
      }

      // Edge check: scrolled to the bottom of the page -> Contact
      const docEl = document.documentElement;
      if (window.innerHeight + window.scrollY >= docEl.scrollHeight - 48) {
        setActiveSection("contact");
        return;
      }

      // Pick the intersecting section closest to the activation line below the navbar
      const activationY = NAVBAR_OFFSET_PX + 80;
      let bestId: SectionId | null = null;
      let bestDistance = Number.POSITIVE_INFINITY;

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= activationY && rect.bottom > activationY) {
          bestId = id;
          break;
        }
        const distance = Math.abs(rect.top - activationY);
        if (distance < bestDistance) {
          bestDistance = distance;
          bestId = id;
        }
      }

      if (bestId) {
        setActiveSection(bestId);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId;
          visibilityMapRef.current.set(id, entry);
        }
        resolveActiveSection();
      },
      {
        rootMargin: "-88px 0px -45% 0px",
        threshold: [0, 0.05, 0.15, 0.35],
      }
    );

    for (const { el } of elements) {
      observer.observe(el);
    }

    // Lightweight scroll listener handles bottom-of-page & fast-scroll edge precision
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        resolveActiveSection();
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const selectService = useCallback((service: ServiceOption) => {
    setSelectedService(service);
  }, []);

  return (
    <NavigationContext.Provider
      value={{
        activeSection,
        scrollToSection: performScroll,
        selectedService,
        selectService,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const ctx = useContext(NavigationContext);
  if (!ctx) {
    throw new Error("useNavigation must be used within NavigationProvider");
  }
  return ctx;
}
