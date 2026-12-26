# Victus Club Web

The web app for Victus Club, a project for managing clubs, memberships and activities at a learning institution. It is built with React, TypeScript and Vite, and gets its data from the [Victus Club API](https://github.com/sam-karis/victus-club-api), which is built with FastAPI.

## Why this project exists

This is a learning project for university students. We use it to practise the software development lifecycle: planning a change, building it, testing it, reviewing it and improving it.

The bigger goal is learning how to learn on your own. Reading the docs, trying things and getting stuck are all part of the work.

## What it does today

- Lists all clubs
- Creates a club with a name and an optional description
- Opens each club on its own page, with its description and the date it was created

Planned, not built yet: memberships and activities.

## Getting started

You need:

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) 22.22 or newer (React Router requires it)
- [pnpm](https://pnpm.io/installation)

1. Start the [Victus Club API](https://github.com/sam-karis/victus-club-api) on port 8000. To check it, open <http://127.0.0.1:8000/clubs>. You should see a list of clubs, or `[]` if there are none yet.

2. In another terminal, get the code and install the dependencies:

   ```bash
   git clone https://github.com/sam-karis/victus-club-web.git
   cd victus-club-web
   pnpm install
   ```

3. Start the app, then open the address it prints:

   ```bash
   pnpm dev
   ```

If you see "Couldn’t load clubs", check that the API is still running. In development, Vite forwards requests from `/api/*` to port 8000, so `/api/clubs` becomes `/clubs` on the API. The setup is in [`vite.config.ts`](vite.config.ts).

### Other scripts

| Command | What it does |
| --- | --- |
| `pnpm lint` | Checks the code for common mistakes with Oxlint |
| `pnpm build` | Checks the types and builds the app into `dist/` |
| `pnpm preview` | Serves the built app on your computer |

## Project structure

```text
src/
  main.tsx      Starts the app
  App.tsx       Matches each URL to a page
  pages/        One component per page
  components/   The club list and the create form
  api.ts        All requests to the API
  types.ts      Shared TypeScript types
  index.css     Styles
```

To see how it fits together, start at `src/App.tsx` and follow the code from a page to `src/api.ts`.

## How we work

1. Pick an [issue](https://github.com/sam-karis/victus-club-web/issues), or open one describing what you want to change.
2. Create a branch for it.
3. Make a small change, then run `pnpm lint` and `pnpm build`.
4. Open a pull request that says what you tried and what you learned.
5. Review each other's work. Ask questions and explain your suggestions.

If you get stuck, read the error message and the docs, then try something small. If you still need help, share what you tried.

## Learn more

- [React: Learn](https://react.dev/learn)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [Vite guide](https://vite.dev/guide/)
- [React Router docs](https://reactrouter.com/home)

## Licence

[MIT](LICENSE)
