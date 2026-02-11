import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rate-limit";
import { chatMessageSchema } from "@/lib/validators";
import {
  detectHumanHandoff,
  detectPromptInjection,
  injectionRefusalReply,
  outOfScopeReply,
} from "@/lib/chat/guard";
import { appendSessionMessage, getSessionMessages } from "@/lib/chat/session-store";
import { getChatReply } from "@/lib/chat/provider";

export const runtime = "nodejs";

function getClientIp(req: NextRequest) {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return "unknown";
}

function isLikelyOutOfScope(text: string) {
  const lowered = text.toLowerCase();
  const inScopeTerms = [
    "website",
    "sito",
    "seo",
    "automation",
    "automazione",
    "lead",
    "marketing",
    "conversion",
    "conversione",
    "funnel",
    "preventivo",
    "progetto",
    "clienti",
  ];
  return !inScopeTerms.some((term) => lowered.includes(term)) && lowered.split(" ").length > 6;
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const limit = checkRateLimit(`chat:${ip}`, 15, 60_000);
  if (!limit.ok) {
    return NextResponse.json({ error: "Troppe richieste." }, { status: 429 });
  }

  const payload = await req.json();
  const parsed = chatMessageSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: "Body richiesta non valido." }, { status: 400 });
  }

  const { sessionId, message } = parsed.data;

  if (detectPromptInjection(message)) {
    return NextResponse.json(injectionRefusalReply());
  }

  if (isLikelyOutOfScope(message)) {
    return NextResponse.json(outOfScopeReply());
  }

  const userMessage = {
    role: "user" as const,
    content: message,
    createdAt: new Date().toISOString(),
  };
  await appendSessionMessage(sessionId, userMessage);

  const sessionMessages = await getSessionMessages(sessionId);
  const reply = await getChatReply(sessionMessages);
  const handoffToHuman = reply.handoffToHuman || detectHumanHandoff(message);

  const assistantMessage = {
    role: "assistant" as const,
    content: reply.text,
    createdAt: new Date().toISOString(),
  };
  await appendSessionMessage(sessionId, assistantMessage);

  return NextResponse.json({
    reply: reply.text,
    handoffToHuman,
    askLeadForm: reply.askLeadForm,
  });
}
