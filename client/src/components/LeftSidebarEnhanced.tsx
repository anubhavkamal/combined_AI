import React from 'react';
import { Plus, Layers, Calendar, MessageSquare } from 'lucide-react';

type ChatListItem = { id: string; title: string };

interface LeftSidebarEnhancedProps {
  onNewChat: () => void;
  nav?: { id: string; label: string }[];
  chats: ChatListItem[];
  activeChatId?: string;
  onSelectChat: (id: string) => void;
  onUpgrade?: () => void;
}

/**
 * Fixed-width dark sidebar with:
 * - Header: Logo + New Chat button
 * - Nav: Projects / Today with plus icons
 * - Chat History: selected item highlighted
 * - Plan section: red alert + Upgrade button
 */
export default function LeftSidebarEnhanced({
  onNewChat,
  nav = [
    { id: 'projects', label: 'Projects' },
    { id: 'today', label: 'Today' },
  ],
  chats,
  activeChatId,
  onSelectChat,
  onUpgrade,
}: LeftSidebarEnhancedProps) {
  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-3">
        <div className="flex items-center gap-2">
          <div className="rounded bg-neutral-800 px-2 py-1 text-sm font-semibold">YourLogo</div>
        </div>
        <button
          onClick={onNewChat}
          className="inline-flex items-center gap-1 rounded bg-neutral-800 px-2 py-1 text-xs font-medium text-neutral-100 hover:bg-neutral-700"
        >
          <Plus className="h-4 w-4" /> New Chat
        </button>
      </div>

      {/* Nav */}
      <div className="px-3">
        <ul className="space-y-1">
          <li>
            <button className="flex w-full items-center justify-between rounded px-2 py-2 text-sm hover:bg-neutral-800">
              <span className="inline-flex items-center gap-2">
                <Layers className="h-4 w-4 text-neutral-400" /> Projects
              </span>
              <Plus className="h-4 w-4 text-neutral-400" />
            </button>
          </li>
          <li>
            <button className="flex w-full items-center justify-between rounded px-2 py-2 text-sm hover:bg-neutral-800">
              <span className="inline-flex items-center gap-2">
                <Calendar className="h-4 w-4 text-neutral-400" /> Today
              </span>
              <Plus className="h-4 w-4 text-neutral-400" />
            </button>
          </li>
        </ul>
      </div>

      {/* Chat history */}
      <div className="mt-3 flex-1 overflow-auto px-3">
        <div className="mb-2 px-2 text-xs font-semibold uppercase text-neutral-400">Recent chats</div>
        <ul className="space-y-1">
          {chats.map((c) => {
            const active = c.id === activeChatId;
            return (
              <li key={c.id}>
                <button
                  onClick={() => onSelectChat(c.id)}
                  className={[
                    'flex w-full items-center gap-2 rounded px-2 py-2 text-sm',
                    active
                      ? 'bg-neutral-800 font-semibold text-neutral-100'
                      : 'hover:bg-neutral-800 text-neutral-200',
                  ].join(' ')}
                >
                  <MessageSquare className="h-4 w-4 text-neutral-400" />
                  <span className="truncate">{c.title}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Plan section */}
      <div className="border-t border-neutral-800 p-3">
        <div className="rounded border border-neutral-700 bg-neutral-800 p-3">
          <div className="text-xs font-medium text-red-400">
            Free Plan: Message limit reached
          </div>
          <button
            onClick={onUpgrade}
            className="mt-2 w-full rounded bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            Upgrade
          </button>
        </div>
      </div>
    </div>
  );
}