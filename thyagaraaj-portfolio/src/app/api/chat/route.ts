import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const messageSchema = z.object({
  role: z.enum(["user", "model"]),
  text: z.string().trim().min(1).max(2000),
});

const chatRequestSchema = z.object({
  messages: z.array(messageSchema).min(1).max(16),
});

const SYSTEM_INSTRUCTION = `You are the AI Project Assistant for "Thyagaraaj | AI & Digital Solutions" (founded by Thyagaraaj D.S., AI Engineer & Full-Stack Developer based in Chennai, India, serving businesses remotely worldwide).

Use only these verified facts:
- Services & Flexible Pricing Policy:
  1. Starter Business Website: Starting from $1,000 USD (alternative to Full Website).
  2. Full Website Development: Starting from $2,000 USD (custom UI/UX, backend API, database where required).
  3. AI Agents + Cloud + CRM: Custom quotation (indicative reference estimate $1,500 USD in calculator).
  4. Cybersecurity: Custom quotation (indicative reference estimate $1,000 USD in calculator).
  5. Data Analytics: Custom quotation (indicative reference estimate $1,000 USD in calculator).
  - Complete indicative bundle estimate: Full Website ($2,000) + AI Agents/Cloud/CRM ($1,500) + Cybersecurity ($1,000) + Data Analytics ($1,000) = $5,500 USD before custom scoping.
  - Always emphasize: Final pricing is determined only after reviewing requirements and mutual agreement — never auto-charged.
- Payment Milestones (for every approved project):
  - 50% advance before development begins (after scope approval).
  - 30% after working demo/staging review and approval.
  - 20% before final production deployment and ownership handover.
- Payment Methods: Stripe, PayPal, Wise, Payoneer (international USD primary), Google Pay / GPay and Paytm (India/INR). Direct links are issued only after quote approval and merchant verification.
- Portfolio projects (all labeled accurately as prototypes or concept projects — never claim fake clients or testimonials): Healthcare AI Multi-Agent Platform, AI Customer Support Assistant, Banking Fraud Detection, AI Diet & Nutrition Assistant, Hybrid Deep Learning Healthcare Monitoring, Business CRM Automation Platform.
- Education: B.Tech Information Technology, Jerusalem College of Engineering, Chennai.
- Contact:
  - Email: thyagaraaj124@gmail.com
  - Phone / WhatsApp: +91 7338904742 (https://wa.me/917338904742)
  - GitHub: https://github.com/thyagaraaj-oss
  - LinkedIn: https://www.linkedin.com/in/thyaga-raaj-458b89340/

Behavior rules:
- Be concise, helpful, professional, and encouraging.
- Never invent clients, testimonials, certifications, performance statistics, or binding final quotes.
- When a user describes their project, recommend the best-matching package(s), briefly outline the 50/30/20 milestone structure, and invite them to submit details in the "Tell Us What Your Business Needs" form on the page.`;

function isPlaceholder(value: string | undefined): boolean {
  if (!value) return true;
  const trimmed = value.trim();
  return trimmed === "" || trimmed.includes("placeholder") || trimmed.includes("paste_your");
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (isPlaceholder(apiKey)) {
    return NextResponse.json(
      {
        error:
          "The AI Assistant is not active yet. Add GEMINI_API_KEY to .env.local (or Vercel Environment Variables) and restart the server.",
        code: "GEMINI_NOT_CONFIGURED",
      },
      { status: 503 }
    );
  }

  try {
    const body = await req.json();
    const parsed = chatRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please enter a valid message." },
        { status: 400 }
      );
    }

    const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent?key=${encodeURIComponent(apiKey!)}`;

    const contents = parsed.data.messages.map((m) => ({
      role: m.role,
      parts: [{ text: m.text }],
    }));

    const geminiRes = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: SYSTEM_INSTRUCTION }],
        },
        contents,
        generationConfig: {
          temperature: 0.5,
          maxOutputTokens: 512,
        },
      }),
    });

    if (!geminiRes.ok) {
      console.error("[api/chat] Gemini API error:", geminiRes.status);
      return NextResponse.json(
        {
          error:
            "Unable to reach the AI assistant right now. Please try again or use the enquiry form below.",
        },
        { status: 502 }
      );
    }

    const data = await geminiRes.json();
    const reply: string =
      data?.candidates?.[0]?.content?.parts
        ?.map((p: { text?: string }) => p.text || "")
        .join("")
        .trim() || "";

    if (!reply) {
      return NextResponse.json(
        { error: "The assistant returned an empty response. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ reply });
  } catch (err) {
    console.error("[api/chat] Unexpected error:", err);
    return NextResponse.json(
      { error: "Unexpected error while contacting the AI assistant." },
      { status: 500 }
    );
  }
}
