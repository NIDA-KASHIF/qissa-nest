// Paddle → Supabase: gives access the moment a payment succeeds.
// Deploy: supabase functions deploy paddle-webhook --no-verify-jwt
// Secrets: supabase secrets set PADDLE_WEBHOOK_SECRET=pdl_ntfset_... PRICE_MONTHLY=pri_... PRICE_YEARLY=pri_... PRICE_LIFETIME=pri_...
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";

const db = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, // provided automatically inside Supabase
);
const SECRET = Deno.env.get("PADDLE_WEBHOOK_SECRET")!;
const PLAN_BY_PRICE: Record<string, string> = {
  [Deno.env.get("PRICE_MONTHLY") ?? "-"]: "monthly",
  [Deno.env.get("PRICE_YEARLY") ?? "-"]: "yearly",
  [Deno.env.get("PRICE_LIFETIME") ?? "-"]: "lifetime",
};

async function validSignature(raw: string, header: string | null): Promise<boolean> {
  if (!header) return false;
  const parts = Object.fromEntries(header.split(";").map((p) => p.split("=") as [string, string]));
  const ts = parts["ts"], h1 = parts["h1"];
  if (!ts || !h1) return false;
  if (Math.abs(Date.now() / 1000 - Number(ts)) > 300) return false; // older than 5 minutes
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(SECRET),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(`${ts}:${raw}`));
  const hex = [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
  return hex === h1;
}

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("ok");
  const raw = await req.text();
  if (!(await validSignature(raw, req.headers.get("Paddle-Signature")))) {
    return new Response("bad signature", { status: 401 });
  }
  const evt = JSON.parse(raw);
  const d = evt.data ?? {};
  const custom = d.custom_data ?? {};
  const email: string | undefined = custom.email;
  const priceId: string | undefined = d.items?.[0]?.price?.id;
  const plan = priceId ? PLAN_BY_PRICE[priceId] : undefined;

  if (!email || !plan) return new Response("ignored"); // not a Qissa Nest checkout

  const base = {
    email: email.toLowerCase(),
    plan,
    child_name: custom.child_name ?? null,
    child_age: custom.child_age ?? null,
    answers: custom.answers ?? null,
    updated_at: new Date().toISOString(),
  };

  let row: Record<string, unknown> | null = null;
  if (evt.event_type?.startsWith("subscription.")) {
    row = {
      ...base,
      paddle_id: d.id,
      status: d.status === "trialing" ? "trialing" : d.status, // active | trialing | past_due | canceled | paused
      current_period_end: d.current_billing_period?.ends_at ?? d.scheduled_change?.effective_at ?? null,
    };
  } else if (evt.event_type === "transaction.completed" && plan === "lifetime") {
    row = { ...base, paddle_id: d.id, status: "active", current_period_end: null };
  }

  if (row) {
    const { error } = await db.from("subscriptions").upsert(row, { onConflict: "paddle_id" });
    if (error) return new Response(error.message, { status: 500 }); // Paddle will retry
  }
  return new Response("ok");
});
