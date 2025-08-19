export type ProviderId = 'openai' | 'anthropic' | 'gemini';

export interface ProviderRequest {
  provider: ProviderId;
  model: string;
  prompt: string;
  system?: string;
  temperature?: number;
  maxTokens?: number;
  topP?: number;
  topK?: number;
}

export interface AggregateRequestBody {
  prompts: Array<{
    provider: ProviderId;
    model: string;
  }>;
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
  usage?: Record<string, number | string>;
  raw?: unknown;
  latencyMs?: number;
}

export interface ProviderAdapter {
  id: ProviderId;
  name: string;
  listModels(): Promise<string[]>;
  generate(req: ProviderRequest, apiKey?: string): Promise<ProviderResult>;
}
