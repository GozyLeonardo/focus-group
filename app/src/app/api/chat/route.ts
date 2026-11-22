export const dynamic = "force-dynamic";
export const runtime = "nodejs";
import { buildSystemPrompt, CHAT_MODEL, MODEL_ROUTER_URL } from "@/lib/chat";

const ROUTER_KEY = process.env.MODEL_ROUTER_KEY || "";

export async function POST(req: Request){
  let body: { name?: string; email?: string; messages?: { role: string; content: string }[] };
  try { body = await req.json(); } catch { return Response.json({ error: "Invalid request." }, { status: 400 }); }

  const messages = Array.isArray(body.messages) ? body.messages.slice(-20) : [];
  if (messages.length === 0) return Response.json({ error: "No messages." }, { status: 400 });

  const name = typeof body.name === "string" ? body.name.trim().slice(0, 120) : "";
  const email = typeof body.email === "string" ? body.email.trim().slice(0, 200) : "";

  if (!ROUTER_KEY) {
    return Response.json({
      reply: "For further information, please reach out to the team — call +234 903 492 2433 or email info@focusgroupng.com.",
    });
  }

  const payload = {
    model: CHAT_MODEL,
    stream: false,
    max_tokens: 400,
    messages: [
      { role: "system", content: buildSystemPrompt() },
      ...messages.map(m => ({ role: m.role === "assistant" ? "assistant" : "user", content: String(m.content || "").slice(0, 4000) })),
    ],
  };

  try {
    const res = await fetch(MODEL_ROUTER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${ROUTER_KEY}` },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(30000),
    });
    if (!res.ok) {
      return Response.json({ reply: "For further information, please reach out to the team — call +234 903 492 2433 or email info@focusgroupng.com." }, { status: 200 });
    }
    const data = await res.json();
    const reply = data?.choices?.[0]?.message?.content;
    if (typeof reply !== "string" || !reply.trim()) {
      return Response.json({ reply: "For further information, please reach out to the team — call +234 903 492 2433 or email info@focusgroupng.com." });
    }
    return Response.json({ reply: reply.trim() });
  } catch {
    return Response.json({ reply: "For further information, please reach out to the team — call +234 903 492 2433 or email info@focusgroupng.com." }, { status: 200 });
  }
}
