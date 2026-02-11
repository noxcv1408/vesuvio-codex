import type { ChatMessage } from "@/lib/chat/types";

const memoryStore = new Map<string, ChatMessage[]>();
const MAX_HISTORY = 20;

const kvEnabled =
  process.env.ENABLE_KV_SESSIONS === "1" &&
  Boolean(process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN);

async function getKvClient() {
  if (!kvEnabled) return null;
  const { kv } = await import("@vercel/kv");
  return kv;
}

function trimHistory(messages: ChatMessage[]) {
  return messages.slice(-MAX_HISTORY);
}

export async function getSessionMessages(sessionId: string): Promise<ChatMessage[]> {
  const kv = await getKvClient();
  if (kv) {
    const messages = await kv.get<ChatMessage[]>(`chat:${sessionId}`);
    return messages || [];
  }

  return memoryStore.get(sessionId) || [];
}

export async function appendSessionMessage(sessionId: string, message: ChatMessage) {
  const kv = await getKvClient();
  if (kv) {
    const existing = (await kv.get<ChatMessage[]>(`chat:${sessionId}`)) || [];
    await kv.set(`chat:${sessionId}`, trimHistory([...existing, message]), {
      ex: 60 * 60 * 24,
    });
    return;
  }

  const existing = memoryStore.get(sessionId) || [];
  memoryStore.set(sessionId, trimHistory([...existing, message]));
}
