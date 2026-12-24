# Repository Guidelines

## Project Structure

- `front/` contains the Vite client. Keep `front/src/app.js` focused on initializing the message page. Put rendering and playback in `components/`, bouquet code in `animations/`, and predefined messages in `presets/`. Keep styles in `front/css/` and static assets in `front/public/`.
- `back/src/modules/` contains the NestJS health and messages modules. Within `messages/`, keep HTTP controllers in `presentation/`, services and DTOs in `application/`, entities and repository interfaces in `domain/`, and TypeORM adapters in `infrastructure/`.

## Setup and Development

Run `npm ci` separately in `back/` and `front/`. Copy each package’s `.env.example` to `.env` if missing. For local SQLite, set `DATABASE_TYPE=sqlite` in `back/.env`. Point `VITE_API_URL` in `front/.env` to `http://localhost:3000`.

Run the servers in separate terminals.

- In `back/`, use `npm run start:dev` to watch TypeScript changes.
- In `front/`, use `npm run dev` to serve the client at `http://localhost:5173`.
- In `front/`, use `npm run preview` to inspect the built client.

## Backend Conventions

Reuse `parsePagination` and the `Page` type from `back/src/common/utils/pagination.ts`. Omitting both query parameters returns the full list. Otherwise, pagination defaults to page 1 and 20 items, with a maximum of 100 per page.

Production schema synchronization is disabled. Register new TypeORM migrations in `database.config.ts`. Before deployment, verify the target database, back it up, then run `npm run build` and `npm run migration:run` in `back/`.

## Coding Style and Naming

Use two-space indentation, single quotes, and semicolons in JavaScript and TypeScript. Use camelCase for functions and variables, PascalCase for classes, and descriptive filenames such as `music-player.js` and `create-message.dto.ts`. Include `.js` extensions in relative client imports.

## Checks and Tests

Run `npm run lint` (ESLint), `npm run format:check` (Prettier), `npm test`, and `npm run build` in each affected package.

- Backend Jest tests use `*.spec.ts`. Supertest exercises the API with in-memory SQLite. Cover pagination boundaries and verify expired or disabled messages return 404 by ID.
- Frontend Vitest tests use `src/*.test.js`. Run Playwright tests in `front/e2e/` with `npm run test:e2e` from `front/`. Install Chromium with `npx playwright install chromium` or set `PLAYWRIGHT_CHANNEL=chrome`. Leave port 5173 free. Playback is simulated, so verify audio changes manually.

## Commits and Pull Requests

Follow the short, imperative commit subjects in Git history, such as `feat(front): add music player in message view`. Use `fix:` for corrections and `chore:` for maintenance.

Describe the change, link relevant issues, and list verification steps in the PR. Include screenshots for visible UI changes.
