# Running on Replit

This repository contains a Vite React client and an Express/TypeScript server.

## Development

Use the `Start application` workflow. It runs:

- the API server on port 4200
- the Vite preview on port 5000

The Vite server proxies `/api` and `/socket.io` requests to the API, so the
browser uses the same preview origin. Dependencies are installed from the
existing lockfiles with `npm ci` in `client/` and `server/`.

## Environment

Server credentials belong in Replit Secrets. The server also requires the
non-secret settings listed in `server/.env.example`. `MONGODB_URI` must be a
MongoDB connection string. The development configuration uses the existing
Replit `SESSION_SECRET` as a fallback for JWT signing when dedicated token
secrets are not supplied.

The landing page can render without authentication. `401 Unauthorized`
responses from protected API requests before signing in are expected.