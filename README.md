# Customer Service Pulse API

This project is a starter API for connecting data feeds and SQL-backed systems at RAM.

## Setup

1. Install Node.js (18+ recommended).
2. Open this folder in VS Code.
3. Run `npm install`.
4. Copy `.env.example` to `.env`.
5. Update `.env` with your SQL server connection values.

## Run the API

- `npm start` — run the API
- `npm run dev` — run with `nodemon` for local development

## Endpoints

- `GET /api/health` — health check
- `GET /api/feeds` — sample feed query
- `POST /api/feeds` — sample feed insert

## Git Workflow

This repository already has a `remote` configured to GitHub.

To save and push your changes:

```bash
git status
git add .
git commit -m "Initial API scaffold"
git push origin main
```

If your remote is not set or you need a different repo, you can add one:

```bash
git remote add origin https://github.com/your-org/your-repo.git
```
