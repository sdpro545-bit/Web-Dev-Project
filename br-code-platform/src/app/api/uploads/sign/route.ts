import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import crypto from "crypto";
import { createServiceSupabaseClient } from "@/lib/supabase/server";
import { checkRateLimit } from "@/lib/security";

const schema = z.object({
  bucket: z.enum(["private-vault", "public-watermarked"]),
  filename: z.string().min(1).max(160),
  contentType: z.enum([
    "image/png",
    "image/jpeg",
    "image/webp",
    "application/pdf",
  ]),
});

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!checkRateLimit(`upload_sign:${ip}`, 25, 60_000).ok) {
    return NextResponse.json({ error: "Rate limit exceeded." }, { status: 429 });
  }

  const supabase = createServiceSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase not configured. Add Supabase env vars to issue signed upload URLs." },
      { status: 503 }
    );
  }

  const token = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "") || "";
  if (!token) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  const { data: userData, error: userErr } = await supabase.auth.getUser(token);
  if (userErr || !userData.user) {
    return NextResponse.json({ error: "Invalid session." }, { status: 401 });
  }

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid upload request." }, { status: 400 });
  }

  const ext = parsed.data.contentType === "application/pdf"
    ? "pdf"
    : parsed.data.contentType.split("/")[1].replace("jpeg", "jpg");

  // Always scope uploads under owner user ID prefix
  const objectPath = `${userData.user.id}/${Date.now()}_${crypto.randomBytes(12).toString("hex")}.${ext}`;

  const { data, error } = await supabase.storage
    .from(parsed.data.bucket)
    .createSignedUploadUrl(objectPath);

  if (error || !data) {
    return NextResponse.json({ error: "Failed to create signed upload URL." }, { status: 500 });
  }

  return NextResponse.json({
    bucket: parsed.data.bucket,
    path: objectPath,
    signedUrl: data.signedUrl,
    token: data.token,
  });
}
