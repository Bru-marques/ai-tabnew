# AGENTS

## Project

Next.js app using the App Router, React, and TypeScript.

## Commands

- `npm run dev` — local development
- `npm run build` — production build
- `npm start` — run the production build
- `npm test` — build, start the server, run Vitest tests in `tests/`, then stop the server

## Conventions

- Put routes and UI under `app/`.
- Follow Next.js App Router patterns; keep changes small and consistent with existing files.
- Prefer TypeScript. Avoid adding dependencies unless needed.

## Code standards

- Always follow React best practices: correct Server/Client Component boundaries, Rules of Hooks, compose small components, and keep `"use client"` only where browser APIs or interactivity require it.
- Apply SOLID in a practical way: one clear responsibility per module/component, open to extension without copy-paste sprawl, depend on small explicit contracts instead of large coupled helpers.
- Avoid unnecessary code: no extra abstractions, files, state, effects, props, or comments that do not earn their keep. Prefer the simplest solution that meets the requirement.
- Always question `useEffect`: use it only when it is truly required (e.g. synchronizing with an external system) or clearly improves performance. Prefer render-time logic, events, Server Components, or `useSyncExternalStore` for reading browser values when those fit better.
