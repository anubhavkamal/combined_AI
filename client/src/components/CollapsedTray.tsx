import React from 'react';
import type { ProviderId, ProviderInfo } from '../types';

interface Props {
  providers: ProviderInfo[];
  onToggle: (p: ProviderId, value: boolean) => void;
}

export default function CollapsedTray({ providers, onToggle }: Props) {
  if (providers.length === 0) return null;
  return (
    <div className="flex items-center gap-2">
      <div className="text-sm text-gray-500">Collapsed:</div>
      {providers.map(p => (
        <button key={p.provider} onClick={()=> onToggle(p.provider, true)} className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center" title={`Enable ${p.name}`}>
          {p.name[0]}
        </button>
      ))}
    </div>
  );
}
