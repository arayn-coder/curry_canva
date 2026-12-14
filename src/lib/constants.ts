import type { ServiceOption } from "@/types/video";

export type SectionId = "home" | "our-work" | "contact";

export const SECTION_IDS: readonly SectionId[] = [
  "home",
  "our-work",
  "contact",
] as const;

export const SITE_CONFIG = {
  brandName: "Curry Canva",
  tagline: "AI Video Generation & Creative Production",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://currycanva.in",
  title: "Curry Canva | AI Video Creation & Creative Production",
  description:
    "Discover Curry Canva — creative AI video production, engaging promotional videos and next-generation visual storytelling.",
  phoneDisplay: "8238399950",
  phoneHref: "tel:+918238399950",
  whatsappNumber: "918238399950",
  whatsappHref: "https://wa.me/918238399950",
  email: "currycanva.in@gmail.com",
  emailHref: "mailto:currycanva.in@gmail.com",
  instHref: "https://www.instagram.com/curry.canva?hvrq=YWsxMGd0ZmQ3N25w",
  copyright: "© 2026 Curry Canva. All Rights Reserved.",
} as const;

export const NAV_LINKS: ReadonlyArray<{
  label: string;
  id: SectionId;
  href: `#${SectionId}`;
}> = [
  { label: "Home", id: "home", href: "#home" },
  { label: "Our Work", id: "our-work", href: "#our-work" },
  { label: "Contact", id: "contact", href: "#contact" },
] as const;

export const SERVICE_OPTIONS: readonly ServiceOption[] = [
  "AI Video Generation",
  "Product Advertisement Videos",
  "Social Media Videos",
  "Brand Promotional Videos",
  "Other",
] as const;

export const PORTFOLIO_PAGE_SIZE = 6;
