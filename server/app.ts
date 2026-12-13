import fs from 'node:fs';
import path from 'node:path';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { config } from './config.js';
import { errorHandler } from './middleware/errorHandler.js';
import { publicApiLimiter } from './middleware/rateLimit.js';
import { adminAuthRouter } from './routes/adminAuthRoutes.js';
import { adminCmsRouter } from './routes/adminCmsRoutes.js';
import { publicRouter } from './routes/publicRoutes.js';

export function createApp() {
  const app = express();

  if (config.trustProxy) {
    app.set('trust proxy', 1);
  }

  app.disable('x-powered-by');

  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'", "'unsafe-inline'"],
          styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
          fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
          imgSrc: [
            "'self'",
            'data:',
            'blob:',
            'https://images.unsplash.com',
            'https://upload.wikimedia.org',
            'https://static.inaturalist.org',
            'https://inaturalist-open-data.s3.amazonaws.com',
            'https://api.gbif.org',
            'https://images-assets.nasa.gov',
            'https://apod.nasa.gov',
            'https://epic.gsfc.nasa.gov',
            'https://www.nasa.gov',
            'https://science.nasa.gov',
            'https://www.esa.int',
            'https://www.isro.gov.in',
          ],
          connectSrc: [
            "'self'",
            'https://api.nasa.gov',
            'https://images-api.nasa.gov',
            'https://exoplanetarchive.ipac.caltech.edu',
          ],
          frameSrc: [
            "'self'",
            'https://solarsystem.nasa.gov',
            'https://sketchfab.com',
            'https://www.youtube.com',
            'https://player.vimeo.com',
          ],
          objectSrc: ["'none'"],
          baseUri: ["'self'"],
          frameAncestors: ["'self'"],
          upgradeInsecureRequests: config.trustProxy ? [] : null,
        },
      },
      hsts: config.trustProxy ? undefined : false,
      crossOriginEmbedderPolicy: false,
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    }),
  );

  app.use((req, res, next) => {
    cors({
      origin(origin, callback) {
        if (!origin) {
          callback(null, true);
          return;
        }
        try {
          const originHost = new URL(origin).host;
          const requestHost = req.get('host');
          if (requestHost && originHost === requestHost) {
            callback(null, true);
            return;
          }
        } catch {
          // ignore invalid origin URL
        }
        if (config.allowedOrigins.includes(origin)) {
          callback(null, true);
          return;
        }
        callback(new Error('Origin not allowed by CORS policy'));
      },
      credentials: true,
    })(req, res, next);
  });

  app.use(cookieParser());
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: false, limit: '1mb' }));

  // Serve uploaded media safely with nosniff and no directory indexing
  if (!fs.existsSync(config.uploadDir)) {
    fs.mkdirSync(config.uploadDir, { recursive: true });
  }
  app.use(
    '/uploads',
    express.static(config.uploadDir, {
      dotfiles: 'deny',
      index: false,
      maxAge: '7d',
      setHeaders(res) {
        res.setHeader('X-Content-Type-Options', 'nosniff');
      },
    }),
  );

  // API routes
  app.use('/api', publicApiLimiter, publicRouter);
  app.use('/api/admin/auth', adminAuthRouter);
  app.use('/api/admin', adminCmsRouter);

  // Serve built Vite SPA in production when dist/ exists
  const distDir = path.resolve(process.cwd(), 'dist');
  if (config.isProd && fs.existsSync(distDir)) {
    app.use(express.static(distDir, { maxAge: '1d' }));
    app.get('/{*splat}', (req, res, next) => {
      if (req.path.startsWith('/api/') || req.path.startsWith('/uploads/')) {
        next();
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  // API 404 fallback
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found' });
  });

  app.use(errorHandler);
  return app;
}
