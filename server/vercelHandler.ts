import { createApp } from './app.js';
import { initDatabase } from './db/database.js';
import { seedDatabase } from './db/seed.js';

let appPromise: Promise<ReturnType<typeof createApp>> | null = null;

async function getInitializedApp() {
  if (!appPromise) {
    appPromise = (async () => {
      await initDatabase();
      await seedDatabase();
      return createApp();
    })().catch((err) => {
      appPromise = null;
      throw err;
    });
  }
  return appPromise;
}

export default async function handler(req: any, res: any) {
  try {
    const app = await getInitializedApp();
    return app(req, res);
  } catch (err) {
    console.error('[VERCEL API BOOT ERROR]', err);
    if (!res.headersSent) {
      res.statusCode = 500;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.end(
        JSON.stringify({
          error: 'Backend initialization failed',
          detail: err instanceof Error ? err.message : 'Unknown error',
        }),
      );
    }
  }
}
