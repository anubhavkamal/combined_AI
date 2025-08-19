import type { ProviderAdapter, ProviderRequest, ProviderResult } from '../types/index.js';
import { BaseProvider } from './base.js';

export class GeminiProvider extends BaseProvider implements ProviderAdapter {
  id = 'gemini' as const;
  name = 'Google Gemini';

  async listModels(): Promise<string[]> {
    return [
      'gemini-1.5-pro',
      'gemini-1.5-flash',
      'gemini-1.0-pro'
    ];
  }

  async generate(req: ProviderRequest, apiKey?: string): Promise<ProviderResult> {
    const key = apiKey || process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
    if (!key) return { provider: this.id, model: req.model, error: 'Missing Google Gemini API key' };

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(req.model)}:generateContent?key=${key}`;

    const body = {
      contents: [
        {
          role: 'user',
          parts: [{ text: req.system ? `${req.system}\n\n${req.prompt}` : req.prompt }]
        }
      ],
      generationConfig: {
        temperature: req.temperature ?? 0.7,
        maxOutputTokens: req.maxTokens ?? 1024,
        topP: req.topP ?? undefined,
        topK: req.topK ?? undefined
      }
    };

    const start = Date.now();
    try {
      const resp = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
      const json = await resp.json();
      if (!resp.ok) {
        return {
          provider: this.id,
          model: req.model,
          error: json.error?.message || resp.statusText,
          raw: json,
        };
      }
      const output = json.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
      return {
        provider: this.id,
        model: req.model,
        output,
        usage: json.usageMetadata,
        raw: json,
        latencyMs: Date.now() - start
      };
    } catch (e: any) {
      return { provider: this.id, model: req.model, error: String(e), latencyMs: Date.now() - start };
    }
  }
}
