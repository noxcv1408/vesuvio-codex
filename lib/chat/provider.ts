import OpenAI from "openai";
import { chatSystemPrompt } from "@/lib/chat/prompt";
import type { ChatMessage, ChatReply } from "@/lib/chat/types";

function parseJsonReply(text: string): ChatReply | null {
  try {
    const parsed = JSON.parse(text) as ChatReply;
    if (
      typeof parsed.text === "string" &&
      typeof parsed.handoffToHuman === "boolean" &&
      typeof parsed.askLeadForm === "boolean"
    ) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function fallbackReply(message: string): ChatReply {
  const lowered = message.toLowerCase();
  const askLeadForm =
    lowered.includes("quote") || lowered.includes("project") || lowered.includes("budget");
  return {
    text: askLeadForm
      ? "Posso aiutarti. Condividi i tuoi obiettivi e ti guidero al modulo contatti per un preventivo su misura."
      : "Sono Vesuvio Assistant, un assistente AI. Posso rispondere su sviluppo web, SEO, automazione e lead generation.",
    handoffToHuman: lowered.includes("human") || lowered.includes("operatore") || lowered.includes("persona"),
    askLeadForm,
  };
}

export async function getChatReply(messages: ChatMessage[]): Promise<ChatReply> {
  const apiKey = process.env.OPENAI_API_KEY || process.env.LLM_API_KEY;
  const model = process.env.LLM_MODEL || "gpt-4.1-mini";
  const latestMessage = messages[messages.length - 1]?.content || "";

  if (!apiKey) {
    return fallbackReply(latestMessage);
  }

  const client = new OpenAI({ apiKey });
  try {
    const response = await client.responses.create({
      model,
      input: [
        { role: "system", content: chatSystemPrompt },
        ...messages.map((m) => ({
          role: m.role,
          content: m.content,
        })),
      ],
      temperature: 0.4,
    });

    const text = response.output_text?.trim();
    if (!text) return fallbackReply(latestMessage);

    const parsed = parseJsonReply(text);
    return parsed || fallbackReply(latestMessage);
  } catch (error) {
    console.error("Chat provider error:", error);
    return fallbackReply(latestMessage);
  }
}
