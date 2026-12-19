"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { Bot, MessageCircle, Send, Sparkles, X } from "lucide-react";

type Role = "user" | "assistant";
type Message = { id: string; role: Role; content: string };
type Theme = "auto" | "light" | "dark";

type Props = {
  /** Full endpoint, e.g. https://YOUR-RAILWAY-DOMAIN.up.railway.app/api/chat */
  apiEndpoint?: string;
  /** auto follows the host website when possible, otherwise system preference */
  theme?: Theme;
  /** Optional fixed language. By default /en uses English, all other routes German. */
  language?: "de" | "en";
  /** Optional project-start URL overrides */
  projectHrefDe?: string;
  projectHrefEn?: string;
};

function makeId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function detectTheme(): "light" | "dark" {
  if (typeof document === "undefined") return "light";
  const html = document.documentElement;
  const body = document.body;
  const attr = (html.dataset.theme || body.dataset.theme || "").toLowerCase();
  if (attr === "dark" || attr === "light") return attr;
  if (html.classList.contains("dark") || body.classList.contains("dark")) return "dark";
  if (html.classList.contains("light") || body.classList.contains("light")) return "light";
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function CentofAiChatbot({
  apiEndpoint = "/api/chat",
  theme = "auto",
  language,
  projectHrefDe = "/de/projekt-starten",
  projectHrefEn = "/en/start-project",
}: Props) {
  const lang = language ?? (typeof window !== "undefined" && window.location.pathname.startsWith("/en") ? "en" : "de");
  const copy = useMemo(
    () =>
      lang === "de"
        ? {
            title: "Centof.ai Assistent",
            status: "KI-gestützte Projektberatung",
            welcome:
              "Hallo! Ich bin der KI-Assistent von Centof.ai. Ich helfe Ihnen bei Websites, Apps und KI-Automatisierungen. Was möchten Sie umsetzen?",
            placeholder: "Nachricht eingeben…",
            thinking: "Ich prüfe das gerade…",
            note: "Keine sensiblen Daten eingeben.",
            helper: "Wir antworten in wenigen Sekunden.",
            project: "Projekt starten",
            projectHref: projectHrefDe,
            closeChat: "Chat schließen",
            send: "Nachricht senden",
            openAssistant: "KI-Assistent öffnen",
            closeAssistant: "KI-Assistent schließen",
            quick: ["Firmenwebsite", "Landingpage", "Online-Shop", "Mobile App", "KI-Automatisierung"],
            unavailable:
              "Der KI-Assistent konnte gerade keine Verbindung herstellen. Bitte versuchen Sie es in einem Moment erneut.",
          }
        : {
            title: "Centof.ai Assistant",
            status: "AI-powered project guidance",
            welcome:
              "Hi! I’m the Centof.ai AI assistant. I can help with websites, apps and AI automation. What would you like to build?",
            placeholder: "Type a message…",
            thinking: "Checking that now…",
            note: "Do not enter sensitive data.",
            helper: "We usually answer in a few seconds.",
            project: "Start a project",
            projectHref: projectHrefEn,
            closeChat: "Close chat",
            send: "Send message",
            openAssistant: "Open AI assistant",
            closeAssistant: "Close AI assistant",
            quick: ["Company website", "Landing page", "Online store", "Mobile app", "AI automation"],
            unavailable:
              "The AI assistant could not connect right now. Please try again in a moment.",
          },
    [lang, projectHrefDe, projectHrefEn],
  );

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [resolvedTheme, setResolvedTheme] = useState<"light" | "dark">(() =>
    theme === "auto" ? detectTheme() : theme,
  );
  const [messages, setMessages] = useState<Message[]>([]);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (theme !== "auto") {
      const frame = window.requestAnimationFrame(() => setResolvedTheme(theme));
      return () => window.cancelAnimationFrame(frame);
    }
    const update = () => setResolvedTheme(detectTheme());
    const frame = window.requestAnimationFrame(update);
    const media = window.matchMedia?.("(prefers-color-scheme: dark)");
    media?.addEventListener?.("change", update);
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme"] });
    observer.observe(document.body, { attributes: true, attributeFilter: ["class", "data-theme"] });
    return () => {
      window.cancelAnimationFrame(frame);
      media?.removeEventListener?.("change", update);
      observer.disconnect();
    };
  }, [theme]);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
      window.setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [open, messages, loading]);

  useEffect(() => {
    if (!open) return;
    const launcher = launcherRef.current;
    function handleEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setOpen(false);
    }
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("keydown", handleEscape);
      window.requestAnimationFrame(() => launcher?.focus());
    };
  }, [open]);

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    const userMessage: Message = { id: makeId(), role: "user", content: clean };
    const next = [...messages, userMessage];
    setMessages(next);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch(apiEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "omit",
        body: JSON.stringify({
          messages: next
            .slice(-10)
            .map(({ role, content }) => ({ role, content })),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as { reply?: string; error?: string };
      if (!response.ok || !data.reply) throw new Error(data.error || "chat_unavailable");

      setMessages((current) => [
        ...current,
        { id: makeId(), role: "assistant", content: data.reply! },
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        { id: makeId(), role: "assistant", content: copy.unavailable },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    void sendMessage(input);
  }

  return (
    <div className={`cai-chat-root cai-theme-${resolvedTheme}`}>
      {open && (
        <section id="centofai-chat-panel" className="cai-chat-panel" role="dialog" aria-labelledby="centofai-chat-title">
          <header className="cai-chat-header">
            <div className="cai-avatar"><Bot size={22} /></div>
            <div className="cai-heading">
              <div className="cai-title" id="centofai-chat-title">{copy.title}<Sparkles size={14} aria-hidden="true" /></div>
              <div className="cai-status"><span />{copy.status}</div>
            </div>
            <button className="cai-icon-btn" type="button" onClick={() => setOpen(false)} aria-label={copy.closeChat}>
              <X size={18} />
            </button>
          </header>

          <div className="cai-chat-body" role="log" aria-live="polite" aria-busy={loading}>
            <div className="cai-row cai-row-assistant">
              <div className="cai-mini-avatar">CAi</div>
              <div className="cai-bubble cai-bubble-assistant">{copy.welcome}</div>
            </div>
            {messages.map((message) => (
              <div key={message.id} className={`cai-row cai-row-${message.role}`}>
                {message.role === "assistant" && <div className="cai-mini-avatar">CAi</div>}
                <div className={`cai-bubble cai-bubble-${message.role}`}>{message.content}</div>
              </div>
            ))}

            {messages.length === 0 && (
              <div className="cai-quick-grid">
                {copy.quick.map((prompt) => (
                  <button key={prompt} type="button" onClick={() => void sendMessage(prompt)}>{prompt}</button>
                ))}
              </div>
            )}

            {loading && (
              <div className="cai-row cai-row-assistant">
                <div className="cai-mini-avatar">CAi</div>
                <div className="cai-bubble cai-bubble-assistant cai-thinking">{copy.thinking}</div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <footer className="cai-chat-footer">
            <form className="cai-input-shell" onSubmit={onSubmit}>
              <input
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value.slice(0, 2000))}
                placeholder={copy.placeholder}
                disabled={loading}
                aria-label={copy.placeholder}
              />
              <button type="submit" disabled={loading || !input.trim()} aria-label={copy.send}>
                <Send size={17} />
              </button>
            </form>
            <div className="cai-meta">
              <span>{copy.helper}</span>
              <a href={copy.projectHref}>{copy.project} →</a>
            </div>
            <div className="cai-note">{copy.note}</div>
          </footer>
        </section>
      )}

      <button
        ref={launcherRef}
        type="button"
        className="cai-launcher"
        onClick={() => setOpen((value) => !value)}
        aria-controls="centofai-chat-panel"
        aria-label={open ? copy.closeAssistant : copy.openAssistant}
        aria-expanded={open}
      >
        {open ? <X size={23} /> : <><span className="cai-launcher-mark">CAi</span><MessageCircle size={18} /></>}
      </button>
    </div>
  );
}
