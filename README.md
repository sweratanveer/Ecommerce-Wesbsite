# Scent Haven

Scent Haven is a full-stack ecommerce project with a Next.js frontend and a NestJS backend.

## Local setup

### Frontend

```powershell
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:3000` by default.

### Backend

```powershell
cd backend
npm install
Copy-Item .env.example .env
npm run prisma:generate
npm run start:dev
```

Configure `DATABASE_URL`, `JWT_SECRET`, and `CORS_ORIGINS` in `backend/.env`.
