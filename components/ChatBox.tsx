"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";

type Message = {
  id: number;
  role: "user" | "assistant";
  text: string;
  incomplete?: boolean;
};

export default function ChatBox() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: "assistant",
      text: "Hi! Ask me anything about your courses.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [failedQuestion, setFailedQuestion] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const nextId = useRef(1);
  const chatRef = useRef<HTMLDivElement>(null);

  // Scroll only the chat area, not the whole page
  useEffect(() => {
    const box = chatRef.current;
    if (box) box.scrollTop = box.scrollHeight;
  }, [messages, loading, error]);

  async function sendMessage(retryQuestion?: string) {
    const question = (retryQuestion ?? input).trim();
    if (!question || loading) return;

    if (!retryQuestion) {
      const userMessage: Message = {
        id: nextId.current++,
        role: "user",
        text: question,
      };
      setMessages((prev) => [...prev, userMessage]);
      setInput("");
    }

    setError("");
    setFailedQuestion("");
    setLoading(true);

    const assistantId = nextId.current++;
    setMessages((prev) => [
      ...prev,
      { id: assistantId, role: "assistant", text: "" },
    ]);

    let fullReply = "";

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => null);
        throw new Error(errorData?.reply || "Failed to get AI response.");
      }

      if (!res.body) {
        throw new Error("Streaming is not supported.");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      function processLine(line: string) {
        const trimmed = line.trim();
        if (!trimmed.startsWith("data:")) return;

        const payload = trimmed.slice(5).trim();
        if (!payload || payload === "[DONE]") return;

        const chunk = JSON.parse(payload);
        if (chunk?.error) {
          throw new Error(chunk.error.message || "Gemini streaming failed.");
        }

        const candidate = chunk?.candidates?.[0];
        const text = candidate?.content?.parts
          ?.map((part: { text?: string }) => part.text ?? "")
          .join("");

        if (text) {
          fullReply += text;
          const latest = fullReply;
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId ? { ...m, text: latest } : m,
            ),
          );
        }

        if (candidate?.finishReason === "SAFETY") {
          throw new Error("Response was blocked by safety settings.");
        }
      }

      while (true) {
        const { value, done } = await reader.read();
        buffer += decoder.decode(value || new Uint8Array(), { stream: !done });

        const lines = buffer.split(/\r?\n/);
        buffer = lines.pop() ?? "";
        lines.forEach(processLine);

        if (done) break;
      }

      if (buffer.trim()) processLine(buffer);

      if (!fullReply.trim()) {
        throw new Error("AI returned an empty response.");
      }
    } catch (err) {
      // Keep any partial answer already received
      const hasPartial = Boolean(fullReply.trim());
      setMessages((prev) =>
        prev
          .map((m) =>
            m.id === assistantId ? { ...m, incomplete: hasPartial } : m,
          )
          .filter((m) => m.id !== assistantId || hasPartial),
      );
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
      setFailedQuestion(question);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Floating Chatbox */}
      <div
        className={`fixed bottom-24 right-5 z-50 w-[calc(100%-2.5rem)] max-w-sm transition-all duration-500 ease-in-out ${
          isOpen
            ? "scale-100 opacity-100 pointer-events-auto"
            : "scale-0 opacity-0 pointer-events-none"
        }`}
        style={{ transformOrigin: "calc(100% - 2rem) calc(100% + 2.75rem)" }}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <Card className="w-full border shadow-2xl">
          <CardHeader>
            <CardTitle>AI Study Assistant</CardTitle>
          </CardHeader>

          <CardContent>
            <div
              ref={chatRef}
              className="mb-4 max-h-64 space-y-3 overflow-y-auto"
              aria-live="polite"
              aria-busy={loading}
            >
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={m.role === "user" ? "text-right" : "text-left"}
                >
                  <p
                    className={
                      m.role === "user" ? "font-medium" : "whitespace-pre-wrap"
                    }
                  >
                    {m.text}
                  </p>
                  {m.incomplete && (
                    <span className="mt-1 inline-block text-xs text-amber-600">
                      Response interrupted
                    </span>
                  )}
                </div>
              ))}

              {loading && messages[messages.length - 1]?.text === "" && (
                <div
                  className="flex w-fit items-center gap-1 rounded-2xl bg-gray-100 px-4 py-3"
                  aria-label="AI is thinking"
                >
                  <span
                    className="h-2 w-2 animate-bounce rounded-full bg-gray-500"
                    style={{ animationDelay: "0ms" }}
                  />
                  <span
                    className="h-2 w-2 animate-bounce rounded-full bg-gray-500"
                    style={{ animationDelay: "150ms" }}
                  />
                  <span
                    className="h-2 w-2 animate-bounce rounded-full bg-gray-500"
                    style={{ animationDelay: "300ms" }}
                  />
                </div>
              )}
            </div>

            {error && (
              <div
                className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                role="alert"
              >
                <span>{error}</span>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => sendMessage(failedQuestion)}
                  disabled={loading}
                >
                  Retry
                </Button>
              </div>
            )}

            <div className="flex gap-2">
              <Input
                className="focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-input"
                placeholder="Type your question..."
                aria-label="Type your question"
                value={input}
                disabled={loading}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
              />
              <Button
                onClick={() => sendMessage()}
                disabled={loading || !input.trim()}
              >
                {loading ? "Thinking..." : "Send"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Chatbox PNG Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="fixed bottom-5 right-5 z-50 flex h-16 w-16 items-center justify-center rounded-full transition-transform duration-300 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        aria-label={isOpen ? "Close AI chat" : "Open AI chat"}
        aria-expanded={isOpen}
      >
        <Image
          src="/images/chatboxicon2.png"
          alt="AI Chat"
          width={64}
          height={64}
          className={`h-full w-full object-contain ${isOpen ? "" : "animate-float"}`}
        />
      </button>
    </>
  );
}
