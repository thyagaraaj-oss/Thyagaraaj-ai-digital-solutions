import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/webp",
  "text/plain",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  businessName: z.string().trim().min(1, "Please enter your business name.").max(160),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  phone: z.string().trim().min(6, "Please enter a valid phone number.").max(40),
  country: z.string().trim().min(2, "Please select your country.").max(100),
  businessWebsite: z
    .string()
    .trim()
    .max(250)
    .optional()
    .transform((v) => v || "")
    .refine(
      (v) => v === "" || /^https?:\/\/.+/i.test(v) || /^[a-z0-9.-]+\.[a-z]{2,}/i.test(v),
      "Please enter a valid website URL (or leave blank)."
    ),
  requiredService: z.string().trim().min(2, "Please select a required service.").max(200),
  budgetUsd: z.string().trim().min(1, "Please select an estimated budget.").max(100),
  deliveryTimeline: z.string().trim().min(2, "Please select an expected timeline.").max(100),
  preferredContactMethod: z.string().trim().min(2, "Please select a contact method.").max(60),
  projectRequirements: z
    .string()
    .trim()
    .min(20, "Please describe your project requirements (at least 20 characters).")
    .max(8000),
  consent: z.literal(true, {
    errorMap: () => ({
      message: "Please confirm consent so we can contact you regarding your enquiry.",
    }),
  }),
});

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function isPlaceholder(value: string | undefined): boolean {
  if (!value) return true;
  return (
    value.trim() === "" ||
    value.includes("placeholder") ||
    value.includes("your-domain.com")
  );
}

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get("content-type") || "";
    let rawFields: Record<string, unknown> = {};
    let attachmentInfo: {
      filename: string;
      contentType: string;
      base64Content: string;
      size: number;
    } | null = null;

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      rawFields = {
        fullName: String(formData.get("fullName") ?? ""),
        businessName: String(formData.get("businessName") ?? ""),
        email: String(formData.get("email") ?? ""),
        phone: String(formData.get("phone") ?? ""),
        country: String(formData.get("country") ?? ""),
        businessWebsite: String(formData.get("businessWebsite") ?? ""),
        requiredService: String(formData.get("requiredService") ?? ""),
        budgetUsd: String(formData.get("budgetUsd") ?? ""),
        deliveryTimeline: String(formData.get("deliveryTimeline") ?? ""),
        preferredContactMethod: String(formData.get("preferredContactMethod") ?? ""),
        projectRequirements: String(formData.get("projectRequirements") ?? ""),
        consent: formData.get("consent") === "true",
      };

      const maybeFile = formData.get("attachment");
      if (maybeFile && maybeFile instanceof File && maybeFile.size > 0) {
        if (maybeFile.size > MAX_FILE_SIZE_BYTES) {
          return NextResponse.json(
            {
              error: "Attachment exceeds the 5 MB limit. Please upload a smaller file.",
            },
            { status: 400 }
          );
        }
        if (!ALLOWED_MIME_TYPES.has(maybeFile.type)) {
          return NextResponse.json(
            {
              error:
                "Unsupported file type. Allowed formats: PDF, PNG, JPG, WEBP, TXT, and DOCX.",
            },
            { status: 400 }
          );
        }
        const buffer = Buffer.from(await maybeFile.arrayBuffer());
        attachmentInfo = {
          filename: maybeFile.name.replace(/[^\w.\- ]+/g, "_").slice(0, 120),
          contentType: maybeFile.type,
          base64Content: buffer.toString("base64"),
          size: maybeFile.size,
        };
      }
    } else {
      const body = await req.json();
      rawFields = {
        ...body,
        consent: body?.consent === true,
      };
    }

    const parsed = enquirySchema.safeParse(rawFields);
    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message || "Please check all required fields.";
      return NextResponse.json(
        {
          error: firstError,
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const referenceId = `THY-${Date.now().toString(36).toUpperCase()}`;
    const toEmail = process.env.ENQUIRY_TO_EMAIL || "thyagaraaj124@gmail.com";
    const fromEmail = process.env.ENQUIRY_FROM_EMAIL || "onboarding@resend.dev";
    const resendApiKey = process.env.RESEND_API_KEY;
    const backendApiUrl = process.env.BACKEND_API_URL;
    const backendApiSecret = process.env.BACKEND_API_SECRET;

    let deliveredEmail = false;
    let storedBackend = false;

    if (backendApiUrl && !isPlaceholder(backendApiUrl)) {
      const backendRes = await fetch(`${backendApiUrl.replace(/\/$/, "")}/enquiries`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(backendApiSecret ? { Authorization: `Bearer ${backendApiSecret}` } : {}),
        },
        body: JSON.stringify({
          referenceId,
          ...data,
          hasAttachment: Boolean(attachmentInfo),
          attachmentFilename: attachmentInfo?.filename ?? null,
          submittedAt: new Date().toISOString(),
        }),
      });
      if (backendRes.ok) {
        storedBackend = true;
      } else {
        console.error("[enquiries] Backend forwarding failed:", backendRes.status);
      }
    }

    if (!isPlaceholder(resendApiKey)) {
      const htmlBody = `
        <div style="font-family: Arial, sans-serif; color: #0f172a; line-height: 1.55;">
          <h2 style="color: #1e40af; margin-bottom: 4px;">New Project Enquiry (${escapeHtml(referenceId)})</h2>
          <p style="color: #475569; margin-top: 0;">Received via Thyagaraaj | AI &amp; Digital Solutions</p>
          <hr style="border: 0; border-top: 1px solid #cbd5e1; margin: 16px 0;" />
          <h3 style="margin-bottom: 8px;">Customer Information</h3>
          <table style="border-collapse: collapse; width: 100%; max-width: 640px;">
            <tr><td style="padding: 4px 8px; font-weight: bold;">Full Name:</td><td style="padding: 4px 8px;">${escapeHtml(data.fullName)}</td></tr>
            <tr><td style="padding: 4px 8px; font-weight: bold;">Business Name:</td><td style="padding: 4px 8px;">${escapeHtml(data.businessName)}</td></tr>
            <tr><td style="padding: 4px 8px; font-weight: bold;">Email:</td><td style="padding: 4px 8px;">${escapeHtml(data.email)}</td></tr>
            <tr><td style="padding: 4px 8px; font-weight: bold;">Phone:</td><td style="padding: 4px 8px;">${escapeHtml(data.phone)}</td></tr>
            <tr><td style="padding: 4px 8px; font-weight: bold;">Country:</td><td style="padding: 4px 8px;">${escapeHtml(data.country)}</td></tr>
            <tr><td style="padding: 4px 8px; font-weight: bold;">Website:</td><td style="padding: 4px 8px;">${escapeHtml(data.businessWebsite || "Not provided")}</td></tr>
          </table>
          <h3 style="margin: 18px 0 8px;">Project Details</h3>
          <table style="border-collapse: collapse; width: 100%; max-width: 640px;">
            <tr><td style="padding: 4px 8px; font-weight: bold;">Required Service:</td><td style="padding: 4px 8px;">${escapeHtml(data.requiredService)}</td></tr>
            <tr><td style="padding: 4px 8px; font-weight: bold;">Budget (USD):</td><td style="padding: 4px 8px;">${escapeHtml(data.budgetUsd)}</td></tr>
            <tr><td style="padding: 4px 8px; font-weight: bold;">Timeline:</td><td style="padding: 4px 8px;">${escapeHtml(data.deliveryTimeline)}</td></tr>
            <tr><td style="padding: 4px 8px; font-weight: bold;">Preferred Contact:</td><td style="padding: 4px 8px;">${escapeHtml(data.preferredContactMethod)}</td></tr>
          </table>
          <h3 style="margin: 18px 0 8px;">Project Requirements</h3>
          <div style="background: #f1f5f9; border-left: 4px solid #2563eb; padding: 12px 14px; white-space: pre-wrap;">${escapeHtml(data.projectRequirements)}</div>
          ${
            attachmentInfo
              ? `<p style="margin-top: 12px; color: #334155;"><strong>Attachment:</strong> ${escapeHtml(attachmentInfo.filename)} (${Math.round(attachmentInfo.size / 1024)} KB)</p>`
              : ""
          }
        </div>
      `;

      const resendPayload: Record<string, unknown> = {
        from: fromEmail,
        to: [toEmail],
        reply_to: data.email,
        subject: `[${referenceId}] New Enquiry: ${data.requiredService} — ${data.businessName}`,
        html: htmlBody,
      };

      if (attachmentInfo) {
        resendPayload.attachments = [
          {
            filename: attachmentInfo.filename,
            content: attachmentInfo.base64Content,
          },
        ];
      }

      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(resendPayload),
      });

      if (emailRes.ok) {
        deliveredEmail = true;
      } else {
        const errText = await emailRes.text();
        console.error("[enquiries] Resend delivery failed:", emailRes.status, errText);
      }
    }

    if (!deliveredEmail && !storedBackend) {
      return NextResponse.json(
        {
          error:
            "Enquiry delivery is not yet configured on this server (missing RESEND_API_KEY or BACKEND_API_URL). Please email thyagaraaj124@gmail.com directly or message on WhatsApp (+91 7338904742).",
          code: "DELIVERY_NOT_CONFIGURED",
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        deliveredEmail,
        storedBackend,
        message:
          "Thank you! Your project requirements have been received. We will review your scope and follow up with a customized quotation.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[enquiries] Unexpected error:", error);
    return NextResponse.json(
      {
        error:
          "Unable to process your submission right now. Please try again or contact thyagaraaj124@gmail.com directly.",
      },
      { status: 500 }
    );
  }
}
