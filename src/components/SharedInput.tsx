import React, { useState } from 'react';
import { useChat } from '@/context/ChatContext';

export const SharedInput: React.FC = () => {
  const { sendMessage, activeProviders } = useChat();
  const [text, setText] = useState('');
  const noActive = activeProviders.length === 0;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (noActive) return;
    const t = text;
    setText('');
    await sendMessage(t);
  };

  return (
    <form
      onSubmit={onSubmit}
      className="border-t border-neutral-700 bg-neutral-900 p-3"
    >
      <div className="mx-auto flex max-w-5xl items-center gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={noActive}
          className={[
            'flex-1 rounded-md border border-neutral-700 bg-neutral-800 px-3 py-2 text-neutral-100 placeholder-neutral-500 outline-none',
            'focus:ring-2 focus:ring-indigo-600 focus:border-transparent disabled:opacity-50',
          ].join(' ')}
          placeholder={
            noActive ? 'Expand a provider to start chatting...' : 'Type a message to send to all active models...'
          }
        />
        <button
          type="submit"
          disabled={noActive || !text.trim()}
          className={[
            'rounded-md bg-indigo-600 px-4 py-2 font-semibold text-white',
            'hover:bg-indigo-500 disabled:opacity-50',
          ].join(' ')}
        >
          Send
        </button>
      </div>
    </form>
  );
};