import { createApp } from './app.js';
import { config } from './config.js';
import { initDatabase } from './db/database.js';
import { seedDatabase } from './db/seed.js';

async function bootstrap() {
  await initDatabase();
  await seedDatabase();

  const app = createApp();
  const server = app.listen(config.port, () => {
    console.info(`[UNIVERSEFACTS API] Listening on http://localhost:${config.port} (${config.nodeEnv})`);
  });

  const shutdown = () => {
    server.close(() => {
      process.exit(0);
    });
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

bootstrap().catch((err) => {
  console.error('[FATAL] Failed to start UniverseFacts server:', err);
  process.exit(1);
});
