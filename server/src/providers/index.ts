import type { ProviderAdapter } from '../types/index.js';
import { OpenAIProvider } from './openai.js';
import { AnthropicProvider } from './anthropic.js';
import { GeminiProvider } from './gemini.js';

export const providers: ProviderAdapter[] = [
  new OpenAIProvider(),
  new AnthropicProvider(),
  new GeminiProvider()
];

export const providerMap = Object.fromEntries(providers.map(p => [p.id, p])) as Record<string, ProviderAdapter>;
