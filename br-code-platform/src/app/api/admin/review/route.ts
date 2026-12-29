import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createServiceSupabaseClient, isAdminEmail } from "@/lib/supabase/server";
import { normalizeBrId } from "@/lib/watermark/payload";

const schema = z.object({
  br_id: z.string().min(6),
  decision: z.enum(["verified", "rejected"]),
  reason: z.string().min(3).max(400),
});

export async function POST(req: NextRequest) {
  const supabase = createServiceSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase not configured." }, { status: 503 });
  }

  const authHeader = req.headers.get("authorization");
  const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : "";
  if (!token) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  const { data: userData, error: userErr } = await supabase.auth.getUser(token);
  if (userErr || !userData.user) {
    return NextResponse.json({ error: "Invalid session." }, { status: 401 });
  }

  const { data: adminRow } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", userData.user.id)
    .maybeSingle();

  if (!adminRow && !isAdminEmail(userData.user.email)) {
    return NextResponse.json({ error: "Admin access required." }, { status: 403 });
  }

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid review payload." }, { status: 400 });
  }

  const rawId = normalizeBrId(parsed.data.br_id);
  if (!rawId) {
    return NextResponse.json({ error: "Invalid BR Code format." }, { status: 400 });
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, br_id")
    .eq("raw_id", rawId)
    .maybeSingle();

  if (!profile) {
    return NextResponse.json({ error: "Profile not found." }, { status: 404 });
  }

  const isVerified = parsed.data.decision === "verified";
  await supabase
    .from("profiles")
    .update({
      verification_status: parsed.data.decision,
      is_verified: isVerified,
      verified_at: isVerified ? new Date().toISOString() : null,
      rejection_reason: isVerified ? null : parsed.data.reason,
      updated_at: new Date().toISOString(),
    })
    .eq("id", profile.id);

  await supabase.from("audit_logs").insert({
    actor_id: userData.user.id,
    actor_email: userData.user.email,
    target_profile_id: profile.id,
    target_br_id: profile.br_id,
    action: `profile_${parsed.data.decision}`,
    reason: parsed.data.reason,
  });

  return NextResponse.json({ ok: true, br_id: profile.br_id, status: parsed.data.decision });
}
