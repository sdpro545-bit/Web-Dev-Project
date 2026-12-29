import { NextRequest, NextResponse } from "next/server";
import { getPublicProfiles } from "@/lib/data";
import { checkRateLimit } from "@/lib/security";
import { createServiceSupabaseClient } from "@/lib/supabase/server";

export async function GET(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const rl = checkRateLimit(`lookup:${ip}`, 60, 60_000);
  if (!rl.ok) {
    return NextResponse.json(
      { error: "Too many lookup requests. Please wait a minute." },
      { status: 429 }
    );
  }

  const q = req.nextUrl.searchParams.get("q")?.trim() || "";
  const supabase = createServiceSupabaseClient();

  if (supabase) {
    let query = supabase
      .from("public_profiles")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(50);

    if (q) {
      const safe = q.replace(/[%_,]/g, "");
      query = query.or(
        `name.ilike.%${safe}%,br_id.ilike.%${safe}%,profession.ilike.%${safe}%`
      );
    }

    const { data, error } = await query;
    if (!error && data) {
      return NextResponse.json({ source: "supabase", profiles: data });
    }
  }

  const profiles = await getPublicProfiles(q);
  return NextResponse.json({ source: "sample", profiles });
}
