# OakTech Buddy — MERN rebuild

This is a clean MERN rebuild of the uploaded OakTech Buddy project. The existing React/Vite website, page components, styling, public routes, admin screens, and original SQL backup are retained. The API has been rewritten from Prisma to **Express + Mongoose**, with MongoDB Atlas as the only application database.

## Stack

- React 18 + Vite + React Router + Tailwind CSS
- Node.js 18+ + Express
- MongoDB Atlas + Mongoose (no Prisma, no MySQL runtime)
- JWT authentication, bcrypt password hashes, httpOnly cookie + Bearer token
- Multer memory uploads; uploaded logos are stored as data URLs in MongoDB (suitable for serverless deployments)

## Project structure

```text
oaktech-buddy-mern/
├── frontend/              # Existing React website and admin UI
├── backend/
│   ├── models/             # Mongoose models
│   ├── routes/api.js       # Public, auth and admin API
│   ├── middleware/         # JWT authentication
│   ├── scripts/            # Data import and admin password reset
│   └── server.js
├── database/               # Original SQL backups kept for reference
└── uploads/
```

## Data migration

The idempotent seed script imports the records preserved in the original migration data:

- 1 administrator account (username `owais`, existing bcrypt hash retained)
- 5 software categories
- 6 IT service categories
- 30 software records
- 61 IT service records
- 10 website settings

It uses `$setOnInsert`, so rerunning it will not overwrite records that an administrator has edited. The supplied SQL backups are retained in `database/` as historical source files. The source SQL dump shows no enquiry rows to import; new enquiries are stored in MongoDB after deployment.

## Local setup (Windows PowerShell)

### 1. MongoDB

Create a MongoDB Atlas database and copy its connection string. Include the database name `oaktech_software_hub` in the URI. In Atlas Network Access, allow the IP address of your development machine. For a hosted backend, configure network access according to the backend provider's outbound IP policy; `0.0.0.0/0` is a broad option and should be used only when necessary with a strong database password.

### 2. Backend

```powershell
cd backend
Copy-Item .env.example .env
```

Edit `backend/.env`:

```env
PORT=5000
NODE_ENV=development
DATABASE_URL=mongodb+srv://DB_USER:DB_PASSWORD@YOUR_CLUSTER.mongodb.net/oaktech_software_hub?retryWrites=true&w=majority
JWT_SECRET=PASTE_A_LONG_RANDOM_SECRET_HERE
JWT_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:5173
```

Then:

```powershell
npm install
npm run seed
npm run dev
```

API health check: `http://localhost:5000/api/health`

### 3. Frontend

Open a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`). The existing Vite proxy forwards `/api` calls to `http://localhost:5000` when `VITE_API_URL` is blank.

## Production deployment

Recommended split deployment keeps the responsibilities clear and avoids Vercel multi-service routing confusion.

### Backend — Render (Web Service)

- Repository: this project
- Root Directory: `backend`
- Runtime: Node
- Build Command: `npm install`
- Start Command: `npm start`
- Environment variables:
  - `NODE_ENV=production`
  - `DATABASE_URL` = MongoDB Atlas URI with database name
  - `JWT_SECRET` = unique random secret (never commit it)
  - `JWT_EXPIRES_IN=7d`
  - `CORS_ORIGIN=https://YOUR-FRONTEND.vercel.app`
- Deploy and copy the backend URL, e.g. `https://oaktech-buddy-api.onrender.com`.

### Frontend — Vercel

- Import the same repository as a separate Vercel project.
- Root Directory: `frontend`
- Framework Preset: Vite
- Build Command: `npm run build`
- Output Directory: `dist`
- Environment variable:
  - `VITE_API_URL=https://YOUR-BACKEND.onrender.com`
- Redeploy after adding/changing environment variables.

If you use a custom domain, update `CORS_ORIGIN` on the backend to the exact frontend origin and redeploy the backend.

## Admin account

The migrated administrator username is `owais`. The original bcrypt hash is preserved, but the plaintext password is not present in the SQL dump. Set a new password after seeding:

```powershell
cd backend
npm run admin:reset -- "YOUR_NEW_STRONG_PASSWORD" owais
```

Do not share your password, MongoDB URI, JWT secret, or `.env` file.

## API routes

Public:
- `GET /api/health`
- `GET /api/site`
- `GET /api/software`
- `GET /api/software/:id-or-slug`
- `GET /api/software/:id/download`
- `GET /api/services`
- `POST /api/enquiries`

Authentication:
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`

Admin (JWT required):
- `GET /api/admin/stats`
- `GET/POST /api/admin/software`
- `PUT/DELETE /api/admin/software/:id`
- `GET/POST /api/admin/services`
- `PUT/DELETE /api/admin/services/:id`
- `GET/DELETE /api/admin/enquiries`
- `PATCH /api/admin/enquiries/:id`
- `GET/PUT /api/admin/settings`
- `POST /api/admin/password`

## Notes

- Existing UI and frontend page components were copied from the supplied repository rather than redesigned.
- The backend is now Mongoose-based; Prisma is removed from the runtime and dependencies.
- Test the app locally and confirm data migration before changing DNS or replacing the existing live site.
- Keep the original MySQL/SQL backup untouched as a reference. This rebuild does not connect to MySQL.
