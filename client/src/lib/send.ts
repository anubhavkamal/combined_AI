import type { Keys } from './api';
import { aggregateSingle } from './api';

/**
 * Sends a prompt to a single provider, returning its string output.
 * - Uses your backend /api/aggregate with a single provider
 * - If an API key is missing, returns a mock response (with a short delay)
 * - For Gemini, uses model "gemini-2.5-flash-preview-05-20" (free option)
 */
export async function sendToProvider(opts: {
  provider: 'openai' | 'anthropic' | 'gemini' | string;
  model: string;
  prompt: string;
  keys: Keys;
}): Promise<string> {
  const { provider, model, prompt, keys } = opts;

  // Determine if the provider has a key (Gemini can be empty string "")
  const hasKey = (() => {
    if (provider === 'openai') return !!keys.openai;
    if (provider === 'anthropic') return !!keys.anthropic;
    if (provider === 'gemini') return keys.gemini !== undefined; // allow empty string "" for env injection
    return false; // unknown providers => assume missing
  })();

  if (!hasKey) {
    // Local mock response with a small delay to simulate a network call
    await delay(650);
    return `This is a mock response from ${pretty(provider)}. The API key was not provided.`;
  }

  // Ensure Gemini uses the free model and empty key if not provided
  const finalModel =
    provider === 'gemini' ? 'gemini-2.5-flash-preview-05-20' : model;

  const result = await aggregateSingle(
    { provider: provider as any, model: finalModel },
    { prompt }, // system/inference params can be extended here
    {
      ...keys,
      // Very important: send empty string "" for Gemini if not explicitly set
      gemini: provider === 'gemini' && keys.gemini === undefined ? '' : keys.gemini,
    }
  );

  if (result.error) {
    throw new Error(result.error);
  }
  return result.output || '';
}

function pretty(provider: string) {
  return provider.charAt(0).toUpperCase() + provider.slice(1);
}
function delay(ms: number) {
  return new Promise((res) => setTimeout(res, ms));
}