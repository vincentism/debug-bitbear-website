"use client";

import { useChat } from "ai/react";

import { useTitle } from "@/src/ui/utils/head";
import i18n from "@/lib/i18n/i18n";

export default function AIReports() {
  const { messages, input, handleInputChange, handleSubmit } = useChat({
    api: "/api/chat/reports",
  });

  return (
    <div>
      {messages.map((m) => (
        <div key={m.id}>
          {m.role === "user" ? "User: " : "AI: "}
          {m.content}
        </div>
      ))}

      <form onSubmit={handleSubmit}>
        <input
          value={input}
          placeholder="Say something..."
          onChange={handleInputChange}
        />
      </form>
    </div>
  );
}
