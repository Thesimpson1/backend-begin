# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Minimal Express 5 backend (learning project) written in TypeScript, run as an ESM Node module (`"type": "module"` in package.json). Node 26 (see `.nvmrc` and `engines`).

## Commands

- `yarn build` — compile `src/` to `dist/` via `tsc` (rootDir `src`, outDir `dist`)
- `yarn watch` — `tsc -w`, recompiles on change
- `yarn dev` — run `dist/server.js` under nodemon (requires a prior build/watch)
- `yarn start` — run compiled `dist/server.js` directly
- `yarn test` — run the Jest suite (`ts-jest` preset, `testEnvironment: "node"`)
- Single test file: `yarn test __tests__/index.ts`
- Single test by name: `yarn test -t "<test name>"`
- `yarn lint`, `yarn lint:fix` — ESLint
- `yarn format`, `yarn format:check` — Prettier
- In restricted sandboxes Jest needs `--watchman=false`.

## Architecture

Request flow: `routes` → `controllers` → `services` → `repositories` → in-memory `db`.

- `src/server.ts` calls `app.listen`. `src/app.ts` builds and exports the Express `app` (JSON body parser, `/courses` router). The split lets `__tests__/index.ts` drive `app` with `supertest` without binding a port.
- `src/routes/courses.ts` maps HTTP routes to controllers.
- `src/controllers/courses.ts` validates `req.params` and `req.body` with zod (`safeParse`) and sends responses. Invalid input returns 400 with `{message: <zod issues>}`. A missing course returns 404 with `{message: "Course not found"}`.
- `src/services/courses.ts` currently only passes calls to the repository.
- `src/repositories/courses.ts` is the only code that reads or writes `db`.
- `src/schemas/courses.ts` holds the zod schemas and the types inferred from them (`z.infer`).
- `src/types/index.ts` holds generic Express request helper types (`RequestWithBody`, `RequestWithParams`, ...).
- `src/constants/index.ts` holds the `Status` enum (HTTP codes, used instead of numeric literals) and the in-memory `db.courses` array. The array is temporary and will be replaced by a database.
- `/courses` responses: `GET` returns 200 (list or course), `POST` returns 201 with the created course, `PUT` returns 200 with the updated course, `DELETE` returns 204 with no body.
- `assets/` holds a static image. It is not wired to the app (no `express.static`).
- Tests live in `__tests__/index.ts`. `db.courses` is reset in `beforeEach`.
- TypeScript config (`tsconfig.json`) targets `nodenext` modules/resolution and `esnext`, with `strict`, `verbatimModuleSyntax`, and `isolatedModules` on. Keep imports/exports ESM-compliant (explicit `.js` extensions in relative imports) and use `import type` / `export type` for types.
