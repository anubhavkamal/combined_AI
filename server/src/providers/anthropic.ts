import type { ProviderAdapter, ProviderRequest, ProviderResult } from '../types/index.js';
import { BaseProvider } from './base.js';

export class AnthropicProvider extends BaseProvider implements ProviderAdapter {
  id = 'anthropic' as const;
  name = 'Anthropic Claude';

  async listModels(): Promise<string[]> {
    return [
      'claude-3-5-sonnet-20240620',
      'claude-3-opus-20240229',
      'claude-3-sonnet-20240229',
      'claude-3-haiku-20240307'
    ];
  }

  async generate(req: ProviderRequest, apiKey?: string): Promise<ProviderResult> {
    const key = apiKey || process.env.ANTHROPIC_API_KEY;
    if (!key) return { provider: this.id, model: req.model, error: 'Missing Anthropic API key' };

    const url = 'https://api.anthropic.com/v1/messages';

    const headers = {
      'x-api-key': key,
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json'
    } as const;

    const messages = [
      { role: 'user', content: req.prompt }
    ];

    const body = {
      model: req.model,
      messages,
      system: req.system || undefined,
      temperature: req.temperature ?? 0.7,
      max_tokens: req.maxTokens ?? 1024,
      top_p: req.topP ?? undefined,
      top_k: req.topK ?? undefined,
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
      const output = json.content?.[0]?.text ?? '';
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
