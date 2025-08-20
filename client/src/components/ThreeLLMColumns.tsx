import React from 'react';
import LLMChatColumn from './LLMChatColumn';
import type { Keys } from '../lib/api';

/**
 * Three equally sized columns for OpenAI, Anthropic, and Gemini.
 */
export default function ThreeLLMColumns({ keys }: { keys: Keys }) {
  return (
    <div className="h-full overflow-hidden p-3">
      <div className="grid h-full grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
        <LLMChatColumn
          provider="openai"
          name="ChatGPT 5"
          model="gpt-4o"
          keys={keys}
        />
        <LLMChatColumn
          provider="anthropic"
          name="Claude 3.5"
          model="claude-3-5-sonnet-latest"
          keys={keys}
        />
        <LLMChatColumn
          provider="gemini"
          name="Gemini"
          model="gemini-2.5-flash-preview-05-20"
          keys={keys}
        />
      </div>
    </div>
  );
}