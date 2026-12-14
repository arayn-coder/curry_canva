export type VideoCategory =
  | "All"
  | "AI UGC"
  | "Product Ad"
  | "Brand Promotional"
  | "Social Media Reel"
  | "AI Video Production";

export interface VideoAsset {
  id: string;
  filename: string;
  title: string;
  category: Exclude<VideoCategory, "All">;
  description: string;
  url: string;
  mimeType: string;
  sizeBytes: number;
  width: number | null;
  height: number | null;
  durationSeconds: number | null;
  durationLabel: string;
  orientation: "portrait" | "landscape" | "square";
  featured: boolean;
  posterDataUri: string;
  accentHue: "orange" | "amber" | "crimson";
}

export type ServiceOption =
  | "AI Video Generation"
  | "Product Advertisement Videos"
  | "Social Media Videos"
  | "Brand Promotional Videos"
  | "Other";

export interface ContactFormPayload {
  fullName: string;
  email: string;
  phone: string;
  service: ServiceOption;
  projectDetails: string;
}

export interface ContactSubmissionResult {
  success: boolean;
  mode: "backend" | "whatsapp_fallback";
  message: string;
  whatsappUrl: string;
  mailtoUrl: string;
  formattedSummary: string;
}
