// Access requests go to QuidQuo's own admin system, kept apart from users (Landing Page Brief; PL_05).
// This route validates and forwards; it stores nothing itself. ADMIN_INTAKE_URL and ADMIN_INTAKE_TOKEN
// point it at the admin system. Without them it answers 503, so nothing is collected by accident.
import { NextResponse } from "next/server";
import { ROLES, STAGES } from "@/landing/content";

const hits = new Map<string, number[]>();
const limited = (ip: string) => { const now = Date.now(); const h = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000); h.push(now); hits.set(ip, h); return h.length > 5; };

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (limited(ip)) return NextResponse.json({ error: "Too many requests. Please try again in a few minutes." }, { status: 429 });
  const b = await req.json().catch(() => null) as Record<string, unknown> | null;
  if (!b || b.company_website) return NextResponse.json({ error: "Your request didn't go through." }, { status: 400 });
  if (b.step === 1) {
    if (typeof b.email !== "string" || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(b.email)) return NextResponse.json({ error: "Enter a valid work email." }, { status: 400 });
    if (!ROLES.includes(b.role as never)) return NextResponse.json({ error: "Choose who you are." }, { status: 400 });
    if (b.role === "A founder" && !STAGES.includes(b.stage as never)) return NextResponse.json({ error: "Choose your stage." }, { status: 400 });
  } else if (b.step !== 2) return NextResponse.json({ error: "Your request didn't go through." }, { status: 400 });

  const url = process.env.ADMIN_INTAKE_URL;
  if (!url) return NextResponse.json({ error: "Access requests open once the admin system is connected." }, { status: 503 });
  const r = await fetch(url, { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${process.env.ADMIN_INTAKE_TOKEN ?? ""}` },
    body: JSON.stringify({ ...b, kind: "access_request", news_opt_in_at: b.news ? new Date().toISOString() : undefined }) }).catch(() => null);
  if (!r || !r.ok) return NextResponse.json({ error: "Your request didn't go through. Please try again." }, { status: 502 });
  const j = await r.json().catch(() => ({}));
  return NextResponse.json({ ok: true, ref: (j as { ref?: string }).ref ?? null }, { status: 202 });
}
