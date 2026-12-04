/* Job applications from the Careers page (multipart: the fields plus a CV file).

   Checks everything the form checks again (same rules, lib/careersApply.ts), plus the file's
   first bytes, a hidden spam-trap field and a per-address rate limit. Then it forwards the
   application, CV included, to CAREERS_WEBHOOK_URL.

   Where applications should go is still to be confirmed by the client. They are never sent to
   the sales address. Until CAREERS_WEBHOOK_URL is set: in development the application is
   accepted and logged (without personal details); in production the endpoint answers 503 so
   nobody's application is silently lost. */

import { ROLES } from "@/content/careers";
import { FIELDS, validateApplication, type ApplyErrors } from "@/lib/careersApply";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

/* In-memory, per server instance. Good enough for a low-traffic form; use a shared store
   (Redis, KV) if the site runs on many instances. */
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const [k, ts] of hits) if (!ts.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  return false;
}

/* PDF (%PDF), legacy Word (OLE2 compound file) or .docx (a zip). */
function looksLikeCv(head: Uint8Array) {
  const at = (sig: number[]) => sig.every((b, i) => head[i] === b);
  return at([0x25, 0x50, 0x44, 0x46]) || at([0xd0, 0xcf, 0x11, 0xe0]) || at([0x50, 0x4b, 0x03, 0x04]);
}

const bad = (fields: ApplyErrors) => Response.json({ ok: false, fields }, { status: 422 });

export async function POST(request: Request) {
  const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || request.headers.get("x-real-ip") || "local";
  if (limited(ip)) return Response.json({ ok: false, error: "Too many applications" }, { status: 429 });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ ok: false, error: "Expected a multipart form" }, { status: 400 });
  }

  // Spam trap: people never see this field. Answer as if it worked so bots learn nothing.
  const trap = form.get("website");
  if (typeof trap === "string" && trap.trim()) return Response.json({ ok: true });

  const str = (k: string) => {
    const x = form.get(k);
    return typeof x === "string" ? x.trim().slice(0, 300) : "";
  };
  const file = form.get("cv");
  const cv = file instanceof File && file.name ? file : null;

  const input = {
    role: str("role"),
    name: str("name"),
    email: str("email"),
    phone: str("phone"),
    years: str("years"),
    current: str("current"),
    expected: str("expected"),
    cv: cv ? { name: cv.name, size: cv.size, type: cv.type } : null,
  };
  const errors = validateApplication(input, ROLES.map((r) => r.id));
  if (Object.keys(errors).length) return bad(errors);

  const bytes = new Uint8Array(await cv!.arrayBuffer());
  if (!looksLikeCv(bytes.subarray(0, 4))) return bad({ cv: "Upload your CV as a PDF or Word file." });

  const role = ROLES.find((r) => r.id === input.role)!;
  const hook = process.env.CAREERS_WEBHOOK_URL;
  if (!hook) {
    if (process.env.NODE_ENV === "production") {
      console.error("[careers] CAREERS_WEBHOOK_URL is not set; application not delivered");
      return Response.json({ ok: false, error: "Applications are not being received right now" }, { status: 503 });
    }
    console.info("[careers] application received (set CAREERS_WEBHOOK_URL to forward it)", { role: role.id, cvBytes: bytes.length });
    return Response.json({ ok: true });
  }

  const out = new FormData();
  for (const k of FIELDS) if (k !== "cv") out.set(k, input[k]);
  out.set("roleTitle", role.title);
  out.set("receivedAt", new Date().toISOString());
  out.set("cv", new Blob([bytes], { type: cv!.type || "application/octet-stream" }), cv!.name);
  try {
    const res = await fetch(hook, { method: "POST", body: out });
    if (!res.ok) return Response.json({ ok: false, error: "Upstream error" }, { status: 502 });
  } catch {
    return Response.json({ ok: false, error: "Upstream unreachable" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
