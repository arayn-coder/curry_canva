"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MessageCircle,
  Send,
  Sparkles,
} from "lucide-react";
import { useNavigation } from "@/components/NavigationContext";
import { SERVICE_OPTIONS } from "@/lib/constants";
import {
  buildFormattedInquiry,
  type ContactValidationErrors,
  validateContactForm,
} from "@/lib/contact";
import type {
  ContactFormPayload,
  ContactSubmissionResult,
  ServiceOption,
} from "@/types/video";

const INITIAL_FORM: ContactFormPayload = {
  fullName: "",
  email: "",
  phone: "",
  service: "AI Video Generation",
  projectDetails: "",
};

export function ContactForm() {
  const { selectedService, selectService } = useNavigation();

  const [form, setForm] = useState<ContactFormPayload>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submissionResult, setSubmissionResult] =
    useState<ContactSubmissionResult | null>(null);
  const [copied, setCopied] = useState(false);

  const activeForm: ContactFormPayload = {
    ...form,
    service: selectedService,
  };

  const updateField = <K extends keyof ContactFormPayload>(
    key: K,
    value: ContactFormPayload[K]
  ) => {
    if (key === "service") {
      selectService(value as ServiceOption);
    } else {
      setForm((prev) => ({ ...prev, [key]: value }));
    }
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (serverError) setServerError(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);
    setSubmissionResult(null);

    const validationErrors = validateContactForm(activeForm);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(activeForm),
      });

      const data = (await response.json()) as Partial<ContactSubmissionResult> & {
        errors?: ContactValidationErrors;
      };

      if (!response.ok) {
        if (data.errors) {
          setErrors(data.errors);
        }
        // Even if an upstream webhook failed, offer direct WhatsApp fallback if provided
        if (data.whatsappUrl && data.mailtoUrl && data.formattedSummary) {
          setSubmissionResult({
            success: false,
            mode: "whatsapp_fallback",
            message:
              data.message ||
              "Automated delivery failed. Use the prepared WhatsApp or Email options below.",
            whatsappUrl: data.whatsappUrl,
            mailtoUrl: data.mailtoUrl,
            formattedSummary: data.formattedSummary,
          });
        } else {
          setServerError(
            data.message ||
              "Unable to process your inquiry right now. Please try again or message us directly on WhatsApp."
          );
        }
        return;
      }

      if (data.whatsappUrl && data.mailtoUrl && data.formattedSummary) {
        setSubmissionResult(data as ContactSubmissionResult);
      } else {
        const prepared = buildFormattedInquiry(activeForm);
        setSubmissionResult({
          success: true,
          mode: "whatsapp_fallback",
          message:
            "Your inquiry details have been prepared. Continue via WhatsApp or Email below.",
          ...prepared,
        });
      }
    } catch {
      const prepared = buildFormattedInquiry(activeForm);
      setSubmissionResult({
        success: false,
        mode: "whatsapp_fallback",
        message:
          "Could not reach our server. We prepared your inquiry locally so you can send it directly via WhatsApp or Email.",
        ...prepared,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyBrief = async () => {
    if (!submissionResult?.formattedSummary) return;
    try {
      await navigator.clipboard.writeText(submissionResult.formattedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard access denied
    }
  };

  const inputBaseClass = (hasError?: boolean) =>
    `w-full rounded-2xl border bg-[#090a0f]/90 px-4 py-3.5 text-sm text-white placeholder-zinc-500 transition-colors focus:outline-none focus:ring-2 ${
      hasError
        ? "border-rose-500/70 focus:border-rose-500 focus:ring-rose-500/30"
        : "border-white/12 focus:border-orange-400 focus:ring-orange-500/25"
    }`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.12 }}
      className="glass-panel rounded-[2rem] p-6 sm:p-8 lg:p-10"
    >
      <div className="mb-7 flex items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">
            Project Inquiry Brief
          </h2>
          <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
            Share your requirements and our team will connect with you.
          </p>
        </div>
        <span className="hidden items-center gap-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-xs font-medium text-orange-300 sm:inline-flex">
          <Sparkles className="h-3.5 w-3.5" />
          <span>WhatsApp Ready</span>
        </span>
      </div>

      {serverError && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-2xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-200"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
          <span>{serverError}</span>
        </div>
      )}

      {submissionResult ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-6 rounded-3xl border border-orange-500/30 bg-[#0c0d13] p-6 sm:p-8"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                {submissionResult.mode === "backend"
                  ? "Inquiry Submitted Successfully"
                  : "Inquiry Brief Prepared for Direct Dispatch"}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                {submissionResult.message}
              </p>
            </div>
          </div>

          {/* Prepared Inquiry Preview */}
          <div className="rounded-2xl border border-white/10 bg-black/50 p-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                Formatted Inquiry Message
              </span>
              <button
                type="button"
                onClick={handleCopyBrief}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-zinc-300">
              {submissionResult.formattedSummary}
            </pre>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={submissionResult.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-500 px-6 py-4 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(16,185,129,0.28)] transition-transform hover:scale-[1.02]"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Send Inquiry on WhatsApp</span>
            </a>

            <a
              href={submissionResult.mailtoUrl}
              className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-2xl border border-white/15 bg-white/[0.05] px-6 py-4 text-sm font-semibold text-white transition-colors hover:border-orange-400/50 hover:bg-white/[0.09]"
            >
              <Mail className="h-4 w-4 text-amber-400" />
              <span>Open in Email App</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => {
              setSubmissionResult(null);
              setForm(INITIAL_FORM);
              setErrors({});
            }}
            className="text-xs font-medium text-zinc-400 underline-offset-4 hover:text-orange-300 hover:underline"
          >
            Edit details or start another inquiry
          </button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* Full Name */}
            <div className="space-y-2">
              <label
                htmlFor="fullName"
                className="block text-xs font-semibold uppercase tracking-wider text-zinc-300"
              >
                Full Name <span className="text-orange-400">*</span>
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                autoComplete="name"
                placeholder="e.g. Aarav Sharma"
                value={form.fullName}
                onChange={(e) => updateField("fullName", e.target.value)}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={
                  errors.fullName ? "fullName-error" : undefined
                }
                className={inputBaseClass(Boolean(errors.fullName))}
              />
              {errors.fullName && (
                <p id="fullName-error" className="text-xs text-rose-400">
                  {errors.fullName}
                </p>
              )}
            </div>

            {/* Email Address */}
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="block text-xs font-semibold uppercase tracking-wider text-zinc-300"
              >
                Email Address <span className="text-orange-400">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@brand.com"
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                className={inputBaseClass(Boolean(errors.email))}
              />
              {errors.email && (
                <p id="email-error" className="text-xs text-rose-400">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* Phone Number */}
            <div className="space-y-2">
              <label
                htmlFor="phone"
                className="block text-xs font-semibold uppercase tracking-wider text-zinc-300"
              >
                Phone Number <span className="text-orange-400">*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="+91 98765 43210"
                value={form.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "phone-error" : undefined}
                className={inputBaseClass(Boolean(errors.phone))}
              />
              {errors.phone && (
                <p id="phone-error" className="text-xs text-rose-400">
                  {errors.phone}
                </p>
              )}
            </div>

            {/* Service Required */}
            <div className="space-y-2">
              <label
                htmlFor="service"
                className="block text-xs font-semibold uppercase tracking-wider text-zinc-300"
              >
                Service Required <span className="text-orange-400">*</span>
              </label>
              <select
                id="service"
                name="service"
                required
                value={activeForm.service}
                onChange={(e) =>
                  updateField("service", e.target.value as ServiceOption)
                }
                aria-invalid={Boolean(errors.service)}
                aria-describedby={errors.service ? "service-error" : undefined}
                className={inputBaseClass(Boolean(errors.service))}
              >
                {SERVICE_OPTIONS.map((option) => (
                  <option
                    key={option}
                    value={option}
                    className="bg-[#0e1017] text-white"
                  >
                    {option}
                  </option>
                ))}
              </select>
              {errors.service && (
                <p id="service-error" className="text-xs text-rose-400">
                  {errors.service}
                </p>
              )}
            </div>
          </div>

          {/* Project Details */}
          <div className="space-y-2">
            <label
              htmlFor="projectDetails"
              className="block text-xs font-semibold uppercase tracking-wider text-zinc-300"
            >
              Project Details <span className="text-orange-400">*</span>
            </label>
            <textarea
              id="projectDetails"
              name="projectDetails"
              required
              rows={5}
              placeholder="Tell us about your product, target platform (Reels, Ads, Brand Promo), style mood, or key message..."
              value={form.projectDetails}
              onChange={(e) => updateField("projectDetails", e.target.value)}
              aria-invalid={Boolean(errors.projectDetails)}
              aria-describedby={
                errors.projectDetails ? "projectDetails-error" : undefined
              }
              className={`${inputBaseClass(Boolean(errors.projectDetails))} resize-y`}
            />
            {errors.projectDetails && (
              <p id="projectDetails-error" className="text-xs text-rose-400">
                {errors.projectDetails}
              </p>
            )}
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#ff5a1f] via-[#ff7426] to-[#f59e0b] px-7 py-4 text-sm font-semibold text-white shadow-[0_14px_38px_rgba(255,90,31,0.35)] transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_18px_46px_rgba(255,90,31,0.5)] disabled:cursor-not-allowed disabled:opacity-65"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Preparing Inquiry...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>Prepare &amp; Send Inquiry</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </motion.div>
  );
}
