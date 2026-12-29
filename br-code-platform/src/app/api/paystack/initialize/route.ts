import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createServiceSupabaseClient } from "@/lib/supabase/server";
import { normalizeBrId } from "@/lib/watermark/payload";

const schema = z.object({
  br_id: z.string().min(6),
  email: z.string().email(),
});

export async function POST(req: NextRequest) {
  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey || secretKey.includes("replace_me")) {
    return NextResponse.json(
      {
        error:
          "Paystack test key not configured yet. Add PAYSTACK_SECRET_KEY to .env.local to enable live test checkout.",
      },
      { status: 503 }
    );
  }

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid br_id or email." }, { status: 400 });
  }

  const rawId = normalizeBrId(parsed.data.br_id);
  if (!rawId) {
    return NextResponse.json({ error: "Invalid BR Code format." }, { status: 400 });
  }

  // Ownership check via Supabase Auth bearer token
  const supabase = createServiceSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase not configured. Configure Supabase env vars before billing." },
      { status: 503 }
    );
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

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, br_id, owner_id")
    .eq("raw_id", rawId)
    .maybeSingle();

  if (!profile || profile.owner_id !== userData.user.id) {
    return NextResponse.json(
      { error: "You can only subscribe for a profile you own." },
      { status: 403 }
    );
  }

  const amountKobo = Number(process.env.PAYSTACK_PLAN_AMOUNT_KOBO || 200000);
  const currency = process.env.PAYSTACK_CURRENCY || "NGN";
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3001";

  const initRes = await fetch("https://api.paystack.co/transaction/initialize", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secretKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: parsed.data.email,
      amount: amountKobo,
      currency,
      callback_url: `${siteUrl}/p/${profile.br_id}?payment=complete`,
      metadata: {
        profile_id: profile.id,
        br_id: profile.br_id,
        owner_id: userData.user.id,
      },
    }),
  });

  const payload = await initRes.json();
  if (!initRes.ok || !payload?.data?.authorization_url) {
    return NextResponse.json(
      { error: payload?.message || "Paystack initialization failed." },
      { status: 502 }
    );
  }

  await supabase.from("payments").insert({
    profile_id: profile.id,
    owner_id: userData.user.id,
    reference: payload.data.reference,
    amount_kobo: amountKobo,
    currency,
    status: "initialized",
  });

  return NextResponse.json({
    authorization_url: payload.data.authorization_url,
    reference: payload.data.reference,
  });
}
