import React from 'react';
import type { SessionRecord } from '../lib/api';

interface Props {
  sessions: SessionRecord[];
  onClose: () => void;
}

export default function History({ sessions, onClose }: Props) {
  function exportJSON() {
    const blob = new Blob([JSON.stringify(sessions, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sessions.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  function exportCSV() {
    const rows: string[] = ['id,ts,provider,model,latencyMs,error,output'];
    for (const s of sessions) {
      for (const r of s.results) {
        const cells = [
          s.id,
          new Date(s.ts).toISOString(),
          r.provider,
          r.model,
          String(r.latencyMs ?? ''),
          JSON.stringify(r.error || ''),
          JSON.stringify((r.output || '').replace(/\n/g, '\\n')),
        ];
        rows.push(cells.join(','));
      }
    }
    const blob = new Blob([rows.join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sessions.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-white dark:bg-gray-800 p-4 rounded border max-h-[90vh] overflow-auto">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-medium">History</h3>
          <button className="px-3 py-2 rounded bg-gray-200 dark:bg-gray-700" onClick={onClose}>Close</button>
        </div>
        <div className="flex gap-2 mb-3">
          <button className="px-3 py-2 rounded bg-gray-200 dark:bg-gray-700" onClick={exportJSON}>Export JSON</button>
          <button className="px-3 py-2 rounded bg-gray-200 dark:bg-gray-700" onClick={exportCSV}>Export CSV</button>
          <button className="px-3 py-2 rounded bg-gray-200 dark:bg-gray-700" onClick={() => window.print()}>Print / PDF</button>
        </div>
        <ul className="space-y-3">
          {sessions.map(s => (
            <li key={s.id} className="border rounded p-3">
              <div className="text-xs text-gray-500 mb-2">{new Date(s.ts).toLocaleString()}</div>
              <div className="text-sm"><span className="font-medium">System:</span> {s.input.system || '(none)'}</div>
              <div className="text-sm"><span className="font-medium">Prompt:</span> {s.input.prompt}</div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-2 mt-2">
                {s.results.map(r => (
                  <div key={r.provider + r.model} className="p-2 border rounded text-sm">
                    <div className="font-medium mb-1">{r.provider} — {r.model}</div>
                    {r.error ? (
                      <div className="text-red-600">Error: {r.error}</div>
                    ) : (
                      <div className="whitespace-pre-wrap">{r.output}</div>
                    )}
                  </div>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

