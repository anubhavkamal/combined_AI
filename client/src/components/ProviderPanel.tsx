import React from 'react';
import type { ProviderInfo, ProviderResult } from '../types';
import { Loader2, X } from 'lucide-react';

interface Props {
  info: ProviderInfo;
  model: string;
  onModelChange: (model: string) => void;
  result?: ProviderResult;
  loading?: boolean;
  onToggle: (value: boolean) => void;
}

export default function ProviderPanel({ info, model, onModelChange, result, loading, onToggle }: Props) {
  const color = {
    openai: 'border-blue-400',
    anthropic: 'border-emerald-400',
    gemini: 'border-violet-400',
  }[info.provider];

  return (
    <div className={`p-3 border-2 rounded bg-white dark:bg-gray-800 ${color}`}>
      <div className="flex items-center justify-between mb-2">
        <div>
          <div className="text-sm text-gray-500">{info.name}</div>
          <select
            value={model}
            onChange={(e) => onModelChange(e.target.value)}
            className="mt-1 text-sm p-1 border rounded bg-white dark:bg-gray-900"
          >
            {info.models.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>
        <button
          onClick={() => onToggle(false)}
          className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
          title="Collapse"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="min-h-[160px] text-sm whitespace-pre-wrap">
        {loading && !result && (
          <div className="flex items-center gap-2 text-gray-500">
            <Loader2 className="w-4 h-4 animate-spin" /> Loading...
          </div>
        )}
        {!loading && !result && <div className="text-gray-400">No result yet.</div>}
        {result?.error && <div className="text-red-600">Error: {result.error}</div>}
        {result?.output && <div>{result.output}</div>}
      </div>

      {result?.latencyMs != null && (
        <div className="mt-2 text-xs text-gray-500">Latency: {result.latencyMs} ms</div>
      )}
    </div>
  );
}

