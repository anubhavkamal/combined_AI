import React, { useMemo, useRef, useState, useEffect } from 'react';
import { Pencil, ToggleRight, User, Bot, ThumbsUp, ThumbsDown, Share2, Send } from 'lucide-react';
import type { Keys } from '../lib/api';
import { sendToProvider } from '../lib/send';

// Chat message type
type Msg = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
};
type ProviderId = 'openai' | 'anthropic' | 'gemini' | 'deepseek';

interface LLMChatColumnProps {
  provider: ProviderId;
  name: string;          // e.g., "ChatGPT 5"
  model: string;         // e.g., "gpt-4o" or "gemini-2.5-flash-preview-05-20"
  keys: Keys;            // Keys from your app settings
  disabled?: boolean;    // toggle on/off
  onToggle?: (next: boolean) => void; // optional external handler
}

/**
 * A self-contained chat column:
 * - Header: LLM name + pencil icon + toggle icon
 * - Messages: left for assistant, right for user
 * - Input: text field with send button
 * - Actions: thumbs up/down/share for assistant responses
 */
export default function LLMChatColumn({ provider, name, model, keys, disabled, onToggle }: LLMChatColumnProps) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [isOn, setIsOn] = useState(!disabled);
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => setIsOn(!disabled), [disabled]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const canSend = input.trim() && isOn && !loading;

  async function handleSend() {
    if (!canSend) return;
    const content = input.trim();
    setInput('');
    const userMsg: Msg = { id: crypto.randomUUID(), role: 'user', content };
    setMessages((m) => [...m, userMsg]);

    setLoading(true);
    try {
      // You can replace this join with your own message formatting strategy.
      const prompt = buildPrompt(messages.concat(userMsg));
      const output = await sendToProvider({ provider, model, prompt, keys });
      const assistantMsg: Msg = { id: crypto.randomUUID(), role: 'assistant', content: output };
      setMessages((m) => [...m, assistantMsg]);
    } catch (e: any) {
      const assistantMsg: Msg = { id: crypto.randomUUID(), role: 'assistant', content: 'Error: ' + (e?.message || 'Unknown error') };
      setMessages((m) => [...m, assistantMsg]);
    } finally {
      setLoading(false);
    }
  }

  function toggle() {
    const next = !isOn;
    setIsOn(next);
    onToggle?.(next);
  }

  const headerIcon = useMemo(() => {
    switch (provider) {
      case 'openai':
        return <Bot className="h-4 w-4 text-sky-400" />;
      case 'anthropic':
        return <Bot className="h-4 w-4 text-emerald-400" />;
      case 'gemini':
        return <Bot className="h-4 w-4 text-violet-400" />;
      default:
        return <Bot className="h-4 w-4 text-neutral-300" />;
    }
  }, [provider]);

  return (
    <div className="flex h-full flex-col rounded-lg border border-neutral-700 bg-neutral-800 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-neutral-700 px-3 py-2">
        <div className="flex items-center gap-2">
          {headerIcon}
          <div className="text-sm font-semibold">{name}</div>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded p-1 hover:bg-neutral-700" title="Edit">
            <Pencil className="h-4 w-4 text-neutral-300" />
          </button>
          <button onClick={toggle} className="rounded p-1 hover:bg-neutral-700" title="Toggle">
            <ToggleRight className={['h-4 w-4', isOn ? 'text-indigo-500' : 'text-neutral-500 rotate-180'].join(' ')} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-3 overflow-y-auto px-3 py-3">
        {messages.map((m) => {
          const isUser = m.role === 'user';
          return (
            <div key={m.id} className={['flex items-end gap-2', isUser ? 'justify-end' : 'justify-start'].join(' ')}>
              {!isUser && (
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-neutral-900">
                  <Bot className="h-4 w-4 text-neutral-300" />
                </div>
              )}
              <div
                className={[
                  'max-w-[75%] whitespace-pre-wrap break-words px-3 py-2 text-sm',
                  'rounded-2xl border',
                  isUser
                    ? 'bg-indigo-600 text-white border-indigo-500 rounded-br-none'
                    : 'bg-neutral-800 text-neutral-100 border-neutral-700 rounded-bl-none',
                ].join(' ')}
              >
                {m.content}
              </div>
              {isUser && (
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-neutral-900">
                  <User className="h-4 w-4 text-neutral-300" />
                </div>
              )}
            </div>
          );
        })}
        {loading && (
          <div className="text-xs text-neutral-400">Thinking...</div>
        )}
        <div ref={endRef} />
        {/* Subtle action bar after the latest assistant message */}
        {messages.length > 0 && messages[messages.length - 1].role === 'assistant' && (
          <div className="ml-8 mt-1 flex items-center gap-3 text-neutral-400">
            <button className="rounded p-1 hover:bg-neutral-700" title="Thumbs up">
              <ThumbsUp className="h-4 w-4" />
            </button>
            <button className="rounded p-1 hover:bg-neutral-700" title="Thumbs down">
              <ThumbsDown className="h-4 w-4" />
            </button>
            <button className="rounded p-1 hover:bg-neutral-700" title="Share">
              <Share2 className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="border-t border-neutral-700 p-2">
        <div className="flex items-center gap-2 rounded-lg border border-neutral-700 bg-neutral-900 px-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder={`Message ${name}...`}
            className="flex-1 bg-transparent py-2 text-sm placeholder:text-neutral-500 focus:outline-none"
          />
          <button
            onClick={handleSend}
            disabled={!canSend}
            className="rounded bg-indigo-600 p-2 text-white hover:bg-indigo-500 disabled:opacity-50"
            title="Send"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

function buildPrompt(history: Msg[]): string {
  // Simple example: Join messages with role labels.
  return history
    .map((m) => (m.role === 'user' ? `User: ${m.content}` : `Assistant: ${m.content}`))
    .join('\n');
}