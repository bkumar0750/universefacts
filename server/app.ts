import fs from 'node:fs';
import path from 'node:path';
import compression from 'compression';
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
    app.set('trust proxy', config.trustProxy);
  }

  app.disable('x-powered-by');
  app.use(compression());

  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'", "'unsafe-inline'", 'https://va.vercel-scripts.com'],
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
            'https://assets.science.nasa.gov',
            'https://www.esa.int',
            'https://www.isro.gov.in',
          ],
          connectSrc: [
            "'self'",
            'https://api.nasa.gov',
            'https://images-api.nasa.gov',
            'https://exoplanetarchive.ipac.caltech.edu',
            'https://api.inaturalist.org',
            'https://api.gbif.org',
            'https://va.vercel-scripts.com',
            'https://vitals.vercel-insights.com',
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

  app.use(
    cors((req, callback) => {
      const origin = req.header('Origin');
      if (!origin) {
        callback(null, { origin: true, credentials: true });
        return;
      }
      try {
        const originHost = new URL(origin).host;
        const requestHost = req.get('host');
        if (requestHost && originHost === requestHost) {
          callback(null, { origin: true, credentials: true });
          return;
        }
      } catch {
        // ignore invalid origin URL
      }
      if (config.allowedOrigins.includes(origin)) {
        callback(null, { origin: true, credentials: true });
        return;
      }
      callback(new Error('Origin not allowed by CORS policy'));
    }),
  );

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
  app.use('/api/admin/auth', adminAuthRouter);
  app.use('/api/admin', adminCmsRouter);
  app.use('/api', publicApiLimiter, publicRouter);

  // Serve built Vite SPA in production on dedicated Node servers (Vercel serves dist/ at the edge)
  const distDir = path.resolve(process.cwd(), 'dist');
  if (config.isProd && !config.isVercel && fs.existsSync(distDir)) {
    // Serve Digital Asset Links with strict JSON content-type and zero redirects
    app.get('/.well-known/assetlinks.json', (req, res, next) => {
      const distAssetLinks = path.join(distDir, '.well-known', 'assetlinks.json');
      const publicAssetLinks = path.resolve(process.cwd(), 'public', '.well-known', 'assetlinks.json');
      const target = fs.existsSync(distAssetLinks) ? distAssetLinks : publicAssetLinks;
      if (!fs.existsSync(target)) {
        next();
        return;
      }
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('Cache-Control', 'public, max-age=300');
      res.sendFile(target, { dotfiles: 'allow' });
    });
    app.use(
      '/assets',
      express.static(path.join(distDir, 'assets'), {
        maxAge: '365d',
        immutable: true,
      }),
    );
    app.use(
      express.static(distDir, {
        maxAge: '1h',
        setHeaders(res, filePath) {
          if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache');
          }
        },
      }),
    );
    app.get('/{*splat}', (req, res, next) => {
      if (req.path.startsWith('/api/') || req.path.startsWith('/uploads/')) {
        next();
        return;
      }
      if (config.isProd && req.hostname === 'universefacts.space') {
        res.redirect(308, `https://www.universefacts.space${req.originalUrl}`);
        return;
      }
      res.setHeader('Cache-Control', 'no-cache');
      if (
        req.path === '/universefactcontrol' ||
        req.path === '/admin' ||
        req.path.startsWith('/admin/')
      ) {
        res.setHeader('X-Robots-Tag', 'noindex, nofollow');
        res.sendFile(path.join(distDir, 'index.html'));
        return;
      }

      const cleanRel = req.path.replace(/^\/+/, '').replace(/\/+$/, '');
      if (cleanRel) {
        const prerenderedPath = path.resolve(distDir, `${cleanRel}.html`);
        if (prerenderedPath.startsWith(distDir + path.sep) && fs.existsSync(prerenderedPath)) {
          res.sendFile(prerenderedPath);
          return;
        }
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
