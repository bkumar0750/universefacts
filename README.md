# UniverseFacts — Interactive Cosmic Atlas & CMS Platform

UniverseFacts is a full-stack astronomy education platform featuring an interactive public cosmic atlas and a separate, security-hardened administrator CMS dashboard.

## Architecture

- **Frontend**: React 19, TypeScript, Tailwind CSS, React Router v7, Three.js (`@react-three/fiber` / `@react-three/drei`), route-level code splitting via `React.lazy`.
- **Backend**: Express 5 + TypeScript (`server/`), SQLite persistence (`sql.js`) with atomic disk writes and transactions, `helmet` CSP & security headers, `bcryptjs` password hashing, HttpOnly cookie sessions + `X-CSRF-Token` validation, sliding-window rate limiting, and magic-byte verified media uploads.
- **NASA / Caltech Proxies**: Server-side proxies (`/api/nasa/apod`, `/api/nasa/neo`, `/api/nasa/images`, `/api/nasa/epic`, `/api/exoplanets`) with SQLite response caching (`external_api_cache`), 10s timeouts, and offline fallback baselines.

## Environment Variables

Copy `.env.example` to `.env` and configure private secrets before booting the server:

```env
PORT=3001
NODE_ENV=development
DATABASE_PATH=./data/universefacts.db
UPLOAD_DIR=./uploads
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3001
TRUST_PROXY=false

# Server-side NASA Open API key (https://api.nasa.gov/)
NASA_API_KEY=your_nasa_api_key

# Initial Admin Provisioning (only used when no admin exists yet)
ADMIN_USERNAME=universefactcontrol
ADMIN_EMAIL=imbhuvi@gmail.com
ADMIN_INITIAL_PASSWORD=your_strong_private_password

# Cryptographic secret (32+ random characters)
SESSION_SECRET=your_long_random_hex_secret
```

> **Security note**: Never commit `.env` or expose `ADMIN_INITIAL_PASSWORD`, `SESSION_SECRET`, or `NASA_API_KEY` in frontend code.

## Local Development

```bash
npm install
npm run dev
```

- Public frontend: `http://localhost:5173/`
- Backend API: `http://localhost:3001/api/health`
- Separate Admin Portal: `http://localhost:5173/admin/login`

## Testing & Verification

```bash
npm run lint
npm test
npm run build
```

## Production Deployment

1. Set `NODE_ENV=production`, `TRUST_PROXY=true` (if behind Nginx/Render/Cloudflare/Railway), `ALLOWED_ORIGINS`, `SESSION_SECRET`, `NASA_API_KEY`, and `ADMIN_INITIAL_PASSWORD` in your hosting environment.
2. Run `npm run build` to build both `dist/` (frontend) and `dist-server/index.mjs` (backend).
3. Start the production server with `npm start` (serves both the `/api` & `/uploads` backend and the compiled `dist/` SPA from a single HTTPS origin).
4. Persist `./data` and `./uploads` on a mounted volume so SQLite records and uploaded media survive container restarts.

