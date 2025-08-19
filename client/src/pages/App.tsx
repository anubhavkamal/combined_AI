import React, { useEffect, useMemo, useState } from 'react';
import { fetchModels, aggregate, getKeysLocal, saveKeysLocal, type Keys, saveSession, getSessions } from '../lib/api';
import type { AggregateRequestBody, ProviderId, ProviderInfo, ProviderResult } from '../types';
import { Loader2, Settings as SettingsIcon, History as HistoryIcon, SendHorizontal } from 'lucide-react';
import Settings from '../components/Settings';
import History from '../components/History';
import ProviderPanel from '../components/ProviderPanel';
import CollapsedTray from '../components/CollapsedTray';

const defaultParams = { temperature: 0.7, maxTokens: 1024 } as const;

export default function App() {
  const [providers, setProviders] = useState<ProviderInfo[]>([]);
  const [enabled, setEnabled] = useState<Record<ProviderId, boolean>>({ openai: true, anthropic: true, gemini: true });
  const [models, setModels] = useState<Record<ProviderId, string>>({ openai: '', anthropic: '', gemini: '' });
  const [prompt, setPrompt] = useState('');
  const [system, setSystem] = useState('');
  const [params, setParams] = useState<{ temperature?: number; maxTokens?: number; topP?: number; topK?: number; }>(defaultParams);
  const [keys, setKeys] = useState<Keys>(() => getKeysLocal());
  const [results, setResults] = useState<Record<ProviderId, ProviderResult | undefined>>({ openai: undefined, anthropic: undefined, gemini: undefined });
  const [loading, setLoading] = useState(false);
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

  const enabledProviders = useMemo(() => providers.filter(p => enabled[p.provider]), [providers, enabled]);
  const disabledProviders = useMemo(() => providers.filter(p => !enabled[p.provider]), [providers, enabled]);

  const canSend = prompt.trim().length > 0 && enabledProviders.length > 0 && !loading;

  async function onSend() {
    if (!canSend) return;
    setLoading(true);
    setResults({ openai: undefined, anthropic: undefined, gemini: undefined });
    try {
      const req: AggregateRequestBody = {
        prompts: enabledProviders.map(p => ({ provider: p.provider, model: models[p.provider] || p.models[0] })),
        input: { prompt, system: system || undefined, ...params }
      };
      const { results } = await aggregate(req, keys);
      const byProv = Object.fromEntries(results.map(r => [r.provider, r])) as Record<ProviderId, ProviderResult>;
      setResults(byProv);
      saveSession({ id: crypto.randomUUID(), ts: Date.now(), input: req.input, prompts: req.prompts, results });
    } catch (e) {
      console.error(e);
      alert('Request failed: ' + (e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  function toggleProvider(p: ProviderId, value: boolean) {
    setEnabled(prev => ({ ...prev, [p]: value }));
  }

  function setModel(p: ProviderId, model: string) {
    setModels(prev => ({ ...prev, [p]: model }));
  }

  function onSaveKeys(next: Keys) {
    setKeys(next);
    saveKeysLocal(next);
  }

  return (
    <div className="container py-6 flex flex-col gap-6">
      <header className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">LLM Multi-Provider Dashboard</h1>
        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 px-3 py-2 rounded bg-gray-200 dark:bg-gray-800" onClick={() => setShowHistory(true)}>
            <HistoryIcon className="w-4 h-4" /> History
          </button>
          <button className="inline-flex items-center gap-2 px-3 py-2 rounded bg-gray-200 dark:bg-gray-800" onClick={() => setShowSettings(true)}>
            <SettingsIcon className="w-4 h-4" /> Settings
          </button>
        </div>
      </header>

      <section className="grid md:grid-cols-[1fr_320px] gap-6">
        <div className="flex flex-col gap-3">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Enter your prompt here..."
            rows={6}
            className="w-full p-3 border rounded bg-white dark:bg-gray-800"
          />
          <textarea
            value={system}
            onChange={(e) => setSystem(e.target.value)}
            placeholder="Optional: system instruction"
            rows={2}
            className="w-full p-3 border rounded bg-white dark:bg-gray-800"
          />
          <div className="flex items-center gap-3 flex-wrap">
            <label className="flex items-center gap-2">Temperature <input type="number" step={0.1} min={0} max={2} value={params.temperature ?? ''} onChange={(e)=> setParams(p=>({...p, temperature: e.target.value === '' ? undefined : Number(e.target.value)}))} className="w-24 p-1 border rounded bg-white dark:bg-gray-800"/></label>
            <label className="flex items-center gap-2">Max tokens <input type="number" min={1} value={params.maxTokens ?? ''} onChange={(e)=> setParams(p=>({...p, maxTokens: e.target.value === '' ? undefined : Number(e.target.value)}))} className="w-24 p-1 border rounded bg-white dark:bg-gray-800"/></label>
            <label className="flex items-center gap-2">Top P <input type="number" step={0.05} min={0} max={1} value={params.topP ?? ''} onChange={(e)=> setParams(p=>({...p, topP: e.target.value === '' ? undefined : Number(e.target.value)}))} className="w-24 p-1 border rounded bg-white dark:bg-gray-800"/></label>
            <label className="flex items-center gap-2">Top K <input type="number" min={0} value={params.topK ?? ''} onChange={(e)=> setParams(p=>({...p, topK: e.target.value === '' ? undefined : Number(e.target.value)}))} className="w-24 p-1 border rounded bg-white dark:bg-gray-800"/></label>
          </div>
          <div>
            <button disabled={!canSend} onClick={onSend} className="inline-flex items-center gap-2 px-4 py-2 rounded bg-blue-600 text-white disabled:opacity-50">
              {loading ? <Loader2 className="w-4 h-4 animate-spin"/> : <SendHorizontal className="w-4 h-4"/>}
              Send to providers
            </button>
          </div>
          <div className="mt-4">
            <CollapsedTray providers={disabledProviders} onToggle={toggleProvider} />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
            {enabledProviders.map((p) => (
              <ProviderPanel
                key={p.provider}
                info={p}
                model={models[p.provider] || p.models[0]}
                onModelChange={(m) => setModel(p.provider, m)}
                result={results[p.provider]}
                loading={loading}
                onToggle={(v) => toggleProvider(p.provider, v)}
              />
            ))}
          </div>
        </div>

        <aside className="space-y-4">
          <div className="p-3 border rounded bg-white dark:bg-gray-800">
            <h3 className="font-medium mb-2">Providers</h3>
            <ul className="space-y-2">
              {providers.map((p)=> (
                <li key={p.provider} className="flex items-center justify-between">
                  <span>{p.name}</span>
                  <label className="inline-flex items-center gap-2 text-sm">
                    <input type="checkbox" checked={!!enabled[p.provider]} onChange={(e)=> toggleProvider(p.provider, e.target.checked)} />
                    <span>{enabled[p.provider] ? 'Enabled' : 'Disabled'}</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
          <div className="p-3 border rounded bg-white dark:bg-gray-800">
            <h3 className="font-medium mb-2">API Keys</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between"><span>OpenAI</span><span>{keys.openai ? 'Set' : 'Not set'}</span></div>
              <div className="flex items-center justify-between"><span>Anthropic</span><span>{keys.anthropic ? 'Set' : 'Not set'}</span></div>
              <div className="flex items-center justify-between"><span>Gemini</span><span>{keys.gemini ? 'Set' : 'Not set'}</span></div>
            </div>
            <button className="mt-3 w-full px-3 py-2 rounded bg-gray-200 dark:bg-gray-700" onClick={() => setShowSettings(true)}>Edit Keys</button>
          </div>
        </aside>
      </section>

      {showSettings && (
        <Settings keys={keys} onClose={() => setShowSettings(false)} onSave={onSaveKeys} />
      )}

      {showHistory && (
        <History sessions={getSessions()} onClose={() => setShowHistory(false)} />
      )}
    </div>
  );
}
