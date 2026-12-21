"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";

type Message = {
  role: "user" | "assistant";
  text: string;
};

export default function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Hi! 👋 I'm LabelLens AI. Ask me anything about product ingredients, nutrition, or food labels!",
    },
  ]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!question.trim() || loading) return;

    const userQuestion = question.trim();

    setMessages((previous) => [
      ...previous,
      { role: "user", text: userQuestion },
    ]);

    setQuestion("");
    setLoading(true);

    try {
      const response = await fetch("/api/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question: userQuestion }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to get a response.");
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: data.answer || "Sorry, I couldn't generate an answer.",
        },
      ]);
    } catch (error) {
      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text:
            error instanceof Error
              ? error.message
              : "Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-100">
      {isOpen && (
        <div className="mb-4 flex h-120 w-85 max-w-[calc(100vw-32px)] flex-col overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-purple-600 p-4 text-white">
            <div>
              <h3 className="font-bold">✧ LabelLens AI</h3>
              <p className="text-xs text-purple-100">
                Your product label assistant
              </p>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="rounded-full px-3 py-1 text-xl hover:bg-purple-700"
              aria-label="Close chatbot"
            >
              ×
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-purple-50/40 p-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`max-w-[90%] rounded-2xl p-3 text-sm ${
                  message.role === "user"
                    ? "ml-auto bg-purple-600 text-white"
                    : "mr-auto border border-purple-100 bg-white text-gray-700"
                }`}
              >
                {message.role === "assistant" ? (
                  <div className="prose prose-sm max-w-none prose-p:my-1">
                    <ReactMarkdown>{message.text}</ReactMarkdown>
                  </div>
                ) : (
                  message.text
                )}
              </div>
            ))}

            {loading && (
              <div className="mr-auto rounded-2xl border border-purple-100 bg-white p-3 text-sm text-purple-600">
                LabelLens AI is thinking...
              </div>
            )}
          </div>

          <div className="flex gap-2 border-t border-purple-100 bg-white p-3">
            <input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage();
              }}
              placeholder="Ask me something..."
              className="min-w-0 flex-1 rounded-xl border border-gray-200 px-3 py-2 text-sm text-gray-700 outline-none focus:border-purple-400"
            />

            <button
              onClick={sendMessage}
              disabled={!question.trim() || loading}
              className="rounded-xl bg-purple-600 px-4 py-2 text-white hover:bg-purple-700 disabled:opacity-50"
            >
              ➤
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="ml-auto flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-purple-600 text-3xl text-white shadow-lg transition hover:scale-105 chatbot-float"
      >
        {isOpen ? (
  "×"
) : (
  <img
    src="/chatbot-robot.png"
    alt="LabelLens AI Assistant"
    className="h-full w-full rounded-full object-cover"
  />
)}
      </button>
    </div>
  );
}