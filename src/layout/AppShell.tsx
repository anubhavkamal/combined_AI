import React from "react";
import { LeftSidebar } from "../components/LeftSidebar";
import { RightSidebar } from "../components/RightSidebar";
import { ChatColumn } from "../components/ChatColumn";

// Example provider configs used by ChatColumn
const PROVIDERS = [
  { id: "openai", label: "ChatGPT 5", model: "gpt-5", accent: "indigo", hasApiKey: true },
  { id: "gemini", label: "Gemini 2.5", model: "gemini-2.5-flash-preview-05-20", accent: "indigo", hasApiKey: true /* API key handled as "" (auto-injected) */ },
  { id: "deepseek", label: "DeepSeek", model: "deepseek-chat", accent: "indigo", hasApiKey: false /* example: mock when missing */ },
];

export function AppShell() {
  return (
    <div className="h-screen w-screen bg-neutral-900 text-neutral-100 flex overflow-hidden">
      {/* Left Sidebar (fixed width) */}
      <div className="w-[280px] flex-shrink-0 border-r border-neutral-700 bg-neutral-900/80">
        <LeftSidebar />
      </div>

      {/* Main Content: 3 columns that adapt */}
      <main className="flex-1 min-w-0 p-4">
        <div className="h-full grid grid-cols-1 lg:grid-cols-3 gap-4">
          {PROVIDERS.map((p) => (
            <ChatColumn
              key={p.id}
              providerId={p.id}
              displayName={p.label}
              defaultModel={p.model}
              accentColor={p.accent}
              hasApiKey={p.hasApiKey}
            />
          ))}
        </div>
      </main>

      {/* Right Sidebar (fixed width, thin) */}
      <div className="w-[72px] flex-shrink-0 border-l border-neutral-700 bg-neutral-900/80">
        <RightSidebar />
      </div>
    </div>
  );
}