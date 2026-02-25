# SmartQ Frontend

Frontend is set up with Next.js + TypeScript and starts with authentication
screens for SmartQ.

## Current scope

- Home page (`/`)
- Login page (`/login`)
- Register page (`/register`)
- Dashboard placeholder (`/dashboard`)
- Frontend-only auth state using local storage (temporary until backend is ready)

## Run locally

```bash
cd frontend
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Notes

- Authentication persistence in this phase is mock and client-only.
- Backend API integration will replace local storage logic later.
