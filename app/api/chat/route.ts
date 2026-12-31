// FILE: app/api/chat/route.ts
import { NextResponse, type NextRequest } from "next/server";
import { createHmac } from "crypto";

const MODELS = ["gemini-3.5-flash-lite", "gemini-3.5-flash"];

function isLoggedIn(session?: string) {
  const secret = process.env.AUTH_SECRET;
  if (!session || !secret) return false;
  const i = session.lastIndexOf(".");
  if (i < 0) return false;
  const expected = createHmac("sha256", secret)
    .update(session.slice(0, i))
    .digest("hex");
  return session.slice(i + 1) === expected;
}

function fail(reply: string, status: number) {
  return NextResponse.json({ reply }, { status });
}

export async function POST(req: NextRequest) {
  if (!isLoggedIn(req.cookies.get("session")?.value)) {
    return fail("Please log in again.", 401);
  }

  try {
    const body = await req.json().catch(() => null);
    const message = body?.message;

    if (typeof message !== "string" || !message.trim()) {
      return fail("Please enter a valid question.", 400);
    }
    if (message.length > 10000) {
      return fail("Your message is too long.", 413);
    }

    const key = process.env.GEMINI_API_KEY;
    if (!key) return fail("API key missing.", 500);

    for (const model of MODELS) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": key },
          body: JSON.stringify({
            systemInstruction: {
              parts: [
                {
                  text: "You are a study assistant. Answer in plain text only, no markdown, no stars, no hashes. Keep answers short, under 100 words.",
                },
              ],
            },
            contents: [{ parts: [{ text: message.trim() }] }],
          }),
          signal: req.signal,
        }
      );

      if (res.ok && res.body) {
        return new Response(res.body, {
          headers: {
            "Content-Type": "text/event-stream; charset=utf-8",
            "Cache-Control": "no-cache, no-transform",
          },
        });
      }

      console.error("Gemini error:", model, res.status);
    }

    return fail("The AI is busy right now. Please try again shortly.", 502);
  } catch (error) {
    console.error("Chat API error:", error);
    return fail("Internal server error. Please try again.", 500);
  }
}