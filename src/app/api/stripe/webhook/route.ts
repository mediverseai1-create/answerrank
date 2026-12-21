import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { supabaseAdmin } from "@/lib/supabase/server";

// Amount (cents) -> plan. Matches the three Stripe payment links ($47 / $57 / $97).
const byAmount: Record<number, string> = { 4700: "starter", 5700: "growth", 9700: "pro" };

function verify(raw: string, header: string | null, secret: string) {
  if (!header) return false;
  const parts = Object.fromEntries(header.split(",").map(p => p.split("=") as [string, string]));
  if (!parts.t || !parts.v1) return false;
  if (Math.abs(Date.now() / 1000 - Number(parts.t)) > 300) return false;
  const expected = crypto.createHmac("sha256", secret).update(`${parts.t}.${raw}`).digest("hex");
  const a = Buffer.from(expected), b = Buffer.from(parts.v1);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: "Webhook not configured" }, { status: 500 });
  const raw = await req.text();
  if (!verify(raw, req.headers.get("stripe-signature"), secret)) return NextResponse.json({ error: "Bad signature" }, { status: 400 });
  const evt = JSON.parse(raw);
  if (evt.type === "checkout.session.completed" && evt.data.object.payment_status === "paid") {
    const s = evt.data.object;
    const email: string | undefined = (s.customer_details?.email || s.customer_email)?.toLowerCase();
    const plan = byAmount[s.amount_total];
    if (email && plan) {
      const admin = supabaseAdmin();
      let found: string | undefined;
      for (let page = 1; page <= 20 && !found; page++) {
        const { data } = await admin.auth.admin.listUsers({ page, perPage: 200 });
        found = data?.users.find(u => u.email?.toLowerCase() === email)?.id;
        if (!data?.users.length) break;
      }
      if (found) await admin.from("subscriptions").upsert({ user_id: found, plan, status: "active", stripe_session_id: s.id, updated_at: new Date().toISOString() });
    }
  }
  return NextResponse.json({ received: true });
}
