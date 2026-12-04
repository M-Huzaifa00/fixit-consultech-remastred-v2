/* Consultation requests from every "Schedule a free consultation" form.
   Validates the fields, then forwards them to CONSULTATION_WEBHOOK_URL when set
   (a CRM, Zapier or Slack webhook, etc.). Without it, requests are logged on the server. */

const REQUIRED = ["name", "company", "size", "turnover", "email"] as const;
const OPTIONAL = ["phone", "website", "source"] as const;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const clean: Record<string, string> = {};
  for (const k of [...REQUIRED, ...OPTIONAL]) {
    const v = body[k];
    if (typeof v === "string" && v.trim()) clean[k] = v.trim().slice(0, 500);
  }
  const missing = REQUIRED.filter((k) => !clean[k]);
  if (missing.length) {
    return Response.json({ ok: false, error: "Missing fields", fields: missing }, { status: 422 });
  }
  if (!EMAIL.test(clean.email)) {
    return Response.json({ ok: false, error: "Invalid email", fields: ["email"] }, { status: 422 });
  }

  const payload: Record<string, string> = { ...clean, receivedAt: new Date().toISOString() };
  const hook = process.env.CONSULTATION_WEBHOOK_URL;
  if (hook) {
    try {
      const res = await fetch(hook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) return Response.json({ ok: false, error: "Upstream error" }, { status: 502 });
    } catch {
      return Response.json({ ok: false, error: "Upstream unreachable" }, { status: 502 });
    }
  } else {
    console.info("[consultation] request received (set CONSULTATION_WEBHOOK_URL to forward it)", {
      company: payload.company,
      source: payload.source,
    });
  }
  return Response.json({ ok: true });
}
