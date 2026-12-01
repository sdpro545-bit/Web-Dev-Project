import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const careersSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(6),
  discipline: z.string().min(1),
  experienceYears: z.string().min(1),
  summary: z.string().min(15),
  website: z.string().max(0).optional(),
});

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowMs = 60 * 1000;
  const maxRequests = 5;
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (entry.count >= maxRequests) {
    return false;
  }

  entry.count += 1;
  return true;
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = careersSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please check all required fields and try again." },
        { status: 400 }
      );
    }

    const {
      fullName,
      email,
      phone,
      discipline,
      experienceYears,
      summary,
      website,
    } = parsed.data;

    if (website && website.length > 0) {
      return NextResponse.json({ ok: true });
    }

    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || "MIP Careers <onboarding@resend.dev>";

    if (resendKey && toEmail) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `Career Application: ${discipline} (${fullName})`,
          text: [
            `Full Name: ${fullName}`,
            `Email: ${email}`,
            `Phone: ${phone}`,
            `Discipline: ${discipline}`,
            `Experience: ${experienceYears}`,
            "",
            "Background Summary:",
            summary,
          ].join("\n"),
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          { error: "Unable to send application email right now." },
          { status: 502 }
        );
      }
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
