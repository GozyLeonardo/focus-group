export const dynamic = "force-dynamic";
export const runtime = "nodejs";
import { buildSystemPrompt, CHAT_MODEL, CHAT_URL } from "@/lib/chat";

const API_KEY = process.env.GROQ_API_KEY || "";

// In-memory rate limiter: 30 requests per 10 minutes per client IP.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 30;

function limited(ip: string){
  const now = Date.now();
  const list = (hits.get(ip) || []).filter(t => now - t < WINDOW_MS);
  if (list.length >= MAX_HITS) return true;
  list.push(now);
  hits.set(ip, list);
  return false;
}

function clientIp(req: Request){
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

export async function POST(req: Request){
  const ip = clientIp(req);
  if (limited(ip)) {
    return Response.json(
      { reply: "For further information, please reach out to the team — call +234 903 492 2433 or email info@focusgroupng.com." },
      { status: 429 },
    );
  }

  let body: { name?: string; email?: string; messages?: { role: string; content: string }[] };
  try { body = await req.json(); } catch { return Response.json({ error: "Invalid request." }, { status: 400 }); }

  const messages = Array.isArray(body.messages) ? body.messages.slice(-20) : [];
  if (messages.length === 0) return Response.json({ error: "No messages." }, { status: 400 });

  const name = typeof body.name === "string" ? body.name.trim().slice(0, 120) : "";
  const email = typeof body.email === "string" ? body.email.trim().slice(0, 200) : "";

  if (!API_KEY) {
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
    const res = await fetch(CHAT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${API_KEY}` },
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
