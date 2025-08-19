import React from 'react';
import type { ProviderId } from '../types';

interface Props {
  provider: ProviderId;
  name: string;
  enabled: boolean;
  onToggle: (prov: ProviderId, value: boolean) => void;
}

export default function ProviderToggle({ provider, name, enabled, onToggle }: Props) {
  return (
    <label className="flex items-center gap-3">
      <div className="w-6 h-6 rounded bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-xs font-bold uppercase">
        {name[0]}
      </div>
      <span className="w-32">name}</span>
      <input type="checkbox" checked={enabled} onChange={(e)=> onToggle(provider, e.target.checked)} />
    </label>
  );
}
