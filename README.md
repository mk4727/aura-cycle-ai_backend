# BloomCycle Backend (Node + Express + MongoDB Atlas)

## Setup
```bash
cd backend
npm install
cp .env.example .env   # fill in MONGODB_URI (Atlas connection string) and JWT_SECRET
npm run dev
```
Server runs at `http://localhost:5000`.

## Connect the frontend
Set in the project root `.env`:
```
VITE_API_URL=http://localhost:5000/api
```
Then restart the dev server. When `VITE_API_URL` is empty, the frontend falls back to localStorage so the preview keeps working.

## Endpoints
- `POST /api/auth/signup` `{ name, email, password, mobile?, age }`
- `POST /api/auth/login` `{ email, password }`
- `GET  /api/me` (Bearer token)
- `PATCH /api/me` (Bearer token)
- `GET/POST /api/periods` (Bearer token)
- `GET/POST /api/symptoms` (Bearer token)
- `GET/PUT /api/lifestyle` (Bearer token)
- `GET/PUT /api/pcos` (Bearer token)
- `GET/POST /api/chat` (Bearer token)
