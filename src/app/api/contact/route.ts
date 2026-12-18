import { NextResponse } from "next/server";

/**
 * Trimite solicitarea prin Resend (https://resend.com) dacă sunt configurate
 * variabilele RESEND_API_KEY, CONTACT_TO_EMAIL și CONTACT_FROM_EMAIL.
 * Fără configurare răspunde 503 — interfața afișează eroarea, nu un succes fals.
 */

const MAX = { name: 120, company: 160, email: 200, phone: 40, projectType: 80, spaces: 40, message: 4000, configuration: 4000 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  // câmp-capcană pentru roboți
  if (typeof body.website === "string" && body.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const f: Record<keyof typeof MAX, string> = { name: "", company: "", email: "", phone: "", projectType: "", spaces: "", message: "", configuration: "" };
  for (const k of Object.keys(MAX) as (keyof typeof MAX)[]) {
    const v = body[k];
    f[k] = typeof v === "string" ? v.trim().slice(0, MAX[k]) : "";
  }
  const fields: string[] = [];
  if (f.name.length < 2) fields.push("name");
  if (f.company.length < 2) fields.push("company");
  if (!EMAIL.test(f.email)) fields.push("email");
  if (f.message.length < 10 && !f.configuration) fields.push("message");
  if (body.consent !== true) fields.push("consent");
  if (fields.length) return NextResponse.json({ error: "validation", fields }, { status: 422 });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !to || !from) {
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  const rows: [string, string][] = [
    ["Nume", f.name],
    ["Companie", f.company],
    ["Email", f.email],
    ["Telefon", f.phone || "—"],
    ["Tip proiect", f.projectType || "—"],
    ["Număr aproximativ de locuri", f.spaces || "—"],
    ["Mesaj", f.message || "—"],
  ];
  if (f.configuration) rows.push(["Configurație (configurator)", f.configuration]);
  const html = `<table cellpadding="6" style="font-family:sans-serif;font-size:14px">${rows
    .map(([k, v]) => `<tr><td valign="top"><b>${esc(k)}</b></td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join("")}</table>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: f.email,
        subject: `Solicitare ofertă — ${f.company}`,
        html,
        text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
      }),
    });
    if (!res.ok) {
      console.error("contact: provider error", res.status, await res.text());
      return NextResponse.json({ error: "send_failed" }, { status: 502 });
    }
  } catch (e) {
    console.error("contact: network error", e);
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
