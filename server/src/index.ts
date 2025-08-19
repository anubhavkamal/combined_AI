import Fastify from 'fastify';
import cors from '@fastify/cors';
import rateLimit from '@fastify/rate-limit';
import { registerRoutes } from './routes/index.js';
import dotenv from 'dotenv';

dotenv.config();

const app = Fastify({
  logger: true,
});

await app.register(cors, {
  origin: process.env.CORS_ORIGIN?.split(',') || true,
});

await app.register(rateLimit, {
  global: true,
  max: 100,
  timeWindow: '1 minute',
});

registerRoutes(app);

const port = Number(process.env.PORT || 4000);
const host = process.env.HOST || '0.0.0.0';

app.listen({ port, host }).catch((err) => {
  app.log.error(err);
  process.exit(1);
});
