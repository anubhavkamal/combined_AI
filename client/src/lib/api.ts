import type { AggregateRequestBody, ProviderInfo, ProviderResult, ProviderId } from '../types';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8001';

export async function fetchModels(): Promise<ProviderInfo[]> {
  const resp = await fetch(`${API_BASE}/api/models`);
  const json = await resp.json();
  return json.providers as ProviderInfo[];
}

export interface Keys {
  openai?: string;
  anthropic?: string;
  gemini?: string;
}

export async function aggregate(req: AggregateRequestBody, keys: Keys): Promise<{ results: ProviderResult[] }> {
  const headers: Record<string, string> = { 'content-type': 'application/json' };
  if (keys.openai) headers['x-openai-key'] = keys.openai;
  if (keys.anthropic) headers['x-anthropic-key'] = keys.anthropic;
  if (keys.gemini) headers['x-gemini-key'] = keys.gemini;

  const resp = await fetch(`${API_BASE}/api/aggregate`, {
    method: 'POST',
    headers,
    body: JSON.stringify(req)
  });
  if (!resp.ok) throw new Error(await resp.text());
  return resp.json();
}

// Helper to call aggregate for a single provider.
// It reuses your /api/aggregate endpoint with one prompt entry.
export async function aggregateSingle(
  prompt: { provider: 'openai' | 'anthropic' | 'gemini'; model: string },
  input: { prompt: string; system?: string; temperature?: number; maxTokens?: number; topP?: number; topK?: number },
  keys: Keys
): Promise<ProviderResult> {
  // Ensure Gemini empty key "" is sent (for env injection), even if undefined
  const headers: Record<string, string> = { 'content-type': 'application/json' };
  if (keys.openai) headers['x-openai-key'] = keys.openai;
  if (keys.anthropic) headers['x-anthropic-key'] = keys.anthropic;
  // Important: send empty string "" if not provided
  headers['x-gemini-key'] = keys.gemini !== undefined ? keys.gemini! : '';

  const resp = await fetch(`${API_BASE}/api/aggregate`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      prompts: [prompt],
      input,
    } satisfies AggregateRequestBody),
  });
  if (!resp.ok) throw new Error(await resp.text());
  const json = (await resp.json()) as { results: ProviderResult[] };
  return json.results[0];
}
export function saveKeysLocal(keys: Keys) {
  localStorage.setItem('llm_keys', JSON.stringify(keys));
}
export function getKeysLocal(): Keys {
  try { return JSON.parse(localStorage.getItem('llm_keys') || '{}'); } catch { return {}; }
}

export interface SessionRecord {
  id: string;
  ts: number;
  input: AggregateRequestBody['input'];
  prompts: AggregateRequestBody['prompts'];
  results: ProviderResult[];
}

export function saveSession(session: SessionRecord) {
  const sessions = getSessions();
  sessions.unshift(session);
  localStorage.setItem('sessions', JSON.stringify(sessions.slice(0, 100)));
}

export function getSessions(): SessionRecord[] {
  try { return JSON.parse(localStorage.getItem('sessions') || '[]'); } catch { return []; }
}

