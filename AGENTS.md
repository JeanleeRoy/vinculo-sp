# Repository Guidelines

## Project Structure

- `front/` contains the Vite client. Start with `index.html` for the landing page and `m.html` for messages. Keep UI components, API services, and routing utilities in `front/src/`. The SVG bouquet engine lives in `front/js/`, styles in `front/css/`, and static assets in `front/public/`.
- `back/src/modules/` contains the NestJS health and messages modules. Within `messages/`, keep HTTP controllers in `presentation/`, services and DTOs in `application/`, entities and repository interfaces in `domain/`, and TypeORM adapters in `infrastructure/`.

## Setup and Development

Run `npm ci` separately in `back/` and `front/`. Copy each package’s `.env.example` to `.env` if missing. For local SQLite, set `DATABASE_TYPE=sqlite` in `back/.env`. Point `VITE_API_URL` in `front/.env` to `http://localhost:3000`.

Run the two servers in separate terminals.

- In `back/`, use `npm run start:dev` to watch TypeScript changes.
- In `front/`, use `npm run dev` to serve the client at `http://localhost:5173`.
- Run `npm run build` in each package to generate its `dist/` directory. Use `npm run preview` in `front/` to inspect the built client.

## Coding Style and Naming

Use two-space indentation, single quotes, and semicolons in JavaScript and TypeScript. Use camelCase for functions and variables, PascalCase for classes, and descriptive filenames such as `music-player.js` and `create-message.dto.ts`. Include `.js` extensions in relative client imports.

## Testing

The backend defines Jest scripts (`npm test` and `npm run test:cov`) but does not declare Jest or include tests. No coverage threshold or frontend test script is configured. When adding Jest support, place `*.spec.ts` files beside the code they exercise.

For manual verification, check `GET /health` and open `/m/<uuid>` with an existing message ID. Verify the bouquet, letter, and playback controls. Try an unknown UUID to check the missing-message view.

## Commits and Pull Requests

Follow the short, imperative commit subjects in Git history, such as `feat(front): add music player in message view`. Use `fix:` for corrections and `chore:` for maintenance.

Describe the change, link relevant issues, and list verification steps in the PR. Include screenshots for visible UI changes.