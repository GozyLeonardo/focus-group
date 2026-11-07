export const dynamic = "force-dynamic";
export const revalidate = 0;

const TO = process.env.CONTACT_TO || "info@focusgroupng.com";
const FROM = process.env.CONTACT_FROM || "Focus Group Website <onboarding@resend.dev>";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const company = String(body.company ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (!name || !email || !message) {
    return Response.json({ ok: false, error: "Name, email and message are required." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }

  const subject = `Website enquiry from ${name}${company ? ` (${company})` : ""}`;
  const text = `Name: ${name}\nEmail: ${email}\nCompany: ${company || "—"}\n\n${message}`;
  const mailto = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;

  const key = process.env.RESEND_API_KEY;
  if (key) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: FROM,
          to: [TO],
          reply_to: email,
          subject,
          text,
          html: `<h2>New website enquiry</h2>
<p><strong>Name:</strong> ${escapeHtml(name)}<br/>
<strong>Email:</strong> ${escapeHtml(email)}<br/>
<strong>Company:</strong> ${escapeHtml(company || "—")}</p>
<p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
        }),
      });
      if (res.ok) return Response.json({ ok: true, delivered: true });
    } catch {
      // fall through to the mailto fallback below
    }
  }

  // No email provider configured (or it failed): hand the user a prefilled email
  // so the enquiry can still be sent instead of silently disappearing.
  return Response.json({ ok: true, delivered: false, mailto });
}
