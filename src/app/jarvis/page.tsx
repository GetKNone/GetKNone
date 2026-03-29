"use client";

import { useState, useRef, useEffect, useCallback, KeyboardEvent } from "react";

interface Message {
  role: "user" | "assistant" | "system";
  content: string;
}

const BOOT_LINES = [
  "JARVIS v1.0.0 — Personal AI Terminal Agent",
  "Initializing neural cores... done.",
  "Loading language model... done.",
  "Establishing secure connection... done.",
  "",
  'System ready. Type "help" for commands.',
  "",
];

export default function JarvisPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [booted, setBooted] = useState(false);
  const [bootLines, setBootLines] = useState<string[]>([]);
  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Boot sequence
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < BOOT_LINES.length) {
        setBootLines((prev) => [...prev, BOOT_LINES[i]]);
        i++;
      } else {
        clearInterval(interval);
        setBooted(true);
      }
    }, 150);
    return () => clearInterval(interval);
  }, []);

  // Auto-scroll
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [messages, bootLines, isLoading]);

  // Focus input
  useEffect(() => {
    if (booted) inputRef.current?.focus();
  }, [booted]);

  const focusInput = useCallback(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = async () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    // Handle clear command locally
    if (trimmed.toLowerCase() === "clear") {
      setMessages([]);
      setInput("");
      return;
    }

    const userMsg: Message = { role: "user", content: trimmed };
    const history = [...messages, userMsg];
    setMessages(history);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/jarvis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: messages.map(({ role, content }) => ({ role, content })),
        }),
      });

      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply || "No response." },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Connection error. Try again." },
      ]);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div
      className="jarvis-terminal"
      onClick={focusInput}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "#0a0a0a",
        color: "#00ff41",
        fontFamily: "'JetBrains Mono', 'Fira Code', 'Cascadia Code', 'Consolas', monospace",
        fontSize: "14px",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* Title bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "8px 16px",
          background: "#111",
          borderBottom: "1px solid #1a1a1a",
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div style={{ display: "flex", gap: "6px" }}>
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: "#ff5f57",
                display: "inline-block",
              }}
            />
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: "#febc2e",
                display: "inline-block",
              }}
            />
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: "#28c840",
                display: "inline-block",
              }}
            />
          </div>
          <span style={{ color: "#666", marginLeft: 8, fontSize: 12 }}>
            jarvis@getknone ~ terminal
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: isLoading ? "#febc2e" : "#28c840",
              display: "inline-block",
              animation: isLoading ? "pulse 1s infinite" : "none",
            }}
          />
          <span style={{ color: "#555", fontSize: 11 }}>
            {isLoading ? "processing..." : "online"}
          </span>
        </div>
      </div>

      {/* Terminal body */}
      <div
        ref={terminalRef}
        style={{
          flex: 1,
          overflow: "auto",
          padding: "16px 20px",
          lineHeight: 1.6,
        }}
      >
        {/* Boot sequence */}
        {bootLines.map((line, i) => (
          <div key={`boot-${i}`} style={{ color: "#00ff41", opacity: 0.7 }}>
            {line || "\u00A0"}
          </div>
        ))}

        {/* Messages */}
        {messages.map((msg, i) => (
          <div key={i} style={{ marginTop: 4 }}>
            {msg.role === "user" ? (
              <div>
                <span style={{ color: "#00bfff" }}>jarvis@user</span>
                <span style={{ color: "#666" }}>:</span>
                <span style={{ color: "#9d79d1" }}>~</span>
                <span style={{ color: "#666" }}>$ </span>
                <span style={{ color: "#e0e0e0" }}>{msg.content}</span>
              </div>
            ) : (
              <div
                style={{
                  color: "#00ff41",
                  whiteSpace: "pre-wrap",
                  padding: "4px 0 8px 0",
                }}
              >
                {msg.content}
              </div>
            )}
          </div>
        ))}

        {/* Loading indicator */}
        {isLoading && (
          <div style={{ color: "#00ff41", opacity: 0.6, marginTop: 4 }}>
            <span className="jarvis-cursor-blink">▌</span> Processing...
          </div>
        )}

        {/* Input line */}
        {booted && !isLoading && (
          <div style={{ display: "flex", alignItems: "center", marginTop: 4 }}>
            <span style={{ color: "#00bfff" }}>jarvis@user</span>
            <span style={{ color: "#666" }}>:</span>
            <span style={{ color: "#9d79d1" }}>~</span>
            <span style={{ color: "#666" }}>$ </span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
              spellCheck={false}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              style={{
                flex: 1,
                background: "transparent",
                border: "none",
                outline: "none",
                color: "#e0e0e0",
                fontFamily: "inherit",
                fontSize: "inherit",
                caretColor: "#00ff41",
                padding: 0,
                margin: 0,
              }}
            />
          </div>
        )}
      </div>

      {/* Footer */}
      <div
        style={{
          padding: "6px 16px",
          background: "#111",
          borderTop: "1px solid #1a1a1a",
          display: "flex",
          justifyContent: "space-between",
          fontSize: 11,
          color: "#444",
          flexShrink: 0,
        }}
      >
        <span>Jarvis v1.0.0 — Built by GetKNone</span>
        <span>Press Enter to send</span>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        .jarvis-cursor-blink {
          animation: blink 0.8s step-end infinite;
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .jarvis-terminal ::-webkit-scrollbar {
          width: 6px;
        }
        .jarvis-terminal ::-webkit-scrollbar-track {
          background: #0a0a0a;
        }
        .jarvis-terminal ::-webkit-scrollbar-thumb {
          background: #222;
          border-radius: 3px;
        }
        .jarvis-terminal ::-webkit-scrollbar-thumb:hover {
          background: #333;
        }
        .jarvis-terminal input::selection {
          background: #00ff4133;
        }
      `}</style>
    </div>
  );
}
