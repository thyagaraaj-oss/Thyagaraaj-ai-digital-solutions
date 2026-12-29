"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Bot,
  Loader2,
  Send,
  Sparkles,
  X,
} from "lucide-react";

interface ChatMessage {
  role: "user" | "model";
  text: string;
}

const STARTER_PROMPTS = [
  "Which package fits my business?",
  "How do 50/30/20 milestones work?",
  "What payment methods do you accept?",
  "Help me draft project requirements",
];

export default function AIAssistantWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "model",
      text: "Hi! I'm the AI Assistant for Thyagaraaj | AI & Digital Solutions. Ask me about services, indicative pricing, 50/30/20 milestones, or tell me what you'd like to build.",
    },
  ]);

  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open, loading]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    setErrorText(null);
    const nextMessages: ChatMessage[] = [
      ...messages,
      { role: "user", text: trimmed },
    ];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const apiMessages = nextMessages.filter(
        (m, idx) => !(idx === 0 && m.role === "model")
      );
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages.slice(-12) }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorText(
          data?.error || "Unable to get a response right now. Please try again."
        );
        return;
      }

      setMessages((prev) => [...prev, { role: "model", text: data.reply }]);
    } catch {
      setErrorText(
        "Network error. Please try again or email thyagaraaj124@gmail.com."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-label="AI Project Assistant"
            className="glass-card flex h-[500px] w-[calc(100vw-2.5rem)] max-w-[380px] flex-col overflow-hidden rounded-3xl border border-cyan-400/35 shadow-2xl shadow-black/50"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-blue-400/20 bg-gradient-to-r from-[#1E40AF]/45 to-[#06B6D4]/25 px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#06B6D4] text-white shadow-glow-sm">
                  <Bot className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-white">
                    AI Project Assistant
                  </p>
                  <p className="text-[11px] text-cyan-200">
                    Powered by Gemini API (server-side)
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close AI Assistant"
                onClick={() => setOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-400/25 bg-[#071426]/60 text-[#A9BCD4] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((msg, idx) => (
                <div
                  key={`${msg.role}-${idx}`}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      msg.role === "user"
                        ? "bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white"
                        : "border border-blue-400/20 bg-[#071426]/85 text-blue-50"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {messages.length === 1 && !loading && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1.5 text-left text-[11px] font-medium text-cyan-200 transition-colors hover:bg-cyan-500/20"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}

              {loading && (
                <div className="flex items-center gap-2 text-xs text-cyan-300">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Thinking...
                </div>
              )}

              {errorText && (
                <div className="flex items-start gap-2 rounded-xl border border-rose-400/35 bg-rose-500/10 p-2.5 text-[11px] text-rose-100">
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-300" />
                  <span>{errorText}</span>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Footer Input */}
            <form
              onSubmit={handleSubmit}
              className="border-t border-blue-400/20 bg-[#071426]/90 p-3"
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about services, pricing, AI..."
                  className="input-field flex-1 rounded-xl py-2.5 text-xs"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  aria-label="Send message"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white transition-opacity hover:brightness-110 disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-2 flex items-center justify-between text-[10px] text-[#7A94B5]">
                <span>Estimates are indicative only.</span>
                <a
                  href="#requirements"
                  onClick={() => setOpen(false)}
                  className="font-semibold text-cyan-300 hover:underline"
                >
                  Go to Enquiry Form →
                </a>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close AI Assistant" : "Open AI Project Assistant"}
        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-5 py-3 text-sm font-semibold text-white shadow-glow-md transition-transform duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-cyan-300"
      >
        {open ? (
          <X className="h-4 w-4" />
        ) : (
          <Sparkles className="h-4 w-4" />
        )}
        <span>{open ? "Close Assistant" : "AI Assistant"}</span>
      </button>
    </div>
  );
}
