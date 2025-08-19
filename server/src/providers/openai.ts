import type { ProviderAdapter, ProviderRequest, ProviderResult } from '../types/index.js';
import { BaseProvider } from './base.js';

export class OpenAIProvider extends BaseProvider implements ProviderAdapter {
  id = 'openai' as const;
  name = 'OpenAI';

  async listModels(): Promise<string[]> {
    // Static list to avoid listing APIs; can be expanded
    return [
      'gpt-4o-mini',
      'gpt-4o',
      'gpt-4.1-mini',
      'gpt-4.1',
      'gpt-3.5-turbo'
    ];
  }

  async generate(req: ProviderRequest, apiKey?: string): Promise<ProviderResult> {
    const key = apiKey || process.env.OPENAI_API_KEY;
    if (!key) return { provider: this.id, model: req.model, error: 'Missing OpenAI API key' };

    const url = 'https://api.openai.com/v1/chat/completions';

    const headers = {
      'Authorization': `Bearer ${key}`,
      'Content-Type': 'application/json'
    } as const;

    const body = {
      model: req.model,
      messages: [
        ...(req.system ? [{ role: 'system', content: req.system }] : []),
        { role: 'user', content: req.prompt }
      ],
      temperature: req.temperature ?? 0.7,
      max_tokens: req.maxTokens ?? undefined,
      top_p: req.topP ?? undefined
    };

    const start = Date.now();
    try {
      const resp = await fetch(url, { method: 'POST', headers, body: JSON.stringify(body) });
      const json = await resp.json();
      if (!resp.ok) {
        return {
          provider: this.id,
          model: req.model,
          error: json.error?.message || resp.statusText,
          raw: json,
        };
      }
      const output = json.choices?.[0]?.message?.content ?? '';
      return {
        provider: this.id,
        model: req.model,
        output,
        usage: json.usage,
        raw: json,
        latencyMs: Date.now() - start
      };
    } catch (e: any) {
      return { provider: this.id, model: req.model, error: String(e), latencyMs: Date.now() - start };
    }
  }
}
