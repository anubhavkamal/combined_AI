import React, { useState } from 'react';
import type { Keys } from '../lib/api';

interface Props {
  keys: Keys;
  onSave: (keys: Keys) => void;
  onClose: () => void;
}

export default function Settings({ keys, onSave, onClose }: Props) {
  const [form, setForm] = useState<Keys>(keys);
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 p-4 rounded border">
        <h3 className="text-lg font-medium mb-4">API Keys</h3>
        <div className="space-y-3">
          <label className="block text-sm">OpenAI
            <input type="password" value={form.openai || ''} onChange={(e)=> setForm(f=>({...f, openai: e.target.value}))} className="w-full p-2 border rounded bg-white dark:bg-gray-900" placeholder="sk-..." />
          </label>
          <label className="block text-sm">Anthropic
            <input type="password" value={form.anthropic || ''} onChange={(e)=> setForm(f=>({...f, anthropic: e.target.value}))} className="w-full p-2 border rounded bg-white dark:bg-gray-900" placeholder="anthropic-key" />
          </label>
          <label className="block text-sm">Gemini
            <input type="password" value={form.gemini || ''} onChange={(e)=> setForm(f=>({...f, gemini: e.target.value}))} className="w-full p-2 border rounded bg-white dark:bg-gray-900" placeholder="google api key" />
          </label>
        </div>
        <div className="mt-4 flex justify-end gap-2">
          <button className="px-3 py-2 rounded bg-gray-200 dark:bg-gray-700" onClick={onClose}>Cancel</button>
          <button className="px-3 py-2 rounded bg-blue-600 text-white" onClick={()=> { onSave(form); onClose(); }}>Save</button>
        </div>
      </div>
    </div>
  );
}
