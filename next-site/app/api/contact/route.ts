import { NextResponse } from "next/server";

export const runtime = "nodejs";

type Body = {
  name?: string; email?: string; brand?: string; phone?: string; message?: string;
  interests?: string[]; consent?: boolean; lang?: string; website?: string; elapsed?: number;
};

const hits = new Map<string, { n: number; t: number }>();
const LIMIT = 5;
const WINDOW = 10 * 60 * 1000;
const ALLOWED = ["branding", "social", "web", "growth", "unsure"];

function clean(s: unknown, max: number): string {
  return String(s ?? "").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").trim().slice(0, max);
}
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function POST(req: Request) {
  const ip = (req.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  const now = Date.now();
  const h = hits.get(ip);
  if (h && now - h.t < WINDOW) {
    if (h.n >= LIMIT) return NextResponse.json({ error: "rate_limited" }, { status: 429 });
    h.n++;
  } else hits.set(ip, { n: 1, t: now });

  let b: Body;
  try { b = (await req.json()) as Body; } catch { return NextResponse.json({ error: "bad_json" }, { status: 400 }); }

  // Spam: honeypot filled, or submitted faster than a human could
  if (clean(b.website, 200)) {
    return NextResponse.json({ ok: true }); // honeypot filled: pretend success to bots, nothing is sent
  }
  if (typeof b.elapsed === "number" && b.elapsed < 2500) {
    return NextResponse.json({ error: "too_fast" }, { status: 429 });
  }

  const name = clean(b.name, 120), email = clean(b.email, 200), brand = clean(b.brand, 160);
  const phone = clean(b.phone, 40), message = clean(b.message, 4000);
  const interests = (Array.isArray(b.interests) ? b.interests : []).filter((x) => ALLOWED.includes(x));
  const errors: Record<string, string> = {};
  if (!name) errors.name = "required";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "invalid";
  if (message.length < 10) errors.message = "too_short";
  if (b.consent !== true) errors.consent = "required";
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 422 });

  const key = process.env.RESEND_API_KEY, to = process.env.CONTACT_TO, from = process.env.CONTACT_FROM;
  if (!key || !to || !from) return NextResponse.json({ error: "not_configured" }, { status: 503 });

  const rows: [string, string][] = [["Name", name], ["Email", email], ["Brand", brand], ["Phone", phone], ["Services", interests.join(", ")], ["Language", clean(b.lang, 4)]];
  const html = `<table>${rows.filter(([, v]) => v).map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`).join("")}</table><p style="white-space:pre-wrap">${esc(message)}</p>`;
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: email, subject: `Fizz. site: ${name}${brand ? " / " + brand : ""}`, html }),
    });
    if (!r.ok) return NextResponse.json({ error: "send_failed" }, { status: 502 });
  } catch {
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
