import { NextRequest, NextResponse } from "next/server";
import { verifyPaystackSignature } from "@/lib/security";
import { createServiceSupabaseClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  const secretKey = process.env.PAYSTACK_SECRET_KEY || "";
  const rawBody = await req.text();
  const signature = req.headers.get("x-paystack-signature");

  if (!verifyPaystackSignature(rawBody, signature, secretKey)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  const event = JSON.parse(rawBody);
  if (event?.event !== "charge.success") {
    return NextResponse.json({ received: true });
  }

  const expectedAmount = Number(process.env.PAYSTACK_PLAN_AMOUNT_KOBO || 200000);
  const expectedCurrency = (process.env.PAYSTACK_CURRENCY || "NGN").toUpperCase();

  const tx = event.data;
  if (
    !tx ||
    tx.amount !== expectedAmount ||
    String(tx.currency || "").toUpperCase() !== expectedCurrency ||
    !tx.reference
  ) {
    return NextResponse.json(
      { error: "Amount or currency mismatch" },
      { status: 400 }
    );
  }

  const supabase = createServiceSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const { data: payment } = await supabase
    .from("payments")
    .select("id, profile_id, status")
    .eq("reference", tx.reference)
    .maybeSingle();

  if (!payment || payment.status === "success") {
    return NextResponse.json({ received: true, idempotent: true });
  }

  await supabase
    .from("payments")
    .update({
      status: "success",
      paystack_event_id: String(event.id || tx.id || ""),
      paid_at: new Date().toISOString(),
    })
    .eq("id", payment.id);

  // Activate membership ONLY — never bypasses manual document verification
  await supabase
    .from("profiles")
    .update({
      subscription_status: "active",
      subscription_paid_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq("id", payment.profile_id);

  return NextResponse.json({ received: true, activated: true });
}
