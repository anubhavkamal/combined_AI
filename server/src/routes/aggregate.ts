import type { FastifyInstance } from 'fastify';
import { providerMap } from '../providers/index.js';
import type { AggregateRequestBody, ProviderId } from '../types/index.js';

export function registerAggregateRoute(app: FastifyInstance) {
  app.post<{ Body: AggregateRequestBody }>('/api/aggregate', async (req, reply) => {
    const { prompts, input } = req.body;

    if (!input?.prompt || !Array.isArray(prompts) || prompts.length === 0) {
      return reply.code(400).send({ error: 'Invalid request' });
    }

    const headers = req.headers as Record<string, string | undefined>;
    const keyHeader = {
      openai: headers['x-openai-key'],
      anthropic: headers['x-anthropic-key'],
      gemini: headers['x-gemini-key'] || headers['x-google-key']
    } as Record<ProviderId, string | undefined>;

    const tasks = prompts.map(async (cfg) => {
      const provider = providerMap[cfg.provider];
      if (!provider) {
        return { provider: cfg.provider, model: cfg.model, error: 'Unknown provider' } as any;
      }
      const start = Date.now();
      const result = await provider.generate({
        provider: cfg.provider,
        model: cfg.model,
        prompt: input.prompt,
        system: input.system,
        temperature: input.temperature,
        maxTokens: input.maxTokens,
        topP: input.topP,
        topK: input.topK,
      }, keyHeader[cfg.provider as ProviderId]);
      return { ...result, latencyMs: result.latencyMs ?? (Date.now() - start) };
    });

    const results = await Promise.all(tasks);
    return { results };
  });
}
