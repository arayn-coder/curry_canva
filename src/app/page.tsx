import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";
import { HomeShowcase } from "@/components/HomeShowcase";
import { WorkGallery } from "@/components/WorkGallery";
import { SITE_CONFIG } from "@/lib/constants";
import { discoverSampleVideos } from "@/lib/videos";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.description,
};

export default function HomePage() {
  const videos = discoverSampleVideos();

  return (
    <>
      <HomeShowcase videos={videos} />
      <WorkGallery videos={videos} />
      <ContactSection />
    </>
  );
}
