import type { FastifyInstance } from 'fastify';
import { registerModelsRoute } from './models.js';
import { registerAggregateRoute } from './aggregate.js';

export function registerRoutes(app: FastifyInstance) {
  registerModelsRoute(app);
  registerAggregateRoute(app);
}
