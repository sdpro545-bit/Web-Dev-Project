import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import fs from "fs";
import path from "path";
import { getPublicProfileById, SAMPLE_PROFILES } from "@/lib/data";
import { checkRateLimit, hasValidMagicBytes } from "@/lib/security";
import { createServiceSupabaseClient } from "@/lib/supabase/server";
import {
  scanImagePipeline,
  type KnownProfileIndexEntry,
} from "@/lib/watermark/index.ts";
import { computeMultiCropHashes } from "@/lib/watermark/phash.ts";

export const runtime = "nodejs";

let sampleIndexCache: KnownProfileIndexEntry[] | null = null;

async function getSampleIndex(): Promise<KnownProfileIndexEntry[]> {
  if (sampleIndexCache) return sampleIndexCache;
  const entries: KnownProfileIndexEntry[] = [];
  for (const p of SAMPLE_PROFILES) {
    const rel = p.avatar_url.replace(/^\//, "");
    const abs = path.join(process.cwd(), "public", rel);
    let sha256: string | null = null;
    let phash: string | null = null;
    let phash85: string | null = null;
    let phash75: string | null = null;
    if (fs.existsSync(abs)) {
      const buf = fs.readFileSync(abs);
      sha256 = crypto.createHash("sha256").update(buf).digest("hex");
      try {
        const h = await computeMultiCropHashes(buf);
        phash = h.full;
        phash85 = h.center85;
        phash75 = h.center75;
      } catch {
        phash = null;
      }
    }
    entries.push({
      raw_id: p.raw_id,
      br_id: p.br_id,
      sha256,
      phash,
      phash85,
      phash75,
      is_active: p.is_active,
    });
  }
  sampleIndexCache = entries;
  return entries;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const rl = checkRateLimit(`scan:${ip}`, 20, 60_000);
  if (!rl.ok) {
    return NextResponse.json(
      { found: false, matchTier: "not_found", message: "Too many scans. Try again in a minute." },
      { status: 429 }
    );
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { found: false, matchTier: "not_found", message: "No image file provided." },
        { status: 400 }
      );
    }

    if (file.size > 4 * 1024 * 1024) {
      return NextResponse.json(
        {
          found: false,
          matchTier: "not_found",
          message: "Image exceeds 4 MB serverless limit. Use a smaller screenshot or upload via signed URL.",
        },
        { status: 413 }
      );
    }

    const buf = Buffer.from(await file.arrayBuffer());
    if (!hasValidMagicBytes(buf, "image")) {
      return NextResponse.json(
        { found: false, matchTier: "not_found", message: "Invalid image format. Upload PNG, JPEG, or WebP." },
        { status: 400 }
      );
    }

    const supabase = createServiceSupabaseClient();
    let index: KnownProfileIndexEntry[] = [];
    if (supabase) {
      const { data } = await supabase
        .from("watermark_hashes")
        .select("raw_id, br_id, sha256, dhash_full, dhash_center_85, dhash_center_75");
      if (data && data.length > 0) {
        index = data.map((r) => ({
          raw_id: r.raw_id,
          br_id: r.br_id,
          sha256: r.sha256,
          phash: r.dhash_full,
          phash85: r.dhash_center_85,
          phash75: r.dhash_center_75,
          is_active: true,
        }));
      }
    }

    if (index.length === 0) {
      index = await getSampleIndex();
    }

    const result = await scanImagePipeline(buf, index);
    if (!result.found || !result.raw_id) {
      return NextResponse.json({
        found: false,
        matchTier: "not_found",
        method: result.method,
        confidence: 0,
        elapsedMs: result.elapsedMs,
        message: "No BR Code watermark, QR code, or visual match found in this image.",
      });
    }

    let profile = null;
    if (supabase) {
      const { data } = await supabase
        .from("public_profiles")
        .select("*")
        .eq("raw_id", result.raw_id)
        .maybeSingle();
      profile = data;
    }
    if (!profile) {
      profile = await getPublicProfileById(result.raw_id);
    }

    return NextResponse.json({
      found: true,
      matchTier: result.matchTier,
      br_id: result.br_id,
      raw_id: result.raw_id,
      confidence: result.confidence,
      method: result.method,
      elapsedMs: result.elapsedMs,
      note: result.note,
      profile_url: `/p/${result.br_id}`,
      profile,
    });
  } catch {
    return NextResponse.json(
      { found: false, matchTier: "not_found", message: "Unable to process image." },
      { status: 500 }
    );
  }
}
