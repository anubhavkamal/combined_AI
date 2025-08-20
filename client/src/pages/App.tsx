import React, { useEffect, useMemo, useState } from 'react';
import { fetchModels, getKeysLocal, saveKeysLocal, type Keys, saveSession, getSessions } from '../lib/api';
import type { ProviderId, ProviderInfo } from '../types';
import Settings from '../components/Settings';
import History from '../components/History';

import AppShellThreeColumn from '../layout/AppShellThreeColumn';
import LeftSidebarEnhanced from '../components/LeftSidebarEnhanced';
import RightSidebarThin from '../components/RightSidebarThin';
import ThreeLLMColumns from '../components/ThreeLLMColumns';

const defaultParams = { temperature: 0.7, maxTokens: 1024 } as const;

export default function App() {
  const [providers, setProviders] = useState<ProviderInfo[]>([]);
  const [enabled, setEnabled] = useState<Record<ProviderId, boolean>>({ openai: true, anthropic: true, gemini: true });
  const [models, setModels] = useState<Record<ProviderId, string>>({ openai: '', anthropic: '', gemini: '' });
  const [prompt, setPrompt] = useState('');
  const [system, setSystem] = useState('');
  const [params, setParams] = useState<{ temperature?: number; maxTokens?: number; topP?: number; topK?: number; }>(defaultParams);
  const [keys, setKeys] = useState<Keys>(() => getKeysLocal());
  const [showSettings, setShowSettings] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  useEffect(() => {
    (async () => {
      const list = await fetchModels();
      setProviders(list);
      const defaults: Partial<Record<ProviderId, string>> = {};
      for (const p of list) {
        defaults[p.provider] = p.models[0] || '';
      }
      setModels((m) => ({ ...m, ...defaults } as any));
    })();
  }, []);

  // Example local state for chat list
  const [chatList, setChatList] = useState<{ id: string; title: string }[]>([
    { id: 'c1', title: 'Landing page brief' },
    { id: 'c2', title: 'Data pipeline notes' },
    { id: 'c3', title: 'UX copy review' },
  ]);
  const [activeChatId, setActiveChatId] = useState('c1');
  function onSaveKeys(next: Keys) {
    setKeys(next);
    saveKeysLocal(next);
  }

  return (
    <>
      <AppShellThreeColumn
        left={
          <LeftSidebarEnhanced
            onNewChat={() => {
              const id = crypto.randomUUID();
              setChatList((l) => [{ id, title: 'New chat' }, ...l]);
              setActiveChatId(id);
            }}
            chats={chatList}
            activeChatId={activeChatId}
            onSelectChat={(id) => setActiveChatId(id)}
            onUpgrade={() => alert('Upgrade clicked')}
          />
        }
        right={
          <RightSidebarThin onOpenSettings={() => setShowSettings(true)} />
        }
      >
        <ThreeLLMColumns
          keys={keys}
        />
      </AppShellThreeColumn>
      {showSettings && (
        <Settings keys={keys} onClose={() => setShowSettings(false)} onSave={onSaveKeys} />
      )}
      {showHistory && (
        <History sessions={getSessions()} onClose={() => setShowHistory(false)} />
      )}
    </>
  );
}

