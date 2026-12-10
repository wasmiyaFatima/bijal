/*
  Website forms → Resend → the BIJAL inbox.
  POST JSON { kind: "contact" | "newsletter", lang, t, website, ...fields }
  - RESEND_API_KEY (Vercel env, sending-only key) is required.
  - FORM_TO (optional) overrides the recipient.
  - Spam guards: a hidden "website" field must stay empty, and the form must have been open for 3 s or more.
*/

const TO = process.env.FORM_TO || "Lhadji@hotmail.com";
const FROM = "BIJAL Website <forms@bijalconnect.com>";

const interests: Record<string, string> = {
  membership: "Membership",
  sponsorship: "Sponsorship / partnership",
  "market-entry": "Market entry support",
  events: "Events",
  other: "Other",
};

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const isEmail = (s: string) => /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/.test(s);

// best effort: a few submissions per minute per address on a warm instance
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((x) => now - x < 60_000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 5;
}

function layout(title: string, rows: [string, string][]) {
  const body = rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="padding:8px 16px 8px 0;color:#8a6d3b;font:600 12px/1.4 Arial,sans-serif;letter-spacing:.06em;text-transform:uppercase;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:8px 0;color:#0b1a3a;font:15px/1.55 Arial,sans-serif;white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join("");
  return `<div style="background:#fbf8f1;padding:28px"><div style="max-width:620px;margin:0 auto;background:#fff;border-top:4px solid #b3191f;padding:28px 32px"><p style="margin:0 0 4px;color:#b3191f;font:700 20px Georgia,serif;letter-spacing:.08em">BIJAL</p><h1 style="margin:0 0 20px;color:#0b1a3a;font:400 22px Georgia,serif">${esc(title)}</h1><table style="border-collapse:collapse;width:100%">${body}</table><p style="margin:24px 0 0;color:#888;font:12px Arial,sans-serif">Sent from the form on bijalconnect.com. Reply to this email to answer the sender directly.</p></div></div>`;
}

export async function POST(req: Request) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return Response.json({ ok: false, error: "not_configured" }, { status: 503 });

  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return Response.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // spam: silently accept, send nothing
  const started = Number(data.t) || 0;
  if (clean(data.website, 200) || !started || Date.now() - started < 3000) return Response.json({ ok: true });

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (limited(ip)) return Response.json({ ok: false, error: "rate_limited" }, { status: 429 });

  const kind = data.kind === "newsletter" ? "newsletter" : "contact";
  const lang = ["en", "fr", "ja"].includes(String(data.lang)) ? String(data.lang).toUpperCase() : "EN";
  const email = clean(data.email, 200);
  if (!isEmail(email)) return Response.json({ ok: false, error: "invalid_email" }, { status: 400 });

  let subject: string, html: string, text: string;
  if (kind === "newsletter") {
    subject = `Newsletter sign-up: ${email}`;
    const rows: [string, string][] = [["Email", email], ["Language", lang]];
    html = layout("New newsletter sign-up", rows);
    text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  } else {
    const name = clean(data.name, 120);
    const organization = clean(data.organization, 160);
    const interest = interests[clean(data.interest, 40)] || "Other";
    const message = clean(data.message, 5000);
    if (!name || !message) return Response.json({ ok: false, error: "missing_fields" }, { status: 400 });
    subject = `Website enquiry (${interest}): ${name}${organization ? `, ${organization}` : ""}`;
    const rows: [string, string][] = [["Name", name], ["Organization", organization], ["Email", email], ["Interest", interest], ["Language", lang], ["Message", message]];
    html = layout("New enquiry from the website", rows);
    text = rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n");
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: FROM, to: [TO], reply_to: email, subject: subject.replace(/[\r\n]+/g, " "), html, text }),
  });
  if (!res.ok) {
    console.error("resend", res.status, await res.text().catch(() => ""));
    return Response.json({ ok: false, error: "send_failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
