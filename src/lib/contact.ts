import { SERVICE_OPTIONS, SITE_CONFIG } from "@/lib/constants";
import type { ContactFormPayload, ServiceOption } from "@/types/video";

export interface ContactValidationErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  service?: string;
  projectDetails?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(
  data: Partial<ContactFormPayload>
): ContactValidationErrors {
  const errors: ContactValidationErrors = {};

  const fullName = (data.fullName ?? "").trim();
  if (fullName.length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  } else if (fullName.length > 100) {
    errors.fullName = "Name must be under 100 characters.";
  }

  const email = (data.email ?? "").trim();
  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  const phone = (data.phone ?? "").trim();
  const digitsOnly = phone.replace(/\D/g, "");
  if (!phone) {
    errors.phone = "Please enter your phone or WhatsApp number.";
  } else if (digitsOnly.length < 7 || digitsOnly.length > 15) {
    errors.phone = "Please enter a valid phone number (7–15 digits).";
  }

  if (!data.service || !SERVICE_OPTIONS.includes(data.service as ServiceOption)) {
    errors.service = "Please select the service you are looking for.";
  }

  const projectDetails = (data.projectDetails ?? "").trim();
  if (projectDetails.length < 10) {
    errors.projectDetails =
      "Please share a brief overview of your video idea (at least 10 characters).";
  } else if (projectDetails.length > 2500) {
    errors.projectDetails = "Project details must be under 2500 characters.";
  }

  return errors;
}

export function buildFormattedInquiry(payload: ContactFormPayload): {
  formattedSummary: string;
  whatsappUrl: string;
  mailtoUrl: string;
} {
  const lines = [
    "Hello Curry Canva Team,",
    "",
    "I would like to start a creative AI video project.",
    `• Name: ${payload.fullName.trim()}`,
    `• Email: ${payload.email.trim()}`,
    `• Phone: ${payload.phone.trim()}`,
    `• Service Required: ${payload.service}`,
    `• Project Details:`,
    payload.projectDetails.trim(),
  ];

  const formattedSummary = lines.join("\n");
  const whatsappUrl = `${SITE_CONFIG.whatsappHref}?text=${encodeURIComponent(formattedSummary)}`;
  const subject = encodeURIComponent(
    `Project Inquiry: ${payload.service} — ${payload.fullName.trim()}`
  );
  const mailtoUrl = `${SITE_CONFIG.emailHref}?subject=${subject}&body=${encodeURIComponent(formattedSummary)}`;

  return { formattedSummary, whatsappUrl, mailtoUrl };
}
