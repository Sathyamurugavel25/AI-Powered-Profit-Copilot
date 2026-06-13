import React, { useState } from "react";
import { aiAPI } from "../services/api";

export default function AICopilotPage() {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([]);

  const askAI = async () => {
    if (!question.trim()) return;

    const userMsg = { type: "user", text: question };
    setMessages((prev) => [...prev, userMsg]);

    setLoading(true);

    try {
      const res = await aiAPI.chat(question);

      const botMsg = {
        type: "bot",
        text: res.data.reply,
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { type: "bot", text: "⚠ AI service error. Try again." },
      ]);
    }

    setQuestion("");
    setLoading(false);
  };

  const suggestions = [
    "Why is my profit low?",
    "How to increase revenue?",
    "Which products are underperforming?",
    "Give me growth strategy",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0b0e14] to-[#111827] text-white flex justify-center p-6">
      
      <div className="w-full max-w-4xl flex flex-col">

        {/* HEADER */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold">🤖 AI Copilot</h1>
          <p className="text-gray-400">
            Ask anything about your business performance
          </p>
        </div>

        {/* CHAT BOX */}
        <div className="flex-1 bg-[#0f172a] border border-gray-700 rounded-2xl p-4 h-[500px] overflow-y-auto shadow-xl">

          {messages.length === 0 && (
            <div className="text-center text-gray-400 mt-20">
              Start asking questions about your business 📊
            </div>
          )}

          {messages.map((m, i) => (
            <div
              key={i}
              className={`mb-3 flex ${
                m.type === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`px-4 py-2 rounded-xl max-w-[70%] text-sm ${
                  m.type === "user"
                    ? "bg-blue-600"
                    : "bg-gray-800 border border-gray-600"
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}

          {loading && (
            <div className="text-gray-400 text-sm">AI is thinking...</div>
          )}
        </div>

        {/* SUGGESTIONS */}
        <div className="flex gap-2 flex-wrap mt-3">
          {suggestions.map((s, i) => (
            <button
              key={i}
              onClick={() => setQuestion(s)}
              className="text-xs px-3 py-1 bg-gray-800 hover:bg-gray-700 rounded-full border border-gray-600"
            >
              {s}
            </button>
          ))}
        </div>

        {/* INPUT */}
        <div className="flex gap-2 mt-3">
          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask about profit, loss, growth..."
            className="flex-1 p-3 rounded-xl bg-[#0f172a] border border-gray-600 focus:outline-none"
          />

          <button
            onClick={askAI}
            className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-xl font-semibold"
          >
            Send
          </button>
        </div>

      </div>
    </div>
  );
}