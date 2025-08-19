export type ProviderId = 'openai' | 'anthropic' | 'gemini';

export interface ProviderInfo {
  provider: ProviderId;
  name: string;
  models: string[];
  error?: string;
}

export interface AggregateRequestBody {
  prompts: Array<{ provider: ProviderId; model: string; }>;
  input: {
    prompt: string;
    system?: string;
    temperature?: number;
    maxTokens?: number;
    topP?: number;
    topK?: number;
  };
}

export interface ProviderResult {
  provider: ProviderId;
  model: string;
  output?: string;
  error?: string;
  latencyMs?: number;
}
