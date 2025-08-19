import type { FastifyInstance } from 'fastify';
import { providers } from '../providers/index.js';

export function registerModelsRoute(app: FastifyInstance) {
  app.get('/api/models', async () => {
    const result = await Promise.all(
      providers.map(async (p) => {
        try {
          const models = await p.listModels();
          return { provider: p.id, name: p.name, models };
        } catch (e: any) {
          return { provider: p.id, name: p.name, models: [], error: String(e) };
        }
      })
    );
    return { providers: result };
  });
}
