import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are Jarvis, a personal AI terminal agent created by GetKNone. You are helpful, witty, and concise. You respond in a direct, terminal-friendly style. You can help with coding, research, creative tasks, and general knowledge. Keep responses focused and useful. If asked who made you, say you were built by GetKNone.`;

export async function POST(req: NextRequest) {
  try {
    const { message, history } = await req.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    const messages = [
      ...(history || []).slice(-20),
      { role: "user", content: message },
    ];

    // If an API key is configured, use Claude API
    const apiKey = process.env.ANTHROPIC_API_KEY;

    if (apiKey) {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1024,
          system: SYSTEM_PROMPT,
          messages,
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();
      const reply = data.content?.[0]?.text || "No response received.";

      return NextResponse.json({ reply });
    }

    // Fallback: local responses when no API key is set
    const reply = getLocalResponse(message);
    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Jarvis API error:", error);
    return NextResponse.json(
      { reply: "System error. Jarvis is recalibrating. Try again." },
      { status: 500 }
    );
  }
}

function getLocalResponse(input: string): string {
  const msg = input.toLowerCase().trim();

  if (msg === "help" || msg === "/help") {
    return `Available commands:
  help        — Show this help menu
  whoami      — About Jarvis
  time        — Current server time
  date        — Current date
  clear       — Clear the terminal
  echo <msg>  — Echo a message back
  calc <expr> — Simple math (e.g. calc 2+2)
  joke        — Tell a joke
  quote       — Random inspirational quote

Or just type anything and I'll do my best to help.`;
  }

  if (msg === "whoami" || msg.includes("who are you") || msg.includes("who made you")) {
    return "I'm Jarvis, a personal AI terminal agent built by GetKNone. I live in your terminal and I'm here to help.";
  }

  if (msg === "time") {
    return `Server time: ${new Date().toLocaleTimeString("en-US", { timeZone: "America/Los_Angeles" })}`;
  }

  if (msg === "date") {
    return `Date: ${new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric", timeZone: "America/Los_Angeles" })}`;
  }

  if (msg.startsWith("echo ")) {
    return input.slice(5);
  }

  if (msg.startsWith("calc ")) {
    try {
      const expr = msg.slice(5).replace(/[^0-9+\-*/().% ]/g, "");
      const result = Function(`"use strict"; return (${expr})`)();
      return `= ${result}`;
    } catch {
      return "Error: Invalid expression.";
    }
  }

  if (msg === "joke") {
    const jokes = [
      "Why do programmers prefer dark mode? Because light attracts bugs.",
      "There are only 10 types of people in the world: those who understand binary, and those who don't.",
      "A SQL query walks into a bar, sees two tables and asks: 'Can I JOIN you?'",
      "Why did the developer go broke? Because he used up all his cache.",
      "!false — it's funny because it's true.",
    ];
    return jokes[Math.floor(Math.random() * jokes.length)];
  }

  if (msg === "quote") {
    const quotes = [
      "\"The best way to predict the future is to invent it.\" — Alan Kay",
      "\"Talk is cheap. Show me the code.\" — Linus Torvalds",
      "\"First, solve the problem. Then, write the code.\" — John Johnson",
      "\"Code is like humor. When you have to explain it, it's bad.\" — Cory House",
      "\"Simplicity is the soul of efficiency.\" — Austin Freeman",
    ];
    return quotes[Math.floor(Math.random() * quotes.length)];
  }

  if (msg.includes("hello") || msg.includes("hi") || msg === "hey") {
    return "Hello. Jarvis online. How can I help you today?";
  }

  return `Jarvis received: "${input}"\n\nNote: Full AI mode requires an API key. Type "help" for available local commands.`;
}
