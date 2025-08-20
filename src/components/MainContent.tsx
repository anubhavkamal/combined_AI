import React from 'react';
import { PROVIDERS } from '@/types/chat';
import { ChatColumn } from '@/components/ChatColumn';
import { SharedInput } from '@/components/SharedInput';

export const MainContent: React.FC = () => {
  return (
    <main className="flex h-full min-w-0 flex-1 flex-col bg-neutral-900">
      {/* Columns */}
      <div className="flex min-h-0 flex-1 gap-3 p-3">
        {PROVIDERS.map((p) => (
          <ChatColumn key={p.id} provider={p.id} />
        ))}
      </div>
      {/* Single shared input */}
      <SharedInput />
    </main>
  );
};