import { createApp } from '../server/app.js';
import { initDatabase } from '../server/db/database.js';
import { seedDatabase } from '../server/db/seed.js';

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
  const app = await getInitializedApp();
  return app(req, res);
}
