import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";

// Amount (in cents) → plan. Matches the $47 / $57 / $97 payment links.
const PLAN_BY_AMOUNT: Record<number, string> = { 4700: "starter", 5700: "growth", 9700: "premium" };

function verify(raw: string, header: string | null, secret: string) {
  if (!header) return false;
  const parts = Object.fromEntries(header.split(",").map((p) => p.split("=") as [string, string]));
  const t = Number(parts.t);
  if (!t || Math.abs(Date.now() / 1000 - t) > 300) return false; // 5 min replay window
  const expected = createHmac("sha256", secret).update(`${t}.${raw}`).digest("hex");
  const given = header.split(",").filter((p) => p.startsWith("v1=")).map((p) => p.slice(3));
  return given.some((g) => g.length === expected.length && timingSafeEqual(Buffer.from(g), Buffer.from(expected)));
}

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!secret || !url || !key) return NextResponse.json({ error: "Webhook is not configured." }, { status: 503 });

  const raw = await req.text();
  if (!verify(raw, req.headers.get("stripe-signature"), secret)) {
    return NextResponse.json({ error: "Bad signature." }, { status: 400 });
  }

  const event = JSON.parse(raw) as { id: string; type: string; data: { object: Record<string, unknown> } };
  const rest = (path: string, init: RequestInit) =>
    fetch(`${url}/rest/v1/${path}`, { ...init, headers: { apikey: key, authorization: `Bearer ${key}`, "content-type": "application/json", ...(init.headers ?? {}) } });

  if (event.type === "checkout.session.completed") {
    const o = event.data.object as { client_reference_id?: string; payment_status?: string; amount_total?: number; customer?: string };
    const plan = o.amount_total ? PLAN_BY_AMOUNT[o.amount_total] : undefined;
    if (o.payment_status === "paid" && o.client_reference_id && plan) {
      // Idempotency: the unique event id makes a replayed event a no-op.
      const ins = await rest("payment_events", {
        method: "POST", headers: { prefer: "return=minimal" },
        body: JSON.stringify({ stripe_event_id: event.id, user_id: o.client_reference_id, plan, amount_total: o.amount_total }),
      });
      if (ins.status === 409) return NextResponse.json({ ok: true, duplicate: true });
      if (!ins.ok) return NextResponse.json({ error: "Could not record payment." }, { status: 500 });
      const up = await rest(`profiles?id=eq.${encodeURIComponent(o.client_reference_id)}`, {
        method: "PATCH", body: JSON.stringify({ plan, ai_credits_used: 0, stripe_customer_id: o.customer ?? null }),
      });
      if (!up.ok) return NextResponse.json({ error: "Could not update plan." }, { status: 500 });
    }
  } else if (event.type === "customer.subscription.deleted") {
    const customer = (event.data.object as { customer?: string }).customer;
    if (customer) await rest(`profiles?stripe_customer_id=eq.${encodeURIComponent(customer)}`, { method: "PATCH", body: JSON.stringify({ plan: "free" }) });
  }
  return NextResponse.json({ ok: true });
}
