# Everest Donut Beta (MERN)

This project is now a MERN-style full stack app:

- Frontend: React + TypeScript + Vite (in project root)
- Backend: Express + MongoDB + Mongoose (in `backend/`)
- Feature: Contact form submissions are saved in MongoDB and viewable in admin inbox page.

## What was added

- Backend API with MongoDB persistence
  - `POST /api/contact-messages` (public)
  - `POST /api/admin/login` (admin auth from MongoDB)
  - `GET /api/contact-messages/admin` (JWT protected)
  - `GET /api/health`
- Reusable frontend contact form connected to backend
- Admin page in frontend at `/admin/messages`

## Environment setup

### 1) Frontend env

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

### 2) Backend env

Copy `backend/.env.example` to `backend/.env`:

```bash
cp backend/.env.example backend/.env
```

Then update values in `backend/.env`:

- `MONGO_URI`: your MongoDB connection string
- `ADMIN_JWT_SECRET`: secure random secret used to sign admin JWT
- `CLIENT_ORIGIN`: frontend URL (default `http://localhost:5173`)

Admin credentials are stored in MongoDB in the `admins` collection.

Create the first admin account with:

```bash
pnpm --dir backend run create:admin -- admin@yakdonut.com your-password-here
```

## Install dependencies

```bash
pnpm install
npm --prefix backend install
```

## Run locally

Run in two terminals:

Terminal 1 (backend):

```bash
pnpm dev:server
```

Terminal 2 (frontend):

```bash
pnpm dev:client
```

## Admin inbox usage

1. Open `/admin/messages` in browser.
2. Login with the email and password stored in the MongoDB `admins` collection.
3. Click **Load Messages** to view all contact submissions.

## Helpful scripts

- `pnpm dev` or `pnpm dev:client` → runs Vite frontend
- `pnpm dev:server` → runs backend in watch mode
- `pnpm build` / `pnpm build:client` → builds frontend
- `pnpm start:server` → starts backend server
