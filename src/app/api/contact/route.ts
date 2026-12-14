import { NextRequest, NextResponse } from "next/server";
import { buildFormattedInquiry, validateContactForm } from "@/lib/contact";
import type { ContactFormPayload, ContactSubmissionResult } from "@/types/video";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  let body: Partial<ContactFormPayload>;
  try {
    body = (await request.json()) as Partial<ContactFormPayload>;
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid JSON request payload." },
      { status: 400 }
    );
  }

  const errors = validateContactForm(body);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        success: false,
        message: "Please review the highlighted fields before continuing.",
        errors,
      },
      { status: 422 }
    );
  }

  const sanitized: ContactFormPayload = {
    fullName: body.fullName!.trim(),
    email: body.email!.trim(),
    phone: body.phone!.trim(),
    service: body.service!,
    projectDetails: body.projectDetails!.trim(),
  };

  const { formattedSummary, whatsappUrl, mailtoUrl } =
    buildFormattedInquiry(sanitized);

  // Ready for future email (Resend/SMTP) or CRM/database webhook integration
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const upstream = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...sanitized,
          source: "curry-canva-website",
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!upstream.ok) {
        throw new Error(`Upstream webhook returned ${upstream.status}`);
      }

      const result: ContactSubmissionResult = {
        success: true,
        mode: "backend",
        message:
          "Thank you! Your inquiry has been received by our creative production desk.",
        whatsappUrl,
        mailtoUrl,
        formattedSummary,
      };
      return NextResponse.json(result, { status: 200 });
    } catch {
      return NextResponse.json(
        {
          success: false,
          mode: "whatsapp_fallback",
          message:
            "Our automated inbox is temporarily unreachable. Please submit directly via WhatsApp or Email below.",
          whatsappUrl,
          mailtoUrl,
          formattedSummary,
        },
        { status: 502 }
      );
    }
  }

  const fallbackResult: ContactSubmissionResult = {
    success: true,
    mode: "whatsapp_fallback",
    message:
      "Your project brief is ready! Send your pre-filled inquiry directly on WhatsApp or via your Email client below.",
    whatsappUrl,
    mailtoUrl,
    formattedSummary,
  };

  return NextResponse.json(fallbackResult, { status: 200 });
}
