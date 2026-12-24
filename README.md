# Vínculo

> Digital floral dedications and personalized interactive messages.

Vínculo combines a progressive SVG vector animation engine with a NestJS backend to deliver lasting digital flower bouquets with personalized letters accessible via unique links and QR codes.

---

## Architecture

- **`front/`**: Client application built with Vite, vanilla JavaScript, and CSS. Includes an anatomical SVG vector engine that progressively traces and reveals flower bouquets without external heavy libraries.
- **`back/`**: REST API built with NestJS using Hexagonal Architecture (Ports and Adapters), TypeORM, and PostgreSQL (Supabase) / SQLite for persistence. Uses UUIDv7 for time-ordered identifiers.

---

## Quickstart

### Prerequisites

- Node.js >= 22.13
- npm >= 9

---

### 1. Backend (`back/`)

```bash
cd back
npm install
```

#### Configuration

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Set your database credentials (PostgreSQL / Supabase connection URL or credentials). For quick local development without Postgres, set `DATABASE_TYPE=sqlite`.

#### Running

```bash
# Development (watch mode)
npm run start:dev

# Production build & run
npm run build
npm run start
```

#### API Endpoints

- `GET /health` — Service health check
- `GET /messages` — List all messages
- `GET /messages/active` — List active (non-expired) messages
- `GET /messages/:id` — Get active message by UUIDv7
- `POST /messages` — Create a new message
  ```json
  {
    "message": "Feliz día...",
    "sub_caption": "— con cariño",
    "date": "2026-09-21T00:00:00.000Z",
    "expired_at": null,
    "is_enabled": true
  }
  ```
  *(Note: `date` is optional and defaults to current timestamp if omitted)*

---

### 2. Frontend (`front/`)

```bash
cd front
npm install
```

#### Configuration

Create `.env` if connecting to a custom backend URL (defaults to `http://localhost:3000`):

```bash
VITE_API_URL=http://localhost:3000
```

#### Running

```bash
# Development server (http://localhost:5173)
npm run dev

# Production build
npm run build

# Preview build locally (http://localhost:4173)
npm run preview
```

#### Routes

- `/` — Landing page
- `/m/:id` — Interactive envelope, vector bouquet animation, and dedication message
- `/404.html` — Custom not found page

## Verification and deployment

Run `npm ci`, `npm run lint`, `npm run format:check`, `npm test` and `npm run build` in each package.
Backend integration tests use in-memory SQLite. For browser tests in `front/`, install Chromium with `npx playwright install chromium` or set `PLAYWRIGHT_CHANNEL=chrome` for installed Chrome, then run `npm run test:e2e`. Playback is simulated.

Production schema synchronization is disabled. Back up the database, build in `back/`, then run `npm run migration:run` against the intended database before starting the API. The initial migration creates the message table and date/ID index if missing. Verify existing tables match the entity before deployment. Roll back the baseline from backup.

Both list routes accept optional `?page=1&limit=20` (maximum 100). Omitting both returns the full array. Individual links return 404 for disabled or expired records. The unfiltered list still includes these records.
