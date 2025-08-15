# Airbnb-Style Web App (Next.js)

This is a minimal, working starter: Next.js 14 (App Router) + TypeScript + Prisma/Postgres + NextAuth + Tailwind.
It includes listings, booking (basic), reviews, favorites, and messaging (basic).

## Quick Start

```bash
# 1) Install deps
npm install

# 2) Copy env
cp .env.example .env.local
# Edit .env.local with your DB and secrets

# 3) Prisma
npm run prisma:push
npm run seed

# 4) Dev
npm run dev
# open http://localhost:3000
```
