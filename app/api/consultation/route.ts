/* Consultation requests from the "Schedule a free consultation" dialog (JSON).

   Checks the same rules as the dialog (lib/consultation.ts), drops submissions that fill the
   hidden company_url field, and limits each address to a few requests per 10 minutes. Then it
   forwards the request to CONSULTATION_WEBHOOK_URL (a CRM, Zapier or Slack webhook, etc.).
   Where leads should go is still to be confirmed by the client; without the webhook, requests
   are logged on the server (without personal details). */

import { CONTACT, MESSAGE_MAX, SOFTWARE, validateAll, type ConsultInput } from "@/lib/consultation";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

/* In-memory, per server instance; use a shared store (Redis, KV) on many instances. */
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  const over = recent.length >= MAX_PER_WINDOW;
  if (!over) recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const [k, ts] of hits) if (!ts.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  return over;
}

const str = (v: unknown, max = 300) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || request.headers.get("x-real-ip") || "local";
  if (limited(ip)) return Response.json({ ok: false, error: "Too many requests" }, { status: 429 });

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  // Spam trap: people never see this field. Answer as if it worked so bots learn nothing.
  if (str(body.company_url)) return Response.json({ ok: true });

  const input: ConsultInput = {
    name: str(body.name),
    email: str(body.email),
    phone: str(body.phone, 40),
    preferredContact: (CONTACT as readonly string[]).includes(str(body.preferredContact)) ? str(body.preferredContact) : "Email",
    company: str(body.company),
    website: str(body.website),
    size: str(body.size),
    turnover: str(body.turnover),
    services: Array.isArray(body.services) ? body.services.map((s) => str(s)).filter(Boolean).slice(0, 8) : [],
    software: (SOFTWARE as readonly string[]).includes(str(body.software)) ? str(body.software) : "",
    message: str(body.message, MESSAGE_MAX),
  };
  const errors = validateAll(input);
  if (Object.keys(errors).length) {
    return Response.json({ ok: false, error: "Invalid fields", fields: errors }, { status: 422 });
  }

  const payload = {
    ...input,
    source: str(body.source, 200),
    openedFrom: str(body.openedFrom, 100),
    receivedAt: new Date().toISOString(),
  };
  const hook = process.env.CONSULTATION_WEBHOOK_URL;
  if (hook) {
    try {
      const res = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!res.ok) return Response.json({ ok: false, error: "Upstream error" }, { status: 502 });
    } catch {
      return Response.json({ ok: false, error: "Upstream unreachable" }, { status: 502 });
    }
  } else {
    console.info("[consultation] request received (set CONSULTATION_WEBHOOK_URL to forward it)", {
      source: payload.source,
      openedFrom: payload.openedFrom,
      services: payload.services,
    });
  }
  return Response.json({ ok: true });
}
