# Canteen

A small Next.js website with an Express backend, used to demo full-stack pull request previews in Mayfly.

- `frontend/`: Next.js app
- `backend/`: Express API (`/api/items`, `/api/health`)

## Run locally

```bash
cd backend && npm install && npm start      # http://localhost:5000
cd frontend && npm install && npm run dev   # http://localhost:3000
```

## Previews

In Mayfly's preview settings for this repository, set **Build from folder** to `frontend` and **Backend folder** to `backend`. Each pull request then gets its own website and backend, on one address.
