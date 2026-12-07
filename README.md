# CHECK — Compare Before You Buy

Starter full-stack monorepo for the CHECK price-comparison app.

## Stack
- Frontend: React + Vite
- Backend: Node.js + Express
- Database: PostgreSQL (Prisma schema included)
- Temporary result cache: in-memory starter adapter (replace with Redis in deployment)

## Requirements
- Node.js 20+
- PostgreSQL 15+

## Run locally
1. Copy `.env.example` to `server/.env` and set `DATABASE_URL`.
2. Install dependencies from the repository root: `npm install`
3. Generate Prisma client and create tables:
   `npm run db:generate`
   `npm run db:push`
4. Start frontend and backend:
   `npm run dev`

Frontend: http://localhost:5173
Backend health: http://localhost:4000/api/health

## Important
The product search currently uses clearly labelled demo data. No marketplace API is called yet.
Shopee, Lazada and TikTok Shop integrations require approved credentials and must follow each
platform's API terms. The backend includes a provider-adapter interface to add approved sources.
