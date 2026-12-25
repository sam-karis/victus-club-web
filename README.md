# victus-club-web
This is a learning repo to teach student the software development lifecycle. It A React framework for a learning institution to manage clubs, membership and their activities

## Getting started

```bash
pnpm install
pnpm dev
```

Other scripts: `pnpm build` (type-check and build) and `pnpm lint`.

Clubs are loaded from and saved to the Victus Club API, which must be running on
port 8000. In development, Vite forwards `/api/*` to it (see `vite.config.ts`).
