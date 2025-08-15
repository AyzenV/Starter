# Airbnb-Style Monorepo (Web + Mobile)

This zip contains:
- `web/` — Next.js app (API + frontend) with Prisma/Postgres and NextAuth
- `mobile/` — Expo app that consumes the `web` API

## Run Web (Local)

```bash
cd web
npm install
cp .env.example .env.local
# Edit .env.local (DATABASE_URL etc.)

# Start a local Postgres or use Docker
# Example (Docker):
# docker run --name airbnbdb -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=airbnb -p 5432:5432 -d postgres:16

npm run prisma:push
npm run seed

npm run dev
# open http://localhost:3000
```

## Run Mobile (Android emulator)

```bash
cd mobile
npm install -g expo-cli # if needed
npm install
cp .env.example .env

# Ensure the API base points to your web app:
# On Android emulator use 10.0.2.2 instead of localhost.

npm run start
# Press 'a' to open Android
```

> Tip: Keep both apps running; the mobile app will load listings from your local web API.
