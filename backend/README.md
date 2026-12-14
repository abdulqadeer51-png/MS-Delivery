# MS Delivery Backend (Stage 3)

Production-oriented Node.js + Express.js + Supabase PostgreSQL REST API for **MS Delivery**.

## Folder Structure
- `src/config/` — Environment loader & backend-only Supabase Admin/Auth clients
- `src/controllers/` — Express request handlers
- `src/routes/` — Versioned `/api/v1/*` REST API routes with RBAC
- `src/middleware/` — JWT verification, role authorization, Zod validation, rate limiting, and error handling
- `src/services/` — Business logic, tracking number generation, audit logging, and analytics
- `src/validators/` — Zod schemas for all endpoints
- `src/utils/` — AppError, constants (roles + 11 statuses), collision-safe tracking ID generator
- `supabase/migrations/` — Complete 15-table PostgreSQL schema, RLS policies, and seed data

## Supabase Setup
1. Create a Supabase project and open **SQL Editor**.
2. Run migrations in order:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/002_rls_policies.sql`
   - `supabase/migrations/003_seed_data.sql`
3. Copy `.env.example` to `.env` inside `backend/` and fill in:
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (never expose this in frontend code)

## Run & Test
```bash
npm install
npm test
npm run dev
```
