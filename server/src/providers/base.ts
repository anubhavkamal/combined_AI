import type { ProviderAdapter, ProviderRequest, ProviderResult } from '../types/index.js';

export abstract class BaseProvider implements ProviderAdapter {
  abstract id: ProviderAdapter['id'];
  abstract name: string;
  abstract listModels(): Promise<string[]>;
  abstract generate(req: ProviderRequest, apiKey?: string): Promise<ProviderResult>;

  protected getKeyFromEnv(envName: string): string | undefined {
    return process.env[envName];
  }
}
