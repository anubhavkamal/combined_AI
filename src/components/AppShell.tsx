import React from 'react';
import { ChatProvider } from '@/context/ChatContext';
import { LeftSidebar } from '@/components/LeftSidebar';
import { MainContent } from '@/components/MainContent';
import { RightSidebar } from '@/components/RightSidebar';

export const AppShell: React.FC = () => {
  // Placeholder chat list; wire to your existing history state/store
  const chats = [
    { id: 'c1', title: 'Refactor plan' },
    { id: 'c2', title: 'Research notes' },
    { id: 'c3', title: 'Daily standup' },
  ];

  return (
    <ChatProvider>
      <div className="flex h-screen w-screen bg-neutral-900 text-neutral-100">
        <LeftSidebar
          selectedChatId="c2"
          chats={chats}
          onNewChat={() => console.log('New chat')}
          onSelectChat={(id) => console.log('Select chat', id)}
        />
        <MainContent />
        <RightSidebar onOpenSettings={() => console.log('Open settings')} />
      </div>
    </ChatProvider>
  );
};