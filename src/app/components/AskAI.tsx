"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import type { ReactNode } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const markdownComponents = {
  h1: ({ children }: { children?: ReactNode }) => (
    <h1 className="mb-3 mt-5 border-b border-gray-200 pb-2 text-xl font-extrabold text-black">
      {children}
    </h1>
  ),

  h2: ({ children }: { children?: ReactNode }) => (
    <h2 className="mb-3 mt-5 border-b border-gray-200 pb-2 text-lg font-extrabold text-black">
      {children}
    </h2>
  ),

  h3: ({ children }: { children?: ReactNode }) => (
    <h3 className="mb-2 mt-4 text-base font-bold text-black">
      {children}
    </h3>
  ),

  p: ({ children }: { children?: ReactNode }) => (
    <p className="mb-3 text-sm leading-7 text-gray-700">
      {children}
    </p>
  ),

  strong: ({ children }: { children?: ReactNode }) => (
    <strong className="font-extrabold text-black">
      {children}
    </strong>
  ),

  ul: ({ children }: { children?: ReactNode }) => (
    <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
      {children}
    </ul>
  ),

  ol: ({ children }: { children?: ReactNode }) => (
    <ol className="mb-4 list-decimal space-y-2 pl-5 text-gray-700">
      {children}
    </ol>
  ),

  li: ({ children }: { children?: ReactNode }) => (
    <li className="pl-1 text-sm leading-7 text-gray-700">
      {children}
    </li>
  ),

  blockquote: ({ children }: { children?: ReactNode }) => (
    <blockquote className="my-4 rounded-lg border-l-4 border-purple-400 bg-purple-50 px-4 py-3 text-gray-800">
      {children}
    </blockquote>
  ),

  hr: () => <hr className="my-5 border-gray-200" />,
};

export default function AskAI() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!question.trim() || loading) return;

    const userMessage: Message = {
      role: "user",
      content: question.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setQuestion("");
    setLoading(true);

    try {
      const response = await fetch("/api/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: userMessage.content,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to get an answer.");
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.answer,
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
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
    <div className="flex min-h-[75vh] flex-col">

      {/* Ask AI Introduction */}
      <div className="mb-6">
        <p className="mb-2 text-sm font-semibold text-[#8064c9]">
          YOUR AI ASSISTANT
        </p>

        <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">
          Ask Your Product Questions
        </h2>

        <p className="mt-2 text-sm leading-6 text-gray-500">
          Get answers about ingredients, nutrition, food labels and product information.
        </p>
      </div>

      {/* Suggested Questions */}
      <div className="mb-5 rounded-2xl border border-purple-100 bg-purple-50 p-5">
        <h2 className="font-semibold text-purple-800">
          What can I help you understand?
        </h2>

        <div className="mt-3 flex flex-wrap gap-2">
          {[
            "What are artificial preservatives?",
            "What does added sugar mean?",
            "Why is protein important?",
            "What are food additives?",
          ].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setQuestion(item)}
              className="rounded-full border border-purple-200 bg-white px-3 py-2 text-sm text-purple-700 hover:bg-purple-100"
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 space-y-4 rounded-2xl border border-gray-200 bg-white p-4">
        {messages.length === 0 && (
          <div className="py-12 text-center">
            <div className="text-5xl">🤖</div>

            <h2 className="mt-4 text-lg font-semibold text-gray-800">
              Hello! I'm LabelLens AI.
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Ask me anything about product labels and ingredients.
            </p>
          </div>
        )}

        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${
              message.role === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >
            <div
              className={`min-w-0 max-w-[90%] wrap-break-words rounded-2xl p-4 ${
                message.role === "user"
                  ? "bg-purple-600 text-white"
                  : "border border-gray-100 bg-gray-50 text-gray-800"
              }`}
            >
              {message.role === "assistant" ? (
                <div className="wrap-break-word">
                  <ReactMarkdown components={markdownComponents}>
                    {message.content}
                  </ReactMarkdown>
                </div>
              ) : (
                <p className="whitespace-pre-wrap text-sm leading-6">
                  {message.content}
                </p>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="text-sm text-purple-600">
            LabelLens AI is thinking...
          </div>
        )}
      </div>

      {/* Message Input */}
      <div className="mt-4 flex gap-2">
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSend();
          }}
          placeholder="Ask about ingredients or nutrition..."
          className="min-w-0 flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-purple-400"
        />

        <button
          type="button"
          onClick={handleSend}
          disabled={!question.trim() || loading}
          className="rounded-xl bg-purple-600 px-5 py-3 font-semibold text-white hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Send
        </button>
      </div>
    </div>
  );
}