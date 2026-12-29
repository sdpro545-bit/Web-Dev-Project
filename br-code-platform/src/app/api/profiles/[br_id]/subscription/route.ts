import { NextRequest, NextResponse } from "next/server";
import { createServiceSupabaseClient } from "@/lib/supabase/server";
import { normalizeBrId } from "@/lib/watermark/payload";

/**
 * Ownership-protected subscription endpoint (fixes legacy IDOR vulnerability).
 */
export async function POST(
  req: NextRequest,
  context: { params: Promise<{ br_id: string }> }
) {
  const { br_id } = await context.params;
  const rawId = normalizeBrId(br_id);
  if (!rawId) {
    return NextResponse.json({ error: "Invalid BR ID format." }, { status: 400 });
  }

  const supabase = createServiceSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase not configured. Use Paystack webhook flow once connected." },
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

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, br_id, owner_id")
    .eq("raw_id", rawId)
    .maybeSingle();

  if (!profile) {
    return NextResponse.json({ error: "Profile not found." }, { status: 404 });
  }

  if (profile.owner_id !== userData.user.id) {
    return NextResponse.json(
      { error: "Forbidden: you can only manage subscriptions for your own profile." },
      { status: 403 }
    );
  }

  // Never allow client-side activation — membership activates only via verified Paystack webhook
  return NextResponse.json(
    {
      error: "Direct activation is disabled. Complete checkout via POST /api/paystack/initialize.",
      br_id: profile.br_id,
      amount_kobo: 200000,
      currency: "NGN",
    },
    { status: 409 }
  );
}
