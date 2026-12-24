import { builtInReply, MAX_MESSAGE_LENGTH, systemPrompt, type ChatMessage } from "@/lib/chatbot";

export const maxDuration = 30;

const HISTORY = 8;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 20;

// Per-visitor limit. It lives in memory, so each Vercel instance counts
// separately: it slows casual abuse, while the spend limit on your AI
// account is the hard cap.
const hits = new Map<string, { count: number; resetAt: number }>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  if (hits.size > 5000) {
    for (const [key, value] of hits) if (value.resetAt < now) hits.delete(key);
  }
  const entry = hits.get(ip);
  if (!entry || entry.resetAt < now) {
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_REQUESTS;
}

function parseMessages(body: unknown): ChatMessage[] | null {
  const raw = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(raw)) return null;
  const messages: ChatMessage[] = [];
  for (const item of raw.slice(-HISTORY)) {
    const { role, content } = (item ?? {}) as Partial<ChatMessage>;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string" || !content.trim()) return null;
    messages.push({ role, content: content.trim().slice(0, role === "user" ? MAX_MESSAGE_LENGTH : 1500) });
  }
  while (messages[0]?.role === "assistant") messages.shift();
  return messages.at(-1)?.role === "user" ? messages : null;
}

async function askClaude(apiKey: string, messages: ChatMessage[]): Promise<string | null> {
  const baseUrl = process.env.ANTHROPIC_BASE_URL || "https://api.anthropic.com";
  const res = await fetch(`${baseUrl}/v1/messages`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: process.env.ANTHROPIC_MODEL || "claude-haiku-5-5",
      max_tokens: 1500,
      output_config: { effort: "low" },
      system: systemPrompt(),
      messages,
    }),
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) throw new Error(`Claude API ${res.status}: ${(await res.text()).slice(0, 300)}`);

  const data = (await res.json()) as { stop_reason: string; content: { type: string; text?: string }[] };
  if (data.stop_reason === "refusal") return null;
  const text = data.content
    .filter((block) => block.type === "text")
    .map((block) => block.text ?? "")
    .join("")
    .trim();
  return text || null;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (rateLimited(ip)) {
    return Response.json({ error: "You've sent a lot of messages. Please try again in a few minutes." }, { status: 429 });
  }

  const messages = parseMessages(await request.json().catch(() => null));
  if (!messages) return Response.json({ error: "Please type a question." }, { status: 400 });

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (apiKey) {
    try {
      const reply = await askClaude(apiKey, messages);
      if (reply) return Response.json({ reply });
    } catch (error) {
      console.error("AI reply failed, using built-in answers:", error);
    }
  }
  return Response.json(builtInReply(messages[messages.length - 1].content));
}
