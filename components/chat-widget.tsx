"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { MessageCircle, Send, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type UiMessage = {
  role: "user" | "assistant";
  content: string;
};

const quickActions = ["Richiedi preventivo", "Audit SEO", "Idea automazione", "Prenota call"];

function getSessionId() {
  if (typeof window === "undefined") return "";
  const key = "vesuvio_chat_session";
  const existing = window.localStorage.getItem(key);
  if (existing) return existing;
  const nextId = crypto.randomUUID();
  window.localStorage.setItem(key, nextId);
  return nextId;
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<UiMessage[]>([
    {
      role: "assistant",
      content:
        "Sono Vesuvio Assistant, un assistente AI. Posso aiutarti su sviluppo web, SEO, automazione e lead generation.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [handoff, setHandoff] = useState(false);
  const [askLeadForm, setAskLeadForm] = useState(false);

  const sessionId = useMemo(() => getSessionId(), []);

  async function sendMessage(content: string, quickAction?: string) {
    if (!content.trim()) return;
    setLoading(true);
    setMessages((prev) => [...prev, { role: "user", content }]);
    setInput("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, message: content, quickAction }),
      });
      if (!res.ok) throw new Error("Richiesta chat fallita");
      const data = (await res.json()) as { reply: string; handoffToHuman: boolean; askLeadForm: boolean };
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
      setHandoff(data.handoffToHuman);
      setAskLeadForm(data.askLeadForm);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Non riesco a rispondere ora. Usa la pagina contatti e ti risponderemo al piu presto.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {open ? (
        <div className="w-[min(92vw,360px)] rounded-xl border border-border bg-[#0c111c] p-3 shadow-2xl">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Vesuvio Assistant</p>
              <p className="text-xs text-muted-foreground">Assistente AI - non inserire dati sensibili</p>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setOpen(false)} aria-label="Chiudi chat">
              X
            </Button>
          </div>

          <div className="mb-3 flex flex-wrap gap-2">
            {quickActions.map((action) => (
              <button
                key={action}
                className="rounded-full border border-border px-2 py-1 text-xs text-muted-foreground hover:bg-muted"
                onClick={() => sendMessage(action, action)}
                type="button"
              >
                {action}
              </button>
            ))}
          </div>

          <div className="mb-3 max-h-64 space-y-2 overflow-y-auto pr-1">
            {messages.map((message, idx) => (
              <div
                key={`${message.role}-${idx}`}
                className={cn("rounded-lg px-3 py-2 text-sm", message.role === "assistant" ? "bg-muted" : "bg-[#2b1623]")}
              >
                <p className="mb-1 text-[10px] uppercase tracking-wide text-muted-foreground">{message.role}</p>
                <p>{message.content}</p>
              </div>
            ))}
          </div>

          {handoff ? (
            <div className="mb-3 rounded-lg border border-border bg-[#101726] p-3 text-xs">
              <p className="font-medium">Richiesta passaggio a un operatore</p>
              <p className="mt-1 text-muted-foreground">Email: hello@vesuviodigital.studio</p>
              <p className="text-muted-foreground">WhatsApp: +39 000 000 0000 (placeholder)</p>
              <Link href="/contact" className="mt-2 inline-block text-primary underline">
                Apri il modulo contatti
              </Link>
            </div>
          ) : null}

          {askLeadForm ? (
            <div className="mb-3 rounded-lg border border-border bg-[#101726] p-3 text-xs">
              <p className="font-medium">I dettagli del progetto aiutano a stimare piu velocemente</p>
              <p className="mt-1 text-muted-foreground">
                Indica tipo progetto, fascia budget e tempistiche nel modulo contatti.
              </p>
              <Link href="/contact" className="mt-2 inline-block text-primary underline">
                Vai al modulo contatti
              </Link>
            </div>
          ) : null}

          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Scrivi la tua richiesta..."
              aria-label="Messaggio a Vesuvio Assistant"
            />
            <Button type="submit" size="sm" disabled={loading}>
              {loading ? <UserRound className="h-4 w-4 animate-pulse" /> : <Send className="h-4 w-4" />}
            </Button>
          </form>
        </div>
      ) : null}

      <Button className="mt-2 h-12 w-12 rounded-full p-0 shadow-xl" aria-label="Apri chat" onClick={() => setOpen((v) => !v)}>
        <MessageCircle className="h-5 w-5" />
      </Button>
    </div>
  );
}
