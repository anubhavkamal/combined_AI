import React from "react";
import { IconLogo, IconPlus, IconFolder, IconCalendar } from "../icons";

export const LeftSidebar: React.FC<{
  selectedChatId?: string;
  chats?: { id: string; title: string }[];
  onNewChat?: () => void;
  onSelectChat?: (id: string) => void;
}> = ({ selectedChatId, chats = [], onNewChat, onSelectChat }) => {
  return (
    <aside className="flex h-full w-64 flex-col border-r border-neutral-700 bg-neutral-900 text-neutral-100">
      {/* Header */}
      <div className="flex items-center justify-between p-3 border-b border-neutral-800">
        <div className="flex items-center gap-2 rounded-md bg-neutral-800 px-2 py-1">
            <IconLogo className="w-5 h-5 text-neutral-300" />
            <span className="text-sm font-semibold">TriChat</span>
          </div>
          <button
          onClick={onNewChat}
          className="inline-flex items-center gap-1 rounded-md bg-neutral-800 px-2 py-1 text-sm hover:bg-neutral-700"
          title="New Chat"
        >
          <IconPlus className="w-4 h-4" />
          New Chat
        </button>
      </div>

      {/* Navigation */}
      <nav className="p-3 border-b border-neutral-800">
        <div className="flex items-center justify-between rounded-md px-2 py-1 hover:bg-neutral-800 cursor-pointer">
          <span className="inline-flex items-center gap-2">
            <IconFolder className="w-4 h-4 text-neutral-300" />
            Projects
          </span>
          <IconPlus className="w-4 h-4 text-neutral-400" />
        </div>
        <div className="mt-1 flex items-center justify-between rounded-md px-2 py-1 hover:bg-neutral-800 cursor-pointer">
          <span className="inline-flex items-center gap-2">
            <IconCalendar className="w-4 h-4 text-neutral-300" />
            Today
          </span>
          <IconPlus className="w-4 h-4 text-neutral-400" />
        </div>
      </nav>

      {/* Chat History */}
      <div className="flex-1 overflow-auto p-2">
        <div className="text-xs uppercase text-neutral-400 px-2 mb-2">Recent</div>
        <ul className="space-y-1">
          {chats.map((c) => {
            const active = c.id === selectedChatId;
            return (
              <li key={c.id}>
                <button
                  onClick={() => onSelectChat?.(c.id)}
                  className={[
                    "w-full text-left rounded-md px-2 py-2 text-sm transition",
                    active
                      ? "bg-neutral-800 font-semibold"
                      : "hover:bg-neutral-800",
                  ].join(" ")}
                >
                  {c.title}
                </button>
              </li>
  );
          })}
        </ul>
      </div>

      {/* Plan Section */}
      <div className="border-t border-neutral-800 p-3">
        <div className="rounded-md bg-neutral-800 p-3">
          <div className="text-red-400 text-sm mb-2">Free Plan: Message limit reached</div>
          <button className="w-full rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-500">
            Upgrade
          </button>
        </div>
      </div>
    </aside>
  );
};
