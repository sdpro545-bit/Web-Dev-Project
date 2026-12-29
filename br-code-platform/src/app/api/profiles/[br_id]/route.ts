import { NextRequest, NextResponse } from "next/server";
import { getPublicProfileById } from "@/lib/data";
import { createServiceSupabaseClient } from "@/lib/supabase/server";
import { normalizeBrId } from "@/lib/watermark/payload";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ br_id: string }> }
) {
  const { br_id } = await context.params;
  const raw = normalizeBrId(br_id);
  if (!raw) {
    return NextResponse.json(
      { error: "Invalid BR Code format. Expected BR-XXXXXX." },
      { status: 400 }
    );
  }

  const supabase = createServiceSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("public_profiles")
      .select("*")
      .eq("raw_id", raw)
      .maybeSingle();
    if (!error && data) {
      return NextResponse.json({ source: "supabase", profile: data });
    }
  }

  const profile = await getPublicProfileById(raw);
  if (!profile) {
    return NextResponse.json({ error: "Profile not found." }, { status: 404 });
  }
  return NextResponse.json({ source: "sample", profile });
}
