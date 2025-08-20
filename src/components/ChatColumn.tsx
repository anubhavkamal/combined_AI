import React, { useMemo, useRef, useEffect } from 'react';
import { Message, ProviderId, PROVIDERS } from '@/types/chat';
import { ProviderIcon, ShareIcon, ThumbsDownIcon, ThumbsUpIcon, UserIcon } from '@/components/icons';
import { useChat } from '@/context/ChatContext';

export const ChatColumn: React.FC<{ provider: ProviderId }> = ({ provider }) => {
  const { messages, collapsed, toggleCollapse } = useChat();
  const isCollapsed = collapsed[provider];

  const providerMeta = useMemo(() => PROVIDERS.find(p => p.id === provider), [provider]);
  const listRef = useRef<HTMLDivElement>(null);

  const providerMessages = useMemo(
    () => messages.filter(m => m.provider === provider).sort((a, b) => a.ts - b.ts),
    [messages, provider]
  );

  useEffect(() => {
    if (!listRef.current || isCollapsed) return;
    listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [providerMessages.length, isCollapsed]);

  if (isCollapsed) {
    return (
      <div className="flex w-12 flex-none select-none flex-col items-center justify-center rounded-xl border border-neutral-700 bg-neutral-800 shadow-sm">
        <button
          onClick={() => toggleCollapse(provider)}
          className="p-2 text-neutral-300 hover:text-white"
          title={`Expand ${providerMeta?.name}`}
        >
          <ProviderIcon provider={provider} />
        </button>
      </div>
    );
  }

  return (
    <section
      className="flex min-w-[260px] flex-1 flex-col overflow-hidden rounded-xl border border-neutral-700 bg-neutral-800 shadow-sm transition-all duration-300"
    >
      <div className="flex items-center justify-between border-b border-neutral-700 p-2">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-neutral-700/60 text-neutral-200">
            <ProviderIcon provider={provider} />
          </div>
          <div className="text-sm font-semibold text-neutral-100">{providerMeta?.name}</div>
        </div>
        <button
          onClick={() => toggleCollapse(provider)}
          className="rounded-md px-2 py-1 text-xs text-neutral-300 hover:bg-neutral-700"
        >
          Collapse
        </button>
      </div>
      <div ref={listRef} className="flex-1 overflow-auto p-3 space-y-3">
        {providerMessages.map((m) => {
          const isUser = m.role === 'user';
          return (
            <div key={m.id} className={isUser ? 'flex justify-end' : 'flex'}>
              {!isUser && (
                <div className="mr-2 mt-1 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-neutral-700/70 text-neutral-200">
                  <ProviderIcon provider={provider} size={14} />
                </div>
              )}
              <div
                className={[
                  'max-w-[75%] rounded-lg px-3 py-2 text-sm',
                  isUser
                    ? 'bg-indigo-600 text-white rounded-br-none'
                    : 'bg-neutral-900 text-neutral-100 border border-neutral-700 rounded-bl-none',
                ].join(' ')}
              >
                {m.content}
                {!isUser && (
                  <div className="mt-1 flex items-center gap-2 text-[12px] text-neutral-400">
                    <button className="hover:text-neutral-200" title="Thumbs up">
                      <ThumbsUpIcon />
                    </button>
                    <button className="hover:text-neutral-200" title="Thumbs down">
                      <ThumbsDownIcon />
                    </button>
                    <button className="hover:text-neutral-200" title="Share">
                      <ShareIcon />
                    </button>
                  </div>
                )}
              </div>
              {isUser && (
                <div className="ml-2 mt-1 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-neutral-700/70 text-neutral-200">
                  <UserIcon />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

